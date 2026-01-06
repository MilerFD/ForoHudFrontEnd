import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthStatus } from '@shared/services/auth/auth-status';
import { AuthService } from '@shared/services/auth/auth.service';
import { Icon } from "@shared/ui/icon/icon";

@Component({
  selector: 'dashboard-header',
  imports: [RouterLink, Icon],
  templateUrl: './dashboard-header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardHeader {
  public authService: AuthService = inject(AuthService);
  protected readonly AuthStatus = AuthStatus;

  logout() {
    this.authService.logout();
  }
}
