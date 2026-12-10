import { Component, Input, OnInit, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { ApiError } from '../../core/api';
import { IMPACTS, RequestInput } from '../../shared/request.model';
import { deadlineReasonValidator } from './request.validators';
import { RequestsService } from './requests.service';

/** Création (/demandes/nouvelle) et modification (/demandes/:id/modifier). */
@Component({
  selector: 'app-request-form-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './request-form.page.html',
  styleUrl: './request-form.page.css',
})
export class RequestFormPage implements OnInit {
  /** Paramètre de route, absent à la création. */
  @Input() id?: string;

  private readonly service = inject(RequestsService);
  private readonly router = inject(Router);

  protected readonly impacts = IMPACTS;
  protected readonly form = inject(NonNullableFormBuilder).group(
    {
      title: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(150)]],
      problem: ['', [Validators.required, Validators.minLength(10)]],
      goal: ['', [Validators.required, Validators.minLength(10)]],
      expectedValue: [''],
      reach: [null as number | null, [Validators.required, Validators.min(1), Validators.pattern(/^\d+$/)]],
      impact: [1, Validators.required],
      desiredDeadline: [''],
      deadlineReason: [''],
    },
    { validators: deadlineReasonValidator },
  );
  protected readonly loading = signal(false);
  protected readonly submitting = signal(false);
  protected readonly error = signal<string | null>(null);

  ngOnInit(): void {
    if (!this.id) {
      return;
    }
    this.loading.set(true);
    this.service.get(Number(this.id)).subscribe({
      next: (request) => {
        this.form.patchValue({
          ...request,
          expectedValue: request.expectedValue ?? '',
          desiredDeadline: request.desiredDeadline ?? '',
          deadlineReason: request.deadlineReason ?? '',
        });
        this.loading.set(false);
      },
      error: (err: ApiError) => {
        this.error.set(err.message);
        this.loading.set(false);
      },
    });
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.error.set(null);
    const save$ = this.id
      ? this.service.update(Number(this.id), this.toInput())
      : this.service.create(this.toInput());
    save$.subscribe({
      next: (request) => this.router.navigate(['/demandes', request.id]),
      error: (err: ApiError) => {
        this.error.set(err.message);
        this.submitting.set(false);
      },
    });
  }

  // L'API attend null (et non une chaîne vide) pour les champs facultatifs.
  private toInput(): RequestInput {
    const value = this.form.getRawValue();
    return {
      ...value,
      reach: value.reach!,
      expectedValue: value.expectedValue.trim() || null,
      desiredDeadline: value.desiredDeadline || null,
      deadlineReason: value.desiredDeadline ? value.deadlineReason : null,
    };
  }
}
