import { inject } from '@angular/core';
import { Routes, Router } from '@angular/router';
import { AuthService } from './services/auth.service';
import { Glowna } from './glowna/glowna';

import { JakUkrascKsiezyc} from './filmy/jak-ukrasc-ksiezyc/jak-ukrasc-ksiezyc';
import { MinionkiRozrabiaja} from './filmy/minionki-rozrabiaja/minionki-rozrabiaja';
import { Minionki} from './filmy/minionki/minionki';
import { GruDruIMinionki} from './filmy/gru-dru-i-minionki/gru-dru-i-minionki';
import { MinionkiWejscieGru} from './filmy/minionki-wejscie-gru/minionki-wejscie-gru';
import { GruIMinionkiPodPrzykrywka} from './filmy/gru-i-minionki-pod-przykrywka/gru-i-minionki-pod-przykrywka';
import { MinionkiIStraszydla} from './filmy/minionki-i-straszydla/minionki-i-straszydla';

import { Film1 } from './planowane-filmy/film1/film1';
import { Film2 } from './planowane-filmy/film2/film2';

import { Scenariusz } from './filmy/scenariusz/scenariusz';
import { PlanowaneScenariusz } from './planowane-filmy/planowane-scenariusz/planowane-scenariusz';

import { ZgloszeniaComponent} from './zgloszenia/zgloszenia';
import { FormularzComponent} from './formularz/formularz';
import { ListaChetnychComponent} from './listachetnych/listachetnych';

const czyAdmin = () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    return auth.currentUser()?.role === 'admin' ? true : router.createUrlTree(['/']);
  };

const czyRole = (...dozwoloneRole: string[]) => () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    return auth.hasAnyRole(dozwoloneRole) ? true : router.createUrlTree(['/']);
  };

export const routes: Routes = [
    { path: '', component: Glowna },
    { path: 'zgloszenia', component: ZgloszeniaComponent },

    { path: 'film/jak-ukrasc-ksiezyc', component: JakUkrascKsiezyc},
    { path: 'film/minionki-rozrabiaja', component: MinionkiRozrabiaja},
    { path: 'film/minionki', component: Minionki},
    { path: 'film/gru-dru-i-minionki', component: GruDruIMinionki},
    { path: 'film/minionki-wejscie-gru', component: MinionkiWejscieGru},
    { path: 'film/gru-i-minionki-pod-przykrywka', component: GruIMinionkiPodPrzykrywka},
    { path: 'film/minionki-i-straszydla', component: MinionkiIStraszydla},

    {path: 'planowane-filmy/film1', component: Film1},
    {path: 'planowane-filmy/film2', component: Film2},

    { path: 'zgloszenia', component: ZgloszeniaComponent },
    { path: 'zgloszenia/formularz', component: FormularzComponent },
    { path: 'zgloszenia/lista-chetnych',
        canActivate: [czyAdmin],
        component: ListaChetnychComponent,
    },
    {path: 'film/:tytul/scenariusz',
        canActivate: [czyRole('admin', 'director', 'producer', 'actor')],
        component: Scenariusz,
      },

    {path: 'planowane-filmy/:tytul/scenariusz',
        canActivate: [czyRole('admin', 'director', 'producer', 'actor')],
        component: PlanowaneScenariusz,
      },
    
    { path: '**', redirectTo: '' } //nieznane adresy 

];
