import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-funcionamiento',
  imports: [RouterLink],
  templateUrl: './funcionamiento.html',
  styleUrl: './funcionamiento.css'
})
export class Funcionamiento {

  ejemploEstructura = `tutorial-angular/
├── public/
│   └── images/
├── src/
│   ├── app/
│   │   ├── pages/
│   │   ├── app.ts
│   │   ├── app.html
│   │   ├── app.css
│   │   └── app.routes.ts
│   ├── index.html
│   └── main.ts
├── angular.json
├── package.json
└── tsconfig.json`;

  ejemploComponente = `import { Component } from '@angular/core';

@Component({
  selector: 'app-ejemplo',
  imports: [],
  templateUrl: './ejemplo.html',
  styleUrl: './ejemplo.css'
})
export class Ejemplo {
  titulo = 'Mi componente Angular';
}`;

  ejemploTypeScript = `export class Ejemplo {
  mensaje = 'Hola Angular';

  cambiarMensaje() {
    this.mensaje = 'Contenido actualizado';
  }
}`;

  ejemploHtml = `<h2>{{ mensaje }}</h2>

<button (click)="cambiarMensaje()">
  Actualizar contenido
</button>`;

  ejemploCss = `.titulo {
  color: #dd0031;
  font-size: 2rem;
  margin-bottom: 20px;
}`;

  ejemploImagen = `<img src="/images/ejemplo.png"
     alt="Imagen de ejemplo">`;

  tituloDemo = 'Mi componente Angular';

  descripcionDemo = 'Este contenido pertenece al componente.';

  modificarDemo() {
    this.tituloDemo = 'Componente actualizado';
    this.descripcionDemo =
      'Angular ha actualizado las propiedades y la vista.';
  }

  restaurarDemo() {
    this.tituloDemo = 'Mi componente Angular';
    this.descripcionDemo =
      'Este contenido pertenece al componente.';
  }
}