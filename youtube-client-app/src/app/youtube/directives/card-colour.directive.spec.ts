import { Renderer2 } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { CardColourDirective } from './card-colour.directive'
import { TestComponent } from './test.component'
import { MockRenderer2 } from './mockRenderer2'

describe('CardColourDirective', () => {
  let fixture: ComponentFixture<TestComponent>
  let component: TestComponent
  let element: HTMLElement

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CardColourDirective, TestComponent],
      providers: [{ provide: Renderer2, useClass: MockRenderer2 }],
    })

    fixture = TestBed.createComponent(TestComponent)
    component = fixture.componentInstance
    element = fixture.nativeElement.querySelector('div')
  })

  it('should set the background color based on the publication date', () => {
    fixture.detectChanges()

    const currentDate = new Date()
    const publicationDate = new Date(component.date)
    const time = (currentDate.getTime() - publicationDate.getTime()) / (1000 * 60 * 60 * 24)

    let expectedColor: string
    if (time > 180) {
      expectedColor = 'red'
    } else if (time > 30) {
      expectedColor = 'yellow'
    } else if (time > 7) {
      expectedColor = 'green'
    } else {
      expectedColor = 'blue'
    }

    expect(window.getComputedStyle(element).backgroundColor).toBe(expectedColor)
  })
})
