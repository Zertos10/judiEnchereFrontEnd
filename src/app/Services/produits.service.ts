import { Injectable } from '@angular/core';
import { Produit } from '../Interface/produit';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class ProduitsService {
  name = '';
  res : any = {};

  constructor(private _http: HttpClient, private router: Router) { }

  getProduit(data: any){

    this._http.post('http://localhost:3000/objets',data).subscribe((res:any)=>{
      console.log(res);
      this.res = res;
      this.getProduits();
    });
   console.log(data);
  }


  getProduits() : Produit[]
  {
    return[
      {idProduit: this.res.id, name: this.res.name, prixInital: this.res.priceInital, image: this.res.image, desc: this.res.desc, type: this.res.type},
     ]
  }
}
