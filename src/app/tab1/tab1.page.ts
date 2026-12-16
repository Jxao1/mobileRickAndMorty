import { Component, OnInit, inject, signal } from '@angular/core';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonSearchbar,
  IonButton,
  IonSpinner
} from '@ionic/angular';

import { HttpErrorResponse } from '@angular/common/http';
import { RickAndMorty } from '../services/rick-and-morty';
import { Character } from '../models/rick-and-morty';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonSearchbar,
    IonButton,
    IonSpinner
  ]
})
export class Tab1Page implements OnInit {

  private api = inject(RickAndMorty);
  private request?: Subscription;

  characters = signal<Character[]>([]);
  loading = signal(false);
  error = signal('');
  page = signal(1);
  totalPages = signal(1);
  total = signal(0);

  search = '';
  status = '';

  ngOnInit() {
    this.loadCharacters();
  }

  loadCharacters(append = false) {

    if (this.loading()) return;

    this.loading.set(true);
    this.error.set('');

    this.request = this.api.getCharacters(
      this.page(),
      this.search,
      this.status
    ).subscribe({

      next: (response) => {

        this.characters.set(
          append
            ? [...this.characters(), ...response.results]
            : response.results
        );

        this.totalPages.set(response.info.pages);
        this.total.set(response.info.count);
        this.loading.set(false);
      },

      error: (err: HttpErrorResponse) => {

        if (append) {
          this.page.update(page => Math.max(1, page - 1));
        }

        if (err.status === 404 && !append) {
          this.characters.set([]);
          this.total.set(0);
          this.totalPages.set(0);
        } else {
          this.error.set(
            'Não foi possível consultar a API. Tente novamente.'
          );
        }

        this.loading.set(false);
      }
    });
  }

  searchCharacters(value: string) {
    this.request?.unsubscribe();
    this.loading.set(false);
    this.search = value.trim();
    this.reset();
  }

  filterStatus(status: string) {

    if (this.loading()) return;

    this.status = status;
    this.reset();
  }

  reset() {

    if (this.loading()) return;

    this.page.set(1);
    this.totalPages.set(1);
    this.characters.set([]);
    this.total.set(0);

    this.loadCharacters();
  }

  loadMore() {

    if (
      !this.loading() &&
      this.page() < this.totalPages()
    ) {
      this.page.update(page => page + 1);
      this.loadCharacters(true);
    }
  }

  translateStatus(status: string): string {

    switch (status) {
      case 'Alive': return 'Vivo';
      case 'Dead': return 'Morto';
      default: return 'Desconhecido';
    }
  }

  translateGender(gender: string): string {

    switch (gender) {
      case 'Male': return 'Masculino';
      case 'Female': return 'Feminino';
      case 'Genderless': return 'Sem gênero';
      default: return 'Desconhecido';
    }
  }
  translateSpecies(species: string): string {

    const translations: Record<string, string> = {
      'Human': 'Humano',
      'Alien': 'Alienígena',
      'Humanoid': 'Humanoide',
      'Robot': 'Robô',
      'Animal': 'Animal',
      'Mythological Creature': 'Criatura mitológica',
      'Disease': 'Doença',
      'Cronenberg': 'Cronenberg',
      'Poopybutthole': 'Poopybutthole',
      'unknown': 'Desconhecida'
    };

    return translations[species] || species;
  }

  translateLocation(location: string): string {

    const translations: Record<string, string> = {
      'unknown': 'Desconhecida',
      'Citadel of Ricks': 'Cidadela dos Ricks',
      'Earth': 'Terra',
      'Replacement Dimension': 'Dimensão substituta',
      'Post-Apocalyptic Dimension': 'Dimensão pós-apocalíptica',
      'Fantasy Dimension': 'Dimensão de fantasia',
      'Dimension': 'Dimensão',
      'Planet': 'Planeta',
      'Space': 'Espaço',
      'Interdimensional Cable': 'TV interdimensional',
      'World': 'Mundo'
    };

    let result = location;

    for (const [english, portuguese] of Object.entries(translations)) {
      result = result.replaceAll(english, portuguese);
    }

    return result;
  }
}