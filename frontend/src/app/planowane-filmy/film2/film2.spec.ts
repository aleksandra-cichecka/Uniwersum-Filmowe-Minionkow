import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Film2 } from './film2';

describe('Film2', () => {
  let component: Film2;
  let fixture: ComponentFixture<Film2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Film2],
    }).compileComponents();

    fixture = TestBed.createComponent(Film2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
