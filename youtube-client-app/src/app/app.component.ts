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

  filterParams: Array<string | undefined> = []

  showFilterBlock() {
    this.isOpenFilterBlock = !this.isOpenFilterBlock
  }

  searchQuerry(input: string) {
    this.searchString = input
  }

  changeFilterParams(input: Array<string | undefined>) {
    this.filterParams = input
    console.log(input)
  }
}
