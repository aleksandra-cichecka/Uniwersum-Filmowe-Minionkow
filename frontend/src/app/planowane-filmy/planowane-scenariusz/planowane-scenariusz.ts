import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-planowane-scenariusz',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './planowane-scenariusz.html',
  styleUrl: './planowane-scenariusz.css',
})
export class PlanowaneScenariusz {
  private route = inject(ActivatedRoute);
  tytulSlug = this.route.snapshot.paramMap.get('tytul') ?? '';

  scenariusze: Record<string, { tytul: string; tresc: string }> = {
    'film1': {
      tytul: 'Minionki kontra projekt z webowych',
      tresc: 'Scena 1: Sfrustrowane minionki próbują współpracować z GitHubem...',
    },
    'film2': {
      tytul: 'Minionki kończą studia!',
      tresc: 'Scena 1: Stuart, Bob i Kevin poszukują miejsca na bulwarze...',
    }
    
  };

  get aktualnyScenariusz() {
    return this.scenariusze[this.tytulSlug];
  }
}
