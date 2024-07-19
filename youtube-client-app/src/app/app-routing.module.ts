import { NgModule } from '@angular/core'
import { RouterModule, Routes } from '@angular/router'
import { noAuthGuard } from '@core/guards/no-auth.guard'
import { YoutubeAuthGuard } from '@core/guards/youtube-auth.guard'
import { MainPageComponent } from '@core/pages/main-page/main-page.component'
import { Page404Component } from '@core/pages/page-404/page-404.component'

const routes: Routes = [
  { path: '', redirectTo: 'youtube', pathMatch: 'full' },
  {
    path: '',
    component: MainPageComponent,
    children: [
      {
        path: 'auth',
        loadChildren: () => import('@auth/auth.module').then((m) => m.AuthModule),
        canActivate: [noAuthGuard],
      },
      {
        path: 'youtube',
        loadChildren: () => import('@youtube/youtube.module').then((m) => m.YoutubeModule),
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
