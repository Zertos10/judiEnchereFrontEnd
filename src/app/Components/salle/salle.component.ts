import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProduitsService } from '../../Services/produits.service';
import { SalleService } from '../../Services/salle.service';
import { Salle } from '../../Interfaces/salle';
import { Produit } from '../../Interfaces/produit';
import { AppService } from '../../Services/app.service';


@Component({
  selector: 'app-salle',
  templateUrl: './salle.component.html',
  styleUrls: ['./salle.component.css']
})
export class SalleComponent {
   endOfAuction = false;

    salle: Salle = {
      idSalle: 0,
      timeLeft: 0,
      price : 0,
      product : {} as Produit,
    }
    bidInput:string =""
    winner : {
      winnerName : string,
      produit : Produit,
      finalBid : number
    } = {
      winnerName : "",
      produit : {} as Produit,
      finalBid : 0
    }

    constructor(private activeRoute: ActivatedRoute, private produitsService: ProduitsService,private salleService: SalleService,private appService:AppService){

    }

    ngOnInit(){
      this.callback()
      this.callbackTimeLeft()
      this.salleService.joinRoom();
      setInterval(()=>{this.appService.refreshToken()},50000)

    }
    addBid(){
      console.log("addBid : "+this.bidInput)
      this.salleService.addBid(Number(this.bidInput))

    }
    private callback(){
      this.salleService.eventCallback$.subscribe((data)=>{
        data.event == 'connect' ? console.log('component connect') : null;
        data.event == 'joinRoom' ? console.log('component joinRoom') : null;
        data.event == 'newBid' ? this.updateBid(data.data) : null;
        data.event == 'endOfAuction' ? this.displayEndOfAuction(data.data) : null;
        data.event == 'getWinner' ? this.getWinner(data.data) : null;
        data.event == 'getProduct' ? this.getProduct(data.data) : null;
        data.event == 'disconnect' ? console.log('component disconnect') : null;
      })
    }
    private callbackTimeLeft(){
      this.salleService.timeLeftCallback$.subscribe((data)=>{
        this.salle.timeLeft = data
      })
    }
    private displayEndOfAuction(data:any){
      this.endOfAuction = true
      setTimeout(()=>{this.endOfAuction = false},5000)
    }
    private getWinner(data:any){
      this.winner = {
        winnerName : data.winner,
        produit : {
          idProduit: data.product.idProduit,
          desc : data.product.desc,
          image : data.product.image,
          prixInital : String(data.product.prixInital),
          name : data.product.name,
          type : data.product.type
        },
        finalBid : data.finalBid
        }
    }
    private getProduct(data:any){
      this.salle.price = Number(data.priceInitial)
      this.salle.product = {
        idProduit: data.idProduit,
        desc : data.description,
        image : data.image,
        prixInital : String(data.priceInitial),
        name : data.name,
        type : data.type
      }
    }
    private updateBid(amount:any){
      console.log("response bid : "+amount)
      this.salle.price = amount
    }
    ngOnDestroy(){
      this.salleService.leaveRoom();
    }



}
