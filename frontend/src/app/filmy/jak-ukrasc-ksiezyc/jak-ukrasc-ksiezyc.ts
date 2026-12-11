import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [RouterLink],
  standalone: true,
  selector: 'app-jak-ukrasc-ksiezyc',
  styleUrl: './jak-ukrasc-ksiezyc.css',
  templateUrl: './jak-ukrasc-ksiezyc.html',
})
export class JakUkrascKsiezyc {
  public auth = inject(AuthService);
}
