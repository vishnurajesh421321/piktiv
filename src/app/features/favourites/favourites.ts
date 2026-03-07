import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { FavouritesService } from '../../shared/services/favourites-service';
import { Photo } from '../models/photos.interface';
import { Router } from '@angular/router';
import { CustomCard } from '../../shared/components/custom-card/custom-card';
import { NgClass } from '@angular/common';
import { MatCard, MatCardTitle } from '@angular/material/card';

@Component({
  selector: 'app-favourites',
  imports: [CustomCard, NgClass, MatCard, MatCardTitle],
  templateUrl: './favourites.html',
  styleUrl: './favourites.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Favourites implements OnInit {
  router = inject(Router);
  favouritesService = inject(FavouritesService);
  protected gotoPhoto(photo: Photo) {
    this.favouritesService.addToFavourites(photo);
    void this.router.navigate(['photos', photo.id]);
  }
  ngOnInit() {
    this.favouritesService.loadAllFavourites();
  }
}
