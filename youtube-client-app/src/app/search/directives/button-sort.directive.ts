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
    if (!this.open) {
      return
    }
    const buttons = this.elementRef.nativeElement.parentElement.querySelectorAll('youtube-button button')
    const currentButton = this.elementRef.nativeElement.querySelector('button')

    if (this.name === 'search') {
      return
    }
    buttons.forEach((button: HTMLElement) => {
      if (button !== currentButton) {
        this.renderer2.removeClass(button, 'asc')
        this.renderer2.removeClass(button, 'desc')
      }
    })

    const button = this.elementRef.nativeElement.querySelector('button')
    const currentClass = button.classList.contains('asc') ? 'desc' : 'asc'
    this.renderer2.removeClass(button, 'asc')
    this.renderer2.removeClass(button, 'desc')
    this.renderer2.addClass(button, currentClass)
  }
}
