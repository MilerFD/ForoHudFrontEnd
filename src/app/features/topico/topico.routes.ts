import { Routes } from "@angular/router";
import { TopicoOverviewPage } from "./pages/topico-overview-page/topico-overview-page";
import { TopicoLayout } from "./layout/topico-layout/topico-layout";

export const routes: Routes = [
    {
        path: "",
        component: TopicoLayout,
        children: [
            {
                path: "list",
                component: TopicoOverviewPage
            },
            {
                path: "**",
                redirectTo: "list"
            }
        ]
    },
    {
        path: "**",
        redirectTo: ""
    }
];

export default routes;