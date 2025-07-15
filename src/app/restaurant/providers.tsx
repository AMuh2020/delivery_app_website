'use client'; // This component must be a Client Component

import { useEffect } from 'react';
import api from '@/lib/api'; // Your configured Axios instance

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const fetchCsrfToken = async () => {
      try {
        await api.get('/get-csrf-token/'); // Your Django endpoint
        console.log('CSRF cookie should be set now from Provider.');
      } catch (error) {
        console.error('Error fetching CSRF token in Provider:', error);
      }
    };
    fetchCsrfToken();
  }, []);

  return <>{children}</>;
}