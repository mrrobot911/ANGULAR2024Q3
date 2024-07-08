import { Directive, ElementRef, Renderer2, Input, HostListener } from '@angular/core'

@Directive({
  selector: '[youtubeButtonSort]',
})
export class ButtonSortDirective {
  @Input() buttonClass!: string

  @Input() open!: string

  @Input('youtubeButtonSort') name!: string

  constructor(
    private elementRef: ElementRef,
    private renderer2: Renderer2,
  ) {}

  @HostListener('click') onClick() {
    if (!this.open || this.name === 'search') {
      return
    }
    const buttons = this.elementRef.nativeElement.parentElement.querySelectorAll('youtube-button button')
    const currentButton = this.elementRef.nativeElement.querySelector('button')

    buttons.forEach((button: HTMLElement) => {
      if (button !== currentButton) {
        this.renderer2.removeClass(button, 'asc')
        this.renderer2.removeClass(button, 'desc')
      }
    })

    const currentClass = currentButton.classList.contains('asc') ? 'desc' : 'asc'
    this.renderer2.removeClass(currentButton, 'asc')
    this.renderer2.removeClass(currentButton, 'desc')
    this.renderer2.addClass(currentButton, currentClass)
  }
}
