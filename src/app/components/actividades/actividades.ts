import { Component } from '@angular/core';
import { TarjetaActividad } from '../tarjeta-actividad/tarjeta-actividad';

@Component({
  selector: 'app-actividades',
  imports: [TarjetaActividad],
  templateUrl: './actividades.html',
  styleUrl: './actividades.css',
})

export class Actividades {
  actividades = [
    {
      nombre: 'Fitness',
      descripcion: 'Entrena fuerza y mejora tu resistencia física.',
      imagen: '/images/fitness.jpg',
      etiqueta: 'Popular'
    },
    {
      nombre: 'Natación',
      descripcion: 'Mejora tu técnica y disfruta del entrenamiento acuático.',
      imagen: '/images/natacion.jpg',
      etiqueta: 'Bienestar'
    },
    {
      nombre: 'Pádel',
      descripcion: 'Diviértete y mejora tu juego con nuestros entrenamientos.',
      imagen: '/images/padel.jpg',
      etiqueta: 'En equipo'
    }
  ];
}
