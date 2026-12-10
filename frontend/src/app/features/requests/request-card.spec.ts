import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { FeatureRequest } from '../../shared/request.model';
import { RequestCard } from './request-card';

const request = {
  id: 4,
  title: 'Export CSV',
  status: 'submitted',
  score: null,
  desiredDeadline: null,
  createdAt: '2026-12-10T10:00:00.000Z',
} as FeatureRequest;

describe('RequestCard', () => {
  function render(editable: boolean) {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(RequestCard);
    fixture.componentRef.setInput('request', request);
    fixture.componentRef.setInput('editable', editable);
    fixture.detectChanges();
    return fixture;
  }

  it('affiche le titre et le statut en français, sans actions', () => {
    const element: HTMLElement = render(false).nativeElement;

    expect(element.textContent).toContain('Export CSV');
    expect(element.textContent).toContain('Soumise');
    expect(element.querySelector('button')).toBeNull();
  });

  it("émet l'identifiant au clic sur Supprimer", () => {
    const fixture = render(true);
    let removed: number | undefined;
    fixture.componentInstance.remove.subscribe((id) => (removed = id));

    fixture.nativeElement.querySelector('button').click();

    expect(removed).toBe(4);
  });
});
