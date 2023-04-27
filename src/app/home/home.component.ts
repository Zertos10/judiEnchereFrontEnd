import { Component } from '@angular/core';
import { Produit } from '../Interface/produit';
import { ProduitsService } from '../Services/produits/produits.service';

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
      this.produits= this.produitsService.getProduits();
    }

}
