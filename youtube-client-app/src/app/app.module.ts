import { NgModule } from '@angular/core'
import { BrowserModule } from '@angular/platform-browser'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { MatCardModule } from '@angular/material/card'
import { FormsModule, ReactiveFormsModule } from '@angular/forms'
import { MatIconModule } from '@angular/material/icon'
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async'
import { provideHttpClient } from '@angular/common/http'
import { AppRoutingModule } from './app-routing.module'
import { AppComponent } from './app.component'
import { SearchItemComponent } from './youtube/components/search-item/search-item.component'
import { HeaderComponent } from './core/components/header/header.component'
import { SearchResultsComponent } from './youtube/pages/search-results/search-results.component'
import { FiltersComponent } from './youtube/components/filters/filters.component'
import { CardColourDirective } from './youtube/directives/card-colour.directive'
import { SortPipe } from './youtube/pipes/sort.pipe'
import { AbbreviatedViewsPipe } from './youtube/pipes/abbreviated-views.pipe'
import { ContainWordPipe } from './youtube/pipes/contain-word.pipe'
import { ButtonSortDirective } from './youtube/directives/button-sort.directive'
import { ButtonComponent } from './shared/components/button/button.component'

@NgModule({
  declarations: [
    AppComponent,
    SearchItemComponent,
    HeaderComponent,
    SearchResultsComponent,
    FiltersComponent,
    CardColourDirective,
    ButtonSortDirective,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatIconModule,
    FormsModule,
    ReactiveFormsModule,
    ButtonComponent,
    SortPipe,
    AbbreviatedViewsPipe,
    ContainWordPipe,
  ],
  providers: [provideAnimationsAsync(), provideHttpClient()],
  bootstrap: [AppComponent],
})
export default class AppModule {}
