import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-faq',
  styleUrl: './faq.css',
  templateUrl: './faq.html',
})
export class Faq {
  preguntas = [
    { pregunta: "¿Qué horario tiene PowerSport?", respuesta: "Abrimos de lunes a viernes de 6:30 a 23:30 y sábados de 7 a 15" },
    { pregunta: "¿Qué actividades puedo realizar?", respuesta: "Disponemos de actividades de fitness, natación y pádel" },
    { pregunta: "¿Puedo recibir ayuda de un monitor?", respuesta: "Sí, contamos con profesionales espcializados que estarán dispuestos a ayudar y a mejorar" },
    { pregunta: "¿Cómo puedo contactar con PowerSport?", respuesta: "Puedes contactar a través del teléfono 965 00 00 00 o del correo info@powersport.es" }
  ];
}
