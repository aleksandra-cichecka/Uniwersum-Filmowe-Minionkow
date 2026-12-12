import { Component, OnInit, inject, signal } from '@angular/core';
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
  listaZgloszen = signal<Zgloszenie[]>([]);

ngOnInit() {
    const zapisane = localStorage.getItem('zgloszenia');
    const lista: Zgloszenie[] = zapisane ? JSON.parse(zapisane) : [];
    this.listaZgloszen.set(lista);
  }
}
