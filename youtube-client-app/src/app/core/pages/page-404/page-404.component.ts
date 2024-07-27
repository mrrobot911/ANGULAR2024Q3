import { ChangeDetectionStrategy, Component } from '@angular/core'

@Component({
  selector: 'youtube-page-404',
  templateUrl: './page-404.component.html',
  styleUrl: './page-404.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Page404Component {}
