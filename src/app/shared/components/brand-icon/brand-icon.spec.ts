import { TestBed } from '@angular/core/testing';
import { BrandIcon } from './brand-icon';

describe('BrandIcon', () => {
  it('dibuja el logo indicado como SVG decorativo', () => {
    const fixture = TestBed.createComponent(BrandIcon);
    fixture.componentRef.setInput('name', 'tiktok');
    fixture.detectChanges();
    const svg = (fixture.nativeElement as HTMLElement).querySelector('svg');

    expect(svg?.getAttribute('aria-hidden')).toBe('true');
    expect(svg?.querySelector('path')?.getAttribute('d')).toMatch(/^M12\.525/);
  });
});
