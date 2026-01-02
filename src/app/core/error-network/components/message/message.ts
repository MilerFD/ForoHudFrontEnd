import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Network } from '../../services/network.service';
import { AlertMessage } from "@shared/ui/feedback/alert-message/alert-message";
import { AlertType } from '@shared/ui/feedback/alert-message/alert-type';

@Component({
  selector: 'app-message',
  imports: [AlertMessage],
  templateUrl: './message.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Message {
  public networkService = inject(Network);
  public alertType = AlertType;
  public getDescription = computed<string | null>(() => {
    const dataApiError = this.networkService.dataResponse();
    return dataApiError?.kind === "network" ? dataApiError.message : null;
  })
}
