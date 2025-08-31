import { TestBed } from '@angular/core/testing';

import { Apiserv } from './apiserv';

describe('Apiserv', () => {
  let service: Apiserv;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Apiserv);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
