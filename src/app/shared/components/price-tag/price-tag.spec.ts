import { TestBed } from '@angular/core/testing';
import { PriceTag } from './price-tag';

describe('PriceTag', () => {
  function render(price: number, compareAtPrice?: number): HTMLElement {
    const fixture = TestBed.createComponent(PriceTag);
    fixture.componentRef.setInput('price', price);
    fixture.componentRef.setInput('compareAtPrice', compareAtPrice);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('muestra solo el precio cuando no hay oferta', () => {
    const element = render(185000);
    expect(element.querySelector('[data-testid="price"]')?.textContent).toBe('$185.000');
    expect(element.querySelector('[data-testid="discount-badge"]')).toBeNull();
  });

  it('muestra precio anterior tachado y badge % OFF', () => {
    const element = render(220000, 260000);
    expect(element.querySelector('.line-through')?.textContent).toContain('$260.000');
    expect(element.querySelector('[data-testid="discount-badge"]')?.textContent).toBe('15% OFF');
  });
});
