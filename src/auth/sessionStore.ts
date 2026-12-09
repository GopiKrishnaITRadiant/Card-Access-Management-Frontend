export type AuthUser = {
  id: number;
  email: string;
  displayName: string;
  role: string;
};

export type SessionSnapshot = {
  accessToken: string | null;
  user: AuthUser | null;
};

let snapshot: SessionSnapshot = { accessToken: null, user: null };
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

export const sessionStore = {
  getSnapshot: (): SessionSnapshot => snapshot,
  subscribe: (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  setSession: (accessToken: string, user: AuthUser) => {
    snapshot = { accessToken, user };
    notify();
  },
  clear: () => {
    snapshot = { accessToken: null, user: null };
    notify();
  },
};