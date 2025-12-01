import { Routes } from '@angular/router';
import { StudentsList } from './students-list/students-list';
import { StudentsDetail } from './students-detail/students-detail';

export const routes: Routes = [
  { path: '', component: StudentsList },
  { path: 'student/:id', component: StudentsDetail }
];
export class AppRoutingModule {}