import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Film1 } from './film1';

describe('Film1', () => {
  let component: Film1;
  let fixture: ComponentFixture<Film1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Film1],
    }).compileComponents();

    fixture = TestBed.createComponent(Film1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
