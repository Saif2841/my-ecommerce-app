// src/components/AuthButton.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from './ui/button';
import Link from 'next/link';

export default function AuthButton() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // useEffect runs on the client after the component mounts.
  // This is where we can safely access localStorage.
  useEffect(() => {
    const loggedInStatus = localStorage.getItem('isLoggedIn');
    if (loggedInStatus === 'true') {
      setIsLoggedIn(true);
    }
  }, []);

  const handleSignOut = () => {
    // Clear our login flags from localStorage
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    // Update the state and redirect
    setIsLoggedIn(false);
    router.push('/login');
  };

  if (isLoggedIn) {
    return (
      <div className="flex items-center gap-4">
        {/* We don't have the user's name anymore, but we can add it later if needed */}
        <Button variant="outline" onClick={handleSignOut}>
          Sign Out
        </Button>
      </div>
    );
  }

  return (
    <Link href="/login">
      <Button>Sign In</Button>
    </Link>
  );
}
