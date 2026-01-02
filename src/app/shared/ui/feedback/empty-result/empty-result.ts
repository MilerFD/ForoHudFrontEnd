import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'feedback-empty-result',
  imports: [],
  templateUrl: './empty-result.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmptyResult { }
