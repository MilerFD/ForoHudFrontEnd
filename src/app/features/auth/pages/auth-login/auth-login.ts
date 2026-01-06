import { catchError, finalize, tap, throwError } from 'rxjs';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';
import { AuthApi } from '@auth/data-access/auth.api';
import { DataLoginDTO } from '@auth/models/data.login.dto';
import { AuthService } from '@shared/services/auth/auth.service';
import { InputEmail } from "@shared/ui/form/input-email/input-email";
import { InputPassword } from "@shared/ui/form/input-password/input-password.component";
import { ApiError, FieldError } from '@core-http/http/api-error.model';
import { SuccessLoginDTO } from '@auth/models/success.login.dto';
import { AlertMessage } from '@shared/ui/feedback/alert-message/alert-message';
import { AlertType } from '@shared/ui/feedback/alert-message/alert-type';
import { AuthenticationSuccessDTO } from '@shared/models/auth/authentication-success.dto';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth-login',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule, InputEmail, InputPassword, AlertMessage],
  templateUrl: './auth-login.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthLogin {
  private authApi = inject(AuthApi);
  private authService = inject(AuthService);
  private fb = inject(FormBuilder);
  private router = inject(Router);
  public alertType = AlertType
  public isSubmit = signal<boolean>(false);
  public loginForm = this.fb.group(
    {
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]]
    }
  )

  onSubmit() {

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loginForm.disable();
    this.isSubmit.set(true);

    const accessLogin: DataLoginDTO = {
      correo: this.loginForm.value.email ?? "",
      password: this.loginForm.value.password ?? ""
    }
    this.authApi.loginCuenta(accessLogin)
      .pipe(
        tap((success: AuthenticationSuccessDTO) => {
          this.authService.handleAuthSuccess(success);
          this.router.navigateByUrl("/");
        }),
        finalize(() => {
          this.loginForm.enable();
          this.isSubmit.set(false);
        }),
        catchError((error: ApiError) => {
          if (error.kind === "validation") {
            queueMicrotask(() => {
              error.fieldErrors.forEach((value: FieldError) => {
                const control = this.loginForm.get(value.field);
                if (control) {
                  control.setErrors({
                    serverError: value.message
                  });
                  control.markAllAsTouched();
                }
              })
            });
          }
          if (error.kind === "http" && (error.status === 403 || error.status === 401)) {
            //? Correo electrónico o contraseña incorrectos.
            queueMicrotask(() => {
              this.loginForm.setErrors({
                invalidCredentials: 'Correo o contraseña incorrectos.'
              });
            })
          }
          return throwError(() => error);
        })
      )
      .subscribe();


  }
}
