import { NgModule } from '@angular/core'
import { RouterModule, Routes } from '@angular/router'
import { YoutubePageComponent } from './pages/youtube-page/youtube-page.component'
import { SearchResultsComponent } from './components/search-results/search-results.component'
import { YoutubeDetailsPageComponent } from './pages/youtube-details-page/youtube-details-page.component'
import { AdminComponent } from './pages/admin/admin.component'
import { FavoriteComponent } from './pages/favorite/favorite.component'

const routes: Routes = [
  {
    path: '',
    redirectTo: '',
    pathMatch: 'full',
  },
  {
    path: '',
    component: YoutubePageComponent,
    children: [
      {
        path: '',
        component: SearchResultsComponent,
      },
    ],
  },
  {
    path: 'admin',
    component: AdminComponent,
  },
  {
    path: 'favorite',
    component: FavoriteComponent,
  },
  {
    path: ':id',
    component: YoutubeDetailsPageComponent,
  },
]

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class YoutubeRoutingModule {}
