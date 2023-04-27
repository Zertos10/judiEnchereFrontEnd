import { Injectable } from '@angular/core';
import { Produit } from '../../Interface/produit';

@Injectable({
  providedIn: 'root'
})
export class ProduitsService {

  constructor() { }

  getProduits() : Produit[]
  {
    return[
        
    {idProduit: 1, produit:"Costume Astronaute", prixInital:" 400 000", image:"Astronaute.jpg" ,desc:"Premier costume de la naza",type:"Vetement"},
    {idProduit: 2, produit:"Gant Michel Jackson", prixInital:" 50 000", image:"gant.jpg" ,desc:"Le gant du roi de la pop",type:"Vetement"},  
    {idProduit: 3, produit:"PS1", prixInital:"200 000", image:"ps1.jpg" ,desc:"Premier playstation ",type:"Console jeux video"},
  ]
  }
}
