import { DemoUser } from '../types';

export const DEMO_ACCOUNT = {
  name: 'Demo User',
  email: 'demo@borrowhood.in',
  password: 'Borrowhood123',
} as const;

export const DEMO_SESSION_KEY = 'borrowhood_demo_session_v1';

export function loadDemoSession(): DemoUser | null {
  try {
    const raw = sessionStorage.getItem(DEMO_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DemoUser>;
    if (
      parsed &&
      typeof parsed.name === 'string' &&
      parsed.name.trim() !== '' &&
      typeof parsed.email === 'string' &&
      parsed.email.trim() !== ''
    ) {
      return {
        name: parsed.name,
        email: parsed.email,
        isTemporarySignup: Boolean(parsed.isTemporarySignup),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveDemoSession(user: DemoUser | null): void {
  try {
    if (!user) {
      sessionStorage.removeItem(DEMO_SESSION_KEY);
      return;
    }
    // Store only non-sensitive display metadata in sessionStorage (never passwords)
    sessionStorage.setItem(
      DEMO_SESSION_KEY,
      JSON.stringify({
        name: user.name,
        email: user.email,
        isTemporarySignup: Boolean(user.isTemporarySignup),
      })
    );
  } catch {
    // Ignore storage errors in restricted environments
  }
}
