import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ProduitComponent } from './produit/produit.component';
import { SalleComponent } from './salle/salle.component';
import { HomeComponent } from './home/home.component';
import { LoginsComponent } from './logins/logins.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RegisterComponent } from './register/register.component';
import { SocketIoConfig, SocketIoModule } from 'ngx-socket-io';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HeaderComponent } from './header/header.component';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { FormValidatorDirective } from './form-validator.directive';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import { AuthInterceptor } from './Interceptor/auth.interceptor';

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
    RegisterComponent,
    HomeComponent,
    FormValidatorDirective,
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
    MatProgressBarModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
