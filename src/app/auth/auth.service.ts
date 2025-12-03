import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);
  private currentUser: any = null;

  login(nickname: string, password: string): Observable<any> {
    return this.http.post('http://localhost:3000/auth/login', {
      nickname,
      password
    }).pipe(
      tap(user => this.currentUser = user)
    );
  }

  getRole() {
    return this.currentUser?.role ?? null;
  }

  isLoggedIn() {
    return this.currentUser !== null;
  }

  logout() {
    this.currentUser = null;
  }

  getCurrentUser() {
  return this.currentUser;
}
}
