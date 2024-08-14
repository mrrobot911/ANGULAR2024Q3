import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http'
import { Injectable, signal } from '@angular/core'
import { SearchItem } from '@youtube/models/search-item.model'
import { SearchResponce, SearchResponceDTO } from '@youtube/models/search-response.model'
import { catchError, map, Observable, switchMap, tap, throwError } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class YoutubeHttpService {
  constructor(private http: HttpClient) {}

  videoListSignal = signal<SearchItem[] | []>([])

  errorSignal = signal<string | null>(null)

  private size = 20

  getVideoList(query: string, nextPageToken?: string) {
    const params = new HttpParams()
      .set('type', 'video')
      .set('part', 'snippet')
      .set('maxResults', this.size)
      .set('q', query)
      .set('pageToken', nextPageToken || '')

    return this.http.get<SearchResponceDTO>('search', { params }).pipe(
      switchMap((searchResponse) => {
        const videoIDs = searchResponse.items.map((item) => item.id.videoId).join(',')
        return this.getVideoById(videoIDs).pipe(
          tap((resp) => this.videoListSignal.set(resp.items)),
          map((videoDetails) => ({
            ...videoDetails,
            nextPageToken: searchResponse.nextPageToken,
          })),
        )
      }),
      catchError((error: HttpErrorResponse) => {
        this.errorSignal.set(error.message)
        return throwError(() => new Error('Error fetching video list'))
      }),
    )
  }

  getVideoById(id: string): Observable<SearchResponce> {
    const params = new HttpParams().set('id', id).set('part', 'snippet,statistics')

    return this.http.get<SearchResponce>('videos', { params }).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error(`Error fetching video by ID:${id}`, error)
        return throwError(() => new Error('Error fetching video by ID'))
      }),
    )
  }
}
