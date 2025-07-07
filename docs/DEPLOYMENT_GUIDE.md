# Deployment & Setup Guide

This guide covers setting up and deploying the Gbewa Restaurant Management System.

## Development Setup

### Prerequisites

- **Node.js**: Version 18+ 
- **npm**: Version 9+ (or yarn/pnpm)
- **Git**: Latest version
- **Backend API**: Django REST Framework backend running

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd delivery_app_website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   cp .env.example .env.local
   ```

4. **Configure environment variables**
   ```bash
   # .env.local
   NEXT_PUBLIC_API_URL=http://localhost:8000/api
   NEXT_PUBLIC_SOCKET_URL=http://localhost:8000
   NEXT_PUBLIC_APP_ENV=development
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Access the application**
   - Landing page: http://localhost:3000
   - Restaurant dashboard: http://localhost:3000/restaurant

### Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linting
npm run lint

# Run type checking
npm run type-check

# Format code
npm run format

# Analyze bundle size
npm run analyze
```

## Production Deployment

### Vercel Deployment (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Environment Variables**
   Set in Vercel dashboard:
   ```
   NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api
   NEXT_PUBLIC_SOCKET_URL=https://api.yourdomain.com
   NEXT_PUBLIC_APP_ENV=production
   ```

### Docker Deployment

1. **Create Dockerfile**
   ```dockerfile
   FROM node:18-alpine AS deps
   
   WORKDIR /app
   COPY package.json package-lock.json ./
   RUN npm ci --only=production
   
   FROM node:18-alpine AS builder
   
   WORKDIR /app
   COPY . .
   COPY --from=deps /app/node_modules ./node_modules
   RUN npm run build
   
   FROM node:18-alpine AS runner
   
   WORKDIR /app
   
   ENV NODE_ENV production
   
   RUN addgroup -g 1001 -S nodejs
   RUN adduser -S nextjs -u 1001
   
   COPY --from=builder /app/public ./public
   COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
   COPY --from=builder /app/node_modules ./node_modules
   COPY --from=builder /app/package.json ./package.json
   
   USER nextjs
   
   EXPOSE 3000
   
   CMD ["npm", "start"]
   ```

2. **Build and run**
   ```bash
   docker build -t gbewa-restaurant .
   docker run -p 3000:3000 gbewa-restaurant
   ```

### AWS Deployment

1. **Install AWS CLI and configure**
   ```bash
   aws configure
   ```

2. **Create S3 bucket for static assets**
   ```bash
   aws s3 mb s3://gbewa-restaurant-assets
   ```

3. **Build and upload**
   ```bash
   npm run build
   aws s3 sync ./out s3://gbewa-restaurant-assets
   ```

4. **Configure CloudFront distribution**

### Nginx Configuration

```nginx
server {
    listen 80;
    server_name yourdomain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Environment Configuration

### Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | `https://api.gbewa.com/api` |
| `NEXT_PUBLIC_SOCKET_URL` | WebSocket server URL | `https://api.gbewa.com` |
| `NEXT_PUBLIC_APP_ENV` | Application environment | `production` |
| `NEXT_PUBLIC_FIREBASE_CONFIG` | Firebase configuration | JSON string |
| `ANALYZE` | Enable bundle analysis | `true` |

### Build Configuration

**next.config.ts**
```typescript
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  
  // Image optimization
  images: {
    domains: ['localhost', 'api.gbewa.com'],
    formats: ['image/webp', 'image/avif'],
  },
  
  // Bundle analysis
  webpack: (config, { dev, isServer }) => {
    if (process.env.ANALYZE === 'true') {
      const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
      config.plugins.push(
        new BundleAnalyzerPlugin({
          analyzerMode: 'static',
          openAnalyzer: false,
        })
      );
    }
    return config;
  },
  
  // Redirects
  async redirects() {
    return [
      {
        source: '/admin',
        destination: '/restaurant',
        permanent: true,
      },
    ];
  },
  
  // Headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
```

## Database Integration

### API Configuration

**src/lib/api.ts**
```typescript
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for auth tokens
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      window.location.href = '/restaurant/login';
    }
    return Promise.reject(error);
  }
);
```

### WebSocket Integration

```typescript
import { io, Socket } from 'socket.io-client';

class SocketService {
  private socket: Socket | null = null;
  
  connect(token: string) {
    this.socket = io(process.env.NEXT_PUBLIC_SOCKET_URL!, {
      auth: { token },
      transports: ['websocket'],
    });
    
    this.socket.on('connect', () => {
      console.log('Socket connected');
    });
    
    this.socket.on('new_order', (data) => {
      // Handle new order notification
      this.handleNewOrder(data);
    });
  }
  
  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }
  
  private handleNewOrder(orderData: any) {
    // Update React Query cache
    queryClient.invalidateQueries(['orders']);
    
    // Show notification
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('New Order Received', {
        body: `Order #${orderData.id} - ${orderData.total_amount}`,
        icon: '/images/GbeWa.png',
      });
    }
  }
}

