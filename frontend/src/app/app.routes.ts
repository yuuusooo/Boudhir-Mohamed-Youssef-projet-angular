import { Routes } from '@angular/router';

import { authGuard, guestGuard, roleGuard } from './core/auth/auth.guards';

const placeholder = () => import('./core/placeholder.page').then((m) => m.PlaceholderPage);

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'demandes' },
  {
    path: 'connexion',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'inscription',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/register.page').then((m) => m.RegisterPage),
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./core/app-shell').then((m) => m.AppShell),
    children: [
      { path: 'demandes', loadComponent: placeholder, data: { title: 'Demandes' } },
      { path: 'cycles', loadComponent: placeholder, data: { title: 'Cycles' } },
      { path: 'cycles/nouveau', canActivate: [roleGuard('lead')], loadComponent: placeholder, data: { title: 'Nouveau cycle' } },
    ],
  },
  { path: '**', loadComponent: placeholder, data: { title: 'Page introuvable' } },
];
