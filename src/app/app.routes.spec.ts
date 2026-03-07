import { routes } from './app.routes';
import { NotFound } from './core/components/not-found/not-found';
import { Favourites } from './features/favourites/favourites';
import { Photos } from './features/photos/photos';
import { ViewPhoto } from './features/view-photo/view-photo';

describe('routes', () => {
  it('configures the expected main and detail routes', () => {
    expect(routes).toEqual([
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
    ]);
  });
});
