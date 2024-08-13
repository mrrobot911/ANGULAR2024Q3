import { Component } from '@angular/core'

@Component({
  template: '<div [youtubeCardColour]="date"></div>',
})
export class TestComponent {
  date = '2024-01-01T00:00:00Z'
}
