import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ProduitComponent } from './produit/produit.component';
import { SalleComponent } from './salle/salle.component';
import { HomeComponent } from './home/home.component';
import { LoginsComponent } from './logins/logins.component';

@NgModule({
  declarations: [
    AppComponent, 
    ProduitComponent,
    SalleComponent,
    HomeComponent,
    LoginsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule, 
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
