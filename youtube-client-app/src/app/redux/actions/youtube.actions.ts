import { createActionGroup, props } from '@ngrx/store'
import { SearchItem } from '@youtube/models/search-item.model'

export const addTask = createActionGroup({
  source: 'Youtube Page',
  events: {
    'Add Video': props<{ video: SearchItem }>(),
    'Remove Video': props<{ video: SearchItem }>(),
    'Get Video': props<{ id: string }>(),
  },
})
