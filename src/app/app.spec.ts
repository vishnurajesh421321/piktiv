import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { ScrollPositionService } from './features/photos/services/scroll-position-service';
import { Photos } from './features/photos/photos';

describe('App', () => {
  let scrollPositionService: {
    _scrollY: ReturnType<typeof vi.fn>;
    savePosition: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    scrollPositionService = {
      _scrollY: vi.fn().mockReturnValue(50),
      savePosition: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        { provide: ScrollPositionService, useValue: scrollPositionService },
        provideRouter([]),
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('renders header navigation', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-header')).toBeTruthy();
  });

  it('stores an updated scroll position when Photos route reattaches', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    const photoComponent = Object.create(Photos.prototype) as Photos;

    app.onRouteAttach(photoComponent);

    expect(scrollPositionService.savePosition).toHaveBeenCalledWith(51);
  });
});
