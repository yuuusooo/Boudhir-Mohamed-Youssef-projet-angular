import { Routes } from '@angular/router';

import { authGuard, guestGuard, roleGuard } from './core/auth/auth.guards';

const placeholder = () => import('./core/placeholder.page').then((m) => m.PlaceholderPage);

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/landing/landing.page').then((m) => m.LandingPage),
  },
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
      {
        path: 'tableau-de-bord',
        loadComponent: () => import('./features/dashboard/dashboard.page').then((m) => m.DashboardPage),
      },
      {
        path: 'demandes',
        loadComponent: () => import('./features/requests/request-list.page').then((m) => m.RequestListPage),
      },
      {
        path: 'demandes/nouvelle',
        canActivate: [roleGuard('stakeholder')],
        loadComponent: () => import('./features/requests/request-form.page').then((m) => m.RequestFormPage),
      },
      {
        path: 'demandes/:id',
        loadComponent: () => import('./features/requests/request-detail.page').then((m) => m.RequestDetailPage),
      },
      {
        path: 'demandes/:id/modifier',
        canActivate: [roleGuard('stakeholder')],
        loadComponent: () => import('./features/requests/request-form.page').then((m) => m.RequestFormPage),
      },
      {
        path: 'cycles',
        loadComponent: () => import('./features/cycles/cycle-list.page').then((m) => m.CycleListPage),
      },
      {
        path: 'cycles/nouveau',
        canActivate: [roleGuard('lead')],
        loadComponent: () => import('./features/cycles/cycle-form.page').then((m) => m.CycleFormPage),
      },
      {
        path: 'cycles/:id/modifier',
        canActivate: [roleGuard('lead')],
        loadComponent: () => import('./features/cycles/cycle-form.page').then((m) => m.CycleFormPage),
      },
      {
        path: 'cycles/:id',
        canActivate: [roleGuard('lead')],
        loadComponent: () => import('./features/cycles/cycle-dashboard.page').then((m) => m.CycleDashboardPage),
      },
    ],
  },
  { path: '**', loadComponent: placeholder, data: { title: 'Page introuvable' } },
];
