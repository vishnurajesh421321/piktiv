import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './core/layout/header/header';
import { ScrollPositionService } from './features/photos/services/scroll-position-service';
import { Photos } from './features/photos/photos';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  scrollPosition = inject(ScrollPositionService);
  onRouteAttach(component: unknown) {
    if (component instanceof Photos) {
      this.scrollPosition.savePosition(this.scrollPosition._scrollY() + 1);
    }
  }
}
