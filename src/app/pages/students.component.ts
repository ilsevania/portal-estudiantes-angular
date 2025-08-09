import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ALUMNOS } from '../shared/data/alumnos';
import { Alumno } from '../shared/models/alumno';
import { EdadPipe } from '../shared/pipes/edad.pipe';
import { EstadoPipe } from '../shared/pipes/estado.pipe';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, RouterModule, EdadPipe, EstadoPipe],
  templateUrl: './students.component.html',
  styleUrls: ['./students.component.scss']
})
export class StudentsComponent {
  alumnos = signal<Alumno[]>(ALUMNOS);
  query = signal<string>('');

  filtrados = computed(() => {
    const q = this.query().toLowerCase().trim();
    if (!q) return this.alumnos();
    return this.alumnos().filter(a =>
      `${a.nombre} ${a.apellido}`.toLowerCase().includes(q)
      || `${a.calificacion}`.includes(q)
      || `${a.pagoMensual}`.includes(q)
    );
  });
}
