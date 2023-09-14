import { Component } from '@angular/core';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatIconModule} from '@angular/material/icon';
import { MatMenuModule} from '@angular/material/menu';
import {MatButtonModule} from '@angular/material/button';
import { AppRoutingModule } from '../../app-routing.module';
import { CommonModule } from '@angular/common';
import {MatCardModule} from '@angular/material/card';
import { LoginsComponent } from '../logins/logins.component';



@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  standalone: true,
  imports : [
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    AppRoutingModule,
    MatMenuModule,
    LoginsComponent,
    CommonModule],
})
export class HeaderComponent {
  authenticated = false;
  ngOnInit(){

  }
  logout(){

  }
}
