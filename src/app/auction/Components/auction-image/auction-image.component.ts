import { Component, Input, OnInit } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-auction-image',
  templateUrl: './auction-image.component.html',
  styleUrls: ['./auction-image.component.css'],
  standalone: true,
  imports: [NgOptimizedImage]
})
export class AuctionImageComponent implements OnInit{
  @Input()
  src: string = '';
  constructor() { }
  ngOnInit(): void {

  }






}
