import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [RouterLink],
  standalone: true,
  selector: 'app-minionki-wejscie-gru',
  styleUrl: './minionki-wejscie-gru.css',
  templateUrl: './minionki-wejscie-gru.html',
})
export class MinionkiWejscieGru {
  public auth = inject(AuthService);
}
