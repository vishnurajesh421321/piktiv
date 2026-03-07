import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach } from 'vitest';
import {HttpTestingController, provideHttpClientTesting} from '@angular/common/http/testing';
import { environment } from '../../../environments/environment';
import { Photo } from '../../features/models/photos.interface';
import {ApiService} from './api-service';

describe('ApiService', () => {
  let service: ApiService;
  let httpMock: HttpTestingController;

  const mockPhoto: Photo = {
    id: 1,
    author: 'John Doe',
    width: 5000,
    height: 3333,
    url: 'https://example.com/photo1',
    download_url: 'https://example.com/photo1/download',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ApiService, provideHttpClientTesting()],
    });

    service = TestBed.inject(ApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create the service', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch photos with limit', () => {
    const limit = 5;

    service.photos(limit).subscribe((photos) => {
      expect(photos.length).toBe(1);
      expect(photos[0]).toEqual(mockPhoto);
    });

    const req = httpMock.expectOne(
      `${environment.apiBaseUrl}v2/list?limit=${limit}`
    );

    expect(req.request.method).toBe('GET');

    req.flush([mockPhoto]);
  });

  it('should fetch photo by id', () => {
    const id = 1;

    service.photoById(id).subscribe((photo) => {
      expect(photo).toEqual(mockPhoto);
    });

    const req = httpMock.expectOne(
      `${environment.apiBaseUrl}/id/${id}/info`
    );

    expect(req.request.method).toBe('GET');

    req.flush(mockPhoto);
  });
});
