import { CustomSearchItem } from '@youtube/models/custom-search-item.model'
import { SearchItem, Snippet } from '@youtube/models/search-item.model'
import { videoActions } from './youtube.actions'

describe('videoActions', () => {
  it('should create Add Custom Video action', () => {
    const video: Partial<CustomSearchItem> = { id: '1', snippet: { title: 'Custom Video' } as Snippet }
    const action = videoActions.addCustomVideo({ video: video as CustomSearchItem })

    expect(action).toEqual({
      type: '[Youtube Page] Add Custom Video',
      video,
    })
  })

  it('should create Remove Custom Video action', () => {
    const id = '1'
    const action = videoActions.removeCustomVideo({ id })

    expect(action).toEqual({
      type: '[Youtube Page] Remove Custom Video',
      id,
    })
  })

  it('should create Add Favorite Video action', () => {
    const snippet: Partial<Snippet> = { channelTitle: 'Favorite Video' }
    const video: Partial<SearchItem> = {
      id: '2',
      snippet: snippet as Snippet,
    }
    const action = videoActions.addFavoriteVideo({ video: video as SearchItem })

    expect(action).toEqual({
      type: '[Youtube Page] Add Favorite Video',
      video,
    })
  })

  it('should create Remove Favorite Video action', () => {
    const id = '2'
    const action = videoActions.removeFavoriteVideo({ id })

    expect(action).toEqual({
      type: '[Youtube Page] Remove Favorite Video',
      id,
    })
  })

  it('should create Fetch Video By Id action', () => {
    const id = '3'
    const action = videoActions.fetchVideoById({ id })

    expect(action).toEqual({
      type: '[Youtube Page] Fetch Video By Id',
      id,
    })
  })

  it('should create Fetch Video By Id Success action', () => {
    const snippet: Partial<Snippet> = { channelTitle: 'Fetched Video' }
    const video: Partial<SearchItem> = {
      id: '3',
      snippet: snippet as Snippet,
    }
    const action = videoActions.fetchVideoByIdSuccess({ video: video as SearchItem })

    expect(action).toEqual({
      type: '[Youtube Page] Fetch Video By Id Success',
      video,
    })
  })

  it('should create Fetch Video By Id Failure action', () => {
    const error = 'Failed to fetch video'
    const action = videoActions.fetchVideoByIdFailure({ error })

    expect(action).toEqual({
      type: '[Youtube Page] Fetch Video By Id Failure',
      error,
    })
  })

  it('should create Fetch Videos action', () => {
    const word = 'test'
    const action = videoActions.fetchVideos({ word })

    expect(action).toEqual({
      type: '[Youtube Page] Fetch Videos',
      word,
    })
  })

  it('should create Fetch Videos Failure action', () => {
    const error = 'Failed to fetch videos'
    const action = videoActions.fetchVideosFailure({ error })

    expect(action).toEqual({
      type: '[Youtube Page] Fetch Videos Failure',
      error,
    })
  })

  it('should create Change Page Number action', () => {
    const number = 1
    const action = videoActions.changePageNumber({ number })

    expect(action).toEqual({
      type: '[Youtube Page] Change Page Number',
      number,
    })
  })
})
