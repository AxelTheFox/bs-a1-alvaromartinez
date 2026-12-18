import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-tarifas',
  imports: [CurrencyPipe],
  templateUrl: './tarifas.html',
  styleUrl: './tarifas.css',
})
export class Tarifas {
  tarifas = [{ nombre: 'Mensual', precio: 35 }, { nombre: 'Trimestral', precio: 90 }, { nombre: 'Anual', precio: 235 }];
}





