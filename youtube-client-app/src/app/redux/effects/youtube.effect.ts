/* eslint-disable arrow-body-style */
import { Injectable } from '@angular/core'
import { YoutubeHttpService } from '@core/service/youtube-http.service'
import { Actions, createEffect, ofType } from '@ngrx/effects'
import { catchError, map, switchMap, of } from 'rxjs'
import { videoActions } from '../actions/youtube.actions'

@Injectable()
export class VideoEffects {
  loadVideos$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(videoActions.fetchVideos),
      switchMap(({ word }) =>
        this.youtubeHttpService.getVideoList(word).pipe(
          map(({ items }) => videoActions.fetchVideosSuccess({ videos: items })),
          catchError((error) => of(videoActions.fetchVideosFailure({ error: error.message }))),
        )),
    )
  })

  constructor(
    private actions$: Actions,
    private youtubeHttpService: YoutubeHttpService,
  ) {}
}
