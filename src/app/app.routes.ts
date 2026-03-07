import { Routes } from '@angular/router';
import { Photos } from './features/photos/photos';
import { Favourites } from './features/favourites/favourites';
import { ViewPhoto } from './features/view-photo/view-photo';
import { NotFound } from './core/components/not-found/not-found';

export const routes: Routes = [
  {
    path: '',
    component: Photos,
    data: { reuse: true, storeScroll: true },
  },
  {
    path: 'photos',
    component: Photos,
    data: { reuse: true, storeScroll: true },
  },
  {
    path: 'favorites',
    component: Favourites,
  },
  {
    path: 'photos/:photoId',
    component: ViewPhoto,
  },
  {
    path: '**',
    component: NotFound,
  },
];
