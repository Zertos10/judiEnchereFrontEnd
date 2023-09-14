import { Component } from '@angular/core';
import { ProduitsService } from '../../Services/produits.service';
import { Produit } from '../../Interfaces/produit';

@Component({
  selector: 'app-produit',
  templateUrl: './produit.component.html',
  styleUrls: ['./produit.component.css']
})
export class ProduitComponent {
  prenom: string = "Diego"
  produits: Produit[] = [];

  constructor(private produitService : ProduitsService){

  }

  ngOnInit()
    {
      this.produitService.getProduits().then((res:Produit[])=>{
        this.produits = res
      });
    }
}
