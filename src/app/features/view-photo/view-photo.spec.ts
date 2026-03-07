import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { firstValueFrom, of } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { ViewPhoto } from './view-photo';
import { ApiService } from '../../shared/services/api-service';
import { FavouritesService } from '../../shared/services/favourites-service';
import { Photo } from '../models/photos.interface';

describe('ViewPhoto', () => {
  let component: ViewPhoto;
  let fixture: ComponentFixture<ViewPhoto>;

  const mockPhoto: Photo = {
    id: 1,
    author: 'John Doe',
    width: 5000,
    height: 3333,
    url: 'https://example.com/photo/1',
    download_url: 'https://example.com/photo/1/download',
  };

  const favouritesServiceMock = {
    removeFromFavourites: vi.fn(),
  };

  const apiServiceMock = {
    photoById: vi.fn().mockReturnValue(of(mockPhoto)),
  };

  const routerMock = {
    navigate: vi.fn().mockResolvedValue(true),
  };

  const activatedRouteMock = {
    snapshot: {
      params: {
        photoId: '1',
      },
    },
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    await TestBed.configureTestingModule({
      imports: [ViewPhoto],
      providers: [
        { provide: FavouritesService, useValue: favouritesServiceMock },
        { provide: ApiService, useValue: apiServiceMock },
        { provide: Router, useValue: routerMock },
        { provide: ActivatedRoute, useValue: activatedRouteMock },
      ],
    })
      .overrideComponent(ViewPhoto, {
        set: {
          template: '',
        },
      })
      .compileComponents();

    fixture = TestBed.createComponent(ViewPhoto);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should read photoId from route params', () => {
    expect(component.imageId).toBe('1');
  });

  it('should call apiService.photoById with numeric photoId', () => {
    expect(apiServiceMock.photoById).toHaveBeenCalledWith(1);
  });

  it('should expose imageInfo$', async () => {
    const photo = await firstValueFrom(component.imageInfo$);

    expect(photo).toEqual(mockPhoto);
  });

  it('should remove photo from favourites and navigate', async () => {
    (component as any).removePhotoFromFavourites();

    expect(favouritesServiceMock.removeFromFavourites).toHaveBeenCalledWith('1');
    expect(routerMock.navigate).toHaveBeenCalledWith(['/favorites']);
  });
});
