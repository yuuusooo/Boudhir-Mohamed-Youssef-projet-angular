import { TestBed } from '@angular/core/testing';

import { CapacityBar } from './capacity-bar';

describe('CapacityBar', () => {
  function render(used: number, capacity: number): HTMLElement {
    const fixture = TestBed.createComponent(CapacityBar);
    fixture.componentRef.setInput('used', used);
    fixture.componentRef.setInput('capacity', capacity);
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  it('remplit la barre selon la part de capacité utilisée', () => {
    const element = render(8, 32);
    expect(element.querySelector<HTMLElement>('.fill')!.style.width).toBe('25%');
  });

  it('affiche les jours utilisés et la capacité', () => {
    const element = render(8, 30);
    expect(element.querySelector('.legend')!.textContent).toContain('8 / 30 jours-hommes');
  });
});
