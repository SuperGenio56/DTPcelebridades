import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Header } from './header/header'
import { Footer } from './footer/footer'

import { Menu } from './menu/menu'
import { Biografia } from './biografia/biografia';
import { Galeria } from './galeria/galeria';
import { Premios } from './premios/premios';
import { Contacto } from './contacto/contacto';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, Menu, Biografia, Galeria, Premios, Contacto],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('DTPcelebridades-proyecto');
}
