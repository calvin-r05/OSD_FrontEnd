import { TestBed } from '@angular/core/testing';

import { UnauthorisedCarService } from './unauthorised-car.service';

describe('UnauthorisedCarService', () => {
  let service: UnauthorisedCarService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UnauthorisedCarService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
