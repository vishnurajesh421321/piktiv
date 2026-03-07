import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  OnInit,
  signal,
  viewChild,
} from '@angular/core';
import { Photo } from '../models/photos.interface';
import { ApiService } from '../../shared/services/api-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { delay } from 'rxjs';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { NgClass } from '@angular/common';
import { Router } from '@angular/router';
import { FavouritesService } from '../../shared/services/favourites-service';
import { CustomCard } from '../../shared/components/custom-card/custom-card';
import { ScrollPositionService } from './services/scroll-position-service';

@Component({
  selector: 'app-photos',
  imports: [MatProgressSpinner, NgClass, CustomCard],
  templateUrl: './photos.html',
  styleUrl: './photos.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Photos implements OnInit, AfterViewInit {
  scrollingRef = viewChild<ElementRef<HTMLElement>>('scrollContainer');
  apiService = inject(ApiService);
  destroyRef = inject(DestroyRef);
  favouritesService = inject(FavouritesService);
  router = inject(Router);
  scrollPositionsService = inject(ScrollPositionService);
  defaultSize = 15;
  size = signal<number>(this.defaultSize);
  loading = signal<boolean>(false);
  photos = signal<Photo[] | null>(null);
  constructor() {
    effect(() => {
      if (this.scrollPositionsService._scrollY()) {
        if (this.scrollingRef()) {
          const el = this.scrollingRef()?.nativeElement;
          el?.scrollTo({
            top: this.scrollPositionsService._scrollY(),
            behavior: 'smooth',
          });
        }
      }
    });
  }
  ngOnInit(): void {
    this.loadPhotos();
  }
  ngAfterViewInit(): void {
    if (this.scrollPositionsService._scrollY() && this.scrollingRef()) {
      const el = this.scrollingRef()?.nativeElement;
      el?.scrollTo({
        top: this.scrollPositionsService._scrollY(),
        behavior: 'smooth',
      });
    }
  }
  loadPhotos(delayResponse = 0, shouldScrollToTop = false): void {
    this.loading.set(true);
    this.apiService
      .photos(this.size())
      .pipe(takeUntilDestroyed(this.destroyRef), delay(delayResponse))
      .subscribe((photos) => {
        this.loading.set(false);
        this.photos.set(photos);
      });
    if (shouldScrollToTop) {
      this.scrollToTop();
    }
  }
  onScroll(): void {
    const el = this.scrollingRef()?.nativeElement;
    if (this.loading() || !el) {
      return;
    }
    this.scrollPositionsService.savePosition(el.scrollTop);
    const threshold = 100;

    const position = el.scrollTop + el.clientHeight;
    const height = el.scrollHeight;

    if (position >= height - threshold) {
      this.size.update((size) => size + this.defaultSize);
      this.loadPhotos(4000, true);
    }
  }
  scrollToTop(): void {
    const el = this.scrollingRef()?.nativeElement;

    if (!el) {
      return;
    }
    const target = el.scrollHeight * 0.8;

    el.scrollTo({
      top: target,
      behavior: 'auto',
    });
  }

  protected gotoPhoto(photo: Photo) {
    this.favouritesService.addToFavourites(photo);
    void this.router.navigate(['photos', photo.id]);
  }
}
