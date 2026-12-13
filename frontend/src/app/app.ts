import { Component, OnInit, inject, signal, ElementRef, HostListener } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';
import { LogowanieComponent } from './logowanie/logowanie';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LogowanieComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  auth = inject(AuthService);
  private router = inject(Router);

  private eRef = inject(ElementRef);

  protected readonly title = signal('projekt');

  isFilmyOpen = false;
  isPlanowaneOpen = false;
  isLoginOpen = false;

  ngOnInit() {
    this.auth.checkAuth().subscribe();
  }

  toggleFilmy() {
    this.isFilmyOpen = !this.isFilmyOpen;
    this.isPlanowaneOpen = false;
  }

  togglePlanowane() {
    this.isPlanowaneOpen = !this.isPlanowaneOpen;
    this.isFilmyOpen = false;
  }

  toggleLogin() {
    this.isLoginOpen = !this.isLoginOpen;
    this.isFilmyOpen = false;
    this.isPlanowaneOpen = false;
  }

  wyloguj() {
    this.auth.logout().subscribe();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;

    const isClickOnLoginBtn = target.closest('.link-klik');
    const isClickInsideLogin = target.closest('.okno-logowania');

    const isClickOnFilmy = target.closest('.btn-filmy'); 
    const isClickOnPlanowane = target.closest('.btn-planowane');
    const isClickInsideDropdown = target.closest('.dropdown-menu');

    if (!isClickOnLoginBtn && !isClickInsideLogin && 
        !isClickOnFilmy && !isClickOnPlanowane && !isClickInsideDropdown) {
      
      this.isLoginOpen = false;
      this.isFilmyOpen = false;
      this.isPlanowaneOpen = false;
    }
  }

}
