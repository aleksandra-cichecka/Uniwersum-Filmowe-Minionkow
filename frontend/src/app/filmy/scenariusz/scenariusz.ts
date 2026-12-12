import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-scenariusz',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './scenariusz.html',
  styleUrl: './scenariusz.css',
})
export class Scenariusz {
  private route = inject(ActivatedRoute);
  tytulSlug = this.route.snapshot.paramMap.get('tytul') ?? '';

  scenariusze: Record<string, { tytul: string; tresc: string }> = {
    'jak-ukrasc-ksiezyc': {
      tytul: 'Jak ukraść Księżyc',
      tresc: 'Scena 1: Gru planuje kradzież Księżyca z pomocą armii Minionków...',
    },
    'minionki-rozrabiaja': {
      tytul: 'Minionki rozrabiają',
      tresc: 'Scena 1: Liga Antyzłoczyńców rekrutuje Gru do tajnej misji...',
    },
    'minionki': {
      tytul: 'Minionki',
      tresc: 'Scena 1: Kevin, Stuart i Bob wyruszają w podróż w poszukiwaniu nowego złoczyńcy...',
    },
    'gru-dru-i-minionki': {
      tytul: 'Gru, Dru i Minionki',
      tresc: 'Scena 1: Gru poznaje swojego brata bliźniaka Dru...',
    },
    'minionki-wejscie-gru': {
      tytul: 'Minionki: Wejście Gru',
      tresc: 'Scena 1: Lata 70., młody Gru marzy o dołączeniu do grupy Vicious 6...',
    },
    'gru-i-minionki-pod-przykrywka': {
      tytul: 'Gru i Minionki: Pod przykrywką',
      tresc: 'Scena 1: Rodzina Gru trafia do programu ochrony świadków...',
    },
    'minionki-i-straszydla': {
      tytul: 'Minionki i straszydła',
      tresc: 'Scena 1: Niespodziewane spotkanie z potworami z innego wymiaru...',
    }

    
  };

  get aktualnyScenariusz() {
    return this.scenariusze[this.tytulSlug];
  }
}
