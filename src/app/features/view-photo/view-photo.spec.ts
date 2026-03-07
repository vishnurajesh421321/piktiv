import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { vi } from 'vitest';
import { of } from 'rxjs';
import { ViewPhoto } from './view-photo';
import { FavouritesService } from '../../shared/services/favourites-service';
import { ApiService } from '../../shared/services/api-service';
import { Photo } from '../models/photos.interface';

describe('ViewPhoto', () => {
  let component: ViewPhoto;
  let fixture: ComponentFixture<ViewPhoto>;
  let favouritesService: { removeFromFavourites: ReturnType<typeof vi.fn> };
  let router: { navigate: ReturnType<typeof vi.fn> };
  let apiService: { photoById: ReturnType<typeof vi.fn> };

  const photo: Photo = {
    id: 3,
    author: 'John',
    width: 100,
    height: 100,
    url: 'https://example.com',
    download_url: 'https://picsum.photos/id/3/100/100',
  };

  beforeEach(async () => {
    favouritesService = { removeFromFavourites: vi.fn() };
    router = { navigate: vi.fn().mockResolvedValue(true) };
    apiService = { photoById: vi.fn().mockReturnValue(of(photo)) };

    await TestBed.configureTestingModule({
      imports: [ViewPhoto],
      providers: [
        { provide: FavouritesService, useValue: favouritesService },
        { provide: Router, useValue: router },
        { provide: ApiService, useValue: apiService },
        { provide: ActivatedRoute, useValue: { snapshot: { params: { photoId: '3' } } } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewPhoto);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('loads selected photo from route param', () => {
    expect(component.imageId).toBe('3');
    expect(apiService.photoById).toHaveBeenCalledWith(3);
  });

  it('removes photo from favourites and navigates to favorites page', () => {
    component['removePhotoFromFavourites']();

    expect(favouritesService.removeFromFavourites).toHaveBeenCalledWith('3');
    expect(router.navigate).toHaveBeenCalledWith(['/favorites']);
  });
});
