export interface ApiValidationErrorDto {
    campo: string,
    error: string,
};

export interface FieldError {
    field: string;
    message: string
};

export type ApiError =
    | { kind: 'validation'; status: 400; fieldErrors: FieldError[] }
    | { kind: 'http'; status: number; message: string }
    | { kind: 'network'; message: string; cause?: unknown }
    | { kind: 'unexpected'; message: string; cause?: unknown };
