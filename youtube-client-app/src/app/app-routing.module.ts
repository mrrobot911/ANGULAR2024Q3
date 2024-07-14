import { NgModule } from '@angular/core'
import { RouterModule, Routes } from '@angular/router'
import { YoutubeAuthGuard } from '@core/guards/auth.guard'
import { MainPageComponent } from '@core/pages/main-page/main-page.component'
import { Page404Component } from '@core/pages/page-404/page-404.component'

const routes: Routes = [
  { path: '', redirectTo: 'auth', pathMatch: 'full' },
  {
    path: '',
    component: MainPageComponent,
    children: [
      {
        path: 'auth',
        loadChildren: () => import('@auth/auth-routing.module').then((m) => m.AuthRoutingModule),
      },
      {
        path: 'youtube',
        loadChildren: () => import('@youtube/youtube-routing.module').then((m) => m.YoutubeRoutingModule),
        canActivate: [YoutubeAuthGuard],
        canLoad: [YoutubeAuthGuard],
      },
    ],
  },
  { path: '**', component: Page404Component },
]

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
