import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {ApiService} from '../../shared/services/api-service';
import {AsyncPipe} from '@angular/common';
import {MatCard} from '@angular/material/card';
import {MatButton} from '@angular/material/button';
import {FavouritesService} from '../../shared/services/favourites-service';

@Component({
  selector: 'app-view-photo',
  imports: [
    AsyncPipe,
    MatCard,
    MatButton
  ],
  templateUrl: './view-photo.html',
  styleUrl: './view-photo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ViewPhoto {
   favouritesService = inject(FavouritesService);
   activatedRoute  = inject(ActivatedRoute);
   imageId: string = this.activatedRoute.snapshot.params['photoId'];
   apiService = inject(ApiService);
   router = inject(Router);
   imageInfo$ = this.apiService.photoById(Number(this.imageId));

  protected removePhotoFromFavourites() {
    this.favouritesService.removeFromFavourites(this.imageId);
    void this.router.navigate(['/favourites']);
  }
}
