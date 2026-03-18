import { Directive, ElementRef, inject, input, OnChanges, Renderer2 } from '@angular/core';

@Directive({
  standalone: true,
  selector: '[appHighlight]',
})
export class Highlight implements OnChanges {
  public highlightColor = input('');

  private elementRef = inject(ElementRef);
  private renderer = inject(Renderer2);

  ngOnChanges() {
    this.renderer.setStyle(
      this.elementRef.nativeElement,
      'background-color',
      this.highlightColor(),
    );
  }
}
