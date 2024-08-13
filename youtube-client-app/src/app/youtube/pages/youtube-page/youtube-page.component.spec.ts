import { ComponentFixture, TestBed } from '@angular/core/testing'

import { NO_ERRORS_SCHEMA } from '@angular/core'
import { YoutubePageComponent } from './youtube-page.component'

describe('YoutubePageComponent', () => {
  let component: YoutubePageComponent
  let fixture: ComponentFixture<YoutubePageComponent>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [YoutubePageComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents()

    fixture = TestBed.createComponent(YoutubePageComponent)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
