import { createActionGroup, props } from '@ngrx/store'
import { SearchItem } from '@youtube/models/search-item.model'

export const videoActions = createActionGroup({
  source: 'Youtube Page',
  events: {
    'Add Video': props<{ video: SearchItem }>(),
    'Add Favorite Video': props<{ video: SearchItem }>(),
    'Remove Favorite Video': props<{ id: string }>(),
    'Fetch Videos': props<{ word: string }>(),
    'Fetch Videos Success': props<{ videos: SearchItem[] }>(),
    'Fetch Videos Failure': props<{ error: string }>(),
  },
})
