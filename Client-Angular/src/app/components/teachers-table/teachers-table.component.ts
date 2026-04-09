import { Component, Input } from '@angular/core';
import { Teacher } from '../../interfaces/teachers.interface';

/**
 * Componente de tabla de docentes.
 *
 * Recibe un listado de docentes y los renderiza en una tabla.
 *
 * @example
 * ```html
 * <app-teachers-table [teachers]="teachers"></app-teachers-table>
 * ```
 */
@Component({
  selector: 'app-teachers-table',
  templateUrl: './teachers-table.component.html',
})
export class TeachersTableComponent {
  /**
   * Listado de docentes a mostrar en la tabla.
   * @type {Teacher[]}
   */
  @Input() teachers: Teacher[] = [];
}