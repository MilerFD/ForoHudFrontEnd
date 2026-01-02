import { HttpEvent, HttpHandler, HttpHandlerFn, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { catchError, Observable, tap, throwError } from "rxjs";
import { ApiErrorMapper } from "../http/api-error.mapper";
import { ApiError } from "@core-http/http/api-error.model";
import { inject } from "@angular/core";
import { Network } from "../error-network/services/network.service";

export function apiErrorInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<any>> {
    let networkService = inject(Network);
    return next(req).pipe(
        tap(() => {
            networkService.dataResponse.set(null);
        }),
        catchError((error: unknown) => throwError(() => {
            const apiError: ApiError = ApiErrorMapper.map(error);
            if (apiError.kind === "network") {
                networkService.dataResponse.set(apiError);
            }
            return apiError;
        })),
    );
}

/* 
//? Esta es la forma antigua
export class ApiErrorInterceptor implements HttpInterceptor {
    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        return next
            .handle(req)
            .pipe(
                catchError((error: unknown) => throwError(() => ApiErrorMapper.map(error)))
            );

    }
} */