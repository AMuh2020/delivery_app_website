# Gbewa - Food Delivery Platform & Restaurant Management System

A comprehensive food delivery platform with an advanced restaurant management dashboard built with Next.js. "Gbewa" means "bring it here" in Yoruba, perfectly capturing the essence of our service that connects customers with their favorite restaurants.

## 🌟 Overview

Gbewa is a complete food delivery ecosystem featuring:
- **Customer Landing Page**: Mode## 🚀 Getting Started

### For Developers

1. **Clone and Setup**:
   ```bash
   git clone <repository-url>
   cd delivery_app_website
   npm install
   ```

2. **Environment Configuration**:
   ```bash
   # Create .env.local file
   NEXT_PUBLIC_API_URL=your_api_endpoint
   NEXT_PUBLIC_FIREBASE_CONFIG=your_firebase_config
   ```

3. **Development Server**:
   ```bash
   npm run dev
   # Open http://localhost:3000
   ```

4. **Build for Production**:
   ```bash
   npm run build
   npm start
   ```

### For Restaurant Partners

New to Gbewa? Follow these steps:

1. **Account Setup**
   - Receive credentials from the Gbewa team
   - Access your restaurant dashboard
   - Complete your restaurant profile

2. **Initial Configuration**
   - Upload restaurant logo and banner images
   - Set operating hours and delivery details
   - Configure notification preferences

3. **Menu Setup**
   - Create menu categories
   - Add your menu items with descriptions and prices
   - Set up item options and choices for customization

4. **Go Live**
   - Mark your restaurant as "Active"
   - Start receiving and processing orders
   - Monitor analytics and optimize performance

📖 **Complete guide**: See [Restaurant User Guide](./RESTAURANT_USER_GUIDE.md) for detailed instructions.

### For Administrators

System administration and restaurant onboarding:

1. **Restaurant Onboarding**
   - Create restaurant accounts and staff users
   - Set up address information and coordinates
   - Configure cuisine options and categories

2. **Platform Management**
   - Monitor system performance and uptime
   - Manage global settings and configurations
   - Handle support requests and technical issues

3. **Business Operations**
   - Track platform metrics and growth
   - Coordinate with restaurant partners
   - Manage promotional campaigns and featureste showcasing the platform
- **Restaurant Dashboard**: Comprehensive management system for restaurant partners
- **Real-time Operations**: Live order tracking, notifications, and updates
- **Multi-cuisine Support**: Dynamic cuisine selection with admin-managed options

## 🚀 Features

