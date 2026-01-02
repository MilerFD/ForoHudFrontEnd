import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '@environments/environment';
import { RegisterUserDto } from '@shared/models/user/register-user.dto';
import { SuccessRegisterUser } from '@shared/models/user/success-register-user.dto';
import { catchError, Observable, pipe, throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthApi {
    public http = inject(HttpClient);
    private baseUrl = environment.baseUrl;

    public registerCuenta(dataRegisterUsuario: RegisterUserDto): Observable<SuccessRegisterUser> {
        return this.http
            .post<SuccessRegisterUser>(`${this.baseUrl}/usuario/crear`, dataRegisterUsuario);
    }
}