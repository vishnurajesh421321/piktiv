import { Component, inject, OnDestroy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './core/layout/header/header';
import { ScrollPositionService } from './features/photos/services/scroll-position-service';
import { Photos } from './features/photos/photos';
import { StorageService } from './shared/services/storage-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnDestroy {
  scrollPosition = inject(ScrollPositionService);
  storageService = inject(StorageService);
  onRouteAttach(component: unknown) {
    if (component instanceof Photos) {
      this.scrollPosition.savePosition(this.scrollPosition._scrollY() + 1);
    }
  }
  ngOnDestroy() {
    this.storageService.clearAllSessions();
  }
}
