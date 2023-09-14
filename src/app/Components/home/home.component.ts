import { Component } from '@angular/core';
import { Produit } from '../../Interfaces/produit';
import { ProduitsService } from '../../Services/produits.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  produits: Produit[] = [];
  constructor(private produitsService : ProduitsService){
  }

  ngOnInit()
    {
       this.produitsService.getProduits().then((res:Produit[])=>{this.produits = res});
    }


}
