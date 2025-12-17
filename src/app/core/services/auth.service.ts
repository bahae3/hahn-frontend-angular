import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { AuthResponse, LoginRequest, RegisterRequest } from '../models/user.model';
import { Router } from '@angular/router';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = 'http://localhost:8080/auth';
    private currentUserSubject = new BehaviorSubject<AuthResponse | null>(this.getUserFromStorage());
    public currentUser$ = this.currentUserSubject.asObservable();

    constructor(private http: HttpClient, private router: Router) { }

    login(credentials: LoginRequest): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials).pipe(
            tap(response => {
                if (response && response.token) {
                    this.setSession(response);
                }
            })
        );
    }

    register(user: RegisterRequest): Observable<any> {
        return this.http.post(`${this.apiUrl}/register`, user, { responseType: 'text' });
    }

    logout(): void {
        localStorage.removeItem('auth_user');
        this.currentUserSubject.next(null);
        this.router.navigate(['/auth/login']);
    }

    isLoggedIn(): boolean {
        return !!this.getToken();
    }

    getToken(): string | null {
        const user = this.getUserFromStorage();
        return user ? user.token : null;
    }

    private setSession(authResponse: AuthResponse): void {
        localStorage.setItem('auth_user', JSON.stringify(authResponse));
        this.currentUserSubject.next(authResponse);
    }

    private getUserFromStorage(): AuthResponse | null {
        const userStr = localStorage.getItem('auth_user');
        return userStr ? JSON.parse(userStr) : null;
    }
}
