import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { AlertType } from './alert-type';
import { Icon } from "@shared/ui/icon/icon";


const dataTipoMessage = [
  "alert-success",
  "alert-error",
  "alert-info",
  "alert-warning"
];
@Component({
  selector: 'app-alert-message',
  imports: [Icon],
  templateUrl: './alert-message.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AlertMessage {

  public title = input.required<string>();
  public type = input.required<AlertType>();
  public description = input<string>();
  public icon = input<string>();

  getClassAlert(value: AlertType): string {
    return "alert inline-block w-full " + dataTipoMessage[value];
  }

}
