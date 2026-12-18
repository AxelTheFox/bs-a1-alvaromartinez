import { Component, signal } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Actividades } from './components/actividades/actividades';
import { Tarifas } from './components/tarifas/tarifas';
import { Horarios } from './components/horarios/horarios';
import { Monitores } from './components/monitores/monitores';
import { Footer } from './components/footer/footer';
import { Faq } from './components/faq/faq';

@Component({
  imports: [Navbar, Hero, Actividades, Tarifas, Horarios, Monitores, Faq, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('PowerSport');
}
