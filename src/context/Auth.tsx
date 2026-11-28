import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  enterLocalAdmin as doEnterLocalAdmin,
  getSession,
  signIn as doSignIn,
  signInDemo as doSignInDemo,
  signOut as doSignOut,
  type AdminSession,
} from '../lib/store';
import { supabase } from '../lib/supabase';

interface AuthCtx {
  ready: boolean;
  session: AdminSession | null;
  signIn: (email: string, password: string) => Promise<string | null>;
  signInDemo: (passcode: string) => Promise<string | null>;
  enterLocalAdmin: () => Promise<string | null>;
  signOut: () => Promise<void>;
}

const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState<AdminSession | null>(null);

  useEffect(() => {
    let alive = true;
    void getSession()
      .then((s) => {
        if (alive) setSession(s);
      })
      .finally(() => {
        if (alive) setReady(true);
      });
    const sub = supabase?.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') {
        void getSession().then((s) => {
          if (alive) setSession(s);
        });
      } else if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
        void getSession().then((s) => {
          if (alive) setSession(s);
        });
      }
    });
    return () => {
      alive = false;
      sub?.data.subscription.unsubscribe();
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const err = await doSignIn(email, password);
    if (!err) setSession(await getSession());
    return err;
  }, []);

  const signInDemo = useCallback(async (passcode: string) => {
    const err = await doSignInDemo(passcode);
    if (!err) setSession(await getSession());
    return err;
  }, []);

  const enterLocalAdmin = useCallback(async () => {
    const err = await doEnterLocalAdmin();
    if (!err) setSession(await getSession());
    return err;
  }, []);

  const signOut = useCallback(async () => {
    await doSignOut();
    setSession(null);
  }, []);

  return (
    <Ctx.Provider value={{ ready, session, signIn, signInDemo, enterLocalAdmin, signOut }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useAuth must be used inside AuthProvider');
  return c;
}
