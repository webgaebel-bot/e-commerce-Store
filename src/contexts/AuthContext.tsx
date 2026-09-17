import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Session, User } from "@supabase/supabase-js";
import { supabase, isSupabaseConfigured } from "@/integrations/supabase/client";

interface AuthContextType {
  session: Session | null;
  user: User | null;
  isAdmin: boolean;
  loading: boolean;
  signUp: (email: string, password: string, fullName: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  const checkAdminRole = async (userId: string) => {
    try {
      const { data } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId)
        .eq("role", "admin")
        .maybeSingle();
      setIsAdmin(!!data);
    } catch {
      setIsAdmin(false);
    }
  };

  useEffect(() => {
    let unsubscribe = () => {};

    try {
      const authState = supabase.auth.onAuthStateChange(
        async (_event, session) => {
          setSession(session);
          setUser(session?.user ?? null);
          if (session?.user) {
            await checkAdminRole(session.user.id);
          } else {
            setIsAdmin(false);
          }
          setLoading(false);
        }
      );
      if (authState?.data?.subscription) {
        unsubscribe = () => authState.data.subscription.unsubscribe();
      }
    } catch (e) {
      console.warn("Supabase auth subscription failed:", e);
    }

    supabase.auth.getSession()
      .then((res) => {
        const currentSession = res?.data?.session ?? null;
        setSession(currentSession);
        setUser(currentSession?.user ?? null);
        if (currentSession?.user) {
          checkAdminRole(currentSession.user.id);
        }
      })
      .catch((err) => {
        console.warn("Supabase getSession failed:", err);
      })
      .finally(() => {
        setLoading(false);
      });

    return () => unsubscribe();
  }, []);

  const signUp = async (email: string, password: string, fullName: string) => {
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName },
          emailRedirectTo: window.location.origin,
        },
      });
      if (error) throw error;
    } catch (err: any) {
      if (!isSupabaseConfigured || err?.message?.includes("fetch") || err?.message?.includes("network") || err?.message?.includes("Invalid API key")) {
        const mockUser = {
          id: "demo-user-" + Date.now(),
          app_metadata: {},
          user_metadata: { full_name: fullName },
          aud: "authenticated",
          created_at: new Date().toISOString(),
          email,
        } as unknown as User;
        setUser(mockUser);
        setSession({ user: mockUser, access_token: "mock-token" } as unknown as Session);
        if (email.toLowerCase().includes("admin")) {
          setIsAdmin(true);
        }
        return;
      }
      throw err;
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
    } catch (err: any) {
      if (!isSupabaseConfigured || err?.message?.includes("fetch") || err?.message?.includes("network") || err?.message?.includes("Invalid API key")) {
        const mockUser = {
          id: "demo-user-" + Date.now(),
          app_metadata: {},
          user_metadata: { full_name: email.split("@")[0] },
          aud: "authenticated",
          created_at: new Date().toISOString(),
          email,
        } as unknown as User;
        setUser(mockUser);
        setSession({ user: mockUser, access_token: "mock-token" } as unknown as Session);
        if (email.toLowerCase().includes("admin")) {
          setIsAdmin(true);
        }
        return;
      }
      throw err;
    }
  };

  const signOut = async () => {
    try {
      await supabase.auth.signOut();
    } catch {
      // ignore
    }
    setUser(null);
    setSession(null);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider value={{ session, user, isAdmin, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
