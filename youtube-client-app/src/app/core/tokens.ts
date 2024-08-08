import { InjectionToken } from '@angular/core'
import { IconsMap } from '@shared/models/icons.model'

export const windowGlobal = new InjectionToken<Window>('windowGlobal', {
  providedIn: 'root',
  factory: () => window,
})

export const storageKeyPrefix = new InjectionToken<string>('storageKeyPrefix', {
  providedIn: 'root',
  factory: () => 'youtubePrefix_',
})

export const ICONS_MAP = new InjectionToken<IconsMap>('ICONS_MAP', {
  providedIn: 'root',
  factory: () => ({
    viewCount: 'visibility',
    likeCount: 'favorite',
    commentCount: 'filter_none',
    favoriteCount: 'star',
    arrow: 'arrow_back_ios',
    tune: 'tune',
    account: 'account_circle',
  }),
})
