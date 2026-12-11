import { Component, EventEmitter, Input, OnChanges, OnInit, Output, inject, signal } from '@angular/core';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
} from '@angular/forms';
import { RouterLink } from '@angular/router';

import { ApiError } from '../../core/api';
import { Cycle } from '../../shared/cycle.model';
import { CapacityDetails, DecisionInput, DecisionValue, FeatureRequest, RequestStatus } from '../../shared/request.model';
import { CyclesService } from '../cycles/cycles.service';
import { RequestsService } from './requests.service';

// Confort d'interface : décisions proposées selon le statut. L'API reste juge (409 INVALID_TRANSITION).
const ALLOWED: Record<RequestStatus, DecisionValue[]> = {
  submitted: ['deferred', 'rejected'],
  estimated: ['accepted', 'deferred', 'rejected'],
  accepted: ['deferred'],
  deferred: ['accepted', 'rejected'],
  rejected: [],
};

const LABELS: Record<DecisionValue, string> = {
  accepted: 'Accepter',
  deferred: 'Reporter',
  rejected: 'Rejeter',
};

/** Raison de 10 caractères minimum (même règle que l'API) ; cycle obligatoire pour accepter. */
function decisionValidator(group: AbstractControl): ValidationErrors | null {
  const { decision, cycleId, reason } = group.value;
  const errors: ValidationErrors = {};
  if (reason.trim().length < 10) {
    errors['reason'] = true;
  }
  if (decision === 'accepted' && cycleId === null) {
    errors['cycleId'] = true;
  }
  return Object.keys(errors).length ? errors : null;
}

/** Accepter (dans un cycle), reporter ou rejeter une demande, avec justification. Réservé au lead. */
@Component({
  selector: 'app-decision-form',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form class="sheet" [formGroup]="form" (ngSubmit)="submit()" novalidate>
      <h2>Décision</h2>

      @if (error(); as message) {
        <p class="banner" role="alert">{{ message }}</p>
      }

      @if (capacity(); as c) {
        <div class="banner" role="alert">
          <p>
            Capacité du cycle dépassée : {{ c.used }} / {{ c.capacity }} jours-hommes déjà acceptés,
            {{ c.requested }} demandés.
          </p>
          @if (c.suggestions.length) {
            <p>Reporter ces demandes acceptées libérerait assez de place :</p>
            <ul>
              @for (s of c.suggestions; track s.id) {
                <li>
                  <a [routerLink]="['/demandes', s.id]">{{ s.title }}</a>
                  ({{ s.effortDays }} j-h, score {{ s.score }})
                </li>
              }
            </ul>
          } @else {
            <p>Aucun report de demandes acceptées ne suffit à libérer assez de place.</p>
          }
        </div>
      }

      <div class="field">
        <label for="decision">Décision</label>
        <select id="decision" formControlName="decision">
          @for (option of options; track option) {
            <option [ngValue]="option">{{ labels[option] }}</option>
          }
        </select>
      </div>

      @if (form.controls.decision.value === 'accepted') {
        <div class="field">
          <label for="cycleId">Cycle</label>
          <select id="cycleId" formControlName="cycleId">
            <option [ngValue]="null">Choisir un cycle…</option>
            @for (cycle of cycles(); track cycle.id) {
              <option [ngValue]="cycle.id">{{ cycle.name }} ({{ cycle.capacityDays }} j-h)</option>
            }
          </select>
          @if (form.controls.cycleId.touched && form.hasError('cycleId')) {
            <p class="field-error">Cycle obligatoire pour accepter une demande</p>
          }
        </div>
      }

      <div class="field">
        <label for="reason">Justification</label>
        <textarea id="reason" rows="3" formControlName="reason"></textarea>
        @if (form.controls.reason.touched && form.hasError('reason')) {
          <p class="field-error">Justification : 10 caractères minimum</p>
        }
      </div>

      <button class="btn" type="submit" [disabled]="submitting()">Consigner la décision</button>
    </form>
  `,
  styles: `
    :host {
      display: block;
    }
    h2 {
      margin: 0 0 var(--space-4);
      font-size: 1rem;
    }
    .banner p {
      margin: 0;
    }
    .banner p + p,
    .banner ul {
      margin-top: var(--space-2);
    }
    .banner ul {
      margin-bottom: 0;
      padding-left: var(--space-5);
    }
  `,
})
export class DecisionForm implements OnInit, OnChanges {
  @Input({ required: true }) request!: FeatureRequest;
  /** Émis après une décision consignée : le parent recharge la demande et le journal. */
  @Output() readonly decided = new EventEmitter<void>();

  private readonly service = inject(RequestsService);
  private readonly cyclesService = inject(CyclesService);
  private lastStatus?: RequestStatus;

  protected readonly labels = LABELS;
  protected options: DecisionValue[] = [];
  protected readonly cycles = signal<Cycle[]>([]);
  protected readonly form = inject(NonNullableFormBuilder).group(
    {
      decision: ['deferred' as DecisionValue],
      cycleId: [null as number | null],
      reason: [''],
    },
    { validators: decisionValidator },
  );
  protected readonly submitting = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly capacity = signal<CapacityDetails | null>(null);

  ngOnInit(): void {
    this.cyclesService.list(1, 100).subscribe({
      next: (res) => this.cycles.set(res.data),
      error: (err: ApiError) => this.error.set(err.message),
    });
  }

  // Le statut change après chaque décision : nouvelles options, formulaire remis à zéro.
  ngOnChanges(): void {
    if (this.request.status === this.lastStatus) {
      return;
    }
    this.lastStatus = this.request.status;
    this.options = ALLOWED[this.request.status];
    this.form.reset({ decision: this.options[0], cycleId: null, reason: '' });
    this.error.set(null);
    this.capacity.set(null);
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { decision, cycleId, reason } = this.form.getRawValue();
    const input: DecisionInput =
      decision === 'accepted'
        ? { decision, reason: reason.trim(), cycleId: cycleId! }
        : { decision, reason: reason.trim() };
    this.submitting.set(true);
    this.error.set(null);
    this.capacity.set(null);
    this.service.decide(this.request.id, input).subscribe({
      next: () => {
        this.submitting.set(false);
        this.decided.emit();
      },
      error: (err: ApiError) => {
        if (err.code === 'CAPACITY_EXCEEDED') {
          this.capacity.set(err.details as CapacityDetails);
        } else {
          this.error.set(err.message);
        }
        this.submitting.set(false);
      },
    });
  }
}
