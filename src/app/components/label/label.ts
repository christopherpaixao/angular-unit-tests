import { Component, Input, input } from '@angular/core';

@Component({
  selector: 'app-label',
  standalone: true,
  imports: [],
  templateUrl: './label.html',
  styleUrl: './label.scss',
})
export class LabelComponent {
  /* @Input({ required: true })
  text = 'text-example'; */

  text = input.required<string>();
}
