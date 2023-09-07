import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClient, HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ProduitComponent } from './produit/produit.component';
import { SalleComponent } from './salle/salle.component';
import { HomeComponent } from './home/home.component';
import { LoginsComponent } from './logins/logins.component';
import { FormsModule } from '@angular/forms';
import { RegisterComponent } from './register/register.component';
import { SocketIoConfig, SocketIoModule } from 'ngx-socket-io';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HeaderComponent } from './header/header.component';
const config: SocketIoConfig = { url: 'http://172.16.8.17:3000', options: {
  extraHeaders :{
    "Authorization" : "Bearer :" + (localStorage.getItem("token") || "null")
  }
  }}

@NgModule({
  declarations: [
    AppComponent,
    ProduitComponent,
    SalleComponent,
    HomeComponent,
    LoginsComponent,
    RegisterComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    AppRoutingModule,
    SocketIoModule.forRoot(config),
    FormsModule,
    BrowserAnimationsModule,
    HeaderComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
