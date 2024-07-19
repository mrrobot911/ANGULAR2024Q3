import { InjectionToken } from '@angular/core'

export const windowGlobal = new InjectionToken<Window>('windowGlobal', {
  providedIn: 'root',
  factory: () => window,
})

export const storageKeyPrefix = new InjectionToken<string>('storageKeyPrefix', {
  providedIn: 'root',
  factory: () => 'youtubePrefix_',
})
