import { Component, signal } from '@angular/core';
import { Header } from "./header/header";
import { RouterOutlet } from '@angular/router';
import { Home } from "./home/home";
import { About } from "./about/about";
import { Contact } from "./contact/contact";

@Component({
  selector: 'app-root',
  imports: [Header, RouterOutlet, Home, About, Contact],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Fozle Rabbi');
}
