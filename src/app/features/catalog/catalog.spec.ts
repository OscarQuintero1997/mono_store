import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { Catalog } from './catalog';

describe('Catalog', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Catalog],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  async function render(category?: string): Promise<ComponentFixture<Catalog>> {
    const fixture = TestBed.createComponent(Catalog);
    if (category) {
      fixture.componentRef.setInput('category', category);
    }
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    return fixture;
  }

  function cards(fixture: ComponentFixture<Catalog>): number {
    return (fixture.nativeElement as HTMLElement).querySelectorAll('app-product-card').length;
  }

  function setControl(fixture: ComponentFixture<Catalog>, id: string, value: string): void {
    const control = (fixture.nativeElement as HTMLElement).querySelector<
      HTMLInputElement | HTMLSelectElement
    >(`#${id}`);
    if (!control) {
      throw new Error(`No existe #${id}`);
    }
    control.value = value;
    control.dispatchEvent(new Event(control instanceof HTMLSelectElement ? 'change' : 'input'));
    fixture.detectChanges();
  }

  it('sin categoría muestra todos los tenis', async () => {
    const fixture = await render();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('h1')?.textContent).toContain('Todos los tenis');
    expect(cards(fixture)).toBe(TestBed.inject(ProductService).all().length);
  });

  it('muestra y filtra la categoría recibida por query param', async () => {
    const fixture = await render('running');
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('h1')?.textContent).toContain('Running');
    expect(cards(fixture)).toBe(
      TestBed.inject(ProductService).filter({ category: 'running' }).length,
    );
  });

  it('filtra por búsqueda y muestra estado vacío con opción de limpiar', async () => {
    const fixture = await render();
    const element = fixture.nativeElement as HTMLElement;

    setControl(fixture, 'catalog-search', 'old skool');
    expect(cards(fixture)).toBe(1);
    expect(element.querySelector('[data-testid="result-count"]')?.textContent).toContain(
      '1 modelo encontrado',
    );

    setControl(fixture, 'catalog-search', 'zzz');
    expect(cards(fixture)).toBe(0);
    expect(element.textContent).toContain('No encontramos tenis');

    element.querySelector<HTMLButtonElement>('section > div button')?.click();
    fixture.detectChanges();
    expect(cards(fixture)).toBe(TestBed.inject(ProductService).all().length);
  });

  it('filtra por marca', async () => {
    const fixture = await render();
    setControl(fixture, 'catalog-brand', 'Converse');
    expect(cards(fixture)).toBe(1);
  });
});
