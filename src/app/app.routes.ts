import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/generator/generator.component').then(m => m.GeneratorComponent)
  },
  {
    path: '**',
    redirectTo: '' // Safely redirects any unknown routes (like /admin) back to home
  }
];