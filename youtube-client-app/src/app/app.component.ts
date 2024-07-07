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

  filterWord!: Array<string>

  filterValue!: string

  showFilterBlock() {
    this.isOpenFilterBlock = !this.isOpenFilterBlock
  }

  searchQuerry(input: string) {
    this.searchString = input
  }

  changeFilterWord(input: Array<string>) {
    this.filterWord = input
  }

  changeFilterValue(input: string) {
    this.filterValue = input
  }
}
