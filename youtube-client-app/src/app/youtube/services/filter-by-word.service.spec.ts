import { TestBed } from '@angular/core/testing'

import { FilterByWordService } from './filter-by-word.service'

describe('FilterByWordService', () => {
  let service: FilterByWordService

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [FilterByWordService],
    })

    service = TestBed.inject(FilterByWordService)
  })

  it('should be created', () => {
    expect(service).toBeTruthy()
  })

  it('should initialize filterWord$ observable', (done) => {
    service.filterWord$.subscribe((value) => {
      expect(value).toBe('')
      done()
    })
  })

  it('should update filterWord$ when setFilterWord is called', (done) => {
    const word = 'test'

    service.filterWord$.subscribe((value) => {
      if (value === word) {
        expect(value).toBe(word)
        done()
      }
    })

    service.setFilterWord(word)
  })

  it('should return the correct value from getSearchWord', () => {
    const word = 'search'

    service.setFilterWord(word)

    expect(service.getSearchWord()).toBe(word)
  })

  it('should return empty string if getSearchWord is called before any word is set', () => {
    expect(service.getSearchWord()).toBe('')
  })
})
