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
import { Episode } from '../models/rick-and-morty';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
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
export class Tab2Page implements OnInit {

  private api = inject(RickAndMorty);
  private request?: Subscription;

  episodes = signal<Episode[]>([]);
  loading = signal(false);
  error = signal('');
  page = signal(1);
  totalPages = signal(1);
  total = signal(0);

  search = '';
  season = '';

  ngOnInit() {
    this.loadEpisodes();
  }

  loadEpisodes(append = false) {

    if (this.loading()) return;

    this.loading.set(true);
    this.error.set('');

    this.request = this.api.getEpisodes(
      this.page(),
      this.search,
      this.season
    ).subscribe({

      next: (response) => {

        this.episodes.set(
          append
            ? [...this.episodes(), ...response.results]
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
          this.episodes.set([]);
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

  searchEpisodes(value: string) {
    this.request?.unsubscribe();
    this.loading.set(false);
    this.search = value.trim();
    this.reset();
  }

  filterSeason(season: string) {

    if (this.loading()) return;

    this.season = season;
    this.reset();
  }

  reset() {

    if (this.loading()) return;

    this.page.set(1);
    this.totalPages.set(1);
    this.total.set(0);
    this.episodes.set([]);

    this.loadEpisodes();
  }

  loadMore() {

    if (
      !this.loading() &&
      this.page() < this.totalPages()
    ) {
      this.page.update(page => page + 1);
      this.loadEpisodes(true);
    }
  }

  getSeason(code: string): number {
    return Number(code.match(/S(\d+)/)?.[1] || 0);
  }

  getEpisodeNumber(code: string): number {
    return Number(code.match(/E(\d+)/)?.[1] || 0);
  }

  formatDate(date: string): string {

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString('pt-BR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }
}