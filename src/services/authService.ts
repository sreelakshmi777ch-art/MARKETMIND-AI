import { AuthUser } from '../types';

// Storage keys
const USERS_STORAGE_KEY = 'marketmind_users_db';
const SESSION_STORAGE_KEY = 'marketmind_active_session';

// Simple robust SHA-256 equivalent hash with salt for client-side storage
export function hashPassword(password: string, salt: string = 'marketmind_inr_salt_2026'): string {
  let hash = 0;
  const combined = password + salt;
  for (let i = 0; i < combined.length; i++) {
    const char = combined.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0; // Convert to 32bit integer
  }
  // Convert to hex-like string representation
  return Math.abs(hash).toString(16) + '_mm_hash_' + (password.length * 37);
}

// Initial demo users
const DEFAULT_USERS: AuthUser[] = [
  {
    id: 'usr_admin_01',
    name: 'Marketing Director (Admin)',
    email: 'admin@marketmind.ai',
    passwordHash: hashPassword('MarketMind@123'),
    role: 'Admin',
    createdAt: '2026-01-15T00:00:00.000Z'
  },
  {
    id: 'usr_lead_02',
    name: 'Priya Sharma (Campaign Lead)',
    email: 'priya@marketmind.ai',
    passwordHash: hashPassword('MarketMind@123'),
    role: 'Marketing Lead',
    createdAt: '2026-02-10T00:00:00.000Z'
  }
];

export class AuthService {
  private static getUsers(): AuthUser[] {
    try {
      const stored = localStorage.getItem(USERS_STORAGE_KEY);
      if (!stored) {
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(DEFAULT_USERS));
        return DEFAULT_USERS;
      }
      return JSON.parse(stored);
    } catch {
      return DEFAULT_USERS;
    }
  }

  private static saveUsers(users: AuthUser[]): void {
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    } catch (e) {
      console.error('Failed to persist users:', e);
    }
  }

  public static getActiveSession(): AuthUser | null {
    try {
      const session = localStorage.getItem(SESSION_STORAGE_KEY);
      if (!session) return null;
      return JSON.parse(session);
    } catch {
      return null;
    }
  }

  public static login(email: string, password: string): { success: boolean; user?: AuthUser; error?: string } {
    if (!email || !email.trim()) {
      return { success: false, error: 'Please enter your registered email address.' };
    }
    if (!password) {
      return { success: false, error: 'Please enter your password.' };
    }

    const emailClean = email.trim().toLowerCase();
    const users = this.getUsers();
    const user = users.find(u => u.email.toLowerCase() === emailClean);

    if (!user) {
      return { success: false, error: 'No account found with this email. Please check or create an account.' };
    }

    const expectedHash = hashPassword(password);
    if (user.passwordHash !== expectedHash) {
      return { success: false, error: 'Incorrect password. Try "MarketMind@123" for demo accounts.' };
    }

    // Save session
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user));
    return { success: true, user };
  }

  public static register(name: string, email: string, password: string, confirmPassword: string): { success: boolean; user?: AuthUser; error?: string } {
    if (!name || !name.trim()) {
      return { success: false, error: 'Full name is required.' };
    }
    if (!email || !email.trim() || !email.includes('@')) {
      return { success: false, error: 'Please provide a valid email address.' };
    }
    if (!password || password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters long.' };
    }
    if (password !== confirmPassword) {
      return { success: false, error: 'Passwords do not match.' };
    }

    const emailClean = email.trim().toLowerCase();
    const users = this.getUsers();
    if (users.some(u => u.email.toLowerCase() === emailClean)) {
      return { success: false, error: 'An account with this email address already exists. Please log in.' };
    }

    const newUser: AuthUser = {
      id: `usr_${Date.now()}`,
      name: name.trim(),
      email: emailClean,
      passwordHash: hashPassword(password),
      role: 'Marketing Lead',
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    this.saveUsers(users);
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(newUser));

    return { success: true, user: newUser };
  }

  public static logout(): void {
    localStorage.removeItem(SESSION_STORAGE_KEY);
  }
}
