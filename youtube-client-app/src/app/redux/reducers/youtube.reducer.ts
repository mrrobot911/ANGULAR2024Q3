import { createReducer, on } from '@ngrx/store'
import { videoActions } from '../actions/youtube.actions'
import { VideoState } from '../state.model'

export const initialState: VideoState = {
  videos: [],
  favorite: [],
  actualPage: 0,
  totalDownlodPages: 0,
  nextPageToken: '',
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
    videoActions.addFavoriteVideo,
    (state, { video }): VideoState => ({
      ...state,
      favorite: [...state.favorite, video],
    }),
  ),
  on(
    videoActions.removeFavoriteVideo,
    (state, { id }): VideoState => ({
      ...state,
      favorite: [...state.favorite.filter((video) => video.id !== id)],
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
    (state, { nextPageToken, videos }): VideoState => ({
      ...state,
      totalDownlodPages: state.totalDownlodPages + 1,
      isLoading: false,
      isFetched: true,
      nextPageToken,
      videos: [...state.videos, ...videos],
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
  on(
    videoActions.changePageNumber,
    (state, { number }): VideoState => ({
      ...state,
      actualPage: state.actualPage + number,
    }),
  ),
)
