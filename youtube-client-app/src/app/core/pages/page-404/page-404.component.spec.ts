import { ComponentFixture, TestBed } from '@angular/core/testing'

import { Component } from '@angular/core'
import { Page404Component } from './page-404.component'

@Component({
  selector: 'youtube-header',
  template: '<div>my header</div>',
})
export class YoutubeHeaderMockComponent implements Page404Component {}

describe('Page404Component', () => {
  let component: Page404Component
  let fixture: ComponentFixture<Page404Component>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Page404Component, YoutubeHeaderMockComponent],
    }).compileComponents()

    fixture = TestBed.createComponent(Page404Component)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
