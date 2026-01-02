import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DashboardHeader } from '@dashboard/components/dashboard-header/dashboard-header';

@Component({
  selector: 'dashboard-layout',
  imports: [RouterOutlet, DashboardHeader],
  templateUrl: './dashboard-layout.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardLayout { }
