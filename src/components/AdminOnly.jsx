import React from 'react';
import { LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/AuthContext';

/**
 * Shows its children to signed-in admins only. This hides the page, not the
 * data: anything it displays also needs an admin read rule on its entity.
 */
export default function AdminOnly({ children }) {
  const { user, navigateToLogin } = useAuth();

  if (user?.role === 'admin') return children;

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-primary mb-3">Team access only</h1>
        <p className="text-muted-foreground mb-6">
          {user ? 'This page is available to admins only.' : 'Sign in with an admin account to continue.'}
        </p>
        {!user && (
          <Button onClick={() => navigateToLogin()} className="bg-primary text-white">
            <LogIn className="w-4 h-4 mr-2" /> Sign in
          </Button>
        )}
      </div>
    </div>
  );
}
