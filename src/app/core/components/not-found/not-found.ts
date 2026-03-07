import { Component } from '@angular/core';
import {MatCard, MatCardActions, MatCardHeader, MatCardSubtitle, MatCardTitle} from '@angular/material/card';

@Component({
  selector: 'app-not-found',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardSubtitle,
    MatCardActions,
    MatCardTitle
  ],
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss',
})
export class NotFound {}
