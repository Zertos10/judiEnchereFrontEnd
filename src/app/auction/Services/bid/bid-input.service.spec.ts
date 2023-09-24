import { TestBed } from '@angular/core/testing';

import { BidInputService } from './bid-input.service';

describe('BidInputService', () => {
  let service: BidInputService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BidInputService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
