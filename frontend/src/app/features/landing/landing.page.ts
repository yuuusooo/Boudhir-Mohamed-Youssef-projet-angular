import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CapacityBar } from '../../shared/capacity-bar';
import { StatusBadge } from '../../shared/status-badge';

/** Page d'accueil publique : présente le produit et mène à la connexion ou à l'inscription. */
@Component({
  selector: 'app-landing-page',
  imports: [RouterLink, CapacityBar, StatusBadge],
  templateUrl: './landing.page.html',
  styleUrl: './landing.page.css',
})
export class LandingPage {
  protected readonly problems = [
    { title: 'Demandes vagues', text: 'Un besoin mal formulé fait perdre des jours avant même de commencer.' },
    { title: 'Urgences concurrentes', text: 'Quand tout est prioritaire, plus rien ne l\'est.' },
    { title: 'Coût invisible', text: 'Chaque « oui » consomme une capacité que personne ne voit.' },
    { title: 'Décisions sans historique', text: 'Personne ne sait plus qui a décidé quoi, ni pourquoi.' },
  ];

  protected readonly steps = [
    { title: 'Soumettre', text: 'Le stakeholder décrit le problème, la portée (Reach) et l\'impact.' },
    { title: 'Estimer', text: 'Le lead renseigne l\'effort et la confiance. Le score RICE est calculé.' },
    { title: 'Arbitrer', text: 'Accepter, reporter ou rejeter, dans la limite de la capacité du cycle.' },
    { title: 'Tracer', text: 'Chaque décision est enregistrée avec sa justification.' },
  ];
}
