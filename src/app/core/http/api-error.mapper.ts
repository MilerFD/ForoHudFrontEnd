import { HttpErrorResponse } from "@angular/common/http";
import { ApiError, ApiValidationErrorDto, FieldError } from "./api-error.model";

export class ApiErrorMapper {
    static map(error: unknown): ApiError {

        if (!(error instanceof HttpErrorResponse)) {
            return {
                kind: 'unexpected',
                message: 'Error inesperado de la aplicación',
                cause: error
            };
        }

        if (error.status === 0) {
            return {
                kind: 'network',
                message: 'No se pudo procesar la operación, verifica tu conexión a internet',
                cause: error
            }
        }

        if (error.status === 400 && Array.isArray(error.error)) {
            const fieldErrors: FieldError[] = error.error
                .map((value: ApiValidationErrorDto) => ({
                    field: value.campo,
                    message: value.error
                }));
            return { kind: 'validation', status: 400, fieldErrors }
        }

        return {
            kind: 'http',
            status: error.status,
            message: error.message
        }
    }
}