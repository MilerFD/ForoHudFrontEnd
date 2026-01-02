import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FormUtils } from '@utils/form.utils';
import { Icon } from "@shared/ui/icon/icon";

@Component({
  selector: 'input-email',
  imports: [Icon, ReactiveFormsModule],
  templateUrl: './input-email.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputEmail {
  label = input.required<string>();
  controlName = input.required<string>();
  formGroup = input.required<FormGroup>();
  icon = input<string>();
  formUtils = FormUtils;

  get formControl(): FormControl {
    return this.formGroup().get(this.controlName()) as FormControl;
  }
}
