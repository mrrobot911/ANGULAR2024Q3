export class MockRenderer2 {
  // eslint-disable-next-line class-methods-use-this
  setStyle(el: HTMLElement, style: string, value: string) {
    el.setAttribute(style, value)
  }
}
