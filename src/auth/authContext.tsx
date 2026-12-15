import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { installAuthInterceptors } from "../api/http";
import {
  loginRequest,
  logoutRequest,
  refreshAccessToken,
} from "../api/authApi";
import { sessionStore } from "./sessionStore";

const AuthContext = createContext<{
  user: ReturnType<typeof sessionStore.getSnapshot>["user"];
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
} | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const session = useSyncExternalStore(
    sessionStore.subscribe,
    sessionStore.getSnapshot,
    sessionStore.getSnapshot,
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const uninstall = installAuthInterceptors(refreshAccessToken);

    void refreshAccessToken()
      .catch(() => {
        sessionStore.clear();
      })
      .finally(() => {
        if (mounted) setIsLoading(false);
      });

    return () => {
      mounted = false;
      uninstall();
    };
  }, []);

  const value = useMemo(
    () => ({
      user: session.user,
      isAuthenticated: Boolean(session.accessToken),
      isLoading,
      login: async (email: string, password: string) => {
        const auth = await loginRequest(email, password);
        sessionStore.setSession(auth.accessToken, auth.user);
      },
      logout: async () => {
        try {
          await logoutRequest();
        } finally {
          sessionStore.clear();
        }
      },
    }),
    [session, isLoading],
  );

  return (
    <AuthContext.Provider value={value}>
      {isLoading ? <div>Restoring session…</div> : children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
