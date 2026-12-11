import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NEVER, Observable, of, throwError } from 'rxjs';
import { vi } from 'vitest';

import { AuthService, Role } from '../../core/auth/auth.service';
import { Cycle } from '../../shared/cycle.model';
import { FeatureRequest, RequestStatus } from '../../shared/request.model';
import { DashboardPage } from './dashboard.page';
import { DashboardService } from './dashboard.service';
import { DashboardData } from './dashboard.stats';

const cycle = (id: number, name: string, startDate: string, endDate: string, capacityDays: number): Cycle => ({
  id,
  name,
  startDate,
  endDate,
  capacityDays,
  createdAt: '',
});

const request = (id: number, status: RequestStatus, score: number | null, extra: Partial<FeatureRequest> = {}) =>
  ({ id, title: `Demande ${id}`, status, score, cycleId: null, effortDays: null, ...extra }) as FeatureRequest;

const current = cycle(2, 'Cycle de décembre', '2026-11-16', '2026-12-31', 30);
const older = cycle(1, 'Cycle d’octobre', '2026-10-01', '2026-11-15', 20);

// 6 demandes : 1 soumise, 1 estimée, 2 acceptées (5 + 7 j-h), 1 reportée, 1 rejetée.
const requests = [
  request(1, 'submitted', null),
  request(2, 'estimated', 10),
  request(3, 'accepted', 20, { cycleId: 2, effortDays: 5 }),
  request(4, 'accepted', 40, { cycleId: 2, effortDays: 7 }),
  request(5, 'deferred', 5),
  request(6, 'rejected', null),
];

const leadData: DashboardData = {
  scope: 'all',
  cycles: [current, older],
  activeCycle: current,
  activeCapacity: { cycleId: 2, capacityDays: 30, usedDays: 12, remainingDays: 18 },
  requests,
};

const stakeholderData: DashboardData = { ...leadData, scope: 'own', requests: requests.slice(0, 3) };

const emptyData: DashboardData = {
  scope: 'all',
  cycles: [],
  activeCycle: null,
  activeCapacity: null,
  requests: [],
};

const text = (element: Element | null | undefined) => (element?.textContent ?? '').replace(/\s+/g, ' ').trim();

