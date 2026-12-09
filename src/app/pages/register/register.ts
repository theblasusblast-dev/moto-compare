import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CITIES } from '../../core/data/dealers.data';
import { AuthService } from '../../core/services/auth.service';
import { PASSWORD_PATTERN, passwordsMatchValidator } from './password.validators';

type RegisterField = 'name' | 'email' | 'city' | 'password' | 'confirmPassword' | 'terms';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
})
export class RegisterPage {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly cities = CITIES;
  protected readonly emailTaken = signal(false);

  protected readonly form = this.fb.group(
    {
      name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(60)]],
      email: ['', [Validators.required, Validators.email]],
      city: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(8), Validators.pattern(PASSWORD_PATTERN)]],
      confirmPassword: ['', Validators.required],
      terms: [false, Validators.requiredTrue],
    },
    { validators: passwordsMatchValidator },
  );

  protected showError(field: RegisterField): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }

  protected get mismatch(): boolean {
    return this.form.hasError('passwordsMismatch') && this.form.controls.confirmPassword.touched;
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { name, email, city, password } = this.form.getRawValue();
    const created = this.auth.register({ name: name.trim(), email, city, password });
    this.emailTaken.set(!created);
    if (created) {
      this.router.navigate(['/login'], { queryParams: { registered: 1 } });
    }
  }
}
