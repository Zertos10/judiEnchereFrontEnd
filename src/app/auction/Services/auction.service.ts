import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Socket } from 'ngx-socket-io';
import { Subject } from 'rxjs';
import { Produit } from 'src/app/Interfaces/produit';

@Injectable({
  providedIn: 'root'
})
export class AuctionService {
  private url = "";
  private idRoom = "";
  private eventCallback = new Subject<{event : string, data:any}>();
  eventCallback$ = this.eventCallback.asObservable();
  constructor(private socket:Socket,private https:HttpClient) {
    this.https.get('assets/config.json').subscribe((res:any)=>{
      this.url = res.judienchereUrl
      if(this.url.length > 0){
        this.registerListeners();
      }
    })
  }
  joinRoom(idRoom:string = 'room1'){
    this.idRoom = idRoom;
    this.socket.emit('joinRoom', idRoom);
  };
  leaveRoom(){
    if(this.idRoom.length > 0){
      this.socket.emit('leaveRoom', this.idRoom);
    }
  };
  registerListeners(){
    this.socket.on('connect',this.connect.bind(this))
    this.socket.on('disconnect',this.disconnect.bind(this))
    this.socket.on('newBid',this.sendNewBid.bind(this))
    this.socket.on('timeLeft',this.sendTimeLeft.bind(this))
    this.socket.on('endOfAuction',this.sendEndOfAuction.bind(this))
    this.socket.on('getWinner',this.sendWinner.bind(this))
    this.socket.on('getProduct',this.sendProduct.bind(this))
    this.socket.on('timer',this.sendTimer.bind(this))
  }

   connect(){
    console.log('connected')
    this.eventCallback.next({event:'connect', data: "connected"})
  }
   disconnect(){
    console.log('disconnected')
    this.eventCallback.next({event:'disconnect', data: "disconnected"})
  }
   sendNewBid(data:any){
    this.eventCallback.next({event:'newBid', data:data})
  }
   sendTimeLeft(time:Number){
    this.eventCallback.next({event:'timeLeft', data:time})
  }
   sendEndOfAuction(endOfAuction:boolean){
    this.eventCallback.next({event:'endOfAuction', data:endOfAuction})
  }
   sendWinner(winner:any){
    console.log(winner)
    this.eventCallback.next({event:'getWinner', data:winner})
  }
   sendProduct(product:any){
    console.log(product)
    const convertProduct:Produit ={
      name : product.name,
      desc : product.description,
      idProduit: product.idProduit,
      image : product.image,
      prixInital : product.startingPrice,
      type : product.type
    }
    this.eventCallback.next({event:'getProduct', data:convertProduct})
  }
  addBid(amount:number){
    this.socket.emit('addBid', {amount : amount})
  }
  sendTimer(timer:number){
    this.eventCallback.next({event:'timer', data:timer})
  }

}
