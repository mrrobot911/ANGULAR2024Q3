import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { SearchResponce, SearchResponceDTO } from '@youtube/models/search-response.model'
import { catchError, map, Observable, switchMap, throwError } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class YoutubeHttpService {
  constructor(private http: HttpClient) {}

  private size = 20

  getVideoList(querry: string): Observable<SearchResponce> {
    const params = new HttpParams()
      .set('type', 'video')
      .set('part', 'snippet')
      .set('maxResults', this.size)
      .set('q', querry)

    return this.http.get<SearchResponceDTO>('search', { params }).pipe(
      map(({ items }) => {
        const videoIDs = items.map((item) => item.id.videoId).join(',')
        return videoIDs
      }),
      switchMap((videoIDs) => this.getVideoById(videoIDs)),

      catchError((error: HttpErrorResponse) => {
        console.error('Error fetching video list:', error)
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
