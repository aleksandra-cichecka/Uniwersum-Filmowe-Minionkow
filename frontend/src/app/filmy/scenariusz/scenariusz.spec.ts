import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Scenariusz } from './scenariusz';

describe('Scenariusz', () => {
  let component: Scenariusz;
  let fixture: ComponentFixture<Scenariusz>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Scenariusz],
    }).compileComponents();

    fixture = TestBed.createComponent(Scenariusz);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
