import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-display-bid[bid]',
  templateUrl: './display-bid.component.html',
  inputs: ["bid"],
  styleUrls: ['./display-bid.component.css'],
  standalone: true,
})
export class DisplayBidComponent {
   bid:Number  = 0;
}
