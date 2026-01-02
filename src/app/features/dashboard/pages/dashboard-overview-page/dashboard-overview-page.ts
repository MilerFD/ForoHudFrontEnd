import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { DashboardApi } from '@dashboard/data-access/dashboard.api';
import { rxResource } from '@angular/core/rxjs-interop';
import { DatePipe } from '@angular/common';
import { DashboardCard } from "@dashboard/components/dashboard-card/dashboard-card";
import { Loading } from "@shared/ui/feedback/loading/loading";
import { ErrorFeedback } from "@shared/ui/feedback/error-feedback/error-feedback";
import { DashboardSearch } from "@dashboard/components/dashboard-search/dashboard-search";
import { EmptyResult } from "@shared/ui/feedback/empty-result/empty-result";

@Component({
  selector: 'app-dashboard-overview-page',
  imports: [DashboardCard, Loading, DashboardSearch, EmptyResult],
  templateUrl: './dashboard-overview-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardOverviewPage {

  public dashboardApi = inject(DashboardApi);
  public valueInputSearch = signal<string>("");

  listarTopicos = rxResource({
    params: () => ({
      filtro: this.valueInputSearch() as string
    }),
    stream: ({ params }) => {
      console.log(params.filtro)
      return this.dashboardApi.listarTopicos(params.filtro);
    }
  });
}
