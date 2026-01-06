import { Component, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FormUtils } from '@utils/form.utils';
import { Icon } from "@shared/ui/icon/icon";

@Component({
  selector: 'input-password',
  imports: [ReactiveFormsModule, Icon],
  templateUrl: './input-password.component.html',
})
export class InputPassword {

  label = input.required<string>();
  icon = input<string>();
  controlName = input.required<string>();
  formGroup = input.required<FormGroup>();
  formUtils = FormUtils;
  showPassword = signal<boolean>(false);

  get formControl(): FormControl {
    return this.formGroup().get(this.controlName()) as FormControl;
  }

  updateShowPassword() {
    if (this.showPassword() === true) {
      this.showPassword.set(false);
      return;
    }
    this.showPassword.set(true);
  }
}
