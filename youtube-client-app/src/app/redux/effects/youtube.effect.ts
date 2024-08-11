/* eslint-disable arrow-body-style */
import { DestroyRef, inject, Injectable } from '@angular/core'
import { YoutubeHttpService } from '@core/service/youtube-http.service'
import { Actions, createEffect, ofType } from '@ngrx/effects'
import { catchError, map, switchMap, of, withLatestFrom, take } from 'rxjs'
import { Store } from '@ngrx/store'
import { selectPages, selectToken, selectVideoById } from '@redux/selectors/youtube.selector'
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

  loadVideoById$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(videoActions.fetchVideoById),
      switchMap(({ id }) =>
        this.store.select(selectVideoById(id)).pipe(
          take(1),
          switchMap((video) => {
            if (video) {
              return of(videoActions.fetchVideoByIdSuccess({ video }))
            }
            return this.youtubeHttpService.getVideoById(id).pipe(
              map(({ items }) => videoActions.fetchVideoByIdSuccess({ video: items[0] })),
              catchError((error) => of(videoActions.fetchVideoByIdFailure({ error: error.message }))),
            )
          }),
        )),
    )
  })

  private destroyRef = inject(DestroyRef)

  constructor(
    private actions$: Actions,
    private youtubeHttpService: YoutubeHttpService,
    private readonly store: Store,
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
