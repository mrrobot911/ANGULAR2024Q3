import { Component } from '@angular/core'

@Component({
  selector: 'youtube-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'youtube-client-app'

  isOpenFilterBlock = false

  searchString = ''

  showFilterBlock() {
    this.isOpenFilterBlock = !this.isOpenFilterBlock
  }

  searchQuerry(input: string) {
    this.searchString = input
  }
}
