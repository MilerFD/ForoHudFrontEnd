import { Routes } from "@angular/router";
import { DashboardLayout } from "./layouts/dashboard-layout/dashboard-layout";
import { DashboardOverviewPage } from "./pages/dashboard-overview-page/dashboard-overview-page";

export const routes: Routes = [
    {
        path: "",
        component: DashboardLayout,
        children: [
            {
                path: "",
                component: DashboardOverviewPage,
            },
            {
                path: "**",
                redirectTo: ""
            }
        ]
    },
    {
        path: "**",
        redirectTo: ""
    }
];
export default routes;