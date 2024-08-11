import { createFeatureSelector, createSelector } from '@ngrx/store'
import { VideoState } from '../state.model'

const selectFeature = createFeatureSelector<VideoState>('videoState')

export const selectVideos = createSelector(selectFeature, (state) => state.videos)

export const selectPage = createSelector(selectFeature, (state) => state.actualPage)

const selectSlug = createSelector(selectFeature, (state) => state.slug)

const selectTotalDownloadPages = createSelector(selectFeature, (state) => state.totalDownlodPages)

export const selectToken = createSelector(selectFeature, (state) => state.nextPageToken)

export const selectIsLoading = createSelector(selectFeature, (state) => state.isLoading)

export const selectFavoriteVideo = createSelector(selectFeature, (state) => state.favoriteVideos)

export const selectVideoById = (videoId: string) =>
  createSelector(selectVideos, (state) => state.find((video) => video.id === videoId))

export const selectVideoByIdSuccess = createSelector(selectFeature, (state) => state.videoById.success)

export const selectVideoByIdFailure = createSelector(selectFeature, (state) => state.videoById.failure)

export const selectVideosPerPage = createSelector(
  selectVideos,
  selectPage,
  selectSlug,
  (videos, pageNumber, slug) => videos.slice(pageNumber * slug, (pageNumber + 1) * slug),
)

export const selectFavoriteStatus = (videoId: string) =>
  createSelector(selectFavoriteVideo, (video) => Boolean(video.find(({ id }) => videoId === id)))

export const selectPages = createSelector(selectPage, selectTotalDownloadPages, (page, total) => ({ page, total }))
