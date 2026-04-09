import { Component } from '@angular/core';
import { BadgeAtom } from '@brejcha13320/design-system-bootstrap';

/**
 * Componente de información general de la aplicación.
 *
 * Muestra datos estáticos sobre la app como versión,
 * tecnología utilizada y autor.
 */
@Component({
  selector: 'app-about',
  imports: [BadgeAtom],
  templateUrl: './about.page.html',
})
export class AboutPage {
  appName = 'Angular Client';
  version = '1.0.0';
  author = 'Adrian Saavedra - Ingeniería de Sistemas';
  technology = 'Angular SPA';
}