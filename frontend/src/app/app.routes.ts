import { Routes } from '@angular/router';

import { authGuard, guestGuard, roleGuard } from './core/auth/auth.guards';

const placeholder = () => import('./core/placeholder.page').then((m) => m.PlaceholderPage);

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'demandes' },
  { path: 'connexion', canActivate: [guestGuard], loadComponent: placeholder, data: { title: 'Connexion' } },
  { path: 'inscription', canActivate: [guestGuard], loadComponent: placeholder, data: { title: 'Inscription' } },
  { path: 'demandes', canActivate: [authGuard], loadComponent: placeholder, data: { title: 'Demandes' } },
  { path: 'cycles', canActivate: [authGuard], loadComponent: placeholder, data: { title: 'Cycles' } },
  { path: 'cycles/nouveau', canActivate: [roleGuard('lead')], loadComponent: placeholder, data: { title: 'Nouveau cycle' } },
  { path: '**', loadComponent: placeholder, data: { title: 'Page introuvable' } },
];
