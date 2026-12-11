import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-tarjeta-actividad',
  styleUrl: './tarjeta-actividad.css',
  templateUrl: './tarjeta-actividad.html',
})
export class TarjetaActividad {
  @Input() actividad!: {
    nombre: string,
    descripcion: string,
    imagen: string,
    etiqueta: string
  };
}
