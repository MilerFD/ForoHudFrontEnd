import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '@shared/services/auth/auth.service';
import { Icon } from '@shared/ui/icon/icon';

@Component({
  selector: 'auth-success',
  imports: [Icon, RouterLink],
  templateUrl: './auth-success.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthSuccess {
  public authService: AuthService = inject(AuthService);
}
