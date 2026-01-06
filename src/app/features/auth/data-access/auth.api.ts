import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { DataLoginDTO } from '@auth/models/data.login.dto';
import { environment } from '@environments/environment';
import { AuthenticationSuccessDTO } from '@shared/models/auth/authentication-success.dto';
import { RegisterUserDto } from '@shared/models/user/register-user.dto';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthApi {
    private http = inject(HttpClient);
    private baseUrl = environment.baseUrl;

    public registerCuenta(dataRegisterUsuario: RegisterUserDto): Observable<AuthenticationSuccessDTO> {
        return this.http
            .post<AuthenticationSuccessDTO>(`${this.baseUrl}/usuario/crear`, dataRegisterUsuario);
    }

    public loginCuenta(dataEnterUser: DataLoginDTO): Observable<AuthenticationSuccessDTO> {
        return this.http
            .post<AuthenticationSuccessDTO>(`${this.baseUrl}/autenticacion`, dataEnterUser);
    }
}