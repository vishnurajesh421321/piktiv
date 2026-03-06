import {Component, inject, OnInit} from '@angular/core';
import {FavouritesService} from '../../shared/services/favourites-service';
import {MatCard} from '@angular/material/card';
import {Photo} from '../models/photos.interface';
import {Router} from '@angular/router';

@Component({
  selector: 'app-favourites',
  imports: [
    MatCard
  ],
  templateUrl: './favourites.html',
  styleUrl: './favourites.scss',
})
export class Favourites implements OnInit {
  router = inject(Router);
  favouritesService = inject(FavouritesService);
  protected gotoPhoto(photo: Photo) {
    this.favouritesService.addToFavourites(photo)
    void this.router.navigate(['photos', photo.id]);
  }
  ngOnInit() {
    this.favouritesService.loadAllFavourites();
  }
}
