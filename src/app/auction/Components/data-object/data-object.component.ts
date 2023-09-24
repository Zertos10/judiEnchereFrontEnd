import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Produit } from 'src/app/Interfaces/produit';

@Component({
  selector: 'app-data-object',
  templateUrl: './data-object.component.html',
  styleUrls: ['./data-object.component.css'],
  standalone: true,
  imports: [MatButtonModule]
})
export class DataObjectComponent implements OnChanges{
  @Input()
  product: Produit = {} as Produit ;

  constructor() { }
  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes)
  }
  learnMore(){
    console.log(this.product)
  }


}
