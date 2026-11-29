import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JakUkrascKsiezyc } from './jak-ukrasc-ksiezyc';

describe('JakUkrascKsiezyc', () => {
  let component: JakUkrascKsiezyc;
  let fixture: ComponentFixture<JakUkrascKsiezyc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JakUkrascKsiezyc],
    }).compileComponents();

    fixture = TestBed.createComponent(JakUkrascKsiezyc);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
