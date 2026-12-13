import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  imports: [RouterLink, NgbCarouselModule],
  standalone: true,
  selector: 'app-gru-dru-i-minionki',
  styleUrl: './gru-dru-i-minionki.css',
  templateUrl: './gru-dru-i-minionki.html',
})
export class GruDruIMinionki {
  public auth = inject(AuthService);

  reklamy = [
    { tytul: 'Gru, Dru i Minionki', plakat: 'plakat-4.jpg', link: '/film/gru-dru-i-minionki' },
    { tytul: 'Jak ukraść Księżyc', plakat: 'plakat-1.jpg', link: '/film/jak-ukrasc-ksiezyc' },
    { tytul: 'Minionki rozrabiają', plakat: 'plakat-2.jpg', link: '/film/minionki-rozrabiaja' },
    { tytul: 'Minionki', plakat: 'plakat-3.jpg', link: '/film/minionki' },
    { tytul: 'Minionki: Wejście Gru', plakat: 'plakat-5.jpg', link: '/film/minionki-wejscie-gru' },
    { tytul: 'Gru i Minionki: Pod przykrywką', plakat: 'plakat-6.jpg', link: '/film/gru-i-minionki-pod-przykrywka' },
    { tytul: 'Minionki i straszydła', plakat: 'plakat-7.jpg', link: '/film/minionki-i-straszydla' },
  ];

  pytania = [
    {
      tresc: 'Kim jest Dru dla Gru?',
      opcje: ['bratem ciotecznym', 'bratem bliźniakiem', 'młodszym bratem', 'ojcem'],
      poprawna: 'bratem bliźniakiem',
      wybrana: '' 
    },
    {
      tresc: 'Kto jest złoczyńcą?',
      opcje: ['Gru', 'Dru', 'Mel', 'Balthazar Bratt'],
      poprawna: 'Balthazar Bratt',
      wybrana: ''
    },
    {
      tresc: 'Co chciałaby zobaczyć Agnes?',
      opcje: ['Konia', 'Owce', 'Różowego Minionka', 'Jednorożca'],
      poprawna: 'Jednorożca',
      wybrana: ''
    }
  ];

  czySprawdzono = false;
  wynik = 0;

  wybierzOdpowiedz(indexPytania: number, opcja: string) {
    this.pytania[indexPytania].wybrana = opcja;
    this.czySprawdzono = false; 
  }

  sprawdzTest() {
    this.wynik = 0;
    for (let p of this.pytania) {
      if (p.wybrana === p.poprawna) {
        this.wynik++;
      }
    }
    this.czySprawdzono = true; 
  }
}
