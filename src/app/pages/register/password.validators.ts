import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/** Validador de grupo: "password" y "confirmPassword" deben coincidir. */
export const passwordsMatchValidator: ValidatorFn = (
  group: AbstractControl,
): ValidationErrors | null => {
  const password = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  return password && confirm && password !== confirm ? { passwordsMismatch: true } : null;
};

/** Al menos una letra y un número. */
export const PASSWORD_PATTERN = /^(?=.*[A-Za-z])(?=.*\d).+$/;
