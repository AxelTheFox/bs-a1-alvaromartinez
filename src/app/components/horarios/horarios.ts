import { Component } from '@angular/core';

@Component({
  selector: 'app-horarios',
  imports: [],
  templateUrl: './horarios.html',
  styleUrl: './horarios.css',
})
export class Horarios {
  dias = [
    { dia: 'Lunes', apertura: '06:30', cierre: '23:30' },
    { dia: 'Martes', apertura: '06:30', cierre: '23:30' },
    { dia: 'Miércoles', apertura: '06:30', cierre: '23:30' },
    { dia: 'Jueves', apertura: '06:30', cierre: '23:30' },
    { dia: 'Viernes', apertura: '06:30', cierre: '23:30' },
    { dia: 'Sábado', apertura: '07:00', cierre: '15:00' },
    { dia: 'Domingo', apertura: 'Cerrado', cierre: 'Cerrado' }
  ];
}
