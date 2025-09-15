"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import Image from 'next/image';
import Link from 'next/link';
import { Eye, EyeOff, Store, Mail, Lock, AlertCircle, Bell, BellOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { authAPI } from '@/lib/api';
import { LoginCredentials } from '@/types/restaurant';
import { requestPermissionAndGetToken } from '@/lib/firebase';

/**
 * Restaurant Login Component
 * Handles authentication for restaurant users
 */
export default function RestaurantLogin() {
  const [formData, setFormData] = useState<LoginCredentials>({
    email: '',
    password: '',
    user_type: 'restaurant_staff',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [fcmToken, setFcmToken] = useState<string | null>(null);
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default');
  
  const router = useRouter();

  // Initialize FCM token on component mount
  useEffect(() => {
    const initializeFCM = async () => {
      try {
        // Check current permission state
        setNotificationPermission(Notification.permission);
        
        // Only try to get token if permission is already granted
        if (Notification.permission === 'granted') {
          const token = await requestPermissionAndGetToken();
          setFcmToken(token);
        }
      } catch (error) {
        console.error('Error initializing FCM:', error);
      }
    };

    initializeFCM();
  }, []);

  // Monitor permission changes
  useEffect(() => {
    const checkPermissionStatus = () => {
      setNotificationPermission(Notification.permission);
    };

    // Check permission status periodically
    const interval = setInterval(checkPermissionStatus, 1000);

    // Clean up interval on unmount
    return () => clearInterval(interval);
  }, []);

  // Detect device type
  const getDeviceType = (): 'mobile' | 'desktop' | 'tablet' => {
    if (typeof window === 'undefined') return 'desktop';
    
    const width = window.innerWidth;
    if (width <= 768) return 'mobile';
    if (width <= 1024) return 'tablet';
    return 'desktop';
  };

  // Request notification permission
  const requestNotificationPermission = async () => {
    try {
      const token = await requestPermissionAndGetToken();
      setFcmToken(token);
      // Update permission state after requesting
      setNotificationPermission(Notification.permission);
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      // Still update permission state even if token generation fails
      setNotificationPermission(Notification.permission);
    }
  };

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: (credentials: LoginCredentials & { fcm_token?: string; device_info?: object }) => 
      authAPI.login(credentials),
    onSuccess: (data) => {
      console.log('Login successful:', data);
      try {
        // Store token and user data in localStorage
        localStorage.setItem('restaurant_auth_token', data.auth_token);
        localStorage.setItem('restaurant_user_data', JSON.stringify({
          id: data.user_id,
          email: data.email,
          first_name: data.first_name,
          last_name: data.last_name,
          username: data.username,
          phone_number: data.phone_number,
          user_type: data.user_type,
          staff_details: data.staff_details,
        }));
        console.log('Login successful, credentials stored in localStorage');
        
        // Log FCM token association
        if (fcmToken) {
          console.log('FCM token associated with user:', fcmToken);
        }
        
        // Clear any errors
        setErrors({});
        
        // Redirect to dashboard
        router.push('/restaurant');
      } catch (error) {
        console.error('Error storing token:', error);
        setErrors({
          general: 'Login successful but failed to store credentials. Please try again.',
        });
      }
    },
    onError: (error: unknown) => {
      console.error('Login error:', error);
      
      // Handle different types of errors
      const err = error as { 
        response?: { 
          status?: number;
          data?: { errors?: Record<string, string>; message?: string } 
        }; 
        message?: string 
      };
      
      // Check for 401 status code (incorrect password/unauthorized)
      if (err?.response?.status === 401) {
        setErrors({
          password: 'Incorrect password. Please check your password and try again.',
        });
        return;
      }
      
      if (err?.response?.data?.errors) {
        setErrors(err.response.data.errors);
      } else if (err?.response?.data?.message) {
        setErrors({
          general: err.response.data.message,
        });
      } else if (err?.message) {
        setErrors({
          general: err.message,
        });
      } else {
        setErrors({
          general: 'Login failed. Please check your credentials and try again.',
        });
      }
    },
  });

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    const newErrors: Record<string, string> = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    // Prepare login data with FCM token
    const loginData = {
      ...formData,
      fcm_token: fcmToken || undefined,
      device_info: fcmToken ? {
        userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : '',
        platform: typeof window !== 'undefined' ? window.navigator.platform : '',
        deviceType: getDeviceType(),
      } : undefined,
    };
    
    // Submit login
    loginMutation.mutate(loginData);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          {/* 
            Replace with your official logo
            Place your logo file in: public/images/logo.png
          */}
          <Image 
            src="/images/GbeWa.png" 
            alt="Gbewa Restaurant" 
            width={150}
            height={50}
            className="h-12 w-auto mx-auto mb-4"
            // Fallback to text if image fails
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              const textLogo = e.currentTarget.nextElementSibling as HTMLElement;
              if (textLogo) textLogo.style.display = 'block';
            }}
          />
          {/* Fallback text logo */}
          <div className="text-3xl font-bold text-primary mb-4" style={{ display: 'none' }}>
            Gbewa
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Restaurant Portal
          </h1>
          <p className="text-gray-600">
            Sign in to manage your restaurant
          </p>
        </div>

        {/* Login Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Store className="h-5 w-5" />
              <span>Sign In</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Notification Permission Status */}
            <div className="mb-6 p-3 bg-gray-50 rounded-lg border">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {notificationPermission === 'granted' ? (
                    <Bell className="h-4 w-4 text-green-600" />
                  ) : (
                    <BellOff className="h-4 w-4 text-gray-400" />
                  )}
                  <span className="text-sm font-medium">
                    {notificationPermission === 'granted' ? 'Notifications enabled' : 'Notifications disabled'}
                  </span>
                </div>
                {notificationPermission !== 'granted' && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={requestNotificationPermission}
                    disabled={loginMutation.isPending}
                  >
                    Enable
                  </Button>
                )}
              </div>
              {notificationPermission === 'granted' && fcmToken && (
                <p className="text-xs text-gray-600 mt-1">
                  You&pos;ll receive real-time notifications for new orders and updates
                </p>
              )}
              {notificationPermission === 'denied' && (
                <p className="text-xs text-orange-600 mt-1">
                  Notifications are blocked. Enable them in your browser settings to receive order alerts.
                </p>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* General Error */}
              {errors.general && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center space-x-2">
                  <AlertCircle className="h-5 w-5 text-red-500" />
                  <span className="text-red-700">{errors.general}</span>
                </div>
              )}

              {/* Email Field */}
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`block w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary ${
                      errors.email ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Enter your email"
                    disabled={loginMutation.isPending}
                  />
                </div>
                {errors.email && (
                  <p className="text-sm text-red-600">{errors.email}</p>
                )}
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleInputChange}
                    className={`block w-full pl-10 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary ${
                      errors.password ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Enter your password"
                    disabled={loginMutation.isPending}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    disabled={loginMutation.isPending}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5 text-gray-400" />
                    ) : (
                      <Eye className="h-5 w-5 text-gray-400" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-sm text-red-600">{errors.password}</p>
                )}
              </div>

              {/* Remember Me and Forgot Password */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                    Remember me
                  </label>
                </div>
                <Link
                  href="/restaurant/forgot-password"
                  className="text-sm text-primary hover:text-primary/80"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full"
                disabled={loginMutation.isPending}
              >
                {loginMutation.isPending ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Signing in...</span>
                  </div>
                ) : (
                  'Sign In'
                )}
              </Button>
            </form>

            {/* Sign Up Link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Don&apos;t have an account?{' '}
                <Link
                  href="/restaurant/register"
                  className="text-primary hover:text-primary/80 font-medium"
                >
                  Register your restaurant
                </Link>
              </p>
            </div>

            {/* Back to Main Site */}
            <div className="mt-4 text-center">
              <Link
                href="/"
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                ← Back to main site
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
