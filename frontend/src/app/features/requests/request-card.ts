import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FeatureRequest } from '../../shared/request.model';
import { StatusBadge } from '../../shared/status-badge';

@Component({
  selector: 'app-request-card',
  imports: [DatePipe, RouterLink, StatusBadge],
  templateUrl: './request-card.html',
  styleUrl: './request-card.css',
})
export class RequestCard {
  @Input({ required: true }) request!: FeatureRequest;
  /** Affiche Modifier / Supprimer (demandeur, demande encore soumise). */
  @Input() editable = false;
  @Output() readonly remove = new EventEmitter<number>();
}
