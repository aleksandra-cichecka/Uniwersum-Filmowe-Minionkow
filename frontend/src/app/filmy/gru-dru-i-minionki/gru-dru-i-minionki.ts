import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [RouterLink],
  standalone: true,
  selector: 'app-gru-dru-i-minionki',
  styleUrl: './gru-dru-i-minionki.css',
  templateUrl: './gru-dru-i-minionki.html',
})
export class GruDruIMinionki {
  public auth = inject(AuthService);
}
