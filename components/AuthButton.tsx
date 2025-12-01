"use client";

import { useEffect, useState } from 'react';
import { createSupabaseClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { User, AuthChangeEvent, Session } from '@supabase/supabase-js';

export default function AuthButton() {
  const [user, setUser] = useState<User | null>(null);
  const [supabase] = useState(() => createSupabaseClient());

  useEffect(() => {
    const getOrCreateProfile = async () => {
      try {
        // Fetch from the new relative API route.
        // The browser automatically sends the Supabase auth cookie.
        const response = await fetch('/api/user/profile');

        if (!response.ok) {
          // If the profile doesn't exist yet, this might return a 404, which is okay.
          // You can decide if you want to create it here or handle it elsewhere.
          console.log(`Profile fetch failed with status: ${response.status}`);
          return;
        }

        const profile = await response.json();
        console.log('User profile from backend:', profile);

      } catch (error) {
        console.error('Error handling user profile:', error);
      }
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event: AuthChangeEvent, session: Session | null) => {
        const currentUser = session?.user ?? null;
        setUser(currentUser);

        if (_event === 'SIGNED_IN' && session) {
          getOrCreateProfile();
        }
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session) {
        getOrCreateProfile();
      }
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  const handleLogin = async () => {
    console.log('Attempting to sign in with Discord...');
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'discord',
      options: {
        redirectTo: `${location.origin}/auth/callback`,
      },
    });

    console.log('Supabase signInWithOAuth response:', { data, error });
    if (error) {
      console.error('Error during signInWithOAuth:', error.message);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  if (user) {
    return (
      <div className="flex items-center gap-4">
        <span className="text-sm">Hey, {user.user_metadata.full_name || user.email}</span>
        <Button onClick={handleLogout} variant="outline">Logout</Button>
      </div>
    );
  }

  return <Button onClick={handleLogin}>Login with Discord</Button>;
}

