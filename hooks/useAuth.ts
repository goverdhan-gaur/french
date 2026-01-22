import { useEffect } from 'react';
import { 
  onAuthStateChanged, 
  signOut as firebaseSignOut,
  User as FirebaseUser 
} from 'firebase/auth';
import { useRouter, usePathname } from 'next/navigation';
import { auth } from '@/lib/firebase/config';
import { getUserProfile, createUserProfile } from '@/lib/firebase/firestore';
import { useAuthStore } from '@/stores/authStore';

export function useAuth() {
  const { user, firebaseUser, isLoading, error, setAuth, setLoading, setError, reset } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      try {
        if (currentUser) {
          // User is signed in
          const userProfile = await getUserProfile(currentUser.uid);
          
          if (userProfile) {
            setAuth(userProfile, currentUser);
          } else {
            // New user via Google Auth or similar where profile doesn't exist yet
            // Note: For email/password, we usually create profile on signup
            // This is a fallback
            const newProfile = await createUserProfile(
                currentUser.uid, 
                currentUser.email || '', 
                currentUser.displayName || 'Learner',
                currentUser.photoURL || undefined
            );
            setAuth(newProfile, currentUser);
          }
        } else {
          // User is signed out
          reset();
        }
      } catch (err: any) {
        console.error('Auth state change error:', err);
        setError(err.message);
      }
    });

    return () => unsubscribe();
  }, [setAuth, reset, setError]);

  const signOut = async () => {
    try {
      setLoading(true);
      await firebaseSignOut(auth);
      reset();
      router.push('/login');
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  // Protected route check
  useEffect(() => {
    const publicPaths = ['/login', '/signup', '/', '/forgot-password'];
    
    if (!isLoading && !firebaseUser && !publicPaths.includes(pathname)) {
      router.push('/login');
    } else if (!isLoading && firebaseUser && publicPaths.includes(pathname)) {
        // Redirect authenticated users away from public auth pages
        // to dashboard
        if (pathname === '/login' || pathname === '/signup') {
            router.push('/dashboard');
        }
    }
  }, [isLoading, firebaseUser, pathname, router]);

  return {
    user,
    firebaseUser,
    isLoading,
    error,
    isAuthenticated: !!firebaseUser,
    signOut,
  };
}
