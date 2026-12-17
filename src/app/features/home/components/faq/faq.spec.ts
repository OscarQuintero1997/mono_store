import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FAQ_ITEMS } from '../../../../core/data/faq.data';
import { Faq } from './faq';

describe('Faq', () => {
  let fixture: ComponentFixture<Faq>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Faq] }).compileComponents();
    fixture = TestBed.createComponent(Faq);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  it('renderiza una pregunta por ítem, todas cerradas', () => {
    const buttons = element.querySelectorAll('button[aria-expanded]');
    expect(buttons.length).toBe(FAQ_ITEMS.length);
    buttons.forEach((button) => expect(button.getAttribute('aria-expanded')).toBe('false'));
    expect(element.querySelectorAll('[role="region"][hidden]').length).toBe(FAQ_ITEMS.length);
  });

  it('abre y cierra la respuesta con aria-expanded y aria-controls', () => {
    const [first] = FAQ_ITEMS;
    const button = element.querySelector<HTMLButtonElement>(`#faq-button-${first.id}`);
    const panel = element.querySelector<HTMLElement>(`#faq-panel-${first.id}`);
    expect(button?.getAttribute('aria-controls')).toBe(panel?.id);

    button?.click();
    fixture.detectChanges();
    expect(button?.getAttribute('aria-expanded')).toBe('true');
    expect(panel?.hidden).toBe(false);
    expect(panel?.textContent).toContain(first.answer);

    button?.click();
    fixture.detectChanges();
    expect(button?.getAttribute('aria-expanded')).toBe('false');
    expect(panel?.hidden).toBe(true);
  });
});
