import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProduitsService } from '../Services/produits.service';
import { SalleService } from '../Services/salle.service';
import { Salle } from '../Interface/salle';
import { Produit } from '../Interface/produit';


@Component({
  selector: 'app-salle',
  templateUrl: './salle.component.html',
  styleUrls: ['./salle.component.css']
})
export class SalleComponent {

    salle: Salle = {
      idSalle: 0,
      timeLeft: 0,
      price : 0,
      product : {} as Produit,
    }
    bidInput:string =""

    constructor(private activeRoute: ActivatedRoute, private produitsService: ProduitsService,private salleService: SalleService){

    }

    ngOnInit(){
      this.callback()
      this.callbackTimeLeft()
      this.salleService.joinRoom();

    }
    addBid(){
      console.log("click"+this.bidInput)
      this.salleService.addBid(Number(this.bidInput))

    }
    private callback(){
      this.salleService.eventCallback$.subscribe((data)=>{
        data.event == 'connect' ? console.log('component connect') : null;
        data.event == 'joinRoom' ? console.log('component joinRoom') : null;
        data.event == 'newBid' ? this.updateBid(data.data) : null;
        data.event == 'endOfAuction' ? console.log('component endOfAuction') : null;
        data.event == 'getWinner' ? console.log('component getWinner') : null;
        data.event == 'getProduct' ? this.getProduct(data.data) : null;
      })
    }
    private callbackTimeLeft(){
      this.salleService.timeLeftCallback$.subscribe((data)=>{
        this.salle.timeLeft = data
      })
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
      this.salle.price = amount
    }
    ngOnDestroy(){
      this.salleService.leaveRoom();
    }



}
