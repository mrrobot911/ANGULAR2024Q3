import { createActionGroup, props } from '@ngrx/store'
import { CustomSearchItem } from '@youtube/models/custom-search-item.model'
import { SearchItem } from '@youtube/models/search-item.model'

export const videoActions = createActionGroup({
  source: 'Youtube Page',
  events: {
    'Add Video': props<{ video: CustomSearchItem }>(),
    'Add Favorite Video': props<{ video: SearchItem }>(),
    'Remove Favorite Video': props<{ id: string }>(),
    'Fetch Videos': props<{ word: string }>(),
    'Fetch Videos Success': props<{ nextPageToken: string; videos: SearchItem[] }>(),
    'Fetch Videos Failure': props<{ error: string }>(),
    'Change Page Number': props<{ number: number }>(),
  },
})
