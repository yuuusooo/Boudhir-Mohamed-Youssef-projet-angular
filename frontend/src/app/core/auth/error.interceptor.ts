import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

import { API_URL, toApiError } from '../api';
import { AuthService } from './auth.service';

/**
 * Normalise les erreurs en ApiError. Un 401 hors /auth (jeton expiré ou invalide)
 * déconnecte l'utilisateur et le renvoie vers /connexion.
 * Les 401 de /auth/* (identifiants incorrects, restauration de session) sont gérés par l'appelant.
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      const apiError = toApiError(err);
      if (apiError.status === 401 && !req.url.startsWith(`${API_URL}/auth/`)) {
        auth.logout();
        router.navigate(['/connexion']);
      }
      return throwError(() => apiError);
    }),
  );
};
