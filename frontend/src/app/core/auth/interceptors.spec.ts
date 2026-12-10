import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';

import { ApiError } from '../api';
import { authInterceptor } from './auth.interceptor';
import { AuthService } from './auth.service';
import { errorInterceptor } from './error.interceptor';

describe('interceptors', () => {
  let client: HttpClient;
  let http: HttpTestingController;
  let auth: AuthService;
  let router: Router;

  beforeEach(() => {
    localStorage.setItem('fairshare.token', 'jwt-1');
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([authInterceptor, errorInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    client = TestBed.inject(HttpClient);
    http = TestBed.inject(HttpTestingController);
    auth = TestBed.inject(AuthService);
    router = TestBed.inject(Router);
  });

  afterEach(() => {
    http.verify();
    localStorage.clear();
  });

  it('ajoute le jeton Bearer sur les appels à l’API', () => {
    client.get('/api/requests').subscribe();
    const req = http.expectOne('/api/requests');
    expect(req.request.headers.get('Authorization')).toBe('Bearer jwt-1');
    req.flush([]);
  });

  it('n’ajoute pas le jeton hors de l’API', () => {
    client.get('https://example.com/data').subscribe();
    const req = http.expectOne('https://example.com/data');
    expect(req.request.headers.has('Authorization')).toBe(false);
    req.flush([]);
  });

  it('normalise l’enveloppe d’erreur de l’API', () => {
    let error: ApiError | undefined;
    client.get('/api/requests').subscribe({ error: (e: ApiError) => (error = e) });

    http.expectOne('/api/requests').flush(
      { error: { status: 403, code: 'FORBIDDEN', message: 'Accès refusé pour ce rôle', details: null } },
      { status: 403, statusText: 'Forbidden' },
    );

    expect(error).toEqual({ status: 403, code: 'FORBIDDEN', message: 'Accès refusé pour ce rôle', details: null });
  });

  it('renvoie une erreur lisible si le serveur est injoignable', () => {
    let error: ApiError | undefined;
    client.get('/api/requests').subscribe({ error: (e: ApiError) => (error = e) });

    http.expectOne('/api/requests').error(new ProgressEvent('error'));

    expect(error?.code).toBe('NETWORK_ERROR');
  });

  it('déconnecte et redirige vers /connexion sur un 401 hors /auth', () => {
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    client.get('/api/requests').subscribe({ error: () => undefined });

    http.expectOne('/api/requests').flush(
      { error: { status: 401, code: 'INVALID_TOKEN', message: 'Jeton invalide ou expiré', details: null } },
      { status: 401, statusText: 'Unauthorized' },
    );

    expect(auth.token()).toBeNull();
    expect(navigate).toHaveBeenCalledWith(['/connexion']);
  });

  it('ne déconnecte pas sur un 401 de /auth/login (identifiants incorrects)', () => {
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    let error: ApiError | undefined;
    client.post('/api/auth/login', {}).subscribe({ error: (e: ApiError) => (error = e) });

    http.expectOne('/api/auth/login').flush(
      { error: { status: 401, code: 'INVALID_CREDENTIALS', message: 'E-mail ou mot de passe incorrect', details: null } },
      { status: 401, statusText: 'Unauthorized' },
    );

    expect(error?.code).toBe('INVALID_CREDENTIALS');
    expect(auth.token()).toBe('jwt-1');
    expect(navigate).not.toHaveBeenCalled();
  });
});
