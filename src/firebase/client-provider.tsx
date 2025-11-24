'use client';

import React, { useMemo, type ReactNode, useEffect, useState } from 'react';
import { FirebaseProvider, useUser } from '@/firebase/provider';
import { initializeFirebase } from '@/firebase';
import { initiateAnonymousSignIn } from './non-blocking-login';
import { useAuth } from '.';

function AuthGate({ children }: { children: React.ReactNode }) {
  const auth = useAuth();
  const { isUserLoading, user } = useUser();
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    // This effect ensures that on the initial load, if there's no user and
    // auth is ready, we trigger the anonymous sign-in process.
    if (hasMounted && !isUserLoading && !user && auth) {
      initiateAnonymousSignIn(auth);
    }
  }, [isUserLoading, user, auth, hasMounted]);

  // Prevent loading UI on initial client render to avoid hydration mismatch
  if (!hasMounted || (hasMounted && isUserLoading)) {
    if (!hasMounted) return null; // On server and first client render, render nothing to avoid mismatch
    return (
      <div className="flex h-screen w-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  // Once mounted and user state is determined, render children
  return <>{children}</>;
}


export function FirebaseClientProvider({ children }: {children: ReactNode}) {
  const firebaseServices = useMemo(() => {
    return initializeFirebase();
  }, []); 

  return (
    <FirebaseProvider
      firebaseApp={firebaseServices.firebaseApp}
      auth={firebaseServices.auth}
      firestore={firebaseServices.firestore}
    >
      <AuthGate>
        {children}
      </AuthGate>
    </FirebaseProvider>
  );
}
