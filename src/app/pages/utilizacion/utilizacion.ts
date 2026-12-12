import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-utilizacion',
  imports: [RouterLink],
  templateUrl: './utilizacion.html',
  styleUrl: './utilizacion.css'
})
export class Utilizacion {

  // Mensaje utilizado en la demostración interactiva
  mensaje = 'Bienvenido a Angular';

  // Ejemplo de función que muestra un mensaje
  ejemploFuncion = `mostrarMensaje() {
  alert('Hola, estás utilizando Angular');
}`;

  // Ejemplo de botón asociado a un evento click
  ejemploBoton = `<button (click)="mostrarMensaje()">
  Mostrar mensaje
</button>`;

  // Ejemplo de propiedad y métodos del componente
  ejemploPropiedad = `mensaje = 'Bienvenido a Angular';

cambiarMensaje() {
  this.mensaje = 'Has interactuado con la aplicación';
}

restaurarMensaje() {
  this.mensaje = 'Bienvenido a Angular';
}`;

  // Ejemplo de interpolación y eventos
  ejemploPlantilla = `<h2>{{ mensaje }}</h2>

<button (click)="cambiarMensaje()">
  Cambiar mensaje
</button>

<button (click)="restaurarMensaje()">
  Restaurar
</button>`;

  // Ejemplo básico de RouterLink
  ejemploRouterLink = `<a routerLink="/instalacion">
  Instalación
</a>`;

  // Ejemplo de importación de RouterLink
  ejemploImportRouter = `import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-ejemplo',
  imports: [RouterLink],
  templateUrl: './ejemplo.html',
  styleUrl: './ejemplo.css'
})
export class Ejemplo {
}`;

  // Ejemplo de navegación entre capítulos
  ejemploNavegacion = `<a routerLink="/funcionamiento">
  Continuar al capítulo siguiente
</a>`;

  // Acción de la demostración interactiva
  cambiarMensaje() {
    this.mensaje = 'Has interactuado con la aplicación';
  }

  // Restaurar el mensaje inicial
  restaurarMensaje() {
    this.mensaje = 'Bienvenido a Angular';
  }
}