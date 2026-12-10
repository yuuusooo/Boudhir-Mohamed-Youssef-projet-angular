import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';

import { errorInterceptor } from '../../core/auth/error.interceptor';
import { LoginPage } from './login.page';

describe('LoginPage', () => {
  let fixture: ComponentFixture<LoginPage>;
  let http: HttpTestingController;
  let router: Router;
  let el: HTMLElement;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [LoginPage],
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([errorInterceptor])),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginPage);
    http = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
    el = fixture.nativeElement;
    await fixture.whenStable();
  });

  afterEach(() => {
    http.verify();
    localStorage.clear();
  });

  function type(selector: string, value: string): void {
    const input = el.querySelector<HTMLInputElement>(selector)!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
  }

  async function submit(): Promise<void> {
    el.querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
  }

  it('affiche les erreurs et n’appelle pas l’API si le formulaire est vide', async () => {
    await submit();

    http.expectNone('/api/auth/login');
    expect(el.textContent).toContain('E-mail requis');
    expect(el.textContent).toContain('Mot de passe requis');
  });

  it('envoie les identifiants puis redirige vers /demandes', async () => {
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    type('#email', 'alice@example.com');
    type('#password', 'secret123');

    await submit();

    const req = http.expectOne('/api/auth/login');
    expect(req.request.body).toEqual({ email: 'alice@example.com', password: 'secret123' });
    req.flush({
      token: 'jwt-1',
      user: { id: 1, name: 'Alice', email: 'alice@example.com', role: 'lead', createdAt: '2026-12-10T10:00:00.000Z' },
    });

    expect(navigate).toHaveBeenCalledWith(['/demandes']);
  });

  it('affiche le message de l’API si les identifiants sont incorrects', async () => {
    type('#email', 'alice@example.com');
    type('#password', 'mauvais-mot-de-passe');

    await submit();

    http.expectOne('/api/auth/login').flush(
      { error: { status: 401, code: 'INVALID_CREDENTIALS', message: 'E-mail ou mot de passe incorrect', details: null } },
      { status: 401, statusText: 'Unauthorized' },
    );
    await fixture.whenStable();

    expect(el.querySelector('[role="alert"]')?.textContent).toContain('E-mail ou mot de passe incorrect');
  });
});
