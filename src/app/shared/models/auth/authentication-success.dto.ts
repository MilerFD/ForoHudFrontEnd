import { DetalleUserDto } from "../user/detalle-user.dto";

export interface AuthenticationSuccessDTO {
    usuario: DetalleUserDto,
    token: string
}