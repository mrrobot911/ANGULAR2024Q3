import { HttpClient, HttpParams } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { SearchResponce, SearchResponceDTO } from '@youtube/models/search-response.model'
import { map, Observable, switchMap } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class YoutubeHttpService {
  constructor(private http: HttpClient) {}

  private readonly key = 'AIzaSyCd5y3nWtVroBBO9AX45F-WWVXiN1vwCsE'

  private size = 20

  getVideoList(querry: string): Observable<SearchResponce> {
    const params = new HttpParams()
      .set('type', 'video')
      .set('part', 'snippet')
      .set('maxResults', this.size)
      .set('q', querry)
      .set('key', this.key)
    return this.http.get<SearchResponceDTO>('https://www.googleapis.com/youtube/v3/search', { params }).pipe(
      map(({ items }) => {
        const videoIDs = items.map((item) => item.id.videoId).join(',')
        return videoIDs
      }),
      switchMap((videoIDs) => this.getVideoById(videoIDs)),
    )
  }

  getVideoById(id: string): Observable<SearchResponce> {
    const params = new HttpParams().set('id', id).set('part', 'snippet,statistics').set('key', this.key)
    return this.http.get<SearchResponce>('https://www.googleapis.com/youtube/v3/videos', { params })
  }
}
