import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Minionki } from './minionki';

describe('Minionki', () => {
  let component: Minionki;
  let fixture: ComponentFixture<Minionki>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Minionki],
    }).compileComponents();

    fixture = TestBed.createComponent(Minionki);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
