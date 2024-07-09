import { TestBed } from '@angular/core/testing'

import { FilterByWordService } from './filter-by-word.service'

describe('FilterByWordService', () => {
  let service: FilterByWordService

  beforeEach(() => {
    TestBed.configureTestingModule({})
    service = TestBed.inject(FilterByWordService)
  })

  it('should be created', () => {
    expect(service).toBeTruthy()
  })
})
