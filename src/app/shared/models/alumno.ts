export interface Alumno {
  nombre: string;
  apellido: string;
  fechaNacimiento: string;     // 'YYYY-MM-DD'
  fechaInscripcion: string;    // 'YYYY-MM-DD'
  pagoMensual: number;         // MXN
  calificacion: number;        // 0-100
  asistencia: number;          // 0-1 (ej. 0.85 = 85%)
}
