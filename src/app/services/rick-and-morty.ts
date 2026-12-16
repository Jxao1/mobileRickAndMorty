import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  ApiResponse,
  Character,
  Episode
} from '../models/rick-and-morty';

@Injectable({
  providedIn: 'root'
})
export class RickAndMorty {

  private http = inject(HttpClient);
  private apiUrl = 'https://rickandmortyapi.com/api';

  getCharacters(
    page = 1,
    name = '',
    status = '',
    species = '',
    gender = ''
  ): Observable<ApiResponse<Character>> {

    let params = new HttpParams().set('page', page);

    if (name) params = params.set('name', name);
    if (status) params = params.set('status', status);
    if (species) params = params.set('species', species);
    if (gender) params = params.set('gender', gender);

    return this.http.get<ApiResponse<Character>>(
      `${this.apiUrl}/character`,
      { params }
    );
  }

  getEpisodes(
    page = 1,
    name = '',
    episode = ''
  ): Observable<ApiResponse<Episode>> {

    let params = new HttpParams().set('page', page);

    if (name) params = params.set('name', name);
    if (episode) params = params.set('episode', episode);

    return this.http.get<ApiResponse<Episode>>(
      `${this.apiUrl}/episode`,
      { params }
    );
  }
}