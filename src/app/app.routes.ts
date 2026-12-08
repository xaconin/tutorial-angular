
import { Routes } from '@angular/router';

import { Justificacion } from './pages/justificacion/justificacion';
import { Instalacion } from './pages/instalacion/instalacion';
import { PrimerosPasos } from './pages/primeros-pasos/primeros-pasos';
import { Utilizacion } from './pages/utilizacion/utilizacion';
import { Funcionamiento } from './pages/funcionamiento/funcionamiento';
import { Conclusiones } from './pages/conclusiones/conclusiones';

export const routes: Routes = [
  { path: '', redirectTo: 'justificacion', pathMatch: 'full' },
  { path: 'justificacion', component: Justificacion },
  { path: 'instalacion', component: Instalacion },
  { path: 'primeros-pasos', component: PrimerosPasos },
  { path: 'utilizacion', component: Utilizacion },
  { path: 'funcionamiento', component: Funcionamiento },
  { path: 'conclusiones', component: Conclusiones },
  { path: '**', redirectTo: 'justificacion' }
];