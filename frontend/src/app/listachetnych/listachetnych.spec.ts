import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Listachetnych } from './listachetnych';

describe('Listachetnych', () => {
  let component: Listachetnych;
  let fixture: ComponentFixture<Listachetnych>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Listachetnych],
    }).compileComponents();

    fixture = TestBed.createComponent(Listachetnych);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
