import { createSelector } from '@ngrx/store'
import { VideoState } from '../state.model'

export const selectVideos = (state: { videoState: VideoState }) => state.videoState.videos

export const selectPage = (state: { videoState: VideoState }) => state.videoState.actualPage

export const selectSlug = (state: { videoState: VideoState }) => {
  console.log(state.videoState)
  return state.videoState.slug
}

export const selectVideoById = (videoId: string) =>
  createSelector(selectVideos, (videos) => videos.find((video) => video.id === videoId))

export const selectVideosPerPage = createSelector(selectVideos, selectPage, selectSlug, (videos, pageNumber) => {
  console.log(`video: ${videos} number: ${pageNumber}`)
  if (!videos) return []
  return videos
})
