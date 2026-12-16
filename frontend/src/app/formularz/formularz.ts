import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-formularz',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formularz.html',
  styleUrl: './formularz.css',
})

export class FormularzComponent {
  private http = inject(HttpClient);
  private router = inject(Router);

  noweZgloszenie = {
    imie: '',
    nazwisko: '',
    email: '',
    rola_w_filmie: 'Aktor / Minionek',
    opis: '',
  };

  wyslijZgloszenie() {
    this.http
      .post('http://localhost:8000/zgloszenia', this.noweZgloszenie)
      .subscribe({
        next: () => {
          alert('Wysłano zgłoszenie');
          setTimeout(() => {
            this.router.navigate(['/']);
          }, 1500);
        },
        error: () => {
          alert('Nie udało się wysłać zgłoszenia. Upewnij się, że wszystkie pola są poprawnie wypełnione.');
        },
      });
  }
}
