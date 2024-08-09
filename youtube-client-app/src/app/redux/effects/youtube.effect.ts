/* eslint-disable arrow-body-style */
import { DestroyRef, inject, Injectable } from '@angular/core'
import { YoutubeHttpService } from '@core/service/youtube-http.service'
import { Actions, createEffect, ofType } from '@ngrx/effects'
import { catchError, map, switchMap, of, withLatestFrom } from 'rxjs'
import { Store } from '@ngrx/store'
import { selectPages, selectToken } from '@redux/selectors/youtube.selector'
import { VideoState } from '@redux/state.model'
import { SearchWordService } from '@core/service/search-word.service'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { videoActions } from '../actions/youtube.actions'

@Injectable()
export class VideoEffects {
  searchWord!: string

  nextPageToken!: string

  loadVideos$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(videoActions.fetchVideos),
      switchMap(({ word }) =>
        this.youtubeHttpService.getVideoList(word).pipe(
          map(({ nextPageToken, items }) => videoActions.fetchVideosSuccess({ nextPageToken, videos: items })),
          catchError((error) => of(videoActions.fetchVideosFailure({ error: error.message }))),
        )),
    )
  })

  handlePageChange$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(videoActions.changePageNumber),
      // eslint-disable-next-line @ngrx/prefer-concat-latest-from
      withLatestFrom(this.store.select(selectPages)),

      switchMap(([action, { page, total }]) => {
        if (page + action.number >= total) {
          return this.youtubeHttpService.getVideoList(this.searchWord, this.nextPageToken).pipe(
            map(({ nextPageToken, items }) =>
              videoActions.fetchMoreVideosSuccess({ nextPageToken, videos: items })),
            catchError((error) => of(videoActions.fetchVideosFailure({ error: error.message }))),
          )
        }
        return of()
      }),
    )
  })

  private destroyRef = inject(DestroyRef)

  constructor(
    private actions$: Actions,
    private youtubeHttpService: YoutubeHttpService,
    // eslint-disable-next-line @ngrx/no-typed-global-store
    private readonly store: Store<{ videoState: VideoState }>,
    private searchWordService: SearchWordService,
  ) {
    this.searchWordService.searchWord$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((word) => {
      this.searchWord = word
    })
    this.store
      .select(selectToken)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((token) => {
        this.nextPageToken = token
      })
  }
}
