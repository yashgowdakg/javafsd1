import { Routes } from '@angular/router';
import { EmployeeListComponent } from './pages/employee-list/employee-list.component';
import { EmployeeFormComponent } from './pages/employee-form/employee-form.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'employees' },
  { path: 'employees', component: EmployeeListComponent, title: 'Employees | PeopleDesk' },
  { path: 'employees/new', component: EmployeeFormComponent, title: 'Add employee | PeopleDesk' },
  { path: 'employees/:id/edit', component: EmployeeFormComponent, title: 'Edit employee | PeopleDesk' },
  { path: '**', component: NotFoundComponent, title: 'Page not found | PeopleDesk' }
];