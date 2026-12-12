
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

  cambiarMensaje() {
    this.contador++;

    this.mensaje = this.contador % 2 === 0
      ? '¡Hola Mundo!'
      : '¡Angular está funcionando!';
  }

}