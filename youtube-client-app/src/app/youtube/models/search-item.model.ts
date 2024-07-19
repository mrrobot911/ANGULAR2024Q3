interface Thumbnail {
  url: string
  width: number
  height: number
}

interface ThumbnailList {
  default: Thumbnail
  medium: Thumbnail
  high: Thumbnail
  standard: Thumbnail
  maxres: Thumbnail
}

interface Statistics {
  viewCount: string
  likeCount: string
  dislikeCount: string
  favoriteCount: string
  commentCount: string
}

interface Localized {
  title: string
  description: string
}

interface Snippet {
  publishedAt: string
  channelId: string
  title: string
  description: string
  thumbnails: ThumbnailList
  channelTitle: string
  tags: Array<string>
  categoryId: string
  liveBroadcastContent: string
  defaultLanguage?: string
  localized: Localized
  defaultAudioLanguage: string
}

export interface SearchItem {
  kind: string
  etag: string
  id: string
  snippet: Snippet
  statistics: Statistics
}

interface VideoId {
  kind: string
  videoId: string
}
export interface SearchItemDTO {
  kind: string
  etag: string
  id: VideoId
  snippet: Snippet
  statistics: Statistics
}
