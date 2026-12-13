import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Accordian } from './accordian/accordian';
import { Carousel } from './carousel/carousel';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { About } from './about/about';
@Component({
  imports: [Navbar, Home, Contact, About, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('proj1');
}
