import { Component, OnInit, Renderer2, ViewChild, ViewContainerRef } from '@angular/core';
import { AuctionService } from '../../Services/auction.service';
import { Salle } from 'src/app/Interfaces/salle';
import { Produit } from 'src/app/Interfaces/produit';
import { HistoryShortBid } from '../../Interface/history';
import { NotificationComponent } from '../notification/notification.component';
import { animate, style, transition, trigger } from '@angular/animations';
import { NotificationType } from '../../Enums/notification-type';
import { DeviceDetectorService } from 'ngx-device-detector';

@Component({
  selector: 'app-auction',
  templateUrl: './auction.component.html',
  styleUrls: ['./auction.component.css'],

})
export class AuctionComponent implements OnInit{
  isMobile:boolean = false;
  connected:boolean = false;
  salle : Salle = {
    idSalle:0,
    timeLeft:0,
    price:0,
    product:{} as Produit
  };
  currentBid:number = 0;
  timer =0;
  historyBid:HistoryShortBid[] = [];
  constructor(private auctionService:AuctionService,private renderer:Renderer2,private deviceDetector:DeviceDetectorService) {}
  ngOnInit(): void {
    this.callback();
    this.connectComponent();
    if(this.deviceDetector.isMobile()){
      this.isMobile = true
    }
  }
  sendBid(value:number){
    console.log('sendBid : '+value)
    this.auctionService.addBid(value)
  };

  callback(){
    this.auctionService.eventCallback$.subscribe((data)=>{
      data.event == 'connect' ? this.isConnected : null;
      data.event == 'joinRoom' ? console.log('component joinRoom') : null;
      data.event == 'newBid' ? this.updateBid(data.data) : null;
      data.event == 'endOfAuction' ? this.endAuction(data.data) : null;
      data.event == 'getWinner' ? this.getWinner(data.data) : null;
      data.event == 'getProduct' ? this.getProduct(data.data) : null;
      data.event == 'disconnect' ? this.isDisconnected() : null;
      data.event == 'timeLeft' ? this.getTimer(data.data) : null;
      data.event == 'getNotification' ? this.createNotification(data.data.type,data.data.title,data.data.message) : null;
    })
  }
  private connectComponent(){
    this.auctionService.joinRoom();
  }
  /**
   *  Affiche le composant enchère si la connexion est établie
   */
  isConnected(){
    this.connected = true;
  }
  /**
   *  Affiche un message d'erreur si la connexion est perdu
   */
  isDisconnected(){
    this.connected = false;
  }
  /**
   *  Obtiens le nouveau produit à afficher
   * @param data
   */
  getProduct(data:Produit){
    this.currentBid = 0;
    this.salle.price = 0;
    this.salle.product = data;
    if(this.currentBid == 0){
    this.salle.price = Number(data.prixInital)
    }
    else{
      this.salle.price = this.currentBid
    }
  }
  /**
   *  Affiche le gagnant de l'enchere
   * @param data
   */
  getWinner(data:any){

  }
  /**
   *  Affiche la fin de l'enchere
   * @param data
   */
  endAuction(data:boolean){
    if(data == true){
      this.timer =0;
    }
  }
  @ViewChild('auctionContainer',{read:ViewContainerRef}) auctionContainer!: ViewContainerRef;
  /**
   * Crée une notification
   */
  createNotification(type:NotificationType = NotificationType.SUCCESS,title:string="Test",message:string="test"){
    const componentRef = this.auctionContainer.createComponent(NotificationComponent);
    componentRef.instance.typeNotification = type;
    componentRef.instance.data = {
      message :message,
      title:title
    };
    this.renderer.setStyle(componentRef.location.nativeElement,'position','absolute')

    this.renderer.addClass(componentRef.location.nativeElement,'notification_container')
    console.log(componentRef.instance.data);
    setTimeout(() => {
      componentRef.destroy();
    },7000)
    };
  /**
   *  Affiche le nouveau prix de l'enchere
   * @param data
   */
  updateBid(data:number){
    this.currentBid = data
    this.salle.price = data
    this.createNotification(NotificationType.SUCCESS,"Offre ajouter","Votre offre a été ajouté avec succès")
  }

  getTimer(timer:number){
    this.timer = timer;
  }
  getHistoryBid(){

  }

}
