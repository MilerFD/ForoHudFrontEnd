import { AbstractControl, FormGroup, ValidationErrors } from "@angular/forms";

export class FormUtils {

    static passwordNotSpace = "^\\S*$";
    static passwordStrong = '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{8,}$';
    static emailPattern = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';
    static slugPattern = '^[a-z0-9_]+(?:-[a-z0-9_]+)*$';


    static hasErrors(control: AbstractControl | null): boolean {
        /* if (form.controls[fieldName].errors && form.controls[fieldName].touched) true;
        return false; */
        return (!!control && !!control.errors && control.touched);
    }

    static getErrors(control: AbstractControl | null): string | null {
        if (!control || !control.errors) return null;
        return FormUtils.getTextError(control.errors);
    }


    static getTextError(errores: ValidationErrors): string | null {
        for (let error of Object.keys(errores)) {
            switch (error) {
                case 'required':
                    return 'Este campo es obligatorio';
                case 'minlength':
                    return `Minimo de ${errores['minlength'].requiredLength} caracteres.`;
                case 'min':
                    return `Valor minimo de ${errores['min'].min}.`;
                case 'email':
                    return `El email no es valido.`;
                case 'passwordMismatch':
                    return `Las contraseñas no coinciden`;
                case 'pattern':
                    if (errores[error]['requiredPattern'] === this.passwordNotSpace) {
                        return `La contraseña no debe tener espacios.`;
                    }
                    if (errores[error]['requiredPattern'] === this.passwordStrong) {
                        return `La contraseña debe tener minimo 8 caracteres, una mayúscula, una minúscula y un número.`;
                    }
                    if (errores[error]['requiredPattern'] === this.emailPattern) {
                        return `El correo electronico no es valido.`;
                    }
                    if (errores[error]['requiredPattern'] === this.slugPattern) {
                        return `El slug solo debe tener caracteres alfanumericos y guiones.`;
                    }
                    return `Error no controlado en el pattern`;
                case 'serverError':
                    return errores[error];
                default:
                    return 'No se encontro el error';
            }
        }
        return null;
    }
}