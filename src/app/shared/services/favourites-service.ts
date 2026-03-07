import { inject, Injectable, signal } from '@angular/core';
import { StorageService } from './storage-service';
import { Photo } from '../../features/models/photos.interface';

@Injectable({
  providedIn: 'root',
})
export class FavouritesService {
  private storageKey = 'favorites';
  private storageService = inject(StorageService);
  private storedPhotos = signal<Photo[]>([]);
  private photoMap = new Map<string, Photo>();
  addToFavourites(photo: Photo): void {
    if (!this.photoMap.has(photo.id.toString())) {
      this.photoMap.set(photo.id.toString(), photo);
    } else {
      return;
    }
    this.storePhotos();
  }
  removeFromFavourites(id: string): void {
    if (this.photoMap.has(id)) {
      this.photoMap.delete(id);
    } else {
      return;
    }
    this.storePhotos();
  }
  get getAllFavourites() {
    return this.storedPhotos;
  }
  storePhotos(): void {
    this.storedPhotos.set([...this.photoMap.values()]);
    this.storageService.storeItem<Photo[]>(this.storageKey, this.storedPhotos());
  }
  loadAllFavourites(): void {
    const storedPhotos = this.storageService.getItem<Photo[]>(this.storageKey);
    if (storedPhotos) {
      storedPhotos.forEach((photo) => {
        this.photoMap.set(photo.id.toString(), photo);
      });
    }
    this.storedPhotos.set([...this.photoMap.values()]);
  }
}
