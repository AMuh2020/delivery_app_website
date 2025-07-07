import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format currency utility
export function formatCurrency(amount: number | string, currency: string = 'NGN'): string {
  const numericAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (isNaN(numericAmount)) {
    return 'N/A';
  }
  
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
  }).format(numericAmount);
}

// Format date utility
export function formatDate(dateString: string): string {
  if (!dateString) {
    return 'N/A';
  }
  
  try {
    // Handle ISO strings with microseconds by truncating to milliseconds
    let cleanDateString = dateString;
    if (dateString.includes('.') && dateString.includes('Z')) {
      // Extract the part before the decimal and after
      const [beforeDecimal, afterDecimal] = dateString.split('.');
      // Keep only first 3 digits after decimal (milliseconds) and add Z
      cleanDateString = `${beforeDecimal}.${afterDecimal.slice(0, 3)}Z`;
    }
    
    const date = new Date(cleanDateString);
    
    // Check if date is valid
    if (isNaN(date.getTime())) {
      console.error('Invalid date string:', dateString);
      return 'Invalid Date';
    }
    
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch (error) {
    console.error('Error formatting date:', error, dateString);
    return 'Invalid Date';
  }
}

// Format relative time (e.g., "2 hours ago")
export function formatRelativeTime(dateString: string): string {
  if (!dateString) {
    return 'N/A';
  }
  
  try {
    // Handle ISO strings with microseconds by truncating to milliseconds
    let cleanDateString = dateString;
    if (dateString.includes('.') && dateString.includes('Z')) {
      const [beforeDecimal, afterDecimal] = dateString.split('.');
      cleanDateString = `${beforeDecimal}.${afterDecimal.slice(0, 3)}Z`;
    }
    
    const date = new Date(cleanDateString);
    
    // Check if date is valid
    if (isNaN(date.getTime())) {
      console.error('Invalid date string:', dateString);
      return 'Invalid Date';
    }
    
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
    const diffInHours = Math.floor(diffInMinutes / 60);
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInMinutes < 1) {
      return 'Just now';
    } else if (diffInMinutes < 60) {
      return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`;
    } else if (diffInHours < 24) {
      return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    } else if (diffInDays < 7) {
      return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
    } else {
      return formatDate(dateString);
    }
  } catch (error) {
    console.error('Error formatting relative time:', error, dateString);
    return 'Invalid Date';
  }
}

// Format phone number
export function formatPhoneNumber(phone: string): string {
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '');
  
  // Format Nigerian phone numbers
  if (cleaned.startsWith('234')) {
    return `+${cleaned.substring(0, 3)} ${cleaned.substring(3, 6)} ${cleaned.substring(6, 9)} ${cleaned.substring(9)}`;
  } else if (cleaned.startsWith('0')) {
    return `${cleaned.substring(0, 4)} ${cleaned.substring(4, 7)} ${cleaned.substring(7)}`;
  }
  
  return phone;
}

// Truncate text utility
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

// Generate initials from name
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(word => word.charAt(0).toUpperCase())
    .join('')
    .substring(0, 2);
}

// Authentication and Role utilities
import { RestaurantUser, StaffRole } from '@/types/restaurant';

export function getCurrentUser(): RestaurantUser | null {
  if (typeof window === 'undefined') return null;
  
  const userData = localStorage.getItem('restaurant_user_data');
  if (!userData) return null;
  
  try {
    return JSON.parse(userData);
  } catch {
    return null;
  }
}

export function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('restaurant_auth_token');
}

export function isAuthenticated(): boolean {
  return !!(getAuthToken() && getCurrentUser());
}

export function hasRole(requiredRole: StaffRole): boolean {
  const user = getCurrentUser();
  if (!user) return false;
  
  return user.staff_details.role === requiredRole;
}

export function isManager(): boolean {
  return hasRole(StaffRole.MANAGER);
}

export function isStaff(): boolean {
  return hasRole(StaffRole.STAFF);
}

export function canAccessAnalytics(): boolean {
  return isManager();
}

export function canManageOrders(): boolean {
  const user = getCurrentUser();
  if (!user) return false;
  
  // Both staff and manager can manage orders
  return user.staff_details.role === StaffRole.STAFF || user.staff_details.role === StaffRole.MANAGER;
}

export function clearAuthData(): void {
  if (typeof window === 'undefined') return;
  
  localStorage.removeItem('restaurant_auth_token');
  localStorage.removeItem('restaurant_user_data');
}
