import { Component, signal } from '@angular/core';
import { LabelComponent } from './components/label/label';

@Component({
  selector: 'app-root',
  imports: [LabelComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('angular-unit-tests');
}
