import { NgModule } from '@angular/core'
import { BrowserModule } from '@angular/platform-browser'
import { MatButtonModule } from '@angular/material/button'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { FormsModule, ReactiveFormsModule } from '@angular/forms'
import { MatIconModule } from '@angular/material/icon'
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async'
import { AppRoutingModule } from './app-routing.module'
import { AppComponent } from './app.component'
import { SearchItemComponent } from './search/search-results/search-item/search-item.component'
import { HeaderComponent } from './header/header.component'
import { SearchResultsComponent } from './search/search-results/search-results.component'
import { FiltersComponent } from './filters/filters.component'

@NgModule({
  declarations: [
    AppComponent,
    SearchItemComponent,
    HeaderComponent,
    SearchResultsComponent,
    FiltersComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  providers: [provideAnimationsAsync()],
  bootstrap: [AppComponent],
})
export default class AppModule {}
