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
import { SearchItemComponent } from './search/search-results/search-item/search-item.component'
import { HeaderComponent } from './header/header.component'
import { SearchResultsComponent } from './search/search-results/search-results.component'
import { FiltersComponent } from './filters/filters.component'
import { CardColourDirective } from './search/directives/card-colour.directive'
import { SortPipe } from './search/pipes/sort.pipe'
import { ButtonComponent } from './common/components/button/button.component'
import { AbbreviatedViewsPipe } from './search/pipes/abbreviated-views.pipe'
import { ContainWordPipe } from './search/pipes/contain-word.pipe'
import { ButtonSortDirective } from './search/directives/button-sort.directive'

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
