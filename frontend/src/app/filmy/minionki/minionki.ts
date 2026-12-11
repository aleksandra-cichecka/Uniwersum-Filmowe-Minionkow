import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [RouterLink],
  standalone: true,
  selector: 'app-minionki',
  styleUrl: './minionki.css',
  templateUrl: './minionki.html',
})
export class Minionki {
  public auth = inject(AuthService);
}
