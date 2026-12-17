import { TestBed } from '@angular/core/testing';
import { Catalog } from './catalog';

describe('Catalog', () => {
  it('muestra la categoría recibida por query param', async () => {
    await TestBed.configureTestingModule({ imports: [Catalog] }).compileComponents();
    const fixture = TestBed.createComponent(Catalog);
    fixture.componentRef.setInput('category', 'running');
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('h1')?.textContent).toContain(
      'Running',
    );
  });

  it('sin categoría muestra todos los tenis', async () => {
    await TestBed.configureTestingModule({ imports: [Catalog] }).compileComponents();
    const fixture = TestBed.createComponent(Catalog);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('h1')?.textContent).toContain(
      'Todos los tenis',
    );
  });
});
