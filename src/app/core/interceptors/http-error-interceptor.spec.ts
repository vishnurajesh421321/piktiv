import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  HttpErrorResponse,
  HttpHandler,
  HttpRequest,
  HttpEvent,
} from '@angular/common/http';
import { throwError, of, firstValueFrom } from 'rxjs';
import {HttpErrorInterceptor} from './http-error-interceptor';

describe('HttpErrorInterceptor', () => {
  let interceptor: HttpErrorInterceptor;
  let nextHandler: HttpHandler;

  beforeEach(() => {
    interceptor = new HttpErrorInterceptor();
    nextHandler = {
      handle: vi.fn(),
    };
    vi.restoreAllMocks();
  });

  it('should pass through successful requests', async () => {
    const req = new HttpRequest('GET', '/test');
    const response = { body: { success: true } } as HttpEvent<unknown>;

    vi.mocked(nextHandler.handle).mockReturnValue(of(response));

    const result = await firstValueFrom(interceptor.intercept(req, nextHandler));

    expect(result).toEqual(response);
    expect(nextHandler.handle).toHaveBeenCalledWith(req);
  });

  it('should transform network errors into "Network error"', async () => {
    const req = new HttpRequest('GET', '/test');
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const errorResponse = new HttpErrorResponse({
      status: 0,
      statusText: 'Unknown Error',
      error: null,
      url: '/test',
    });

    vi.mocked(nextHandler.handle).mockReturnValue(
      throwError(() => errorResponse),
    );

    expect(firstValueFrom(interceptor.intercept(req, nextHandler))).rejects.toThrow(
      'Network error',
    );

    expect(nextHandler.handle).toHaveBeenCalledWith(req);
    expect(consoleSpy).toHaveBeenCalledWith('API Error:', errorResponse);
  });

  it('should return backend error message when available', async () => {
    const req = new HttpRequest('GET', '/test');
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const errorResponse = new HttpErrorResponse({
      status: 404,
      statusText: 'Not Found',
      error: { message: 'Photo not found' },
      url: '/test',
    });

    vi.mocked(nextHandler.handle).mockReturnValue(
      throwError(() => errorResponse),
    );

    expect(firstValueFrom(interceptor.intercept(req, nextHandler))).rejects.toThrow(
      'Photo not found',
    );

    expect(consoleSpy).toHaveBeenCalledWith('API Error:', errorResponse);
  });

  it('should return fallback message when backend message is missing', async () => {
    const req = new HttpRequest('GET', '/test');
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const errorResponse = new HttpErrorResponse({
      status: 500,
      statusText: 'Server Error',
      error: {},
      url: '/test',
    });

    vi.mocked(nextHandler.handle).mockReturnValue(
      throwError(() => errorResponse),
    );

    expect(firstValueFrom(interceptor.intercept(req, nextHandler))).rejects.toThrow(
      'Something went wrong',
    );

    expect(consoleSpy).toHaveBeenCalledWith('API Error:', errorResponse);
  });
});
