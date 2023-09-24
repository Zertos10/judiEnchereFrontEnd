import { Injectable } from '@angular/core';
import { Produit } from '../Interfaces/produit';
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


  }

  getProduits() : Promise<Produit[]>
  {
    return new Promise<Produit[]>((resolve, reject) => {
      this._http.get('http://127.0.0.1:3000/objets').subscribe((res:any)=>{
        this.res = res;
        resolve(res)
      });
    })

  }
}
