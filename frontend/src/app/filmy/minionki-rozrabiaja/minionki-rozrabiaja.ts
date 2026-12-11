import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [RouterLink],
  standalone: true,
  selector: 'app-minionki-rozrabiaja',
  styleUrl: './minionki-rozrabiaja.css',
  templateUrl: './minionki-rozrabiaja.html',
})
export class MinionkiRozrabiaja {
  public auth = inject(AuthService);
}
