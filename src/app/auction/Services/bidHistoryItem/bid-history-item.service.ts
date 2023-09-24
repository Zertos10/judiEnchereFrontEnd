import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class BidHistoryItemService {

  constructor(private router:Router) { }
  goToTransaction(id:number){
    console.log("goToTransaction")
    this.router.navigate(['/transaction/'+id])
  }
}
