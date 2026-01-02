import { Routes } from "@angular/router";
import { AuthLogin } from "./pages/auth-login/auth-login";
import { AuthRegister } from "./pages/auth-register/auth-register";
import { AuthLayout } from "./layout/auth-layout/auth-layout";
import { AuthSuccess } from "./pages/auth-success/auth-success";

export const router: Routes = [
    {
        path: "",
        component: AuthLayout,
        children: [
            {
                path: "login",
                component: AuthLogin
            },
            {
                path: "register",
                component: AuthRegister
            },
            {
                path: "register/success",
                component: AuthSuccess
            },
            {
                path: "**",
                redirectTo: "login"
            }
        ]
    },
    {
        path: "**",
        redirectTo: "",
    }
];
export default router;