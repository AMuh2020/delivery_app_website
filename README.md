# Gbewa - Food Delivery App Restaurant Management System

A comprehensive restaurant management system built with Next.js for the Gbewa food delivery platform. "Gbewa" means "bring it here" in Yoruba, perfectly capturing the essence of the service.

## 🚀 Features

### Landing Page
- **Modern Design**: Clean, professional design following delivery app conventions
- **Responsive Layout**: Mobile-first approach with responsive design across all devices
- **Brand Colors**: Custom color scheme with primary blue (#1565c0) and accent orange (#de3802)
- **Interactive Elements**: Smooth scrolling, hover effects, and animated restaurant logos
- **App Store Ready**: Placeholder sections for official Apple App Store and Google Play badges

### Restaurant Dashboard & Management System
- **Complete Restaurant Management**: Menu management, order tracking, analytics, and settings
- **Role-Based Access Control**: Staff and Manager roles with different permissions
- **Real-time Order Management**: Live order updates with status tracking
- **Advanced Order Features**: Support for menu customizations, options, and pricing
- **Analytics Dashboard**: Revenue tracking, order statistics, and performance metrics
- **Real-time Data**: Built with React Query for efficient data fetching and caching
- **Type Safety**: Full TypeScript implementation with comprehensive type definitions
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS
- **Authentication**: Token-based authentication with Django REST Framework integration

## 🛠️ Technology Stack

### Core Technologies
- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS for utility-first styling
- **UI Components**: shadcn/ui for consistent component library
- **Icons**: Lucide React for modern, customizable icons

### Restaurant Dashboard
- **Data Management**: React Query (TanStack Query) for server state management
- **HTTP Client**: Axios for API communication
- **Authentication**: Token-based auth with Django REST Framework
- **Real-time Features**: Socket.IO client for live updates (configured)
- **Push Notifications**: Firebase Cloud Messaging (configured)
- **Date Handling**: date-fns for date formatting and manipulation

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

## 📚 Documentation

### React Query Implementation
This project uses React Query for efficient server state management. Comprehensive documentation is available:

- **[React Query Guide](./REACT_QUERY_GUIDE.md)** - Complete setup and configuration guide
- **[React Query Examples](./REACT_QUERY_EXAMPLES.md)** - Real code examples from the project
- **[React Query Cheat Sheet](./REACT_QUERY_CHEAT_SHEET.md)** - Quick reference for common patterns
- **[React Query Troubleshooting](./REACT_QUERY_TROUBLESHOOTING.md)** - Solutions for common issues
- **[Restaurant System Guide](./RESTAURANT_SYSTEM_GUIDE.md)** - Complete restaurant dashboard documentation
- **[Implementation Summary](./IMPLEMENTATION_SUMMARY.md)** - Technical implementation overview

### Quick React Query Overview

React Query is used throughout the restaurant dashboard for:

1. **Data Fetching**: Automatic loading states and error handling
2. **Caching**: Intelligent caching with automatic cache invalidation
3. **Background Updates**: Automatic refetching on window focus
4. **Optimistic Updates**: Immediate UI updates with rollback on failure
5. **Mutation Handling**: Create, update, and delete operations with proper error handling

**Key Benefits:**
- **Performance**: Reduces unnecessary API calls through intelligent caching
- **User Experience**: Instant loading of cached data with background updates
- **Developer Experience**: Simplified data fetching with built-in loading and error states
- **Reliability**: Automatic retries and error recovery

### Configuration Highlights

```typescript
// Query Client Configuration
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,     // 5 minutes
      gcTime: 1000 * 60 * 10,       // 10 minutes
      retry: 3,                     // Retry failed requests
      refetchOnWindowFocus: true,   // Refetch when tab becomes active
    },
  },
});
```

**Example Usage:**
```typescript
// Fetch menu items with automatic caching
const { data: menuItems, isLoading, error } = useQuery({
  queryKey: ["menu-items"],
  queryFn: menuAPI.getMenuItems,
});

// Create menu item with optimistic updates
const createItemMutation = useMutation({
  mutationFn: menuAPI.createMenuItem,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["menu-items"] });
  },
});
```

## 🎨 Design System

### Colors
- **Primary**: #1565c0 (Blue) - Used for main brand elements
- **Accent**: #de3802 (Orange/Red) - Used for highlights and CTAs
- **Background**: Dynamic based on light/dark mode
- **Text**: Semantic color tokens for consistent contrast

### Typography
- **Headings**: Bold, large text for impact
- **Body**: Readable, accessible font sizes
- **Responsive**: Scales appropriately on all devices

### Components
- **Cards**: Consistent elevation and spacing
- **Buttons**: Primary and secondary variants
- **Badges**: For status indicators and tags
- **Navigation**: Fixed header with smooth scrolling

## 📱 Sections Overview

### 1. Navbar
- Fixed navigation with brand logo
- Responsive mobile menu
- Call-to-action buttons
- Smooth scroll navigation

### 2. Hero Section
- Eye-catching headline with brand colors
- App store download placeholders
- Phone mockup showcasing app interface
- Key feature highlights

### 3. Features Section
- 8 key features with icons
- Statistics showcase
- Responsive grid layout
- Hover effects for interactivity

### 4. Restaurant Logos
- Scrolling animation of partner restaurants
- Dual-direction scrolling for visual interest
- Sample restaurant cards with ratings
- Fully customizable restaurant list

### 5. About Section
- Brand story and mission
- Feature cards highlighting values
- Download call-to-action
- Available cities showcase

### 6. Footer
- Company information and social links
- Quick navigation links
- Support and legal links
- Contact information
- App store badges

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
   cd delivery_app_website2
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

## 🚀 Deployment

This project is optimized for deployment on Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=<your-repo-url>)

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ by the Gbewa Team
