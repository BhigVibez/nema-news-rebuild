// Local demo access only. This is not real authentication and protects no server data.
const AUTH_KEY = 'news-dashboard-auth-v1';
const DEMO_USERNAME = 'admin';
const DEMO_PASSWORD = 'admin';

export function isSignedIn(): boolean {
  try {
    return window.sessionStorage.getItem(AUTH_KEY) === 'officer';
  } catch {
    return false;
  }
}

export function signIn(username: string, password: string): boolean {
  if (username.trim().toLowerCase() !== DEMO_USERNAME || password !== DEMO_PASSWORD) return false;
  try {
    window.sessionStorage.setItem(AUTH_KEY, 'officer');
  } catch {
    // Session storage may be blocked; the sign-in still succeeds for this render.
  }
  return true;
}

export function signOut(): void {
  try {
    window.sessionStorage.removeItem(AUTH_KEY);
  } catch {
    // Ignore storage failures.
  }
}
