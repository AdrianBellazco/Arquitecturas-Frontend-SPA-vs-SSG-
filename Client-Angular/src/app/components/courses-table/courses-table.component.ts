import { Component, Input } from '@angular/core';
import { Course } from '../../interfaces/courses.interface';

/**
 * Componente de tabla de cursos.
 *
 * Recibe un listado de cursos y los renderiza en una tabla.
 *
 * @example
 * ```html
 * <app-courses-table [courses]="courses"></app-courses-table>
 * ```
 */
@Component({
  selector: 'app-courses-table',
  templateUrl: './courses-table.component.html',
})
export class CoursesTableComponent {
  /**
   * Listado de cursos a mostrar en la tabla.
   * @type {Course[]}
   */
  @Input() courses: Course[] = [];
}