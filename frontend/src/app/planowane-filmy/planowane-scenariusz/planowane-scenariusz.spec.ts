import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlanowaneScenariusz } from './planowane-scenariusz';

describe('PlanowaneScenariusz', () => {
  let component: PlanowaneScenariusz;
  let fixture: ComponentFixture<PlanowaneScenariusz>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlanowaneScenariusz],
    }).compileComponents();

    fixture = TestBed.createComponent(PlanowaneScenariusz);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
