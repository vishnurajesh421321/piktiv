import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { StorageService } from './storage-service';
import { Photo } from '../../features/models/photos.interface';
import { FavouritesService } from './favourites-service';

describe('FavouritesService', () => {
  let service: FavouritesService;
  let storageServiceMock: {
    storeItem: ReturnType<typeof vi.fn>;
    getItem: ReturnType<typeof vi.fn>;
  };

  const mockPhoto1: Photo = {
    id: 1,
    author: 'John Doe',
    width: 5000,
    height: 3333,
    url: 'https://example.com/photo1',
    download_url: 'https://example.com/photo1/download',
  };

  const mockPhoto2: Photo = {
    id: 2,
    author: 'Jane Smith',
    width: 4000,
    height: 3000,
    url: 'https://example.com/photo2',
    download_url: 'https://example.com/photo2/download',
  };

  beforeEach(() => {
    storageServiceMock = {
      storeItem: vi.fn(),
      getItem: vi.fn(),
    };

    TestBed.configureTestingModule({
      providers: [
        FavouritesService,
        {
          provide: StorageService,
          useValue: storageServiceMock,
        },
      ],
    });

    service = TestBed.inject(FavouritesService);
  });

  it('should create the service', () => {
    expect(service).toBeTruthy();
  });

  it('should add a photo to favourites', () => {
    service.addToFavourites(mockPhoto1);

    expect(service.getAllFavourites()).toEqual([mockPhoto1]);
    expect(storageServiceMock.storeItem).toHaveBeenCalledWith('favorites', [mockPhoto1]);
  });

  it('should not add duplicate photos', () => {
    service.addToFavourites(mockPhoto1);
    service.addToFavourites(mockPhoto1);

    expect(service.getAllFavourites()).toEqual([mockPhoto1]);
    expect(storageServiceMock.storeItem).toHaveBeenCalledTimes(1);
  });

  it('should remove a photo from favourites', () => {
    service.addToFavourites(mockPhoto1);
    service.addToFavourites(mockPhoto2);

    service.removeFromFavourites('1');

    expect(service.getAllFavourites()).toEqual([mockPhoto2]);
    expect(storageServiceMock.storeItem).toHaveBeenLastCalledWith('favorites', [mockPhoto2]);
  });

  it('should load favourites from storage', () => {
    storageServiceMock.getItem.mockReturnValue([mockPhoto1, mockPhoto2]);

    service.loadAllFavourites();

    expect(storageServiceMock.getItem).toHaveBeenCalledWith('favorites');
    expect(service.getAllFavourites()).toEqual([mockPhoto1, mockPhoto2]);
  });

  it('should handle empty storage when loading favourites', () => {
    storageServiceMock.getItem.mockReturnValue(null);

    service.loadAllFavourites();

    expect(service.getAllFavourites()).toEqual([]);
  });
});
