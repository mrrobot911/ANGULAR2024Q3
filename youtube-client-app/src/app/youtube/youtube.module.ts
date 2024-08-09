import { NgModule } from '@angular/core'
import { CommonModule } from '@angular/common'
import { MatCardModule } from '@angular/material/card'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { MatIconModule } from '@angular/material/icon'
import { FormsModule, ReactiveFormsModule } from '@angular/forms'
import { RouterLink } from '@angular/router'
import { SharedModule } from '@shared/shared.module'
import { MatDatepickerModule } from '@angular/material/datepicker'
import { MatNativeDateModule } from '@angular/material/core'
import { SortPipe } from './pipes/sort.pipe'
import { ContainWordPipe } from './pipes/contain-word.pipe'
import { AbbreviatedViewsPipe } from './pipes/abbreviated-views.pipe'
import { ButtonComponent } from '../shared/components/button/button.component'
import { CardColourDirective } from './directives/card-colour.directive'
import { SearchItemComponent } from './components/search-item/search-item.component'
import { SearchResultsComponent } from './components/search-results/search-results.component'
import { FiltersComponent } from './components/filters/filters.component'
import { YoutubePageComponent } from './pages/youtube-page/youtube-page.component'
import { YoutubeDetailsPageComponent } from './pages/youtube-details-page/youtube-details-page.component'
import { ActivityStatsComponent } from './components/activity-stats/activity-stats.component'
import { YoutubeRoutingModule } from './youtube-routing.module'
import { AdminComponent } from './pages/admin/admin.component'
import { ValidatorErrorsPipe } from './pipes/validator-errors.pipe'
import { FavoriteComponent } from './pages/favorite/favorite.component'

@NgModule({
  declarations: [
    CardColourDirective,
    FiltersComponent,
    SearchItemComponent,
    SearchResultsComponent,
    YoutubePageComponent,
    YoutubeDetailsPageComponent,
    ActivityStatsComponent,
    AdminComponent,
    ValidatorErrorsPipe,
    FavoriteComponent,
  ],
  imports: [
    CommonModule,
    SortPipe,
    ContainWordPipe,
    AbbreviatedViewsPipe,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    FormsModule,
    ReactiveFormsModule,
    ButtonComponent,
    RouterLink,
    SharedModule,
    YoutubeRoutingModule,
    MatDatepickerModule,
    MatNativeDateModule,
  ],
})
export class YoutubeModule {}
