import { Component } from '@angular/core';
import { Highlight } from './highlight';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

// Componente de teste necessário para testes em diretivas
@Component({
  template: `<span appHighlight [highlightColor]="colorName"> Texto</span>`,
  standalone: true,
  imports: [Highlight],
})
class TestHostComponent {
  colorName = 'blue';
}

describe('Highlight', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let component: TestHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    component = fixture.componentInstance;
  });

  it('should create an instance of HostComponent', () => {
    expect(component).toBeTruthy();
  });

  it('should  change background color based on directive param', () => {
    // Arrange / Given
    const expectedColor = 'red';
    component.colorName = expectedColor;

    // Act / When
    fixture.detectChanges();
    const elementDirective = fixture.debugElement.query(By.css('span'))
      .nativeElement as HTMLSpanElement;

    // Assert / Then

    expect(elementDirective.style.backgroundColor).toBe(expectedColor);
  });
});
