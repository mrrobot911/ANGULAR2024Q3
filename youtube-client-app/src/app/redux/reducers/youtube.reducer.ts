import { createReducer, on } from '@ngrx/store'
import { videoActions } from '../actions/youtube.actions'
import { VideoState } from '../state.model'

export const initialState: VideoState = {
  videos: [],
  favoriteVideos: [],
  customVideos: [],
  videoById: {
    success: null,
    failure: '',
  },
  actualPage: 0,
  totalDownlodPages: 0,
  nextPageToken: '',
  slug: 20,
  isLoading: false,
  error: null,
}

export const videosReducer = createReducer(
  initialState,
  on(
    videoActions.addCustomVideo,
    (state, { video }): VideoState => ({
      ...state,
      customVideos: [...state.customVideos, video],
      videos: [video, ...state.videos],
    }),
  ),
  on(videoActions.removeCustomVideo, (state, { id }) => ({
    ...state,
    customVideos: [...state.customVideos.filter((video) => video.id !== id)],
    videos: [...state.videos.filter((video) => video.id !== id)],
  })),
  on(
    videoActions.addFavoriteVideo,
    (state, { video }): VideoState => ({
      ...state,
      favoriteVideos: [...state.favoriteVideos, video],
    }),
  ),
  on(
    videoActions.removeFavoriteVideo,
    (state, { id }): VideoState => ({
      ...state,
      favoriteVideos: [...state.favoriteVideos.filter((video) => video.id !== id)],
    }),
  ),
  on(
    videoActions.fetchVideos,
    (state): VideoState => ({
      ...state,
      videos: [...state.customVideos],
      actualPage: 0,
      totalDownlodPages: 0,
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
      nextPageToken,
      videos: [...state.customVideos, ...videos],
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
  on(
    videoActions.fetchMoreVideosSuccess,
    (state, { nextPageToken, videos }): VideoState => ({
      ...state,
      totalDownlodPages: state.totalDownlodPages + 1,
      isLoading: false,
      nextPageToken,
      videos: [...state.videos, ...videos],
    }),
  ),
  on(
    videoActions.fetchVideoById,
    (state): VideoState => ({
      ...state,
      videoById: {
        failure: '',
        success: null,
      },
    }),
  ),
  on(
    videoActions.fetchVideoByIdSuccess,
    (state, { video }): VideoState => ({
      ...state,
      videoById: {
        failure: '',
        success: video,
      },
    }),
  ),
  on(
    videoActions.fetchVideoByIdFailure,
    (state, { error }): VideoState => ({
      ...state,
      videoById: {
        failure: error,
        success: null,
      },
    }),
  ),
)
