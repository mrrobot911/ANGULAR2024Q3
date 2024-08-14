import { ComponentFixture, TestBed } from '@angular/core/testing'
import { By } from '@angular/platform-browser'
import { SearchItem, ThumbnailList } from '@youtube/models/search-item.model'
import { provideMockStore } from '@ngrx/store/testing'
import { MatCardModule } from '@angular/material/card'
import { NO_ERRORS_SCHEMA } from '@angular/core'
import { CardColourDirective } from '@youtube/directives/card-colour.directive'
import { SearchItemComponent } from './search-item.component'

describe('SearchItemComponent', () => {
  let component: SearchItemComponent
  let fixture: ComponentFixture<SearchItemComponent>

  const thumbnailsMock: Partial<ThumbnailList> = {
    medium: {
      url: 'http://example.com/image.jpg',
      width: 10,
      height: 10,
    },
  }

  const mockCard: Partial<SearchItem> = {
    id: '1',
    snippet: {
      publishedAt: '2024-01-01T00:00:00Z',
      channelId: 'channelId',
      title: 'Sample Video',
      description: 'Sample Description',
      thumbnails: thumbnailsMock as ThumbnailList,
      channelTitle: 'Sample Channel',
      tags: ['tag1', 'tag2'],
      categoryId: 'categoryId',
      liveBroadcastContent: 'live',
      localized: { title: 'Localized Title', description: 'Localized Description' },
      defaultAudioLanguage: 'en',
    },
    statistics: {
      viewCount: '1000',
      likeCount: '100',
      favoriteCount: '50',
      commentCount: '20',
    },
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SearchItemComponent, CardColourDirective],
      imports: [MatCardModule],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [provideMockStore({ initialState: { videos: [mockCard] } })],
    }).compileComponents()

    fixture = TestBed.createComponent(SearchItemComponent)
    component = fixture.componentInstance
    component.card = mockCard as SearchItem
    component.route = 'some-route'
    fixture.detectChanges()
  })

  it('should create the component', () => {
    expect(component).toBeTruthy()
  })

  it('should initialize with the correct input properties', () => {
    expect(component.card).toEqual(mockCard)
    expect(component.route).toBe('some-route')
  })

  it('should correctly identify a SearchItem card', () => {
    expect(component.searchItemCard).toEqual(mockCard)
  })

  it('should not display the remove button when card is not a CustomSearchItem', () => {
    component.card = mockCard as SearchItem
    fixture.detectChanges()

    const removeButton = fixture.debugElement.query(By.css('youtube-button.remove'))
    expect(removeButton).toBeFalsy()
  })
})
