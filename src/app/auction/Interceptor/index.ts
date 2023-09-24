import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { ImageInterceptor } from './image.interceptor';

export const httpAuctionInterceptor = [
   {provide: HTTP_INTERCEPTORS, useClass: ImageInterceptor, multi: true}
]
