/**
 * Listado de maestros disponibles en el sistema.
 *
 * Esta constante simula una fuente de datos (mock) que representa
 * información básica de cursos, utilizada para:
 * - Pruebas unitarias
 * - Desarrollo sin backend
 * - Ejercicios académicos
 *
 * 
 */

import { Teacher } from '../interfaces/teachers.interface';

export const TEACHERS: Teacher[] = [
  { id: 1, name: 'Carlos', lastname: 'Ramírez', email: 'carlos.ramirez@uceva.edu.co', department: 'Sistemas' },
  { id: 2, name: 'Ana', lastname: 'Gómez', email: 'ana.gomez@uceva.edu.co', department: 'Matemáticas' },
  { id: 3, name: 'Luis', lastname: 'Martínez', email: 'luis.martinez@uceva.edu.co', department: 'Ciencias' },
  { id: 4, name: 'María', lastname: 'López', email: 'maria.lopez@uceva.edu.co', department: 'Redes' },
  { id: 5, name: 'Jorge', lastname: 'Fernández', email: 'jorge.fernandez@uceva.edu.co', department: 'Sistemas' },
  { id: 6, name: 'Paola', lastname: 'Ríos', email: 'paola.rios@uceva.edu.co', department: 'Matemáticas' },
  { id: 7, name: 'Andrés', lastname: 'Torres', email: 'andres.torres@uceva.edu.co', department: 'Ciencias' },
  { id: 8, name: 'Lucía', lastname: 'Mendoza', email: 'lucia.mendoza@uceva.edu.co', department: 'Sistemas' },
  { id: 9, name: 'Sofía', lastname: 'Pérez', email: 'sofia.perez@uceva.edu.co', department: 'Redes' },
  { id: 10, name: 'Miguel', lastname: 'Castro', email: 'miguel.castro@uceva.edu.co', department: 'Sistemas' },
];