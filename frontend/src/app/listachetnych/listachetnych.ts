import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

export interface Zgloszenie {
  id: number;
  imie: string;
  nazwisko: string;
  email: string;
  rola_w_filmie: string;
  opis: string;
}

@Component({
  selector: 'app-listachetnych',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './listachetnych.html',
  styleUrl: './listachetnych.css',
})
export class ListaChetnychComponent implements OnInit {
  private http = inject(HttpClient);
  listaZgloszen = signal<Zgloszenie[]>([]);

  ngOnInit() {
    this.http
      .get<Zgloszenie[]>('http://localhost:8000/zgloszenia', { withCredentials: true })
      .subscribe({
        next: (dane) => (this.listaZgloszen.set(dane)),
        error: () => (this.listaZgloszen.set),
      });
  }
}
