import { DetalleUserDto } from '@shared/models/user/detalle-user.dto';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms'
import { InputPassword } from "@shared/ui/form/input-password/input-password.component";
import { FormUtils } from '@utils/form.utils';
import { passwordMatchValidator } from '@utils/validators/password-match.validators';
import { Router, RouterLink } from "@angular/router";
import { InputEmail } from "@shared/ui/form/input-email/input-email";
import { AuthApi } from '@auth/data-access/auth.api';
import { RegisterUserDto } from '@shared/models/user/register-user.dto';
import { InputField } from "@shared/ui/form/input-text/input-text.component";
import { AuthService } from '@shared/services/auth/auth.service';
import { catchError, finalize, tap, throwError } from 'rxjs';
import { ApiError, FieldError } from '@core-http/http/api-error.model';
import { AuthenticationSuccessDTO } from '@shared/models/auth/authentication-success.dto';

@Component({
  selector: 'app-auth-register',
  imports: [
    InputPassword,
    ReactiveFormsModule,
    InputEmail,
    InputField,
    RouterLink
  ],
  templateUrl: './auth-register.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthRegister {

  public fb = inject(FormBuilder);
  public authApi = inject(AuthApi);
  public isSubmit = signal<boolean>(false);
  public formUtils = FormUtils;
  private authService = inject(AuthService);
  public router = inject(Router);

  public registerForm = this.fb.group(
    {
      nombre: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email, Validators.pattern(FormUtils.emailPattern)]],
      password: ['', [Validators.required, Validators.pattern(FormUtils.passwordStrong)]],
      confirmPassword: ['', [Validators.required, Validators.pattern(FormUtils.passwordStrong)]]
    },
    {
      validators: [passwordMatchValidator('password', 'confirmPassword')]
    }
  );

  onSubmit() {

    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    if (this.isSubmit()) {
      return
    }

    this.registerForm.disable();
    this.isSubmit.set(true);

    const dataRegistrarUsuario: RegisterUserDto = {
      correo: this.registerForm.value.email ?? "",
      nombre: this.registerForm.value.nombre ?? "",
      password: this.registerForm.value.confirmPassword ?? ""
    }

    this.authApi
      .registerCuenta(dataRegistrarUsuario)
      .pipe(
        tap((success: AuthenticationSuccessDTO) => {
          this.authService.handleAuthSuccess(success);
          this.router.navigateByUrl("register/success");
        }),
        catchError((error: ApiError) => {
          if (error.kind === "validation") {
            queueMicrotask(() => {
              error.fieldErrors.forEach((value: FieldError) => {
                const control = this.registerForm.get(value.field);
                if (control) {
                  control.setErrors({ serverError: value.message });
                  control.markAsTouched();
                }
              });
            })
          }
          return throwError(() => error);
        }),
        finalize(() => {
          this.registerForm.enable();
          this.isSubmit.set(false);
        })
      )
      .subscribe();
  }
}
