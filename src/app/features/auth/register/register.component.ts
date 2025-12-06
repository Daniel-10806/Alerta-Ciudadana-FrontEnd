import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { MaterialModules } from '../../../shared/material';
import { AuthService } from '../../../core/infrastructure/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ...MaterialModules
  ],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
})
export class RegisterComponent {

  [key: string]: any;

  dni = '';
  fullName = '';
  password = '';
  role: 'CITIZEN' | 'OFFICER' = 'CITIZEN';
  showSuccess = false;
  dniValid = false; dniInvalid = false;
  fullNameValid = false; fullNameInvalid = false;
  emailValid = false; emailInvalid = false;
  passwordValid = false; passwordInvalid = false;
  showPassword = false;

  loading = false;
  message: string | null = null;
  error: string | null = null;

  constructor(
    private auth: AuthService,
    private router: Router
  ) { }

  register() {
    this.error = null;
    this.message = null;

    if (!this.dni || !this.fullName || !this.password) {
      this.error = "Completa correctamente todos los campos.";
      return;
    }

    this.loading = true;

    this.auth.register({
      dni: this.dni,
      fullName: this.fullName,
      password: this.password,
      role: this.role
    }).subscribe({
      next: () => {
        this.showSuccess = true;

        const card = document.querySelector('.register-card') as HTMLElement;
        card?.classList.add('fade-out');

        setTimeout(() => {
          this.loading = false;

          if (this.role === 'CITIZEN') {
            this.router.navigate(['/citizen/dashboard']);
          } else {
            this.router.navigate(['/officer/dashboard']);
          }

        }, 900);
      },
      error: err => {
        this.error = err.error?.message || 'No se pudo completar el registro';
        this.loading = false;

        const card = document.querySelector('.register-card') as HTMLElement;
        if (card) {
          card.classList.add('error-shake');

          setTimeout(() => {
            card.classList.remove('error-shake');
          }, 700);
        }
      }
    });
  }

  goLogin() {
    this.router.navigate(['/auth']);
  }

  validateRegisterField(field: string) {
    const value = this[field];

    if (!value || value.trim().length === 0) {
      this[field + 'Valid'] = false;
      this[field + 'Invalid'] = false;
      return;
    }

    if (field === 'dni') {
      const ok = /^[0-9]{8}$/.test(value);
      this.dniValid = ok;
      this.dniInvalid = !ok;
    }

    if (field === 'fullName') {
      const ok = /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]{3,}$/.test(value);
      this.fullNameValid = ok;
      this.fullNameInvalid = !ok;
    }

    if (field === 'password') {
      const ok = value.length >= 6;
      this.passwordValid = ok;
      this.passwordInvalid = !ok;
    }
  }
}