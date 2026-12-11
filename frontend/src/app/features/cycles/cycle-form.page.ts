import { Component, Input, OnInit, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { ApiError } from '../../core/api';
import { CycleInput } from '../../shared/cycle.model';
import { dateRangeValidator } from './cycle.validators';
import { CyclesService } from './cycles.service';

/** Création (/cycles/nouveau) et modification (/cycles/:id/modifier). */
@Component({
  selector: 'app-cycle-form-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './cycle-form.page.html',
  styleUrl: './cycle-form.page.css',
})
export class CycleFormPage implements OnInit {
  /** Paramètre de route, absent à la création. */
  @Input() id?: string;

  private readonly service = inject(CyclesService);
  private readonly router = inject(Router);

  protected readonly form = inject(NonNullableFormBuilder).group(
    {
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      capacityDays: [null as number | null, [Validators.required, Validators.min(0.1), Validators.max(99999.9)]],
    },
    { validators: dateRangeValidator },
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
      next: (cycle) => {
        this.form.patchValue(cycle);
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
    const input: CycleInput = { ...this.form.getRawValue(), capacityDays: this.form.getRawValue().capacityDays! };
    const save$ = this.id ? this.service.update(Number(this.id), input) : this.service.create(input);
    save$.subscribe({
      next: (cycle) => this.router.navigate(['/cycles', cycle.id]),
      error: (err: ApiError) => {
        this.error.set(err.message);
        this.submitting.set(false);
      },
    });
  }
}
