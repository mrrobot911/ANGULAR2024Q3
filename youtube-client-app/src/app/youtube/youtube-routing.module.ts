import { NgModule } from '@angular/core'
import { RouterModule, Routes } from '@angular/router'
import { YoutubePageComponent } from './pages/youtube-page/youtube-page.component'
import { SearchResultsComponent } from './components/search-results/search-results.component'
import { YoutubeDetailsPageComponent } from './pages/youtube-details-page/youtube-details-page.component'

const routes: Routes = [
  {
    path: '',
    redirectTo: 'search',
    pathMatch: 'full',
  },
  {
    path: 'search',
    component: YoutubePageComponent,
    children: [
      {
        path: '',
        component: SearchResultsComponent,
      },
    ],
  },
  {
    path: 'search/:id',
    component: YoutubeDetailsPageComponent,
  },
]

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class YoutubeRoutingModule {}
