/**
 * Listado de cursos disponibles en el sistema.
 *
 * Esta constante simula una fuente de datos (mock) que representa
 * información básica de cursos, utilizada para:
 * - Pruebas unitarias
 * - Desarrollo sin backend
 * - Ejercicios académicos
 *
 * 
 */


import { Course } from '../interfaces/courses.interface';

export const COURSES: Course[] = [
  { id: 1, name: 'Cálculo I', credits: 4, semester: 1, area: 'Matemáticas' },
  { id: 2, name: 'Programación I', credits: 3, semester: 1, area: 'Sistemas' },
  { id: 3, name: 'Física I', credits: 4, semester: 2, area: 'Ciencias' },
  { id: 4, name: 'Álgebra Lineal', credits: 3, semester: 2, area: 'Matemáticas' },
  { id: 5, name: 'Estructuras de Datos', credits: 3, semester: 3, area: 'Sistemas' },
  { id: 6, name: 'Base de Datos', credits: 3, semester: 4, area: 'Sistemas' },
  { id: 7, name: 'Redes I', credits: 3, semester: 5, area: 'Redes' },
  { id: 8, name: 'Ingeniería de Software', credits: 4, semester: 6, area: 'Sistemas' },
  { id: 9, name: 'Sistemas Operativos', credits: 3, semester: 5, area: 'Sistemas' },
  { id: 10, name: 'Arquitectura de Software', credits: 3, semester: 8, area: 'Sistemas' },
];