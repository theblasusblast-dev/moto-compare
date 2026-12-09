import { Component, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { CookieConsentService } from '../../core/services/cookie-consent.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
})
export class LoginPage {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected readonly consent = inject(CookieConsentService);

  /** Query params opcionales: ?returnUrl=/mi-garaje y ?registered=1 */
  readonly returnUrl = input<string>();
  readonly registered = input<string>();

  protected readonly loginError = signal(false);

  protected readonly form = this.fb.group({
    // El correo se precarga desde la cookie "recordarme" si existe.
    email: [this.auth.rememberedEmail(), [Validators.required, Validators.email]],
    password: ['', Validators.required],
    remember: [this.auth.rememberedEmail() !== ''],
  });

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const ok = this.auth.login(this.form.getRawValue());
    this.loginError.set(!ok);
    if (ok) {
      this.router.navigateByUrl(this.returnUrl() ?? '/mi-garaje');
    }
  }

  protected showError(field: 'email' | 'password'): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }
}
