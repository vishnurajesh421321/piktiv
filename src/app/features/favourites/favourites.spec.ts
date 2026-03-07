import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { vi } from 'vitest';
import { Router } from '@angular/router';
import { Favourites } from './favourites';
import { FavouritesService } from '../../shared/services/favourites-service';
import { Photo } from '../models/photos.interface';

describe('Favourites', () => {
  let component: Favourites;
  let fixture: ComponentFixture<Favourites>;
  let favouritesService: {
    addToFavourites: ReturnType<typeof vi.fn>;
    loadAllFavourites: ReturnType<typeof vi.fn>;
    getAllFavourites: any;
  };
  let router: { navigate: ReturnType<typeof vi.fn> };

  const photo: Photo = {
    id: 2,
    author: 'Jane',
    width: 100,
    height: 100,
    url: 'https://example.com',
    download_url: 'https://picsum.photos/id/2/100/100',
  };

  beforeEach(async () => {
    favouritesService = {
      addToFavourites: vi.fn(),
      loadAllFavourites: vi.fn(),
      getAllFavourites: signal([photo]),
    };
    router = { navigate: vi.fn().mockResolvedValue(true) };

    await TestBed.configureTestingModule({
      imports: [Favourites],
      providers: [
        { provide: FavouritesService, useValue: favouritesService },
        { provide: Router, useValue: router },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Favourites);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('loads all favourites on init', () => {
    expect(favouritesService.loadAllFavourites).toHaveBeenCalled();
  });

  it('navigates to single photo page when a favourite is selected', () => {
    component['gotoPhoto'](photo);

    expect(favouritesService.addToFavourites).toHaveBeenCalledWith(photo);
    expect(router.navigate).toHaveBeenCalledWith(['photos', photo.id]);
  });
});
