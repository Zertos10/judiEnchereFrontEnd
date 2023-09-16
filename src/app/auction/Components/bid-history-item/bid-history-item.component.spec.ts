import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BidHistoryItemComponent } from './bid-history-item.component';

describe('BidHistoryItemComponent', () => {
  let component: BidHistoryItemComponent;
  let fixture: ComponentFixture<BidHistoryItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BidHistoryItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BidHistoryItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
