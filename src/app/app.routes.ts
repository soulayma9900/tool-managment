import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'tools/list', pathMatch: 'full' },
  {
    path: 'tools',
    children: [
      { 
        path: 'list', 
        loadComponent: () => import('./list/list/list.component').then(m => m.ListComponent) 
      },
      { 
        path: 'add', 
        loadComponent: () => import('./list/add-edit/add-edit.component').then(m => m.AddEditComponent) 
      },
      { 
        path: 'edit/:id', 
        loadComponent: () => import('./list/add-edit/add-edit.component').then(m => m.AddEditComponent) 
      }
    ]
  },
  { path: '**', redirectTo: 'tools/list', pathMatch: 'full' }
];
