import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: "auth",
        loadChildren: () => import("@auth/auth.routes")
    },
    {
        path: "topico",
        loadChildren: () => import("@topico/topico.routes")
    },
    {
        path: "",
        loadChildren: () => import("@dashboard/dashboard.routes")
    },
    {
        path: "**",
        redirectTo: ""
    }
];
