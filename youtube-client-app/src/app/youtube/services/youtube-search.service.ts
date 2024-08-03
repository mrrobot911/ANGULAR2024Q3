import { Injectable } from '@angular/core'
import { SearchWordService } from '@core/service/search-word.service'
import { YoutubeHttpService } from '@core/service/youtube-http.service'
import { SearchResponce } from '@youtube/models/search-response.model'
import { catchError, map, Observable, switchMap, throwError } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class YoutubeService {
  constructor(
    private wordService: SearchWordService,
    private http: YoutubeHttpService,
  ) {}

  getVideosByWord(): Observable<SearchResponce> {
    return this.wordService.searchWord$.pipe(
      switchMap((word) => this.http.getVideoList(word).pipe(
        map((response) => response || []),
        catchError((error) => {
          console.error('Error fetching video list:', error)
          return throwError(() => new Error('Error fetching video list'))
        }),
      )),
    )
  }
}
