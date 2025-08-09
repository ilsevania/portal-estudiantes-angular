import { Routes } from '@angular/router';
import { StudentsComponent } from './pages/students.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'estudiantes' },
  { path: 'estudiantes', component: StudentsComponent },
  { path: '**', redirectTo: 'estudiantes' }
];
