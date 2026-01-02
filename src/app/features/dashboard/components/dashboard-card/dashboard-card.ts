import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ListTopicoDto } from '@shared/models/list-topico.dto';

@Component({
  selector: 'dashboard-card',
  imports: [DatePipe],
  templateUrl: './dashboard-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardCard {
  public topicos = input.required<ListTopicoDto>();
}
