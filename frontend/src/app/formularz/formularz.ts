import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

export interface Zgloszenie {
  id: number;
  imie: string;
  nazwisko: string;
  email: string;
  rola_w_filmie: string;
  opis: string;
}

@Component({
  selector: 'app-formularz',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formularz.html',
  styleUrl: './formularz.css',
})
export class FormularzComponent {
  private router = inject(Router);

  noweZgloszenie = {
    imie: '',
    nazwisko: '',
    email: '',
    rola_w_filmie: 'Aktor / Minionek',
    opis: '',
  };

  wyslijZgloszenie() {
    if (
      this.noweZgloszenie.imie.trim().length < 2 ||
      this.noweZgloszenie.nazwisko.trim().length < 2 ||
      !this.noweZgloszenie.email.includes('@')
    ) {
      alert('Upewnij się, że wszystkie pola są poprawnie wypełnione.');
      return;
    }

    const zapisane = localStorage.getItem('zgloszenia');
    const lista: Zgloszenie[] = zapisane ? JSON.parse(zapisane) : [];

    const nowe: Zgloszenie = {
      id: lista.length > 0 ? Math.max(...lista.map((z) => z.id)) + 1 : 1,
      ...this.noweZgloszenie,
    };

    lista.push(nowe);
    localStorage.setItem('zgloszenia', JSON.stringify(lista));

    alert('Wysłano zgłoszenie');
    setTimeout(() => {
      this.router.navigate(['/']);
    }, 1500);
  }
}
