interface Thumbnail {
  url: string
}

interface ThumbnailList {
  medium: Thumbnail
  maxres: Thumbnail
}

interface Snippet {
  publishedAt: string
  title: string
  description: string
  thumbnails: ThumbnailList
  tags: Array<string>
}

export interface CustomSearchItem {
  id: string
  snippet: Snippet
  isCustom: boolean
}
