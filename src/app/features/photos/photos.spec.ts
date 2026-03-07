import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ElementRef, signal } from '@angular/core';
import { vi } from 'vitest';
import { of } from 'rxjs';
import { Photos } from './photos';
import { ApiService } from '../../shared/services/api-service';
import { FavouritesService } from '../../shared/services/favourites-service';
import { ScrollPositionService } from './services/scroll-position-service';
import { Router } from '@angular/router';
import { Photo } from '../models/photos.interface';

describe('Photos', () => {
  let component: Photos;
  let fixture: ComponentFixture<Photos>;
  let apiService: { photos: ReturnType<typeof vi.fn> };
  let favouritesService: { addToFavourites: ReturnType<typeof vi.fn> };
  let router: { navigate: ReturnType<typeof vi.fn> };
  let scrollPositionsService: { _scrollY: any; savePosition: ReturnType<typeof vi.fn> };

  const photo: Photo = {
    id: 1,
    author: 'Author',
    width: 100,
    height: 100,
    url: 'https://example.com',
    download_url: 'https://picsum.photos/id/1/100/100',
  };

  beforeEach(async () => {
    apiService = { photos: vi.fn().mockReturnValue(of([photo])) };
    favouritesService = { addToFavourites: vi.fn() };
    router = { navigate: vi.fn().mockResolvedValue(true) };
    scrollPositionsService = { _scrollY: signal(0), savePosition: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [Photos],
      providers: [
        { provide: ApiService, useValue: apiService },
        { provide: FavouritesService, useValue: favouritesService },
        { provide: Router, useValue: router },
        { provide: ScrollPositionService, useValue: scrollPositionsService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Photos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('loads photos on init', async () => {
    expect(apiService.photos).toHaveBeenCalledWith(component.defaultSize);
    await new Promise((resolve) => setTimeout(resolve));
    expect(component.photos()).toEqual([photo]);
    expect(component.loading()).toBe(false);
  });

  it('adds clicked photo to favourites and navigates to photo page', () => {
    component['gotoPhoto'](photo);

    expect(favouritesService.addToFavourites).toHaveBeenCalledWith(photo);
    expect(router.navigate).toHaveBeenCalledWith(['photos', photo.id]);
  });

  it('loads more photos when scroll reaches threshold', () => {
    const scrollTo = vi.fn();
    const elementRef = {
      nativeElement: {
        scrollTop: 910,
        clientHeight: 100,
        scrollHeight: 1000,
        scrollTo,
      } as unknown as HTMLElement,
    } as ElementRef<HTMLElement>;
    vi.spyOn(component, 'scrollingRef').mockReturnValue(elementRef);

    component.loading.set(false);
    const loadPhotosSpy = vi.spyOn(component, 'loadPhotos');
    component.onScroll();

    expect(scrollPositionsService.savePosition).toHaveBeenCalledWith(910);
    expect(component.size()).toBe(component.defaultSize * 2);
    expect(loadPhotosSpy).toHaveBeenCalledWith(4000, true);
  });

  it('does not trigger infinite load while already loading', () => {
    component.loading.set(true);
    const elementRef = {
      nativeElement: {
        scrollTop: 910,
        clientHeight: 100,
        scrollHeight: 1000,
        scrollTo: vi.fn(),
      } as unknown as HTMLElement,
    } as ElementRef<HTMLElement>;
    vi.spyOn(component, 'scrollingRef').mockReturnValue(elementRef);

    component.onScroll();

    expect(component.size()).toBe(component.defaultSize);
  });
});
