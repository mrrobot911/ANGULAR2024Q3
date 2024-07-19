import { Injectable } from '@angular/core'
import { WordSearchService } from '@core/service/word-search.service'
import { YoutubeHttpService } from '@core/service/youtube-http.service'
import { SearchResponce } from '@youtube/models/search-response.model'
import { debounceTime, filter, Observable, switchMap } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class YoutubeService {
  constructor(
    private wordService: WordSearchService,
    private http: YoutubeHttpService,
  ) {}

  getVideosByWord(): Observable<SearchResponce> {
    return this.wordService.getSearchWord().pipe(
      debounceTime(3000),
      filter((searchWord) => searchWord.length >= 3),
      switchMap((word) => this.http.getVideoList(word)),
    )
  }
}
