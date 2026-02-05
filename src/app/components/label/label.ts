import { Component, input } from '@angular/core';

@Component({
  selector: 'app-label',
  standalone: true,
  imports: [],
  templateUrl: './label.html',
  styleUrl: './label.scss',
})
export class LabelComponent {
  text = input.required<string>();
}
