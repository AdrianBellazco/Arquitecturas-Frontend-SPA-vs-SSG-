/**
 * Interfaz que representa los maestros.
 *
 * Contiene la información básica necesaria para mostrar un maestro
 * en la tabla o en cualquier componente de listado.
 *
 * */

export interface Teacher {
  id: number;
  name: string;
  lastname: string;
  email: string;
  department: string;
}