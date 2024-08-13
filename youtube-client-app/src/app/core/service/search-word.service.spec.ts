import { TestBed } from '@angular/core/testing'
import { provideMockStore, MockStore } from '@ngrx/store/testing'

import { TestScheduler } from 'rxjs/testing'
import { videoActions } from '@redux/actions/youtube.actions'
import { SearchWordService } from './search-word.service'

describe('SearchWordService', () => {
  let service: SearchWordService
  let store: MockStore
  let dispatchSpy: jest.SpyInstance
  let testScheduler: TestScheduler

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [SearchWordService, provideMockStore({})],
    })

    service = TestBed.inject(SearchWordService)
    store = TestBed.inject(MockStore)
    dispatchSpy = jest.spyOn(store, 'dispatch')
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it('should debounce and filter search terms', () => {
    testScheduler.run(({ cold, expectObservable }) => {
      const searchTerms = cold('-a-b---c---|', { a: 'ab', b: 'abc', c: 'abcd' })
      const expected = '--- 1s 500ms b---c---|'

      searchTerms.subscribe((term) => service.setSearchWord(term))

      expectObservable(service.searchWord$).toBe(expected, { b: 'abc', c: 'abcd' })
    })
  })

  it('should dispatch fetchVideos action', () => {
    testScheduler.run(({ cold }) => {
      const searchTerms = cold('-a|', { a: 'video' })
      searchTerms.subscribe((term) => service.setSearchWord(term))

      expect(dispatchSpy).toHaveBeenCalledWith(videoActions.fetchVideos({ word: 'video' }))
    })
  })
})
