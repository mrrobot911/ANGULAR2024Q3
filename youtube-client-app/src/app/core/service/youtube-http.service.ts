import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { SearchResponce, SearchResponceDTO } from '@youtube/models/search-response.model'
import { catchError, forkJoin, map, Observable, of, switchMap, tap, throwError } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class YoutubeHttpService {
  constructor(private http: HttpClient) {}

  private size = 20

  getVideoList(querry: string, nextPageToken?: string): Observable<SearchResponce> {
    let params = new HttpParams()
      .set('type', 'video')
      .set('part', 'snippet')
      .set('maxResults', this.size)
      .set('q', querry)

    if (nextPageToken) {
      params = params.set('pageToken', nextPageToken)
      console.log(nextPageToken)
    }

    return this.http.get<SearchResponceDTO>('search', { params }).pipe(
      switchMap((searchResponse) => {
        const videoIDs = searchResponse.items.map((item) => item.id.videoId).join(',')
        return forkJoin({
          searchResponse: of(searchResponse),
          videoDetails: this.getVideoById(videoIDs),
        })
      }),
      map(({ searchResponse, videoDetails }) => {
        const itemsWithDetails = searchResponse.items.map((item, index) => ({
          ...item,
          id: item.id.videoId,
          snippet: {
            ...item.snippet,
            ...videoDetails.items[index]?.snippet,
          },
          statistics: videoDetails.items[index]?.statistics,
        }))

        return {
          ...searchResponse,
          items: itemsWithDetails,
          nextPageToken: searchResponse.nextPageToken,
        } as SearchResponce
      }),
      tap((res) => console.log(res)),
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
