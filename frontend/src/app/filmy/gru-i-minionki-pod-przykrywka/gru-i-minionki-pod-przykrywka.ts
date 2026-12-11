import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [RouterLink],
  standalone: true,
  selector: 'app-gru-i-minionki-pod-przykrywka',
  styleUrl: './gru-i-minionki-pod-przykrywka.css',
  templateUrl: './gru-i-minionki-pod-przykrywka.html',
})
export class GruIMinionkiPodPrzykrywka {
  public auth = inject(AuthService);
}
