import { videoActions } from '@redux/actions/youtube.actions'
import { VideoState } from '@redux/state.model'
import { CustomSearchItem } from '@youtube/models/custom-search-item.model'
import { SearchItem } from '@youtube/models/search-item.model'
import { initialState, videosReducer } from './youtube.reducer'

describe('videosReducer', () => {
  it('should handle Add Custom Video', () => {
    const customVideo = { id: '1', snippet: { title: 'Custom Video' } } as Partial<CustomSearchItem>
    const action = videoActions.addCustomVideo({ video: customVideo as CustomSearchItem })
    const state = videosReducer(initialState, action)

    expect(state.customVideos).toEqual([customVideo])
    expect(state.videos).toEqual([customVideo])
  })

  it('should handle Remove Custom Video', () => {
    const initialStateWithVideos: VideoState = {
      ...initialState,
      customVideos: [{ id: '1', snippet: { title: 'Custom Video' } } as CustomSearchItem],
      videos: [{ id: '1', snippet: { title: 'Custom Video' } } as CustomSearchItem],
    }
    const action = videoActions.removeCustomVideo({ id: '1' })
    const state = videosReducer(initialStateWithVideos, action)

    expect(state.customVideos).toEqual([])
    expect(state.videos).toEqual([])
  })

  it('should handle Add Favorite Video', () => {
    const favoriteVideo = { id: '2', snippet: { channelTitle: 'Favorite Video' } } as SearchItem
    const action = videoActions.addFavoriteVideo({ video: favoriteVideo })
    const state = videosReducer(initialState, action)

    expect(state.favoriteVideos).toEqual([favoriteVideo])
  })

  it('should handle Remove Favorite Video', () => {
    const initialStateWithFavorite: VideoState = {
      ...initialState,
      favoriteVideos: [{ id: '2', snippet: { channelTitle: 'Favorite Video' } } as SearchItem],
    }
    const action = videoActions.removeFavoriteVideo({ id: '2' })
    const state = videosReducer(initialStateWithFavorite, action)

    expect(state.favoriteVideos).toEqual([])
  })

  it('should handle Fetch Videos', () => {
    const action = videoActions.fetchVideos({ word: 'test' })
    const state = videosReducer(initialState, action)

    expect(state.isLoading).toBe(true)
    expect(state.videos).toEqual(initialState.customVideos)
    expect(state.actualPage).toBe(0)
    expect(state.totalDownlodPages).toBe(0)
    expect(state.error).toBeNull()
  })

  it('should handle Fetch Videos Success', () => {
    const fetchedVideos = [{ id: '3', snippet: { channelTitle: 'Fetched Video' } } as SearchItem]
    const action = videoActions.fetchVideosSuccess({ nextPageToken: 'token', videos: fetchedVideos })
    const state = videosReducer(initialState, action)

    expect(state.isLoading).toBe(false)
    expect(state.nextPageToken).toBe('token')
    expect(state.videos).toEqual([...initialState.customVideos, ...fetchedVideos])
    expect(state.totalDownlodPages).toBe(1)
  })

  it('should handle Fetch Videos Failure', () => {
    const action = videoActions.fetchVideosFailure({ error: 'Failed to fetch videos' })
    const state = videosReducer(initialState, action)

    expect(state.isLoading).toBe(false)
    expect(state.error).toBe('Failed to fetch videos')
  })

  it('should handle Change Page Number', () => {
    const action = videoActions.changePageNumber({ number: 1 })
    const state = videosReducer(initialState, action)

    expect(state.actualPage).toBe(initialState.actualPage + 1)
  })

  it('should handle Fetch More Videos Success', () => {
    const moreVideos = [{ id: '4', snippet: { channelTitle: 'More Video' } } as SearchItem]
    const action = videoActions.fetchMoreVideosSuccess({ nextPageToken: 'new-token', videos: moreVideos })
    const state = videosReducer(initialState, action)

    expect(state.isLoading).toBe(false)
    expect(state.nextPageToken).toBe('new-token')
    expect(state.videos).toEqual([...initialState.videos, ...moreVideos])
    expect(state.totalDownlodPages).toBe(1)
  })

  it('should handle Fetch Video By Id', () => {
    const action = videoActions.fetchVideoById({ id: '3' })
    const state = videosReducer(initialState, action)

    expect(state.videoById).toEqual({ success: null, failure: '' })
  })

  it('should handle Fetch Video By Id Failure', () => {
    const action = videoActions.fetchVideoByIdFailure({ error: 'Failed to fetch video by id' })
    const state = videosReducer(initialState, action)

    expect(state.videoById).toEqual({ success: null, failure: 'Failed to fetch video by id' })
  })
})
