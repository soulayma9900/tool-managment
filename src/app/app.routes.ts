import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Routes principales de l'application
const routes: Routes = [
  // Redirection vers la liste des outils par défaut
  { path: '', redirectTo: 'tools', pathMatch: 'full' },

  // Chargement paresseux (lazy loading) du module ToolManagment
  {
    path: 'tools',
    loadChildren: () =>
      import('./tool-managment/tool-managment.module').then(m => m.ToolManagmentModule)
  },

  // Page 404 si la route n'existe pas
  { path: '**', redirectTo: 'tools' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
