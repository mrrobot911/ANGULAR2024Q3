import { createSelector } from '@ngrx/store'
import { VideoState } from '../state.model'

export const selectVideos = (state: { videoState: VideoState }) => state.videoState.videos

export const selectPage = (state: { videoState: VideoState }) => state.videoState.actualPage

const selectSlug = (state: { videoState: VideoState }) => state.videoState.slug

const selecTotalDownloadPages = (state: { videoState: VideoState }) => state.videoState.totalDownlodPages

export const selectToken = (state: { videoState: VideoState }) => state.videoState.nextPageToken

export const selectIsLoading = (state: { videoState: VideoState }) => state.videoState.isLoading

export const selectFavoriteVideo = (state: { videoState: VideoState }) => state.videoState.favoriteVideos

export const selectVideoById = (videoId: string) =>
  createSelector(selectVideos, (videos) => videos.find((video) => video.id === videoId))

export const selectVideosPerPage = createSelector(
  selectVideos,
  selectPage,
  selectSlug,
  (videos, pageNumber, slug) => videos.slice(pageNumber * slug, (pageNumber + 1) * slug),
)

export const selectFavoriteStatus = (videoId: string) =>
  createSelector(selectFavoriteVideo, (video) => Boolean(video.find(({ id }) => videoId === id)))

export const selectPages = createSelector(selectPage, selecTotalDownloadPages, (page, total) => ({ page, total }))
