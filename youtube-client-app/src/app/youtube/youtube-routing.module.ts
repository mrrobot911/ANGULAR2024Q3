import { NgModule } from '@angular/core'
import { RouterModule, Routes } from '@angular/router'
import { YoutubePageComponent } from './pages/youtube-page/youtube-page.component'
import { SearchResultsComponent } from './pages/search-results/search-results.component'

const routes: Routes = [
  {
    path: '',
    redirectTo: 'search',
    pathMatch: 'full',
  },
  {
    path: '',
    component: YoutubePageComponent,
    children: [
      {
        path: 'search',
        component: SearchResultsComponent,
      },
    ],
  },
]

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class YoutubeRoutingModule {}
