import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

/** Page provisoire, remplacée par les vraies pages dans les jalons suivants. */
@Component({
  selector: 'app-placeholder-page',
  template: `<h1>{{ title }}</h1><p>Page à venir.</p>`,
})
export class PlaceholderPage {
  protected readonly title = inject(ActivatedRoute).snapshot.data['title'] as string;
}
