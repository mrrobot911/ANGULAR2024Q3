import { fakeAsync, TestBed, tick } from '@angular/core/testing'
import { provideMockStore, MockStore } from '@ngrx/store/testing'

import { videoActions } from '@redux/actions/youtube.actions'
import { SearchWordService } from './search-word.service'

describe('SearchWordService', () => {
  let service: SearchWordService
  let store: MockStore
  let dispatchSpy: jest.SpyInstance

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [SearchWordService, provideMockStore()],
    })

    service = TestBed.inject(SearchWordService)
    store = TestBed.inject(MockStore)

    dispatchSpy = jest.spyOn(store, 'dispatch')
  })

  it('should create the service', () => {
    expect(service).toBeTruthy()
  })

  it('should dispatch fetchVideos action when a valid word is set', (done) => {
    const word = 'hello'

    service.setSearchWord(word)

    service.searchWord$.subscribe({
      next: () => {
        expect(dispatchSpy).toHaveBeenCalledWith(videoActions.fetchVideos({ word }))
        done()
      },
    })
  })

  it('should not dispatch fetchVideos action if the word is shorter than 3 characters', fakeAsync(() => {
    const word = 'he'

    service.setSearchWord(word)

    let hasNextBeenCalled = false

    service.searchWord$.subscribe({
      next: () => {
        hasNextBeenCalled = true
      },
    })

    tick(1000)

    expect(hasNextBeenCalled).toBe(false)

    expect(dispatchSpy).not.toHaveBeenCalled()
  }))

  it('should debounce the input by 1000ms', (done) => {
    const word = 'hello'
    const startTime = Date.now()

    service.setSearchWord(word)

    service.searchWord$.subscribe({
      next: () => {
        const elapsed = Date.now() - startTime
        expect(elapsed).toBeGreaterThanOrEqual(1000)
        done()
      },
    })
  })
})
