import { createReducer, on } from '@ngrx/store'
import { videoActions } from '../actions/youtube.actions'
import { VideoState } from '../state.model'

export const initialState: VideoState = {
  videos: [],
  actualPage: 0,
  slug: 20,
  isFetched: false,
  isLoading: false,
  error: null,
}

export const videosReducer = createReducer(
  initialState,
  on(
    videoActions.addVideo,
    (state, { video }): VideoState => ({
      ...state,
      videos: [video, ...state.videos],
    }),
  ),
  on(
    videoActions.removeVideo,
    (state, { id }): VideoState => ({
      ...state,
      videos: [...state.videos.filter((video) => video.id !== id)],
    }),
  ),
  on(
    videoActions.fetchVideos,
    (state): VideoState => ({
      ...state,
      isLoading: true,
      error: null,
    }),
  ),
  on(
    videoActions.fetchVideosSuccess,
    (state, { videos }): VideoState => ({
      ...state,
      isLoading: false,
      isFetched: true,
      videos,
    }),
  ),
  on(
    videoActions.fetchVideosFailure,
    (state, { error }): VideoState => ({
      ...state,
      isLoading: false,
      error,
    }),
  ),
)
