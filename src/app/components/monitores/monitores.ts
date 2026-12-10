import { Component } from '@angular/core';

@Component({
  selector: 'app-monitores',
  imports: [],
  templateUrl: './monitores.html',
  styleUrl: './monitores.css',
})
export class Monitores {
  monitores = [
    {
      nombre: 'Carlos Martínez',
      especialidad: 'Entrenador personal',
      imagen: '/images/carlos.webp'
    },
    {
      nombre: 'Laura García',
      especialidad: 'Instructora de natación',
      imagen: '/images/laura.webp'
    },
    {
      nombre: 'David López',
      especialidad: 'Entrenador de pádel',
      imagen: '/images/david.webp'
    }
  ];
}
