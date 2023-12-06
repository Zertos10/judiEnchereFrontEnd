import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuctionImageComponent } from './Components/auction-image/auction-image.component';
import { BidHistoryItemComponent } from './Components/bid-history-item/bid-history-item.component';
import { BidComponent } from './Components/bid/bid.component';
import { DataObjectComponent } from './Components/data-object/data-object.component';
import { DisplayBidComponent } from './Components/display-bid/display-bid.component';
import { TimerComponent } from './Components/timer/timer.component';
import { AuctionComponent } from './Components/auction/auction.component';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { httpAuctionInterceptor } from './Interceptor';
import { NotificationComponent } from './Components/notification/notification.component';
import { MatCardModule } from '@angular/material/card';



@NgModule({
  declarations: [AuctionComponent ],
  imports: [
    CommonModule,
    TimerComponent,
    NotificationComponent,
    BidHistoryItemComponent,
    BidComponent,
    DataObjectComponent,
    AuctionImageComponent,
    DisplayBidComponent,
    NgScrollbarModule,
    MatCardModule
  ],
  providers: [httpAuctionInterceptor,NotificationComponent],
  bootstrap: [AuctionComponent],
  exports: [AuctionComponent],
})
export class AuctionModule { }
