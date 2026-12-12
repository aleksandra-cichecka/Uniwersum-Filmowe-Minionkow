import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  imports: [NgbCarouselModule, RouterLink],
  selector: 'app-glowna',
  styleUrl: './glowna.css',
  templateUrl: './glowna.html',
})
export class Glowna 
{
  images = [
  'bob.png',
  'stuart.png',
  'kevin.png',
  'otto.png',
  'dick.png',
  'dave.png'
];

reklamy = [
    { tytul: 'Jak ukraść Księżyc', plakat: 'plakat-1.jpg', link: '/film/jak-ukrasc-ksiezyc' },
    { tytul: 'Minionki rozrabiają', plakat: 'plakat-2.jpg', link: '/film/minionki-rozrabiaja' },
    { tytul: 'Minionki', plakat: 'plakat-3.jpg', link: '/film/minionki' },
    { tytul: 'Gru, Dru i Minionki', plakat: 'plakat-4.jpg', link: '/film/gru-dru-i-minionki' },
    { tytul: 'Minionki: Wejście Gru', plakat: 'plakat-5.jpg', link: '/film/minionki-wejscie-gru' },
    { tytul: 'Gru i Minionki: Pod przykrywką', plakat: 'plakat-6.jpg', link: '/film/gru-i-minionki-pod-przykrywka' },
    { tytul: 'Minionki i straszydła', plakat: 'plakat-7.jpg', link: '/film/minionki-i-straszydla' },
  ];

rezyserzy = [
    { imie: 'James', rola: 'Reżyser', zdjecie: 'james.png' },
    { imie: 'Max', rola: 'Współreżyser', zdjecie: 'max.png' },
  ];

producenci = [
    { imie: 'Ed', rola: 'Producent', zdjecie: 'ed.jpg' },
    { imie: 'Henry', rola: 'Producent', zdjecie: 'henry.jpg' },
  ];


filmy = [
    [
      { tytul: 'Jak ukraść Księżyc', opis: 'Gru planuje wielką kradzież.', img: 'plakat-jak-ukrasc-ksiezyc.jpg', link: '/film/jak-ukrasc-ksiezyc' },
      { tytul: 'Minionki rozrabiają', opis: 'Minionki szukają nowego szefa.', img: 'plakat-minionki-rozrabiaja.jpg', link: '/film/minionki-rozrabiaja' },
      { tytul: 'Minionki', opis: 'Poznajemy historię Minionków.', img: 'plakat-minionki.jpg', link: '/film/minionki' }
    ],
    [
      { tytul: 'Gru, Dru i Minionki', opis: 'Bliźniak Gru pojawia się na scenie.', img: 'plakat-gru-dru-i-minionki.jpg', link: '/film/gru-dru-i-minionki' },
      { tytul: 'Minionki: Wejście Gru', opis: 'Jak to się wszystko zaczęło?', img: 'plakat-minionki-wejscie-gru.jpg', link: '/film/minionki-wejscie-gru' },
      { tytul: 'Gru i Minionki: Pod przykrywką', opis: 'Nowa misja dla całej paczki.', img: 'plakat-gru-i-minionki-pod-przykrywka.jpg', link: '/film/gru-i-minionki-pod-przykrywka' }
    ],
    [
      { tytul: 'Minionki i straszydła', opis: 'Nowe przygody Minionków.', img: 'plakat-minionki-i-straszydla.jpg', link: '/film/minionki-i-straszydla' },
      { tytul: 'Minionki kontra projekt z webowych', opis: 'Wkrótce!', img: 'plakat-planowany1.jpg', link: '/planowane-filmy/film1' },
      { tytul: 'Minionki kończą studia! ', opis: 'Wkrótce! (Mamy nadzieję)', img: 'plakat-planowany2.jpg', link: '/planowane-filmy/film2' }
    ]
  ];

}
