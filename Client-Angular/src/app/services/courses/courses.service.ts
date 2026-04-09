import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Course } from '../../interfaces/courses.interface';
import { COURSES } from '../../data/courses.data';

/**
 * Servicio encargado de la gestión de cursos.
 *
 * Proporciona métodos para obtener información de cursos
 * desde el data local.
 *

 */
@Injectable({
  providedIn: 'root',
})
export class CoursesService {
 
  getAllCourses(): Observable<Course[]> {
    return of(COURSES);
  }
}