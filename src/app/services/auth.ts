import { Injectable, signal, computed, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface UserAccount {
  name: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly USERS_KEY = 'veloretti_users';
  private readonly CURRENT_USER_KEY = 'veloretti_current_user';

  readonly currentUser = signal<UserAccount | null>(this.loadCurrentUser());
  readonly isSignedIn = computed(() => this.currentUser() !== null);
  readonly username = computed(() => this.currentUser()?.name ?? 'Guest');

  private loadCurrentUser(): UserAccount | null {
    if (!isPlatformBrowser(this.platformId)) return null;
    const raw = localStorage.getItem(this.CURRENT_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  private getUsers(): UserAccount[] {
    if (!isPlatformBrowser(this.platformId)) return [];
    const raw = localStorage.getItem(this.USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  }

  signup(name: string, email: string, password: string): { ok: boolean; message: string } {
    if (!isPlatformBrowser(this.platformId)) {
      return { ok: false, message: 'Browser storage unavailable.' };
    }

    const users = this.getUsers();
    const exists = users.some(u => u.email.toLowerCase() === email.trim().toLowerCase());

    if (exists) {
      return { ok: false, message: 'An account with this email already exists.' };
    }

    const newUser: UserAccount = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    };

    users.push(newUser);
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(newUser));
    this.currentUser.set(newUser);

    return { ok: true, message: 'Account created!' };
  }

  login(email: string, password: string): { ok: boolean; message: string } {
    if (!isPlatformBrowser(this.platformId)) {
      return { ok: false, message: 'Browser storage unavailable.' };
    }

    const users = this.getUsers();
    const match = users.find(
      u => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );

    if (!match) {
      return { ok: false, message: 'Invalid email or password.' };
    }

    localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(match));
    this.currentUser.set(match);

    return { ok: true, message: 'Logged in!' };
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.CURRENT_USER_KEY);
    }
    this.currentUser.set(null);
  }
}