import { Pipe, PipeTransform } from '@angular/core';

import { RequestStatus } from './request.model';

const LABELS: Record<RequestStatus, string> = {
  submitted: 'Soumise',
  estimated: 'Estimée',
  accepted: 'Acceptée',
  deferred: 'Reportée',
  rejected: 'Rejetée',
};

@Pipe({ name: 'statusLabel' })
export class StatusLabelPipe implements PipeTransform {
  transform(status: RequestStatus): string {
    return LABELS[status];
  }
}
