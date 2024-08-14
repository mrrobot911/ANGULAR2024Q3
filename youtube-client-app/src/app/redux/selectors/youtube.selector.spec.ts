import { VideoState } from '@redux/state.model'
import { SearchItem } from '@youtube/models/search-item.model'
import { CustomSearchItem } from '@youtube/models/custom-search-item.model'
import {
  selectVideos,
  selectPage,
  selectToken,
  selectIsLoading,
  selectFavoriteVideo,
  selectVideoById,
  selectVideoByIdSuccess,
  selectVideoByIdFailure,
  selectVideosPerPage,
  selectFavoriteStatus,
  selectPages,
} from './youtube.selector'

describe('Video Selectors', () => {
  const initialState: VideoState = {
    videos: [
      { id: '1', snippet: { title: 'Video 1' } } as SearchItem,
      { id: '2', snippet: { title: 'Video 2' } } as SearchItem,
      { id: '3', snippet: { title: 'Video 3' } } as SearchItem,
    ],
    favoriteVideos: [{ id: '1', snippet: { title: 'Favorite Video 1' } } as SearchItem],
    customVideos: [],
    videoById: {
      success: { id: '1', snippet: { title: 'Video 1' } } as CustomSearchItem,
      failure: '',
    },
    actualPage: 1,
    totalDownlodPages: 5,
    nextPageToken: 'token123',
    slug: 2,
    isLoading: false,
    error: null,
  }

  it('should select the list of videos', () => {
    const result = selectVideos.projector(initialState)
    expect(result).toEqual(initialState.videos)
  })

  it('should select the actual page number', () => {
    const result = selectPage.projector(initialState)
    expect(result).toBe(1)
  })

  it('should select the next page token', () => {
    const result = selectToken.projector(initialState)
    expect(result).toBe('token123')
  })

  it('should select the loading state', () => {
    const result = selectIsLoading.projector(initialState)
    expect(result).toBe(false)
  })

  it('should select the list of favorite videos', () => {
    const result = selectFavoriteVideo.projector(initialState)
    expect(result).toEqual(initialState.favoriteVideos)
  })

  it('should select a video by id', () => {
    const selectVideo = selectVideoById('2')
    const result = selectVideo.projector(initialState.videos)
    expect(result).toEqual({ id: '2', snippet: { title: 'Video 2' } })
  })

  it('should select video by id success state', () => {
    const result = selectVideoByIdSuccess.projector(initialState)
    expect(result).toEqual({ id: '1', snippet: { title: 'Video 1' } })
  })

  it('should select video by id failure state', () => {
    const result = selectVideoByIdFailure.projector(initialState)
    expect(result).toBe('')
  })

  it('should select videos per page', () => {
    const result = selectVideosPerPage.projector(initialState.videos, 1, 2)
    expect(result).toEqual([{ id: '3', snippet: { title: 'Video 3' } }])
  })

  it('should select the favorite status of a video', () => {
    const selectStatus = selectFavoriteStatus('1')
    const result = selectStatus.projector(initialState.favoriteVideos)
    expect(result).toBe(true)
  })

  it('should select page and total download pages', () => {
    const result = selectPages.projector(initialState.actualPage, initialState.totalDownlodPages)
    expect(result).toEqual({ page: 1, total: 5 })
  })
})
