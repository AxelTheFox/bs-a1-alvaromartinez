import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Actividades } from './components/actividades/actividades';
import { Horarios } from './components/horarios/horarios';
import { Monitores } from './components/monitores/monitores';
import { Footer } from './components/footer/footer';

@Component({
  imports: [RouterOutlet, Navbar, Hero, Actividades, Horarios, Monitores, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('PowerSport');
}
