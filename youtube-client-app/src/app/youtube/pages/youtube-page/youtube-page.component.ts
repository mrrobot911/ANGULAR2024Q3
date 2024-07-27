import { ChangeDetectionStrategy, Component } from '@angular/core'

@Component({
  selector: 'youtube-youtube-page',
  templateUrl: './youtube-page.component.html',
  styleUrl: './youtube-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class YoutubePageComponent {}
