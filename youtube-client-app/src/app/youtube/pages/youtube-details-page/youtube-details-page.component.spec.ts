import { ComponentFixture, TestBed } from '@angular/core/testing'
import { NO_ERRORS_SCHEMA } from '@angular/core'
import { of } from 'rxjs'
import { By } from '@angular/platform-browser'
import { videoActions } from '@redux/actions/youtube.actions'
import { Store } from '@ngrx/store'
import { ActivatedRoute } from '@angular/router'
import { ICONS_MAP } from '@core/tokens'
import { MatCardModule } from '@angular/material/card'
import { IconsMap } from '@shared/models/icons.model'
import { SearchItem, Snippet, ThumbnailList } from '@youtube/models/search-item.model'
import { YoutubeDetailsPageComponent } from './youtube-details-page.component'

describe('YoutubeDetailsPageComponent', () => {
  let component: YoutubeDetailsPageComponent
  let fixture: ComponentFixture<YoutubeDetailsPageComponent>
  let store: jest.Mocked<Store>
  let route: ActivatedRoute

  const mockIconsMap: IconsMap = {
    arrow: 'arrow-icon',
  }

  const thumbnailsMock: Partial<ThumbnailList> = {
    maxres: {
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
    store = {
      dispatch: jest.fn(),
      select: jest.fn(),
    } as unknown as jest.Mocked<Store>

    route = {
      snapshot: {
        paramMap: new Map([['id', '1']]),
      },
    } as unknown as ActivatedRoute

    await TestBed.configureTestingModule({
      declarations: [YoutubeDetailsPageComponent],
      imports: [MatCardModule],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Store, useValue: store },
        { provide: ICONS_MAP, useValue: mockIconsMap },
        { provide: ActivatedRoute, useValue: route },
      ],
    }).compileComponents()

    fixture = TestBed.createComponent(YoutubeDetailsPageComponent)
    component = fixture.componentInstance

    store.select.mockReturnValue(of(mockCard))

    fixture.detectChanges()
  })

  it('should create the component', () => {
    expect(component).toBeTruthy()
  })

  it('should dispatch fetchVideoById action on ngOnInit', () => {
    expect(store.dispatch).toHaveBeenCalledWith(videoActions.fetchVideoById({ id: '1' }))
  })

  it('should set cardData$ observable to store.select(selectVideoByIdSuccess)', () => {
    component.cardData$.subscribe((data) => {
      expect(data).toEqual(mockCard)
    })
  })

  it('should display card data correctly when data is available', () => {
    const img = fixture.debugElement.query(By.css('img'))
    const title = fixture.debugElement.query(By.css('.title h4'))
    const date = fixture.debugElement.query(By.css('.date'))
    const description = fixture.debugElement.query(By.css('.description-text'))

    expect(img.nativeElement.src).toBe((mockCard.snippet as Snippet).thumbnails.maxres.url)
    expect(title.nativeElement.textContent).toBe((mockCard.snippet as Snippet).title)
    expect(date.nativeElement.textContent).toBe(
      new Date((mockCard.snippet as Snippet).publishedAt).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    )
    expect(description.nativeElement.textContent).toBe((mockCard.snippet as Snippet).description)
  })
})
