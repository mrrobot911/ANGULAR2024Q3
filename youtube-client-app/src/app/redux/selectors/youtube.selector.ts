import { createSelector } from '@ngrx/store'
import { SearchItem } from '@youtube/models/search-item.model'
import { VideoState } from '../state.model'

export const selectVideos = (state: VideoState) => state.videos

export const selectPage = (state: VideoState) => state.actualPage

export const selectSlug = (state: VideoState) => state.slug

export const selectVideoById = (videoId: string) =>
  createSelector(selectVideos, (videos) => videos.find((video) => video.id === videoId))

export const selectVideosPerPage = createSelector(
  selectVideos,
  selectPage,
  selectSlug,
  (videos: SearchItem[], pageNumber: number, slug: number) => {
    if (!videos) return []
    return videos.slice(pageNumber * slug, pageNumber * slug + slug)
  },
)
