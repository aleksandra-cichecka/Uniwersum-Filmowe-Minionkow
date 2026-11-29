import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MinionkiRozrabiaja } from './minionki-rozrabiaja';

describe('MinionkiRozrabiaja', () => {
  let component: MinionkiRozrabiaja;
  let fixture: ComponentFixture<MinionkiRozrabiaja>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MinionkiRozrabiaja],
    }).compileComponents();

    fixture = TestBed.createComponent(MinionkiRozrabiaja);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
