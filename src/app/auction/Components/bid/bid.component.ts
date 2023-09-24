import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Form, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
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

  @Output() sendNewBidEvent = new EventEmitter<number>();

  constructor() { }
  bidForm = new FormGroup({
    bidInput : new FormControl(0, [Validators.required, Validators.min(0)])
  });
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
