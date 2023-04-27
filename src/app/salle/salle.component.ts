import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProduitsService } from '../Services/produits/produits.service';


@Component({
  selector: 'app-salle',
  templateUrl: './salle.component.html',
  styleUrls: ['./salle.component.css']
})
export class SalleComponent {

    salles: any = [];
    produitId:any;

    constructor(private activeRoute: ActivatedRoute, private produitsService: ProduitsService){

    }

    ngOnInit(){
      this.produitId = this.activeRoute.snapshot.paramMap.get('id');
      this.salles = this.produitsService.getProduits().filter( x  => x.idProduit == this.produitId);
      
    }



}