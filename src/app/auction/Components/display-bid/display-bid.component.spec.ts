import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DisplayBidComponent } from './display-bid.component';

describe('DisplayBidComponent', () => {
  let component: DisplayBidComponent;
  let fixture: ComponentFixture<DisplayBidComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DisplayBidComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DisplayBidComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
