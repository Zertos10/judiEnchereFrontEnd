import { Injectable } from '@angular/core';
import {  Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class BidInputService {

  constructor(private router:Router) { }
  navigateToMoreData(id:number){
    console.log("navigateToMoreData")
    this.router.navigate(['product/moreData/'+id])
  }
}
