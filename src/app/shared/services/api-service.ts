import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Photo } from '../../features/models/photos.interface';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  env = environment.apiBaseUrl;
  http = inject(HttpClient);
  photos(limit: number) {
    return this.http.get<Photo[]>(`${this.env}v2/list`, { params: { limit } });
  }
  photoById(id: number) {
    return this.http.get<Photo>(`${this.env}/id/${id}/info`);
  }
}
