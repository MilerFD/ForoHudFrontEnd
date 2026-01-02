import { Injectable, signal } from '@angular/core';
import { DetalleUserDto } from '@shared/models/user/detalle-user.dto';
import { SuccessRegisterUser } from '@shared/models/user/success-register-user.dto';
import { AuthStatus } from './auth-status';

@Injectable({ providedIn: 'root' })
export class AuthService {

    private _token = signal<string | null>(localStorage.getItem("token"));
    private _user = signal<DetalleUserDto | null>(null);
    private _status = signal<AuthStatus>(AuthStatus.Checking);

    get token(): string | null {
        return this._token();
    }

    get user(): DetalleUserDto | null {
        return this._user();
    }

    get status(): AuthStatus {
        return this._status();
    }


    handleAuthSuccess(successRegisterUser: SuccessRegisterUser): boolean {
        this._status.set(AuthStatus.Authenticated);
        this._token.set(successRegisterUser.token);
        this._user.set(successRegisterUser.usuario);
        localStorage.setItem("token", successRegisterUser.token);
        return true;
    }

    handleAuthError() {

    }

}