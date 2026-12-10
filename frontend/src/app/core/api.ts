import { HttpErrorResponse } from '@angular/common/http';

export const API_URL = '/api';

export interface ApiError {
  status: number;
  code: string;
  message: string;
  details: unknown;
}

/** Normalise une erreur HTTP en ApiError ({ error: { status, code, message, details } } côté API). */
export function toApiError(err: HttpErrorResponse): ApiError {
  const body = err.error?.error;
  if (body && typeof body.code === 'string') {
    return {
      status: body.status ?? err.status,
      code: body.code,
      message: body.message,
      details: body.details ?? null,
    };
  }
  if (err.status === 0) {
    return { status: 0, code: 'NETWORK_ERROR', message: 'Serveur injoignable', details: null };
  }
  return { status: err.status, code: 'UNKNOWN_ERROR', message: 'Une erreur est survenue', details: null };
}
