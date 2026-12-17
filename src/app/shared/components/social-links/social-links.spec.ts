import { TestBed } from '@angular/core/testing';
import { SocialLinks } from './social-links';

describe('SocialLinks', () => {
  it('enlaza Instagram y TikTok en una pestaña nueva con nombre accesible', () => {
    const fixture = TestBed.createComponent(SocialLinks);
    fixture.detectChanges();
    const links = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLAnchorElement>('a'),
    );

    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      'https://instagram.com',
      'https://tiktok.com',
    ]);
    for (const link of links) {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toContain('noopener');
      expect(link.getAttribute('aria-label')).toContain('se abre en una pestaña nueva');
    }
  });
});
