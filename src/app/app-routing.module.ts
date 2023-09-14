import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './Components/home/home.component';
import { SalleComponent } from './Components/salle/salle.component';
import { ProduitComponent } from './Components/produit/produit.component';
import { LoginsComponent } from './Components/logins/logins.component';
import { RegisterComponent } from './Components/register/register.component';
const routes: Routes = [
  {path:'', redirectTo:'home', pathMatch:'full'},
  {path:'home', component:HomeComponent},
  {path:'salle', component:SalleComponent},
  {path:'produit', component:ProduitComponent},
  {path: 'salles/produit/:id', component:SalleComponent},
  {path: 'produit/:id', component:HomeComponent},
  {path: 'login', component:LoginsComponent},
  {path: 'register', component:RegisterComponent}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
