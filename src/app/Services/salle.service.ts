import { Injectable } from '@angular/core';
import { Socket } from 'ngx-socket-io';
import { Produit } from '../Interfaces/produit';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SalleService {
  private eventCallback = new Subject<{event : string, data:any}>()
  eventCallback$ = this.eventCallback.asObservable();
  private timeLeftCallback = new Subject<Number>()
  timeLeftCallback$ = this.timeLeftCallback.asObservable();

  constructor(private socket:Socket) {
    this.registerListeners();
  }
  joinRoom(){
    this.socket.emit('joinRoom', 'room1');
  }
  leaveRoom(){
    this.socket.emit('leaveRoom', 'room1');
  }
  addBid(amount:number){
    console.log('addBid : '+amount)
    this.socket.emit('addBid', {amount : amount})
  }
  registerListeners(){
    this.socket.on('connect',this.connect.bind(this))
    this.socket.on('disconnect',this.disconnect.bind(this))
    this.socket.on('newBid',this.sendNewBid.bind(this))
    this.socket.on('timeLeft',this.sendTimeLeft.bind(this))
    this.socket.on('endOfAuction',this.sendEndOfAuction.bind(this))
    this.socket.on('getWinner',this.sendWinner.bind(this))
    this.socket.on('getProduct',this.sendProduct.bind(this))
    this.socket.on('getNofication',this.sendNotification.bind(this))
  }
  // Renvoie que la salle est connecter
  private sendJoinRoom(){
    this.eventCallback.next({event:'joinRoom', data: "ok"})
  }
  // Renvoie que la liaison est effectuer
  private connect(){
    console.log('connected')
    this.eventCallback.next({event:'connect', data: "connected"})
  }
  // Renvoie que la liaison est couper
  disconnect(){
    this.eventCallback.next({event:'disconnect', data: "disconnected"})
  }
  // Renvoie le temps restant de l'enchere
  sendTimeLeft(time:Number){
    this.timeLeftCallback.next(time)
  }
  // Renvoie la notification de l'arrêt de l'enchere
  sendEndOfAuction(endOfAuction:boolean){
    this.eventCallback.next({event:'endOfAuction', data:endOfAuction})
  }
  // Renvoie le gagnant de l'enchere
  sendWinner(winner:{
    winner : string,
    produit : Produit,
    finalBid : number
  }){
    this.eventCallback.next({event:'getWinner', data:winner})
  }
  // Renvoie le produit de l'enchere
  sendProduct(product : Produit){
    this.eventCallback.next({event:'getProduct', data:product})
  }
  // Renvoie le nouveau prix de l'enchere
  sendNewBid(amount:number){
    this.eventCallback.next({event:'newBid', data:amount})
  }
  sendNotification(data:any){
    this.eventCallback.next({event:'getNotification', data:data})
  }


}
