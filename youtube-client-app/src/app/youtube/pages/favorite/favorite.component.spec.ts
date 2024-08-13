import { ComponentFixture, TestBed } from '@angular/core/testing'

import { provideMockStore } from '@ngrx/store/testing'
import { FavoriteComponent } from './favorite.component'

describe('FavoriteComponent', () => {
  let component: FavoriteComponent
  let fixture: ComponentFixture<FavoriteComponent>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FavoriteComponent],
      providers: [provideMockStore({})],
    }).compileComponents()

    fixture = TestBed.createComponent(FavoriteComponent)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