describe('DashboardPage', () => {
  async function render(role: Role, load: () => Observable<DashboardData>) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: DashboardService, useValue: { load: vi.fn(load) } },
      ],
    });
    TestBed.inject(AuthService).currentUser.set({ id: 1, name: 'Alice', email: 'a@b.c', role, createdAt: '' });
    const fixture = TestBed.createComponent(DashboardPage);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  const kpis = (element: HTMLElement) =>
    Array.from(element.querySelectorAll('.kpis li')).map((li) => [text(li.querySelector('.label')), text(li.querySelector('.value'))]);

  it('affiche un état de chargement tant que les données ne sont pas arrivées', async () => {
    const element = await render('lead', () => NEVER);
    expect(element.textContent).toContain('Chargement');
  });

  it('affiche le message d’erreur et un bouton Réessayer', async () => {
    const element = await render('lead', () =>
      throwError(() => ({ status: 500, code: 'X', message: 'Serveur injoignable', details: null })),
    );
    expect(element.querySelector('[role="alert"]')!.textContent).toContain('Serveur injoignable');
    expect(element.textContent).toContain('Réessayer');
  });

  it('lead : affiche les quatre indicateurs calculés à partir des demandes', async () => {
    const element = await render('lead', () => of(leadData));
    expect(kpis(element)).toEqual([
      ['Demandes', '6'],
      ['En attente', '2'],
      ['Taux d\'acceptation', '50 %'],
      ['Score RICE moyen', '18.75'],
    ]);
    expect(element.querySelector('.kpis')!.textContent).toContain('dont 1 à estimer');
  });

  it('affiche la répartition par statut avec les valeurs réelles de chaque statut', async () => {
    const element = await render('lead', () => of(leadData));
    const rows = Array.from(element.querySelectorAll('app-donut-chart .legend li')).map((li) => [
      text(li.querySelector('.name')),
      text(li.querySelector('.num')),
    ]);
    expect(rows).toEqual([
      ['Soumise', '1'],
      ['Estimée', '1'],
      ['Acceptée', '2'],
      ['Reportée', '1'],
      ['Rejetée', '1'],
    ]);
    expect(element.querySelectorAll('app-donut-chart circle.arc').length).toBe(5);
    expect(text(element.querySelector('app-donut-chart .total'))).toBe('6');
  });

  it('affiche la capacité du cycle actif : anneau, capacité, utilisée et restante', async () => {
    const element = await render('lead', () => of(leadData));
    expect(element.textContent).toContain('Cycle de décembre');
    expect(text(element.querySelector('app-progress-ring .value'))).toBe('40 %');
        const rows = Array.from(element.querySelectorAll('.figures > div')).map((row) => [
      text(row.querySelector('dt')),
      text(row.querySelector('dd')),
    ]);
    expect(rows).toEqual([
      ['Capacité', '30 j-h'],
      ['Utilisée', '12 j-h'],
      ['Restante', '18 j-h'],
    ]);
  });

  it('affiche les décisions et les demandes en attente', async () => {
    const element = await render('lead', () => of(leadData));
    const rows = Array.from(element.querySelectorAll('.decisions li')).map((li) => [
      text(li.querySelector('.name')),
      text(li.querySelector('.figure')),
    ]);
    expect(rows).toEqual([
      ['Acceptée', '2 · 50 %'],
      ['Reportée', '1 · 25 %'],
      ['Rejetée', '1 · 25 %'],
    ]);
    expect(element.textContent).toContain('En attente : 1 à estimer · 1 à trancher');
  });

  it('affiche le score RICE moyen par statut, sans les statuts sans score', async () => {
    const element = await render('lead', () => of(leadData));
    const rows = Array.from(element.querySelectorAll('.rice li')).map((li) => [
      text(li.querySelector('.name')),
      text(li.querySelector('.figure')),
    ]);
    expect(rows).toEqual([
      ['Estimée', '10 · 1 demande'],
      ['Acceptée', '30 · 2 demandes'],
      ['Reportée', '5 · 1 demande'],
    ]);
  });

  it('lead : compare la capacité de chaque cycle et signale le cycle actif', async () => {
    const element = await render('lead', () => of(leadData));
    const rows = Array.from(element.querySelectorAll('.cycles li'));
    expect(rows.map((li) => text(li.querySelector('a')))).toEqual(['Cycle de décembre', 'Cycle d’octobre']);
    expect(rows.map((li) => text(li.querySelector('.legend')))).toEqual(['12 / 30 jours-hommes', '0 / 20 jours-hommes']);
    expect(rows.map((li) => li.querySelector('.tag') !== null)).toEqual([true, false]);
  });

  it('stakeholder : indicateurs sur ses demandes, capacité du cycle, pas de comparaison de cycles', async () => {
    const element = await render('stakeholder', () => of(stakeholderData));
    expect(kpis(element)[0]).toEqual(['Mes demandes', '3']);
    expect(text(element.querySelector('app-progress-ring .value'))).toBe('40 %');
    expect(element.querySelector('.cycles')).toBeNull();
    expect(element.textContent).not.toContain('Capacité par cycle');
  });

  it('sans demande : indicateurs vides sans valeur inventée', async () => {
    const element = await render('lead', () => of(emptyData));
    expect(kpis(element)).toEqual([
      ['Demandes', '0'],
      ['En attente', '0'],
      ['Taux d\'acceptation', '—'],
      ['Score RICE moyen', '—'],
    ]);
    expect(element.textContent).toContain('Aucune demande pour le moment.');
    expect(element.textContent).toContain('Aucune décision n\'a encore été prise.');
    expect(element.textContent).toContain('Aucune demande estimée');
    expect(element.querySelector('app-donut-chart')).toBeNull();
  });

  it('sans cycle : états vides pour la capacité et la comparaison', async () => {
    const element = await render('lead', () => of(emptyData));
    expect(element.textContent).toContain('Aucun cycle actif');
    expect(element.textContent).toContain('Aucun cycle pour le moment.');
    expect(element.querySelector('app-progress-ring')).toBeNull();
  });

  it('stakeholder sans demande : propose de soumettre une demande, pas le lead', async () => {
    const stakeholder = await render('stakeholder', () => of({ ...emptyData, scope: 'own' }));
    expect(stakeholder.querySelector('a[href="/demandes/nouvelle"]')).not.toBeNull();
  });

  it('lead sans demande : aucun lien de création', async () => {
    const lead = await render('lead', () => of(emptyData));
    expect(lead.querySelector('a[href="/demandes/nouvelle"]')).toBeNull();
  });
});
