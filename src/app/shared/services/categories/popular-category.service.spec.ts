import { TestBed } from '@angular/core/testing';

import { PopularCategoryService } from './popular-category.service';

describe('PopularCategoryService', () => {
  let service: PopularCategoryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PopularCategoryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
