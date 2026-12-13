import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  imports: [RouterLink, NgbCarouselModule],
  standalone: true,
  selector: 'app-gru-i-minionki-pod-przykrywka',
  styleUrl: './gru-i-minionki-pod-przykrywka.css',
  templateUrl: './gru-i-minionki-pod-przykrywka.html',
})
export class GruIMinionkiPodPrzykrywka {
  public auth = inject(AuthService);

  reklamy = [
    { tytul: 'Gru i Minionki: Pod przykrywką', plakat: 'plakat-6.jpg', link: '/film/gru-i-minionki-pod-przykrywka' },
    { tytul: 'Jak ukraść Księżyc', plakat: 'plakat-1.jpg', link: '/film/jak-ukrasc-ksiezyc' },
    { tytul: 'Minionki rozrabiają', plakat: 'plakat-2.jpg', link: '/film/minionki-rozrabiaja' },
    { tytul: 'Minionki', plakat: 'plakat-3.jpg', link: '/film/minionki' },
    { tytul: 'Gru, Dru i Minionki', plakat: 'plakat-4.jpg', link: '/film/gru-dru-i-minionki' },
    { tytul: 'Minionki: Wejście Gru', plakat: 'plakat-5.jpg', link: '/film/minionki-wejscie-gru' },
  
    { tytul: 'Minionki i straszydła', plakat: 'plakat-7.jpg', link: '/film/minionki-i-straszydla' },
  ];
}
