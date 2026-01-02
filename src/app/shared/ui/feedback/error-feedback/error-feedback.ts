import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'error-feedback',
  imports: [],
  templateUrl: './error-feedback.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ErrorFeedback {
  public title = input.required<String>();
  public message = input<String>();
}
