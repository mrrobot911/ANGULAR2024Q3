import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { Observable } from 'rxjs'
import { SearchResponce } from '@youtube/models/search-response.model'

@Injectable({
  providedIn: 'root',
})
export class HttpSearchService {
  private jsonUrl = '/response.json'

  constructor(private http: HttpClient) {}

  getData(): Observable<SearchResponce> {
    return this.http.get<SearchResponce>(this.jsonUrl)
  }
}
