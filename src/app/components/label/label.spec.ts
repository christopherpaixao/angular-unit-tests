import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabelComponent } from './label';

describe(LabelComponent.name, () => {
  let component: LabelComponent;
  let fixture: ComponentFixture<LabelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LabelComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LabelComponent);
    fixture.componentRef.setInput('text', 'Test Label'); // <-- definir antes

    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render text from param', () => {
    fixture.componentRef.setInput('text', 'Test Label');
  });
});
