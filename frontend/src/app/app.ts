import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('projekt');

  isFilmyOpen = false;
  isPlanowaneOpen = false;

  toggleFilmy() {
    this.isFilmyOpen = !this.isFilmyOpen;
    this.isPlanowaneOpen = false; 
  }

  togglePlanowane() {
    this.isPlanowaneOpen = !this.isPlanowaneOpen;
    this.isFilmyOpen = false; 
  }


}
