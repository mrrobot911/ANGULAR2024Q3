import { Component, Input } from '@angular/core'
import { Router } from '@angular/router'
import { ButtonType } from '@shared/enums/buttonType'
import { SearchItem } from '@youtube/models/search-item.model'

@Component({
  selector: 'youtube-search-item',
  templateUrl: './search-item.component.html',
  styleUrl: './search-item.component.scss',
})
export class SearchItemComponent {
  buttonType = ButtonType

  @Input() card!: SearchItem

  constructor(private router: Router) {}

  openDetails(id: string): void {
    const currentPath = this.router.url
    this.router.navigate([`${currentPath}`, id])
  }
}
