import {ChangeDetectionStrategy, Component, input, output} from '@angular/core';
import {MatButton} from "@angular/material/button";
import {MatCard, MatCardImage} from "@angular/material/card";
import {Photo} from '../../../features/models/photos.interface';

@Component({
  selector: 'app-custom-card',
    imports: [
        MatButton,
        MatCard,
        MatCardImage
    ],
  templateUrl: './custom-card.html',
  styleUrl: './custom-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CustomCard {
   photo = input.required<Photo>();
   selectedPhoto = output<Photo>();

  protected selectPhoto(photo: Photo) {
    this.selectedPhoto.emit(photo);
  }
}