export const socketService = new SocketService();
```

## Performance Optimization

### Bundle Optimization

1. **Code Splitting**
   ```typescript
   // Dynamic imports for heavy components
   const Analytics = dynamic(() => import('@/components/restaurant/analytics/Analytics'), {
     loading: () => <LoadingSpinner />,
     ssr: false,
   });
   ```

2. **Image Optimization**
   ```typescript
   import Image from 'next/image';
   
   <Image
     src="/images/hero.jpg"
     alt="Hero image"
     width={800}
     height={600}
     priority
     placeholder="blur"
     blurDataURL="data:image/jpeg;base64,..."
   />
   ```

3. **Font Optimization**
   ```typescript
   import { Inter } from 'next/font/google';
   
   const inter = Inter({
     subsets: ['latin'],
     display: 'swap',
     variable: '--font-inter',
   });
   ```

### Caching Strategy

**React Query Configuration**
```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      refetchOnWindowFocus: false,
      retry: (failureCount, error: any) => {
        if (error?.response?.status === 404) return false;
        return failureCount < 3;
      },
    },
  },
});
```

**Service Worker for Caching**
```javascript
// public/sw.js
const CACHE_NAME = 'gbewa-restaurant-v1';
const urlsToCache = [
  '/',
  '/restaurant',
  '/static/js/bundle.js',
  '/static/css/main.css',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});
```

## Monitoring & Analytics

### Error Tracking

```typescript
// lib/monitoring.ts
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NEXT_PUBLIC_APP_ENV,
  tracesSampleRate: 1.0,
});

export const logError = (error: Error, context?: any) => {
  Sentry.captureException(error, {
    extra: context,
  });
};
```

### Performance Monitoring

```typescript
// lib/analytics.ts
export const trackPageView = (url: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', 'GA_MEASUREMENT_ID', {
      page_location: url,
    });
  }
};

export const trackEvent = (action: string, category: string, label?: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
    });
  }
};
```

### Health Checks

```typescript
// pages/api/health.ts
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    // Check database connection
    const dbStatus = await checkDatabaseConnection();
    
    // Check external API
    const apiStatus = await checkExternalAPI();
    
    const health = {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      services: {
        database: dbStatus,
        api: apiStatus,
      },
    };
    
    res.status(200).json(health);
  } catch (error) {
    res.status(503).json({
      status: 'unhealthy',
      error: error.message,
    });
  }
}
```

## Security Configuration

### Content Security Policy

```typescript
// next.config.ts
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-eval' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: https:",
              "connect-src 'self' https://api.gbewa.com wss://api.gbewa.com",
            ].join('; '),
          },
        ],
      },
    ];
  },
};
```

### Authentication Security

```typescript
// lib/auth.ts
import jwt from 'jsonwebtoken';

export const validateToken = (token: string): boolean => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    return !!decoded;
  } catch {
    return false;
  }
};

export const getTokenExpiry = (token: string): Date | null => {
  try {
    const decoded = jwt.decode(token) as any;
    return new Date(decoded.exp * 1000);
  } catch {
    return null;
  }
};
```

## Backup & Recovery

### Data Backup Strategy

1. **Automated Backups**
   ```bash
   # Daily backup script
   #!/bin/bash
   DATE=$(date +%Y%m%d_%H%M%S)
   pg_dump $DATABASE_URL > backup_$DATE.sql
   aws s3 cp backup_$DATE.sql s3://gbewa-backups/
   ```

2. **Configuration Backup**
   ```bash
   # Backup environment configuration
   kubectl get configmap app-config -o yaml > config-backup.yaml
   ```

3. **Recovery Procedures**
   ```bash
   # Restore from backup
   psql $DATABASE_URL < backup_20250707_120000.sql
   ```

## Troubleshooting

### Common Issues

1. **Build Errors**
   ```bash
   # Clear Next.js cache
   rm -rf .next
   npm run build
   ```

2. **API Connection Issues**
   ```bash
   # Check API endpoint
   curl -X GET https://api.gbewa.com/api/health
   ```

3. **Memory Issues**
   ```bash
   # Increase Node.js memory limit
   NODE_OPTIONS="--max-old-space-size=4096" npm run build
   ```

### Debug Mode

```typescript
// Enable debug logging
if (process.env.NODE_ENV === 'development') {
  console.log('Debug mode enabled');
  window.DEBUG = true;
}
```

### Log Analysis

```bash
# View application logs
docker logs gbewa-restaurant

# Filter error logs
docker logs gbewa-restaurant 2>&1 | grep ERROR

# Real-time log monitoring
docker logs -f gbewa-restaurant
```

## Maintenance

### Regular Tasks

1. **Dependency Updates**
   ```bash
   npm audit
   npm update
   ```

2. **Security Scans**
   ```bash
   npm audit --audit-level high
   ```

3. **Performance Monitoring**
   ```bash
   npm run analyze
   ```

4. **Database Maintenance**
   ```sql
   -- Optimize database
   VACUUM ANALYZE;
   
   -- Check index usage
   SELECT * FROM pg_stat_user_indexes;
   ```

### Scaling Considerations

1. **Horizontal Scaling**
   - Load balancer configuration
   - Multiple application instances
   - Session storage (Redis)

2. **Vertical Scaling**
   - Increase server resources
   - Optimize database queries
   - Implement caching layers

3. **CDN Integration**
   - Static asset delivery
   - Image optimization
   - Global content distribution
```
