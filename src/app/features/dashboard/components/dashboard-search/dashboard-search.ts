import { ChangeDetectionStrategy, Component, effect, output, signal } from '@angular/core';

@Component({
  selector: 'dashboard-search',
  imports: [],
  templateUrl: './dashboard-search.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardSearch {
  public searchChange = output<string>();


  public inputSearch = signal<string>("");

  effectInputSearch = effect((onCleanUp) => {

    const inputSearch = this.inputSearch();

    const timeout = setTimeout(() => {
      this.searchChange.emit(inputSearch);
    }, 400);

    onCleanUp(() => {
      clearTimeout(timeout);
    });

  });
}
