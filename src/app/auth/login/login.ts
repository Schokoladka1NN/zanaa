import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  nickname = '';
  password = '';
  errorMessage = '';

  constructor(private auth: AuthService, private router: Router) {}

  onLogin() {
    this.auth.login(this.nickname, this.password).subscribe({
      next: (user) => {
        // Login erfolgreich → Weiterleiten
        if (user.role === 'azubi') {
          this.router.navigate(['/azubi']);
        }
        else if (user.role === 'ausbilder') {
          this.router.navigate(['/ausbilder']);
        }
        else if (user.role === 'abteilungsleiter') {
          this.router.navigate(['/leiter']);
        }
      },

      error: () => {
        this.errorMessage = 'Nickname oder Passwort falsch!';
      }
    });
  }
}
