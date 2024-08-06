import { createSelector } from '@ngrx/store'
import { VideoState } from '../state.model'

export const selectVideos = (state: { videoState: VideoState }) => state.videoState.videos

export const selectVideoById = (videoId: string) =>
  createSelector(selectVideos, (videos) => videos.find((video) => video.id === videoId))

export const selectVideosPerPage = (pageNumber: number, slug: number) =>
  createSelector(selectVideos, (videos) => videos.slice(pageNumber * slug, pageNumber * slug + slug))
