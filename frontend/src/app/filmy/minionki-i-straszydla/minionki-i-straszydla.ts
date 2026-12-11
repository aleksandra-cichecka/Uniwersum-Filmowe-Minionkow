import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [RouterLink],
  standalone: true,
  selector: 'app-minionki-i-straszydla',
  styleUrl: './minionki-i-straszydla.css',
  templateUrl: './minionki-i-straszydla.html',
})
export class MinionkiIStraszydla {
  public auth = inject(AuthService);
}
