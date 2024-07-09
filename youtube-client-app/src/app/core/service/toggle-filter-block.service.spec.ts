import { TestBed } from '@angular/core/testing'

import { ToggleFilterBlockService } from './toggle-filter-block.service'

describe('ToggleFilterBlockService', () => {
  let service: ToggleFilterBlockService

  beforeEach(() => {
    TestBed.configureTestingModule({})
    service = TestBed.inject(ToggleFilterBlockService)
  })

  it('should be created', () => {
    expect(service).toBeTruthy()
  })
})
