
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-primeros-pasos',
  imports: [RouterLink],
  templateUrl: './primeros-pasos.html',
  styleUrl: './primeros-pasos.css'
})
export class PrimerosPasos {

  nombre = 'Angular';
  mensaje = '¡Hola Mundo!';
  contador = 0;
  codigoRutas = `
import { Routes } from '@angular/router';
import { Introduccion } from './pages/introduccion/introduccion';

export const routes: Routes = [
  {
    path: 'introduccion',
    component: Introduccion
  }
];
`;

  cambiarMensaje() {
    this.contador++;

    this.mensaje = this.contador % 2 === 0
      ? '¡Hola Mundo!'
      : '¡Angular está funcionando!';
  }

}