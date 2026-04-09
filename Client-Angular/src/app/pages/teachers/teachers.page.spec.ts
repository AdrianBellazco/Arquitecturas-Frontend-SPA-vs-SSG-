import { TestBed } from '@angular/core/testing';
import { TeachersPage } from './teachers.page';

describe('TeachersPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeachersPage],
    }).compileComponents();
  });

  it('debería crearse correctamente', () => {
    const fixture = TestBed.createComponent(TeachersPage);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});