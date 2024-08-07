/* eslint-disable arrow-body-style */
import { Injectable } from '@angular/core'
import { YoutubeHttpService } from '@core/service/youtube-http.service'
import { Actions, createEffect, ofType } from '@ngrx/effects'
import { catchError, map, mergeMap, of } from 'rxjs'
import { videoActions } from '../actions/youtube.actions'

@Injectable()
export class VideoEffects {
  loadVideos$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(videoActions.fetchVideos),
      mergeMap(() =>
        this.youtubeHttpService.getVideoList('youtube').pipe(
          map(({ items }) => videoActions.fetchVideosSuccess({ videos: items })),
          catchError((error) => of(videoActions.fetchVideosFailure({ error }))),
        )),
    )
  })

  constructor(
    private actions$: Actions,
    private youtubeHttpService: YoutubeHttpService,
  ) {}
}
