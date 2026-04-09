/**
 * Interfaz que representa un curso.
 *
 * Contiene la información básica necesaria para mostrar un curso
 * en la tabla o en cualquier componente de listado.
 *
 * */
export interface Course {
  id: number;
  name: string;
  credits: number;
  semester: number;
  area: string;
}