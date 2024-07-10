import { ComponentFixture, TestBed } from '@angular/core/testing'

import { YoutubeDetailsPageComponent } from './youtube-details-page.component'

describe('YoutubeDetailsPageComponent', () => {
  let component: YoutubeDetailsPageComponent
  let fixture: ComponentFixture<YoutubeDetailsPageComponent>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [YoutubeDetailsPageComponent],
    }).compileComponents()

    fixture = TestBed.createComponent(YoutubeDetailsPageComponent)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
