import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GruDruIMinionki } from './gru-dru-i-minionki';

describe('GruDruIMinionki', () => {
  let component: GruDruIMinionki;
  let fixture: ComponentFixture<GruDruIMinionki>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GruDruIMinionki],
    }).compileComponents();

    fixture = TestBed.createComponent(GruDruIMinionki);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
