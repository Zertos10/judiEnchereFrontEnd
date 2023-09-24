import { Component, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { HistoryShortBid } from '../../Interface/history';
import { CommonModule } from '@angular/common';
import { BidHistoryItemService } from '../../Services/bidHistoryItem/bid-history-item.service';

@Component({
  selector: 'app-bid-history-item[bidHistory]',
  templateUrl: './bid-history-item.component.html',
  styleUrls: ['./bid-history-item.component.css'],
  standalone: true,
  imports: [MatButtonModule,MatIconModule,CommonModule]
})
export class BidHistoryItemComponent {
  @Input()
  bidHistory: HistoryShortBid |undefined;

  constructor(private bidHistoryService:BidHistoryItemService) { }
  more() {
    if(this.bidHistory){
      this.bidHistoryService.goToTransaction(this.bidHistory?.idTransaction)
    }

  }

}
