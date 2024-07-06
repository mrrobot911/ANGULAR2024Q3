import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core'

@Directive({
  selector: '[youtubeCardColour]',
})
export class CardColourDirective implements OnInit {
  @Input('youtubeCardColour') date!: string

  constructor(
    private elementRef: ElementRef,
    private renderer2: Renderer2,
  ) {}

  private colorMap: [number, string][] = [
    [180, 'red'],
    [30, 'yellow'],
    [7, 'green'],
  ]

  private getColorForTime(time: number): string {
    const entry = this.colorMap.find(([num]) => time > num)
    return entry ? entry[1] : 'blue'
  }

  ngOnInit() {
    const currentDate = new Date()
    const publicationDate = new Date(this.date)
    const time = (currentDate.getTime() - publicationDate.getTime()) / (1000 * 60 * 60 * 24)

    this.renderer2.setStyle(
      this.elementRef.nativeElement,
      'background-color',
      this.getColorForTime(time),
    )
  }
}
