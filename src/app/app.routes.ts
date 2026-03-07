import { Routes } from '@angular/router';
import { Photos } from './features/photos/photos';
import { Favourites } from './features/favourites/favourites';
import { ViewPhoto } from './features/view-photo/view-photo';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'photos',
    pathMatch: 'full',
  },
  {
    path: 'photos',
    component: Photos,
    data: { reuse: true, storeScroll: true },
  },
  {
    path: 'favourites',
    component: Favourites,
  },
  {
    path: 'photos/:photoId',
    component: ViewPhoto,
  },
];
