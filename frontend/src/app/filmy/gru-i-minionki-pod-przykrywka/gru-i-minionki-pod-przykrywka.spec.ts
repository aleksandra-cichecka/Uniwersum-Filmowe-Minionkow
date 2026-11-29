import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GruIMinionkiPodPrzykrywka } from './gru-i-minionki-pod-przykrywka';

describe('GruIMinionkiPodPrzykrywka', () => {
  let component: GruIMinionkiPodPrzykrywka;
  let fixture: ComponentFixture<GruIMinionkiPodPrzykrywka>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GruIMinionkiPodPrzykrywka],
    }).compileComponents();

    fixture = TestBed.createComponent(GruIMinionkiPodPrzykrywka);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
