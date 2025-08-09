import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'estado', standalone: true })
export class EstadoPipe implements PipeTransform {
  transform(calificacion: number): 'APROBADO' | 'REPROBADO' {
    return calificacion >= 70 ? 'APROBADO' : 'REPROBADO';
  }
}
