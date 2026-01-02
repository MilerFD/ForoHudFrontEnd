import { DetalleUserDto } from "./detalle-user.dto";

export interface SuccessRegisterUser {
    usuario: DetalleUserDto;
    token: string;
};