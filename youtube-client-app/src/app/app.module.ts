import { NgModule } from '@angular/core'
import { BrowserModule } from '@angular/platform-browser'
import { MatButtonModule } from '@angular/material/button'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { MatCardModule } from '@angular/material/card'
import { MatProgressBarModule } from '@angular/material/progress-bar'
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
import { ContainsPipe } from './search/pipes/contains.pipe'

@NgModule({
  declarations: [
    AppComponent,
    SearchItemComponent,
    HeaderComponent,
    SearchResultsComponent,
    FiltersComponent,
    CardColourDirective,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatProgressBarModule,
    MatIconModule,
    FormsModule,
    ReactiveFormsModule,
    ContainsPipe,
  ],
  providers: [provideAnimationsAsync(), provideHttpClient()],
  bootstrap: [AppComponent],
})
export default class AppModule {}
