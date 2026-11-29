import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Zgloszenia } from './zgloszenia';

describe('Zgloszenia', () => {
  let component: Zgloszenia;
  let fixture: ComponentFixture<Zgloszenia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zgloszenia],
    }).compileComponents();

    fixture = TestBed.createComponent(Zgloszenia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
