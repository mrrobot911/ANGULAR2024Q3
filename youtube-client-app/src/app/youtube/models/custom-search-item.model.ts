interface Thumbnail {
  url: string
}

interface ThumbnailList {
  medium: Thumbnail
  maxres: Thumbnail
}

interface CustomSnippet {
  publishedAt: string
  title: string
  description: string
  thumbnails: ThumbnailList
  tags: Array<string>
}

export interface CustomSearchItem {
  id: string
  snippet: CustomSnippet
}
