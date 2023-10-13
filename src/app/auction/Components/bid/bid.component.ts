import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';
import { Form, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { AuthService } from 'src/app/Services/logins/auth/auth.service';

@Component({
  selector: 'app-bid',
  templateUrl: './bid.component.html',
  styleUrls: ['./bid.component.css'],
  standalone: true,
  imports: [MatFormFieldModule,MatInputModule,ReactiveFormsModule,MatButtonModule,CommonModule],
  encapsulation: ViewEncapsulation.None
})
export class BidComponent {

  @Output() sendNewBidEvent = new EventEmitter<number>();
  @Input() currentBid:number = 0;

  constructor(private authService:AuthService) { }
  bidForm = new FormGroup({
    bidInput : new FormControl(0, [Validators.required, Validators.min(this.currentBid +1)])
  });
  isLogged(){
    return this.authService.isLoggedIn
  }
  sendNewBid(value:number){
    this.sendNewBidEvent.emit(value);
  }
  submit(){
    if(this.bidForm.invalid){
      return;
    }
    this.sendNewBid(this.bidForm.controls.bidInput.value ?? 0)
  };
}
