import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MaterialModules } from '../../../shared/material';
import { AuthService } from '../../../core/infrastructure/auth.service';
import { TokenStorageService } from '../../../core/infrastructure/token-storage.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, MaterialModules],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {

  [key: string]: any;

  dni = '';
  password = '';
  loading = false;
  error: string | null = null;
  showSuccess = false;
  dniValid = false;
  dniInvalid = false;
  passwordValid = false;
  passwordInvalid = false;
  showPassword = false;

  constructor(
    private auth: AuthService,
    private tokenStorage: TokenStorageService,
    private router: Router
  ) { }

  ngOnInit() {
    this.dni = '';
    this.password = '';
  }

  submitted = false;

  login() {
    this.submitted = true;

    if (!this.dni || !this.password || this.dni.length !== 8) {
      this.error = 'Completa correctamente todos los campos.';
      return;
    }

    this.error = null;
    this.loading = true;

    this.auth.login(this.dni, this.password).subscribe({
      next: session => {
        this.showSuccess = true;

        const card = document.querySelector('.login-card') as HTMLElement;
        card?.classList.add('fade-out');

        setTimeout(() => {
          this.tokenStorage.saveSession({
            ...session,
          });

        }, 900);
      },
      error: err => {
        this.error = err.error?.message || 'Credenciales incorrectas';
        this.loading = false;

        const card = document.querySelector('.login-card') as HTMLElement;
        if (card) {
          card.classList.add('error-shake');

          setTimeout(() => {
            card.classList.remove('error-shake');
          }, 700);
        }
      }
    });
  }

  goRegister() {
    this.router.navigate(['/register']);
  }

  validateLoginField(field: string) {
    const value = this[field];

    if (!value || value.trim().length === 0) {
      this[field + "Valid"] = false;
      this[field + "Invalid"] = false;
      return;
    }

    // Animación correcta o error
    const input = document.querySelector(`[name="${field}"]`)?.closest('mat-form-field');

    const pulse = () => input?.classList.add('correct-pulse');
    const shake = () => input?.classList.add('error-shake');

    if (field === "dni") {
      const ok = /^[0-9]{8}$/.test(value);
      this.dniValid = ok;
      this.dniInvalid = !ok;
      ok ? pulse() : shake();
    }

    if (field === "password") {
      const ok = value.length >= 6;
      this.passwordValid = ok;
      this.passwordInvalid = !ok;
      ok ? pulse() : shake();
    }

    setTimeout(() => {
      input?.classList.remove('correct-pulse');
      input?.classList.remove('error-shake');
    }, 350);
  }
}