### Public Landing Page
- **Modern Design**: Clean, professional design following delivery app conventions
- **Responsive Layout**: Mobile-first approach optimized for all devices
- **Brand Identity**: Custom color scheme with primary blue (#1565c0) and accent orange (#de3802)
- **Interactive Elements**: Smooth animations, scrolling restaurant logos, and engaging CTAs
- **Partnership Showcase**: Featured restaurant partners and service areas

### Restaurant Management Dashboard
- **Complete Restaurant Control**: Full-featured dashboard for restaurant operations
- **Menu Management**: Create, edit, and organize menu items with categories, options, and pricing
- **Real-time Order Processing**: Live order notifications and status management
- **Advanced Customization**: Menu item options, choices, and pricing variations
- **Analytics & Insights**: Revenue tracking, order statistics, and performance metrics
- **Profile Management**: Restaurant settings, cuisine selection, and operational hours
- **Address Management**: Location settings with coordinate support
- **File Management**: Logo and banner image uploads
- **Staff Management**: Role-based access control for staff and managers
- **Push Notifications**: Firebase Cloud Messaging integration for instant alerts

### Technical Excellence
- **Type Safety**: Full TypeScript implementation with comprehensive type definitions
- **Modern Architecture**: Next.js 14+ with App Router and server components
- **Real-time Data**: React Query for efficient data fetching, caching, and synchronization
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Component Library**: shadcn/ui for consistent, accessible UI components
- **API Integration**: RESTful API communication with Django backend
- **Authentication**: Secure token-based authentication system
- **Error Handling**: Comprehensive error boundaries and user feedback

## 🛠️ Technology Stack

### Core Technologies
- **Framework**: Next.js 14+ with App Router and React Server Components
- **Language**: TypeScript for complete type safety and developer experience
- **Styling**: Tailwind CSS for utility-first, responsive design
- **UI Components**: shadcn/ui for consistent, accessible component library
- **Icons**: Lucide React for modern, customizable icons
- **Deployment**: Optimized for Vercel with automatic deployments

### Restaurant Dashboard Stack
- **State Management**: React Query (TanStack Query) v5 for server state management
- **HTTP Client**: Axios with comprehensive interceptors and error handling
- **Authentication**: JWT token-based authentication with Django REST Framework
- **Real-time Updates**: Socket.IO client for live order notifications (configured)
- **Push Notifications**: Firebase Cloud Messaging for mobile and web notifications
- **Date Handling**: date-fns for consistent date formatting and manipulation
- **Form Handling**: Native React state with comprehensive validation
- **File Uploads**: Multipart form data handling for images and documents

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css                    # Global styles and color variables
│   ├── layout.tsx                     # Root layout component
│   ├── page.tsx                       # Main homepage
│   └── restaurant/                    # Restaurant dashboard
│       ├── layout.tsx                 # Dashboard layout with navigation
│       ├── page.tsx                   # Dashboard overview
│       ├── login/page.tsx             # Authentication page
│       ├── register/page.tsx          # Registration page
│       ├── forgot-password/page.tsx   # Password reset page
│       ├── menu/page.tsx              # Menu management
│       ├── orders/page.tsx            # Order management
│       ├── analytics/page.tsx         # Analytics dashboard
│       └── settings/page.tsx          # Restaurant settings
├── components/
│   ├── providers/
│   │   └── RestaurantQueryProvider.tsx # React Query configuration
│   ├── restaurant/
│   │   ├── RestaurantDashboard.tsx    # Main dashboard component
│   │   ├── RestaurantLayout.tsx       # Dashboard layout
│   │   ├── auth/
│   │   │   └── RestaurantLogin.tsx    # Login component
│   │   ├── menu/
│   │   │   └── MenuManagement.tsx     # Menu management
│   │   ├── orders/
│   │   │   └── OrderManagement.tsx    # Order management
│   │   ├── analytics/
│   │   │   └── Analytics.tsx          # Analytics dashboard
│   │   └── settings/
│   │       └── Settings.tsx           # Restaurant settings
│   ├── sections/
│   │   ├── HeroSection.tsx            # Landing page hero
│   │   ├── FeaturesSection.tsx        # Features showcase
│   │   ├── AboutSection.tsx           # About section
│   │   ├── RestaurantLogos.tsx        # Restaurant logos scroll
│   │   ├── Navbar.tsx                 # Navigation bar
│   │   └── Footer.tsx                 # Footer
│   └── ui/                            # shadcn/ui components
├── lib/
│   ├── api.ts                         # API client and endpoints
│   └── utils.ts                       # Utility functions
└── types/
    └── restaurant.ts                  # TypeScript type definitions
```
│       ├── orders/page.tsx            # Order management
│       ├── analytics/page.tsx         # Analytics dashboard
│       └── settings/page.tsx          # Restaurant settings
├── components/
│   ├── ui/                           # shadcn/ui components
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   └── card.tsx
│   ├── sections/                     # Landing page sections
│   │   ├── Navbar.tsx                # Navigation header
│   │   ├── HeroSection.tsx           # Hero section with CTA
│   │   ├── FeaturesSection.tsx       # Features showcase
│   │   ├── RestaurantLogos.tsx       # Scrolling restaurant logos
│   │   ├── AboutSection.tsx          # About and download section
│   │   └── Footer.tsx                # Footer with links and contact
│   ├── restaurant/                   # Restaurant dashboard components
│   │   ├── RestaurantLayout.tsx      # Dashboard layout
│   │   ├── RestaurantDashboard.tsx   # Dashboard overview
│   │   ├── auth/                     # Authentication components
│   │   ├── menu/                     # Menu management
│   │   ├── orders/                   # Order management
│   │   ├── analytics/                # Analytics components
│   │   └── settings/                 # Settings components
│   └── providers/                    # React Query providers
│       └── RestaurantQueryProvider.tsx
├── lib/
│   ├── utils.ts                      # Utility functions
│   └── api.ts                        # API service layer
└── types/
    └── restaurant.ts                 # TypeScript type definitions
```

## 📚 Documentation & Guides

### For Developers
- **[React Query Guide](./REACT_QUERY_GUIDE.md)** - Complete setup and configuration guide
- **[React Query Examples](./REACT_QUERY_EXAMPLES.md)** - Real code examples from the project
- **[React Query Cheat Sheet](./REACT_QUERY_CHEAT_SHEET.md)** - Quick reference for common patterns
- **[React Query Troubleshooting](./REACT_QUERY_TROUBLESHOOTING.md)** - Solutions for common issues
- **[Restaurant System Guide](./RESTAURANT_SYSTEM_GUIDE.md)** - Complete restaurant dashboard documentation
- **[Implementation Summary](./IMPLEMENTATION_SUMMARY.md)** - Technical implementation overview

### For Restaurant Partners
- **[Restaurant User Guide](./RESTAURANT_USER_GUIDE.md)** - Complete guide for restaurant staff and managers
- **[Getting Started](./RESTAURANT_USER_GUIDE.md#getting-started)** - Quick setup and first steps
- **[Menu Management](./RESTAURANT_USER_GUIDE.md#menu-management)** - How to manage your menu effectively
- **[Order Processing](./RESTAURANT_USER_GUIDE.md#order-management)** - Handle orders efficiently
- **[Analytics Dashboard](./RESTAURANT_USER_GUIDE.md#analytics)** - Understanding your performance metrics

### Quick React Query Overview

React Query powers the restaurant dashboard's data management:

1. **Intelligent Caching**: Reduces API calls and improves performance
2. **Real-time Updates**: Automatic background synchronization
3. **Optimistic Updates**: Instant UI feedback with rollback capability
4. **Error Recovery**: Automatic retries and comprehensive error handling
5. **Loading States**: Built-in loading and error state management

**Key Implementation Highlights:**
```typescript
// Optimized query configuration
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,     // 5 minutes fresh data
      gcTime: 1000 * 60 * 10,       // 10 minutes cache retention
      retry: 3,                     // Automatic retry failed requests
      refetchOnWindowFocus: true,   // Sync when user returns
    },
  },
});

// Example: Real-time menu management
const { data: menuItems, isLoading } = useQuery({
  queryKey: ["menu-items"],
  queryFn: menuAPI.getMenuData,
});

// Example: Optimistic order updates
const updateOrderMutation = useMutation({
  mutationFn: ordersAPI.updateOrderStatus,
  onMutate: async (newStatus) => {
    // Optimistically update UI
    await queryClient.cancelQueries({ queryKey: ["orders"] });
    const previousOrders = queryClient.getQueryData(["orders"]);
    queryClient.setQueryData(["orders"], old => updateOrderInList(old, newStatus));
    return { previousOrders };
  },
  onError: (err, newStatus, context) => {
    // Rollback on error
    queryClient.setQueryData(["orders"], context.previousOrders);
  },
  onSettled: () => {
    // Refetch to ensure consistency
    queryClient.invalidateQueries({ queryKey: ["orders"] });
  },
});
```

## 🎨 Design System & Brand Identity

### Color Palette
- **Primary Blue**: `#1565c0` - Main brand color for headers, buttons, and key elements
- **Accent Orange**: `#de3802` - Call-to-action buttons and highlights
- **Neutral Grays**: Semantic color tokens for backgrounds and text
- **Success Green**: Order confirmations and positive states
- **Warning Amber**: Alerts and pending states
- **Error Red**: Error states and critical notifications

### Typography Hierarchy
- **Brand Headers**: Bold, large text for maximum impact
- **Section Headings**: Clear hierarchy with proper contrast
- **Body Text**: Optimized for readability across all devices
- **UI Labels**: Consistent sizing for form elements and navigation

### Component Design Language
- **Cards**: Consistent elevation, border radius, and spacing
- **Buttons**: Primary, secondary, and ghost variants with hover states
- **Forms**: Clean inputs with proper validation feedback
- **Navigation**: Intuitive iconography with clear active states
- **Badges**: Status indicators with semantic color coding

### Responsive Breakpoints
- **Mobile**: 320px - 768px (mobile-first approach)
- **Tablet**: 768px - 1024px (optimized for restaurant staff)
- **Desktop**: 1024px+ (full dashboard experience)

## 📱 User Experience Features

### Customer-Facing Landing Page

#### 1. Hero Section
- **Compelling Value Proposition**: Clear messaging about delivery speed and quality
- **Visual Hierarchy**: Eye-catching headlines with supporting imagery
- **Call-to-Action**: Prominent app download buttons (ready for app store badges)
- **Trust Indicators**: Featured restaurants and customer testimonials

#### 2. Features Showcase
- **Service Highlights**: 8 key features with intuitive icons
- **Social Proof**: Customer statistics and satisfaction metrics
- **Interactive Elements**: Hover effects and smooth animations
- **Mobile Optimization**: Touch-friendly design for mobile users

#### 3. Restaurant Partners Display
- **Dynamic Animation**: Dual-direction scrolling restaurant logos
- **Partner Showcase**: Featured restaurants with ratings and cuisine types
- **Trust Building**: Recognizable local restaurant brands
- **Expandable Content**: Easy to add new restaurant partners

#### 4. Service Areas & Information
- **Geographic Coverage**: Cities and areas served
- **Contact Information**: Multiple ways to reach support
- **Social Media Integration**: Links to social platforms
- **Legal Compliance**: Terms, privacy, and regulatory information

### Restaurant Dashboard Experience

#### Navigation & Layout
- **Sidebar Navigation**: Always-accessible menu with clear icons
- **Breadcrumbs**: Clear path indication for deep features
- **Responsive Design**: Seamless experience across devices
- **Quick Actions**: Common tasks readily available

#### Real-time Features
- **Live Notifications**: Instant order alerts with sound and visual cues
- **Status Updates**: Real-time order progression tracking
- **Automatic Refresh**: Background data synchronization
- **Offline Handling**: Graceful degradation when connection is lost

#### Data Visualization
- **Analytics Charts**: Revenue trends and performance metrics
- **Order Statistics**: Visual representation of order data
- **Interactive Dashboards**: Drill-down capabilities for detailed insights
- **Export Functionality**: Data export for external analysis

## 🔧 Customization Guide

### Changing Colors
Update the color values in `src/app/globals.css`:
```css
:root {
  --primary: oklch(0.42 0.15 253.7);    /* #1565c0 */
  --accent: oklch(0.53 0.18 35.7);      /* #de3802 */
}
```

### Adding App Store Badges
Replace the placeholder divs in the following files:
1. `HeroSection.tsx` - Lines 45-65
2. `AboutSection.tsx` - Lines 108-130
3. `Footer.tsx` - Lines 100-120

**Official Badge Sources:**
- Apple App Store: https://developer.apple.com/app-store/marketing/guidelines/
- Google Play: https://play.google.com/intl/en_us/badges/

### Modifying Restaurant List
Update the `restaurants` array in `RestaurantLogos.tsx`:
```typescript
const restaurants = [
  { name: "Your Restaurant", cuisine: "Cuisine Type", rating: 4.8 },
  // Add more restaurants...
];
```

### Updating Contact Information
Modify the contact details in `Footer.tsx`:
```typescript
// Phone number
<p>+234 123 456 7890</p>

// Email address
<p>hello@gbewa.com</p>

// Address
<p>123 Food Street</p>
<p>Lagos, Nigeria</p>
```

### Adding New Sections
1. Create a new component in `src/components/sections/`
2. Import and add to `src/app/page.tsx`
3. Add navigation link to `Navbar.tsx`

## � Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Start production server:**
   ```bash
   npm start
   ```

## 📝 Development Notes

### Comments
The codebase includes extensive comments explaining:
- Component structure and purpose
- Styling decisions and customization points
- Brand color usage
- Responsive design considerations
- Areas that need official app store badges

### Best Practices
- Components are modular and reusable
- TypeScript ensures type safety
- Responsive design patterns throughout
- Semantic HTML for accessibility
- Consistent naming conventions

## 🎯 TODO / Next Steps

1. **Replace placeholder app store badges** with official ones
2. **Add actual restaurant logos** and images
3. **Connect to backend API** for dynamic content
4. **Add contact form** functionality
5. **Implement analytics** tracking
6. **Add SEO optimization** (meta tags, structured data)
7. **Performance optimization** (image optimization, lazy loading)

## 📞 Support

For questions or customization help, refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Lucide React Icons](https://lucide.dev/)
- [React Query Documentation](https://tanstack.com/query/latest)

### Project Documentation
- [React Query Guide](./REACT_QUERY_GUIDE.md) - How React Query is used in this project
- [React Query Examples](./REACT_QUERY_EXAMPLES.md) - Real code examples
- [React Query Cheat Sheet](./REACT_QUERY_CHEAT_SHEET.md) - Quick reference guide
- [React Query Troubleshooting](./REACT_QUERY_TROUBLESHOOTING.md) - Common issues and solutions
- [Restaurant System Guide](./RESTAURANT_SYSTEM_GUIDE.md) - Complete dashboard documentation
- [Logo Placement Guide](./LOGO_PLACEMENT_GUIDE.md) - Asset placement instructions

---

**Made with ❤️ for food delivery excellence**
- **Icons**: Lucide React
- **Font**: Geist Sans & Mono

## 🎨 Design System

- **Primary Color**: #1565c0 (Blue)
- **Accent Color**: #de3802 (Orange/Red)
- **Typography**: Geist Sans font family
- **Components**: Built with shadcn/ui for consistency

## 📱 Sections

1. **Hero Section**: Eye-catching hero with app download links
2. **Features Section**: Highlighting key app features and benefits
3. **Restaurant Partners**: Animated scrolling logos of partner restaurants
4. **About Section**: Company story and mission
5. **Footer**: Contact info, links, and additional app downloads

## 🚀 Getting Started

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd delivery_app_website
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Key Features

- **Lightning Fast Delivery**: 30-minute delivery guarantee
- **Real-time Tracking**: Track orders from kitchen to doorstep
- **Secure Payments**: Multiple payment options with bank-level security
- **24/7 Support**: Round-the-clock customer service
- **Quality Assurance**: Verified restaurants and quality checks

## 🌟 Brand Identity

**Gbewa** represents the convenience and speed of modern food delivery, with a name that directly translates to "bring it here" in Yoruba, capturing the essence of the service in local language.

## 🚀 Deployment & Production

### Vercel Deployment (Recommended)

This project is optimized for Vercel with automatic deployments:

```bash
# Deploy to Vercel
vercel --prod

# Or use the deploy button
```

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/AMuh2020/delivery_app_website)

### Environment Variables

Configure these environment variables for production:

```bash
# API Configuration
NEXT_PUBLIC_API_URL=https://your-api-domain.com/api

# Firebase Configuration (for notifications)
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Analytics (optional)
NEXT_PUBLIC_GA_TRACKING_ID=your_google_analytics_id
```

### Performance Optimizations

- **Image Optimization**: Automatic WebP conversion and responsive images
- **Code Splitting**: Route-based code splitting with Next.js
- **Caching Strategy**: Aggressive caching for static assets
- **Bundle Analysis**: Use `npm run analyze` to inspect bundle size

### Monitoring & Analytics

- **Error Tracking**: Integrated error boundary components
- **Performance Monitoring**: Core Web Vitals tracking
- **User Analytics**: Restaurant dashboard usage insights
- **API Monitoring**: Response time and error rate tracking

## 📊 Project Status & Roadmap

### Current Version: 2.0.0

#### ✅ Completed Features
- [x] Responsive landing page with modern design
- [x] Complete restaurant dashboard with all management features
- [x] Real-time order management with notifications
- [x] Comprehensive menu management system
- [x] Analytics dashboard with performance metrics
- [x] File upload system for restaurant assets
- [x] Role-based authentication and access control
- [x] Dynamic cuisine selection system
- [x] Address management with coordinate support

#### 🚧 In Progress
- [ ] Mobile app integration APIs
- [ ] Advanced analytics with predictive insights
- [ ] Multi-language support (English, Yoruba, Hausa)
- [ ] Advanced notification customization

#### 🎯 Upcoming Features
- [ ] Customer mobile application
- [ ] Delivery driver tracking system
- [ ] Advanced inventory management
- [ ] Marketing automation tools
- [ ] API rate limiting and advanced security
- [ ] White-label solution for other markets

## � Support & Community

### For Restaurant Partners

#### Getting Help
- **📧 Email Support**: amalworks2024@gmail.com
- **📚 User Guide**: [Complete Restaurant Guide](./RESTAURANT_USER_GUIDE.md)
- **⏰ Support Hours**: Monday-Friday, 9 AM - 6 PM WAT
- **🚨 Emergency Support**: 24/7 for critical issues

#### Common Support Topics
- Account setup and login issues
- Menu management questions
- Order processing guidance
- Payment and commission inquiries
- Technical troubleshooting

### For Developers

#### Technical Resources
- **[Development Guide](./REACT_QUERY_GUIDE.md)** - Technical implementation details
- **[API Documentation](./RESTAURANT_SYSTEM_GUIDE.md)** - Complete API reference
- **[Component Library](https://ui.shadcn.com/)** - shadcn/ui documentation
- **[Framework Docs](https://nextjs.org/docs)** - Next.js documentation

#### Contributing
Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes with proper tests
4. Submit a pull request with detailed description

### Business Inquiries

#### Partnership Opportunities
- Restaurant onboarding and partnerships
- Marketing collaboration
- Technology integration
- Regional expansion opportunities

#### Contact Information
- **Business Development**: amalworks2024@gmail.com
- **Technical Partnership**: amalworks2024@gmail.com
- **Media Inquiries**: amalworks2024@gmail.com

## 📄 Legal & Compliance

### Licensing
This project is licensed under the MIT License - see the LICENSE file for details.

### Privacy & Security
- **Data Protection**: GDPR and local privacy law compliance
- **Security Measures**: Industry-standard encryption and security practices
- **User Privacy**: Transparent data handling and user consent management

### Terms of Service
- Restaurant partner agreements and terms
- Platform usage policies
- Service level agreements (SLAs)

---

## 🌟 Acknowledgments

### Built With Love By
**The Gbewa Team** - Bringing Nigerian cuisine to every doorstep

### Technology Partners
- **Next.js** - React framework for production
- **Vercel** - Deployment and hosting platform
- **TanStack Query** - Powerful data synchronization
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful component library

### Special Thanks
- Nigerian restaurant partners who trusted us from day one
- Early adopters and beta testers
- Open source community contributors
- Local food delivery ecosystem supporters

---

**"Gbewa" - Bringing it here, bringing us together** 🇳🇬

*Made with ❤️ for food lovers across Nigeria and beyond*

---

*Last Updated: January 2025*
*Documentation Version: 2.0*
