import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './Components/app.component';
import { ProduitComponent } from './Components/produit/produit.component';
import { SalleComponent } from './Components/salle/salle.component';
import { HomeComponent } from './Components/home/home.component';
import { LoginsComponent } from './Components/logins/logins.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RegisterComponent } from './Components/register/register.component';
import { SocketIoConfig, SocketIoModule } from 'ngx-socket-io';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HeaderComponent } from './Components/header/header.component';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { FormValidatorDirective } from './Directives/form-validator/form-validator.directive';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import { AuthInterceptor } from './Interceptor/auth.interceptor';
import { AuctionModule } from './auction/auction.module';
import { MobileDetectionDirective } from './Directives/mobile-detection.directive';

const config: SocketIoConfig = { url: 'http://127.0.0.1:3000', options: {
  extraHeaders :{
    "Authorization" : "Bearer :" + (localStorage.getItem("token") || "null")
  }
  }}

@NgModule({
  declarations: [
    AppComponent,
    ProduitComponent,
    SalleComponent,
    RegisterComponent,
    HomeComponent,
    FormValidatorDirective,
    MobileDetectionDirective,
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    AppRoutingModule,
    SocketIoModule.forRoot(config),
    BrowserAnimationsModule,
    LoginsComponent,
    HeaderComponent,
    ReactiveFormsModule,
    FormsModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    MatProgressBarModule,
    AuctionModule

  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
