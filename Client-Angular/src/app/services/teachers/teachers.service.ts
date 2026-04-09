import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Teacher } from '../../interfaces/teachers.interface';
import { TEACHERS } from '../../data/teachers.data';

/**
 * Servicio encargado de la gestión de docentes.
 *
 * Proporciona métodos para obtener información de docentes
 * desde el data local.
 *
 */
@Injectable({
  providedIn: 'root',
})
export class TeachersService {
 
  getAllTeachers(): Observable<Teacher[]> {
    return of(TEACHERS);
  }
}