import { computed, inject, Injectable, signal } from '@angular/core';
import { DetalleUserDto } from '@shared/models/user/detalle-user.dto';
import { AuthStatus } from './auth-status';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '@environments/environment';
import { AuthenticationSuccessDTO } from '@shared/models/auth/authentication-success.dto';

@Injectable({ providedIn: 'root' })
export class AuthService {

    private http: HttpClient = inject(HttpClient);
    private baseUrl: string = environment.baseUrl;

    private _token = signal<string | null>(localStorage.getItem("token"));
    private _user = signal<DetalleUserDto | null>(null);
    private _status = signal<AuthStatus>(AuthStatus.Checking);

    public token = computed(() => this._token());
    public user = computed(() => this._user());
    public status = computed(() => this._status());


    checkStatus(): Observable<boolean> {
        if (!this._token()) {
            return of(false);
        }
        return this.http
            .get<AuthenticationSuccessDTO>(`${this.baseUrl}/autenticacion/check-status`)
            .pipe(
                map((authentication: AuthenticationSuccessDTO) => this.handleAuthSuccess(authentication)),
                catchError((error: any) => of(this.handleAuthError()))
            )
    }

    handleAuthSuccess(authentication: AuthenticationSuccessDTO): boolean {
        this._status.set(AuthStatus.Authenticated);
        this._token.set(authentication.token);
        this._user.set(authentication.usuario);
        localStorage.setItem("token", authentication.token);
        return true;
    }

    handleAuthError(): boolean {
        this.logout();
        return false;
    }

    logout() {
        this._token.set(null);
        this._user.set(null);
        this._status.set(AuthStatus.NotAuthenticated);
        localStorage.removeItem("token");
    }

}