import { TestBed } from '@angular/core/testing';
import { Confirm } from './confirm';

describe('Confirm', () => {
  it('should create an instance', () => {
    const directive = TestBed.runInInjectionContext(
      () => new Confirm()
    );

    expect(directive).toBeTruthy();
  });
});