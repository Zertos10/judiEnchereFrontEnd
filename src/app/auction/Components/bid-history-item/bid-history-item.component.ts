import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-bid-history-item',
  templateUrl: './bid-history-item.component.html',
  styleUrls: ['./bid-history-item.component.css'],
  standalone: true,
  imports: [MatButtonModule,MatIconModule]
})
export class BidHistoryItemComponent {

}
