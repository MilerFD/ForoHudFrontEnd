import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA, input } from '@angular/core';

@Component({
  selector: 'icon',
  imports: [],
  template: `
    <iconify-icon [icon] = "name()" [class]="class()"></iconify-icon>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class Icon {
  name = input.required<string>();
  class = input();
}
