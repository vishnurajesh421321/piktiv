import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach } from 'vitest';
import { ScrollPositionService } from './scroll-position-service';

describe('ScrollPositionService', () => {
  let service: ScrollPositionService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ScrollPositionService],
    });

    service = TestBed.inject(ScrollPositionService);
  });

  it('should create the service', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize scroll position with 0', () => {
    expect(service._scrollY()).toBe(0);
  });

  it('should save scroll position', () => {
    service.savePosition(150);

    expect(service._scrollY()).toBe(150);
  });

  it('should update scroll position multiple times', () => {
    service.savePosition(100);
    service.savePosition(300);

    expect(service._scrollY()).toBe(300);
  });
});
