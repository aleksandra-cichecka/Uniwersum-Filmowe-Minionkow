import { Routes } from '@angular/router';
import { Glowna } from './glowna/glowna';
import { Zgloszenia } from './zgloszenia/zgloszenia'

import { JakUkrascKsiezyc} from './filmy/jak-ukrasc-ksiezyc/jak-ukrasc-ksiezyc';
import { MinionkiRozrabiaja} from './filmy/minionki-rozrabiaja/minionki-rozrabiaja';
import { Minionki} from './filmy/minionki/minionki';
import { GruDruIMinionki} from './filmy/gru-dru-i-minionki/gru-dru-i-minionki';
import { MinionkiWejscieGru} from './filmy/minionki-wejscie-gru/minionki-wejscie-gru';
import { GruIMinionkiPodPrzykrywka} from './filmy/gru-i-minionki-pod-przykrywka/gru-i-minionki-pod-przykrywka';
import { MinionkiIStraszydla} from './filmy/minionki-i-straszydla/minionki-i-straszydla';

import { Film1 } from './planowane-filmy/film1/film1';
import { Film2 } from './planowane-filmy/film2/film2';

import { LogowanieComponent } from './logowanie/logowanie';

export const routes: Routes = [
    { path: '', component: Glowna },
    { path: 'zgloszenia', component: Zgloszenia },

    { path: 'film/jak-ukrasc-ksiezyc', component: JakUkrascKsiezyc},
    { path: 'film/minionki-rozrabiaja', component: MinionkiRozrabiaja},
    { path: 'film/minionki', component: Minionki},
    { path: 'film/gru-dru-i-minionki', component: GruDruIMinionki},
    { path: 'film/minionki-wejscie-gru', component: MinionkiWejscieGru},
    { path: 'film/gru-i-minionki-pod-przykrywka', component: GruIMinionkiPodPrzykrywka},
    { path: 'film/minionki-i-straszydla', component: MinionkiIStraszydla},

    {path: 'planowane-filmy/film1', component: Film1},
    {path: 'planowane-filmy/film2', component: Film2},

    { path: 'logowanie', component: LogowanieComponent },
    
    { path: '**', redirectTo: '' } //nieznane adresy 

];
