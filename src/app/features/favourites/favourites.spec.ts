import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { signal } from '@angular/core';
import { Router } from '@angular/router';
import { Favourites } from './favourites';
import { FavouritesService } from '../../shared/services/favourites-service';
import { Photo } from '../models/photos.interface';

describe('Favourites', () => {
  let component: Favourites;
  let fixture: ComponentFixture<Favourites>;

  const favouritesServiceMock = {
    addToFavourites: vi.fn(),
    loadAllFavourites: vi.fn(),
    getAllFavourites: signal<Photo[]>([]),
  };

  const routerMock = {
    navigate: vi.fn().mockResolvedValue(true),
  };

  const mockPhoto: Photo = {
    id: 1,
    author: 'John Doe',
    width: 5000,
    height: 3333,
    url: 'https://example.com/photo/1',
    download_url: 'https://example.com/photo/1/download',
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    await TestBed.configureTestingModule({
      imports: [Favourites],
      providers: [
        { provide: FavouritesService, useValue: favouritesServiceMock },
        { provide: Router, useValue: routerMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Favourites);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should call loadAllFavourites on init', () => {
    fixture.detectChanges();

    expect(favouritesServiceMock.loadAllFavourites).toHaveBeenCalledTimes(1);
  });

  it('should add photo to favourites and navigate to photo details in gotoPhoto', async () => {
    component['gotoPhoto'](mockPhoto);

    expect(favouritesServiceMock.addToFavourites).toHaveBeenCalledWith(mockPhoto);
    expect(routerMock.navigate).toHaveBeenCalledWith(['photos', mockPhoto.id]);
  });
});
