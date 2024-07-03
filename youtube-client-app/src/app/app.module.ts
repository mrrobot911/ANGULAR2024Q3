import { NgModule } from '@angular/core'
import { BrowserModule } from '@angular/platform-browser'

import { provideAnimationsAsync } from '@angular/platform-browser/animations/async'
import AppRoutingModule from './app-routing.module'
import AppComponent from './app.component'
import SearchItemComponent from './search/search-item/search-item.component'
import HeaderComponent from './header/header/header.component'
import SearchResultsComponent from './search/search-results/search-results.component'

@NgModule({
  declarations: [AppComponent, SearchItemComponent, HeaderComponent, SearchResultsComponent],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideAnimationsAsync()],
  bootstrap: [AppComponent],
})
export default class AppModule {}
