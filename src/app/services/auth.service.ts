import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { CartService } from './cart.service';

interface AuthState {
  isLoggedIn: boolean;
  isAdmin: boolean;
  username: string;
  email: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private loginUrl = 'https://fakestoreapi.com/auth/login';
  private usersUrl = 'https://fakestoreapi.com/users';

  private authState$ = new BehaviorSubject<AuthState>({
    isLoggedIn: this.hasToken(),
    isAdmin: this.getRole() === 'admin',
    username: '',
    email: '',
  });

  private currentUser: any = null;

  constructor(private http: HttpClient, private router: Router, private cartService: CartService) {
    if (this.hasToken()) {
      const role = this.getRole();
      this.loadUserDataFromStorage(role);
    }
  }

  login(username: string, password: string): Observable<any> {
    return this.http.post<{ token: string }>(this.loginUrl, { username, password }).pipe(
      tap(response => {
        if (response?.token) {
          localStorage.setItem('token', response.token);
          this.loadUserData(username);
        }
      })
    );
  }

  private loadUserData(username: string) {
    this.http.get<any[]>(this.usersUrl).subscribe(users => {
      const user = users.find(u => u.username === username);
      if (user) {
        this.currentUser = user;
        const isAdmin = this.isAdminUser(user);
        localStorage.setItem('role', isAdmin ? 'admin' : 'user');

        this.authState$.next({
          isLoggedIn: true,
          isAdmin,
          username: user.username,
          email: user.email,
        });
      }
    });
  }

  private loadUserDataFromStorage(role: string | null) {
    this.http.get<any[]>(this.usersUrl).subscribe(users => {
      const tokenUsername = localStorage.getItem('username');
      const user = users.find(u => u.username === tokenUsername);
      if (user) {
        this.currentUser = user;
        this.authState$.next({
          isLoggedIn: true,
          isAdmin: role === 'admin',
          username: user.username,
          email: user.email,
        });
      }
    });
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('username');
    this.currentUser = null;
    this.authState$.next({
      isLoggedIn: false,
      isAdmin: false,
      username: '',
      email: '',
    });
    this.cartService.clearCart();
    this.router.navigate(['/']);
  }

  getAuthState(): Observable<AuthState> {
    return this.authState$.asObservable();
  }

  isLoggedIn(): boolean {
    return this.authState$.value.isLoggedIn;
  }

  isAdmin(): boolean {
    return this.authState$.value.isAdmin;
  }

  getUsername(): string {
    return this.authState$.value.username;
  }

  getUserEmail(): string {
    return this.authState$.value.email;
  }

  private hasToken(): boolean {
    return !!localStorage.getItem('token');
  }

  private getRole(): string | null {
    return localStorage.getItem('role');
  }

  private isAdminUser(user: any): boolean {
    return user.username === 'johnd';
  }
}
