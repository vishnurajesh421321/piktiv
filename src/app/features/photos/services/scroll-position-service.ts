import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ScrollPositionService {
  scrollYPosition = signal<number>(0);
  savePosition(position: number) {
    this.scrollYPosition.set(position);
  }
  get _scrollY() {
    return this.scrollYPosition;
  }
}
