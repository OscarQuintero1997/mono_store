import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Layout } from './layout';

describe('Layout', () => {
  it('compone navbar, contenido principal y footer', async () => {
    await TestBed.configureTestingModule({
      imports: [Layout],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(Layout);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('app-navbar')).not.toBeNull();
    expect(element.querySelector('main#main-content router-outlet')).not.toBeNull();
    expect(element.querySelector('app-footer')).not.toBeNull();
  });

  it('el enlace de salto enfoca el contenido principal', async () => {
    await TestBed.configureTestingModule({
      imports: [Layout],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(Layout);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector<HTMLAnchorElement>('a[href="#main-content"]')?.click();
    expect(document.activeElement?.id).toBe('main-content');
  });
});
