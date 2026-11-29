import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MinionkiIStraszydla } from './minionki-i-straszydla';

describe('MinionkiIStraszydla', () => {
  let component: MinionkiIStraszydla;
  let fixture: ComponentFixture<MinionkiIStraszydla>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MinionkiIStraszydla],
    }).compileComponents();

    fixture = TestBed.createComponent(MinionkiIStraszydla);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
