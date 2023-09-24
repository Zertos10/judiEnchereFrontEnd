import { TestBed } from '@angular/core/testing';

import { BidHistoryItemService } from './bid-history-item.service';

describe('BidHistoryItemService', () => {
  let service: BidHistoryItemService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BidHistoryItemService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
