import {Component, DestroyRef, ElementRef, inject, OnInit, signal, ViewChild} from '@angular/core';
import {Photo} from '../models/photos.interface';
import {ApiService} from '../../shared/services/api-service';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {
  MatCard,
  MatCardImage,
} from '@angular/material/card';
import {delay} from 'rxjs';
import {MatProgressSpinner} from '@angular/material/progress-spinner';
import {NgClass} from '@angular/common';
import {MatButton} from '@angular/material/button';
import {Router, RouterLink} from '@angular/router';
import {FavouritesService} from '../../shared/services/favourites-service';

@Component({
  selector: 'app-photos',
  imports: [
    MatCard,
    MatCardImage,
    MatProgressSpinner,
    NgClass,
    MatButton,
    RouterLink,
  ],
  templateUrl: './photos.html',
  styleUrl: './photos.scss',
})
export class Photos implements OnInit {
  @ViewChild('scrollContainer') scrollContainer!: ElementRef<HTMLDivElement>;
  apiService =inject(ApiService);
  destroyRef = inject(DestroyRef);
  favouritesService = inject(FavouritesService);
  router = inject(Router);
  defaultSize = 15
  size = signal<number>(this.defaultSize);
  loading = signal<boolean>(false)
  photos = signal<Photo[] | null>(null);
  ngOnInit(): void {
    this.loadPhotos();
  }
  loadPhotos(delayResponse = 0, shouldScrollToTop = false): void {
    this.loading.set(true)
    this.apiService.photos(this.size()).pipe(takeUntilDestroyed(this.destroyRef), delay(delayResponse)).subscribe(photos => {
      this.loading.set(false);
      this.photos.set(photos);
    })
    if(shouldScrollToTop) {
      this.scrollToTop();
    }
  }
  onScroll(): void {
    if (this.loading()) {
      return
    }

    const el = this.scrollContainer.nativeElement;
    const threshold = 100;

    const position = el.scrollTop + el.clientHeight;
    const height = el.scrollHeight;

    if (position >= height - threshold) {
      this.size.update((size) => size + this.defaultSize);
      this.loadPhotos(4000, true);
    }
  }
  scrollToTop(): void {
    const el = this.scrollContainer?.nativeElement;

    if (!el) return;

    const target = el.scrollHeight * 0.8;

    el.scrollTo({
      top: target,
      behavior: 'auto'
    });
  }

  protected gotoPhoto(photo: Photo) {
    this.favouritesService.addToFavourites(photo)
    void this.router.navigate(['photos', photo.id]);
  }
}
