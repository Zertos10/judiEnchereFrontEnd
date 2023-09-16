import { Component, ViewEncapsulation } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-bid',
  templateUrl: './bid.component.html',
  styleUrls: ['./bid.component.css'],
  standalone: true,
  imports: [MatFormFieldModule,MatInputModule,ReactiveFormsModule,MatButtonModule],
  encapsulation: ViewEncapsulation.None
})
export class BidComponent {

}
