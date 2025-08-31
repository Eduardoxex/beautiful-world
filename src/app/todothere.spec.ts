import { TestBed } from '@angular/core/testing';

import { Todothere } from './todothere';

describe('Todothere', () => {
  let service: Todothere;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Todothere);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
