import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { StorageService } from './storage-service';

describe('StorageService', () => {
  let service: StorageService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [StorageService],
    });

    service = TestBed.inject(StorageService);
    localStorage.clear();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create the service', () => {
    expect(service).toBeTruthy();
  });

  it('should store an item in localStorage', () => {
    const key = 'user';
    const value = { name: 'Alice', age: 25 };

    service.storeItem(key, value);

    expect(localStorage.getItem(key)).toBe(JSON.stringify(value));
  });

  it('should get an item from localStorage', () => {
    const key = 'user';
    const value = { name: 'Alice', age: 25 };
    localStorage.setItem(key, JSON.stringify(value));

    const result = service.getItem<typeof value>(key);

    expect(result).toEqual(value);
  });

  it('should return null and log an error when item does not exist', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const key = 'missing-key';

    const result = service.getItem(key);

    expect(result).toBeNull();
    expect(errorSpy).toHaveBeenCalledWith(`No item found on this key ${key}`);
  });

  it('should remove an item from localStorage', () => {
    const key = 'user';
    localStorage.setItem(key, JSON.stringify({ name: 'Alice' }));

    service.removeSession(key);

    expect(localStorage.getItem(key)).toBeNull();
  });

  it('should clear all items from localStorage', () => {
    localStorage.setItem('key1', JSON.stringify('value1'));
    localStorage.setItem('key2', JSON.stringify('value2'));

    service.clearAllSessions();

    expect(localStorage.getItem('key1')).toBeNull();
    expect(localStorage.getItem('key2')).toBeNull();
    expect(localStorage.length).toBe(0);
  });
});
