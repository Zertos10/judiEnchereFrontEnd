import { Component, Input, OnInit } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-auction-image',
  templateUrl: './auction-image.component.html',
  styleUrls: ['./auction-image.component.css'],
  standalone: true,
  imports: [NgOptimizedImage,CommonModule]
})
export class AuctionImageComponent implements OnInit{
  @Input()
  src: string = '';
  @Input()
  defaultImage: string[]= [];
  constructor() { }
  ngOnInit(): void {

  }







}
