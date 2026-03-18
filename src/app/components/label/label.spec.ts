import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabelComponent } from './label';
import { By } from '@angular/platform-browser';

describe(LabelComponent.name, () => {
  let component: LabelComponent;
  let fixture: ComponentFixture<LabelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LabelComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LabelComponent);
    fixture.componentRef.setInput('text', ''); // Set a default value for the required input
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render text from param with signals', () => {
    // Arrange / Given
    const expectedText = 'text-example';
    fixture.componentRef.setInput('text', expectedText);

    // Act / When
    fixture.detectChanges();
    const paragraph = fixture.debugElement.query(By.css('[data-test-id="paragraph"]'))
      .nativeElement as HTMLParagraphElement;

    // Assert / Then
    expect(paragraph.textContent).toBe(expectedText);
  });

  /* it('should render text from param old', () => {
    // Arrange / Given
    const expectedText = 'text-example';
    component.text = expectedText;

    // Act / When
    fixture.detectChanges();
    const paragraph = fixture.debugElement.query(By.css('[data-test-id="paragraph"]'))
      .nativeElement as HTMLParagraphElement;

    // Assert / Then
    expect(paragraph.textContent).toBe(expectedText);
  }); */
});
