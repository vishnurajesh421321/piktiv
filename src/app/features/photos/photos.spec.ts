import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { of } from 'rxjs';
import { Router } from '@angular/router';
import { Photos } from './photos';
import { ApiService } from '../../shared/services/api-service';
import { FavouritesService } from '../../shared/services/favourites-service';
import { ScrollPositionService } from './services/scroll-position-service';
import { Photo } from '../models/photos.interface';

describe('Photos', () => {
  let component: Photos;
  let fixture: ComponentFixture<Photos>;

  const mockPhotos: Photo[] = [
    {
      id: 1,
      author: 'John Doe',
      width: 5000,
      height: 3333,
      url: 'https://example.com/photo/1',
      download_url: 'https://example.com/photo/1/download',
    },
    {
      id: 2,
      author: 'Jane Doe',
      width: 4000,
      height: 3000,
      url: 'https://example.com/photo/2',
      download_url: 'https://example.com/photo/2/download',
    },
  ];

  const apiServiceMock = {
    photos: vi.fn(),
  };

  const favouritesServiceMock = {
    addToFavourites: vi.fn(),
  };

  const routerMock = {
    navigate: vi.fn().mockResolvedValue(true),
  };

  const scrollPositionServiceMock = {
    _scrollY: vi.fn(() => 0),
    savePosition: vi.fn(),
  };

  beforeEach(async () => {
    vi.useFakeTimers();
    vi.clearAllMocks();

    apiServiceMock.photos.mockReturnValue(of(mockPhotos));

    await TestBed.configureTestingModule({
      imports: [Photos],
      providers: [
        { provide: ApiService, useValue: apiServiceMock },
        { provide: FavouritesService, useValue: favouritesServiceMock },
        { provide: Router, useValue: routerMock },
        { provide: ScrollPositionService, useValue: scrollPositionServiceMock },
      ],
    })
      .overrideComponent(Photos, {
        set: {
          template: '',
        },
      })
      .compileComponents();

    fixture = TestBed.createComponent(Photos);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should call loadPhotos on init', () => {
    const spy = vi.spyOn(component, 'loadPhotos');

    component.ngOnInit();

    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('should load photos and update signals', () => {
    component.loadPhotos();

    expect(component.loading()).toBe(true);
    expect(apiServiceMock.photos).toHaveBeenCalledWith(component.size());

    vi.advanceTimersByTime(1);

    expect(component.loading()).toBe(false);
    expect(component.photos()).toEqual(mockPhotos);
  });

  it('should call scrollToTop when shouldScrollToTop is true', () => {
    const scrollSpy = vi.spyOn(component, 'scrollToTop').mockImplementation(() => {});

    component.loadPhotos(0, true);
    vi.advanceTimersByTime(1);

    expect(scrollSpy).toHaveBeenCalledTimes(1);
  });

  it('should not run onScroll when loading is true', () => {
    component.loading.set(true);

    const el = {
      scrollTop: 500,
      clientHeight: 500,
      scrollHeight: 1000,
      scrollTo: vi.fn(),
    };

    (component as any).scrollingRef = vi.fn(() => ({
      nativeElement: el,
    }));

    component.onScroll();

    expect(scrollPositionServiceMock.savePosition).not.toHaveBeenCalled();
  });

  it('should save scroll position on scroll', () => {
    const el = {
      scrollTop: 200,
      clientHeight: 400,
      scrollHeight: 1200,
      scrollTo: vi.fn(),
    };

    (component as any).scrollingRef = vi.fn(() => ({
      nativeElement: el,
    }));

    component.loading.set(false);

    component.onScroll();

    expect(scrollPositionServiceMock.savePosition).toHaveBeenCalledWith(200);
  });

  it('should increase size and load more photos when near bottom', () => {
    const loadSpy = vi.spyOn(component, 'loadPhotos').mockImplementation(() => {});
    const initialSize = component.size();

    const el = {
      scrollTop: 700,
      clientHeight: 500,
      scrollHeight: 1250,
      scrollTo: vi.fn(),
    };

    (component as any).scrollingRef = vi.fn(() => ({
      nativeElement: el,
    }));

    component.loading.set(false);

    component.onScroll();

    expect(scrollPositionServiceMock.savePosition).toHaveBeenCalledWith(700);
    expect(component.size()).toBe(initialSize + component.defaultSize);
    expect(loadSpy).toHaveBeenCalledWith(4000, true);
  });

  it('should scroll to top target in scrollToTop', () => {
    const scrollTo = vi.fn();
    const el = {
      scrollHeight: 1000,
      scrollTo,
    };

    (component as any).scrollingRef = vi.fn(() => ({
      nativeElement: el,
    }));

    component.scrollToTop();

    expect(scrollTo).toHaveBeenCalledWith({
      top: 800,
      behavior: 'auto',
    });
  });

  it('should do nothing in scrollToTop when no element exists', () => {
    (component as any).scrollingRef = vi.fn(() => undefined);

    expect(() => component.scrollToTop()).not.toThrow();
  });

  it('should restore scroll position in ngAfterViewInit', () => {
    const scrollTo = vi.fn();

    scrollPositionServiceMock._scrollY.mockReturnValue(300);
    (component as any).scrollingRef = vi.fn(() => ({
      nativeElement: { scrollTo },
    }));

    component.ngAfterViewInit();

    expect(scrollTo).toHaveBeenCalledWith({
      top: 300,
      behavior: 'smooth',
    });
  });

  it('should add to favourites and navigate in gotoPhoto', async () => {
    const photo = mockPhotos[0];

    await (component as any).gotoPhoto(photo);

    expect(favouritesServiceMock.addToFavourites).toHaveBeenCalledWith(photo);
    expect(routerMock.navigate).toHaveBeenCalledWith(['photos', photo.id]);
  });
});
