import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-zgloszenia',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './zgloszenia.html',
  styleUrl: './zgloszenia.css',
})
export class ZgloszeniaComponent {
  public auth = inject(AuthService);
}
