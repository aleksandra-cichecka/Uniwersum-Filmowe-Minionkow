import { Component, OnInit, inject, signal, ElementRef, HostListener } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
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

  wyloguj() {
    this.auth.logout().subscribe(() => {
      this.isPlanowaneOpen = false;
      this.router.navigate(['/']);
    });
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    const clickedInside = this.eRef.nativeElement.contains(event.target);
    if (!clickedInside) {
      this.isFilmyOpen = false;
      this.isPlanowaneOpen = false;
    }
  }

}
