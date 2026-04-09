import { TestBed } from '@angular/core/testing';
import { CoursesPage } from './courses.page';

describe('CoursesPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoursesPage],
    }).compileComponents();
  });

  it('debería crearse correctamente', () => {
    const fixture = TestBed.createComponent(CoursesPage);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});