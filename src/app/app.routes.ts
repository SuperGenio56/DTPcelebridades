import { Routes } from '@angular/router';

import { Inicio } from './inicio/inicio';
import { Biografia } from './biografia/biografia';
import { Galeria } from './galeria/galeria';
import { Premios } from './premios/premios';
import { Contacto } from './contacto/contacto';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'inicio', component: Inicio },
  { path: 'biografia', component: Biografia },
  { path: 'galeria', component: Galeria },
  { path: 'premios', component: Premios },
  { path: 'contacto', component: Contacto },
];
