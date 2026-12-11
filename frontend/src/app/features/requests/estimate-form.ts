import { Component, EventEmitter, Input, OnInit, Output, inject, signal } from '@angular/core';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';

import { ApiError } from '../../core/api';
import { CONFIDENCES, FeatureRequest } from '../../shared/request.model';
import { RequestsService } from './requests.service';

/** Une décimale maximum, comme l'API. */
export function oneDecimalValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  return typeof value === 'number' && Math.abs(value * 10 - Math.round(value * 10)) > 1e-9 ? { decimals: true } : null;
}

/** Estimation (effort + confiance) d'une demande, réservée au lead. Le score est calculé par l'API. */
@Component({
  selector: 'app-estimate-form',
  imports: [ReactiveFormsModule],
  template: `
    <form class="sheet" [formGroup]="form" (ngSubmit)="submit()" novalidate>
      <h2>Estimation</h2>

      @if (error(); as message) {
        <p class="banner" role="alert">{{ message }}</p>
      }

      <div class="field">
        <label for="effortDays">Effort (jours-hommes)</label>
        <input id="effortDays" type="number" min="0.1" step="0.1" formControlName="effortDays" />
        @if (form.controls.effortDays.touched && form.controls.effortDays.invalid) {
          <p class="field-error">Effort : supérieur à 0, 9 999,9 maximum, une décimale</p>
        }
      </div>

      <div class="field">
        <label for="confidence">Confiance (%)</label>
        <select id="confidence" formControlName="confidence">
          @for (value of confidences; track value) {
            <option [ngValue]="value">{{ value }}</option>
          }
        </select>
      </div>

      <button class="btn" type="submit" [disabled]="submitting()">Enregistrer l'estimation</button>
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
  `,
})
export class EstimateForm implements OnInit {
  @Input({ required: true }) request!: FeatureRequest;
  @Output() readonly estimated = new EventEmitter<FeatureRequest>();

  private readonly service = inject(RequestsService);

  protected readonly confidences = CONFIDENCES;
  protected readonly form = inject(NonNullableFormBuilder).group({
    effortDays: [
      null as number | null,
      [Validators.required, Validators.min(0.1), Validators.max(9999.9), oneDecimalValidator],
    ],
    confidence: [80, Validators.required],
  });
  protected readonly submitting = signal(false);
  protected readonly error = signal<string | null>(null);

  // Ré-estimation : on repart de l'estimation actuelle.
  ngOnInit(): void {
    if (this.request.effortDays !== null && this.request.confidence !== null) {
      this.form.patchValue({ effortDays: this.request.effortDays, confidence: this.request.confidence });
    }
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { effortDays, confidence } = this.form.getRawValue();
    this.submitting.set(true);
    this.error.set(null);
    this.service.estimate(this.request.id, { effortDays: effortDays!, confidence }).subscribe({
      next: (request) => {
        this.submitting.set(false);
        this.estimated.emit(request);
      },
      error: (err: ApiError) => {
        this.error.set(err.message);
        this.submitting.set(false);
      },
    });
  }
}
