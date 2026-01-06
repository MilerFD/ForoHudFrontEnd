import { HttpEvent, HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { inject } from "@angular/core";
import { AuthService } from "@shared/services/auth/auth.service";
import { Observable } from "rxjs";

export function apiTokenInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<any>> {
    const authToken = inject(AuthService).token();
    if (!authToken) return next(req);
    const reqWithToken = req.clone({
        headers: req.headers.set("Authorization", `Bearer ${authToken}`)
    });
    return next(reqWithToken);
}