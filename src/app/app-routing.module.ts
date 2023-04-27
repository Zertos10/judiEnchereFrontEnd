import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { SalleComponent } from './salle/salle.component';
import { ProduitComponent } from './produit/produit.component';

const routes: Routes = [
  {path:'', redirectTo:'home', pathMatch:'full'},
  {path:'home', component:HomeComponent},
  {path:'salle', component:SalleComponent},
  {path:'produit', component:ProduitComponent},
  {path: 'salles/produit/:id', component:SalleComponent},
  {path: 'produit/:id', component:HomeComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
