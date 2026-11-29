import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MinionkiWejscieGru } from './minionki-wejscie-gru';

describe('MinionkiWejscieGru', () => {
  let component: MinionkiWejscieGru;
  let fixture: ComponentFixture<MinionkiWejscieGru>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MinionkiWejscieGru],
    }).compileComponents();

    fixture = TestBed.createComponent(MinionkiWejscieGru);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
