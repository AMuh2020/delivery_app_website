"use client";

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  ClipboardList, 
  BarChart3, 
  Settings, 
  Bell,
  User,
  LogOut,
  Menu,
  X,
  Store,
  FolderOpen
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useFirebaseNotifications } from '@/hooks/useFirebaseNotifications';
import RestaurantQueryProvider from '@/components/providers/RestaurantQueryProvider';

interface RestaurantLayoutProps {
  children: React.ReactNode;
}

/**
 * Restaurant Dashboard Layout Component
 * Provides the main layout structure for restaurant management interface
 * Includes sidebar navigation, header, and main content area
 */
export default function RestaurantLayout({ children }: RestaurantLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();
  const { removeToken } = useFirebaseNotifications();

  // Check authentication on mount
  useEffect(() => {
    const token = localStorage.getItem('restaurant_auth_token');
    if (token) {
      setIsAuthenticated(true);
    } else {
      // Redirect to login if not authenticated
      router.push('/restaurant/login');
    }
    setLoading(false);
  }, [router]);

  // Navigation items for sidebar
  const navigationItems = [
    {
      name: 'Dashboard',
      href: '/restaurant',
      icon: LayoutDashboard,
    },
    {
      name: 'Orders',
      href: '/restaurant/orders',
      icon: ShoppingBag,
      badge: 3, // Example: number of pending orders
    },
    {
      name: 'Menu',
      href: '/restaurant/menu',
      icon: ClipboardList,
    },
    {
      name: 'Categories',
      href: '/restaurant/categories',
      icon: FolderOpen,
    },
    {
      name: 'Analytics',
      href: '/restaurant/analytics',
      icon: BarChart3,
    },
    {
      name: 'Settings',
      href: '/restaurant/settings',
      icon: Settings,
    },
  ];

  // Function to check if navigation item is active
  const isNavItemActive = (href: string) => {
    if (href === '/restaurant') {
      // Dashboard is active only on exact match
      return pathname === '/restaurant';
    }
    // Other pages are active if pathname starts with href
    return pathname.startsWith(href);
  };

  // Handle logout
  const handleLogout = async () => {
    try {
      // Remove FCM token from backend
      await removeToken();
    } catch (error) {
      console.error('Error removing FCM token during logout:', error);
    }
    
    // Clear local storage
    localStorage.removeItem('restaurant_auth_token');
    localStorage.removeItem('restaurant_user_data');
    
    // Update state and redirect
    setIsAuthenticated(false);
    router.push('/restaurant/login');
  };

  // Toggle sidebar on mobile
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Show login redirect message if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  return (
    <RestaurantQueryProvider>
      <div className="min-h-screen bg-gray-50">
        {/* Sidebar */}
        <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}>
          <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              {/* Option 1: Use your logo image */}
              <Image 
                src="/images/logo.png" 
                alt="Gbewa Restaurant" 
                width={120}
                height={40}
                className="h-8 w-auto"
                // Fallback to text if image fails
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const textLogo = e.currentTarget.nextElementSibling as HTMLElement;
                  if (textLogo) textLogo.style.display = 'block';
                }}
              />
              {/* Fallback text logo */}
              <div className="text-xl font-bold text-primary" style={{ display: 'none' }}>
                Gbewa
              </div>
              <Badge variant="secondary" className="text-xs">
                Restaurant
              </Badge>
            </div>

            {/* Close button for mobile */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleSidebar}
              className="lg:hidden"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="mt-8 px-4">
            <ul className="space-y-2">
              {navigationItems.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={`flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
                      isNavItemActive(item.href)
                        ? 'bg-primary text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <item.icon className="h-5 w-5" />
                      <span className="font-medium">{item.name}</span>
                    </div>
                    {item.badge && (
                      <Badge variant="secondary" className="text-xs">
                        {item.badge}
                      </Badge>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* User section at bottom */}
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Restaurant Name</p>
                <p className="text-xs text-gray-500">Owner</p>
              </div>
            </div>
            <Button
              variant="ghost"
              onClick={handleLogout}
              className="w-full justify-start text-gray-700 hover:text-red-600"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Main content */}
        <div className="lg:ml-64">
          {/* Header */}
          <header className="bg-white shadow-sm border-b border-gray-200">
            <div className="flex items-center justify-between h-16 px-4">
              {/* Mobile menu button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleSidebar}
                className="lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </Button>

              {/* Page title */}
              <div className="flex items-center space-x-2">
                <Store className="h-5 w-5 text-gray-500" />
                <h1 className="text-lg font-semibold text-gray-900">
                  Restaurant Dashboard
                </h1>
              </div>

              {/* Header actions */}
              <div className="flex items-center space-x-4">
                {/* Notifications */}
                <Button variant="ghost" size="sm" className="relative">
                  <Bell className="h-5 w-5" />
                  {/* Notification badge */}
                  <span className="absolute -top-1 -right-1 h-4 w-4 bg-accent text-white text-xs rounded-full flex items-center justify-center">
                    2
                  </span>
                </Button>

                {/* Restaurant status toggle */}
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Status:</span>
                  <Badge variant="outline" className="text-green-600 border-green-600">
                    ● Open
                  </Badge>
                </div>
              </div>
            </div>
          </header>

          {/* Main content area */}
          <main className="p-6">
            {children}
          </main>
        </div>

        {/* Sidebar overlay for mobile */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={toggleSidebar}
          />
        )}
      </div>
    </RestaurantQueryProvider>
  );
}
