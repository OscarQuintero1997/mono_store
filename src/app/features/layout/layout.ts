import { ChangeDetectionStrategy, Component, ElementRef, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './components/footer/footer';
import { Navbar } from './components/navbar/navbar';
import { WhatsappFloat } from './components/whatsapp-float/whatsapp-float';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, Navbar, Footer, WhatsappFloat],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Layout {
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');

  /** Salta al contenido sin cambiar la URL (un `href="#..."` navegaría a "/" por `<base>`). */
  skipToContent(event: Event): void {
    event.preventDefault();
    this.main().nativeElement.focus();
  }
}
