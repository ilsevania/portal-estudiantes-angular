import { Alumno } from '../models/alumno';

export const ALUMNOS: Alumno[] = [
  {
    nombre: 'Ana', apellido: 'López',
    fechaNacimiento: '2002-04-15',
    fechaInscripcion: '2023-09-01',
    pagoMensual: 1500, calificacion: 92, asistencia: 0.96
  },
  {
    nombre: 'Bruno', apellido: 'García',
    fechaNacimiento: '2001-11-30',
    fechaInscripcion: '2023-09-01',
    pagoMensual: 1500, calificacion: 68, asistencia: 0.78
  },
  {
    nombre: 'Carla', apellido: 'Ramírez',
    fechaNacimiento: '2003-02-10',
    fechaInscripcion: '2024-02-01',
    pagoMensual: 1800, calificacion: 84, asistencia: 0.88
  }
];
