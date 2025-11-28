import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
/*import {nombreClase en el ts de componente} from 'ruta archivo componente ts' */
import { Header } from './header/header'
import { Footer } from './footer/footer'
import { Menu } from './menu/menu'

@Component({
  selector: 'app-root',
  /* agregar nombre clase en el import */
  imports: [RouterOutlet, Header, Footer, Menu],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('DarioTamboParra-proyecto');
}
