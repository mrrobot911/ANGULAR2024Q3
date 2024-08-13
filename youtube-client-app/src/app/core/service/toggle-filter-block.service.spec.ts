import { ToggleFilterBlockService } from './toggle-filter-block.service'

describe('ToggleFilterBlockService', () => {
  let service: ToggleFilterBlockService

  beforeEach(() => {
    service = new ToggleFilterBlockService()
  })

  it('should initialize with isOpen as false', () => {
    expect(service.isOpen()).toBe(false)
  })

  it('should toggle isOpen from false to true', () => {
    service.setToggle()
    expect(service.isOpen()).toBe(true)
  })

  it('should toggle isOpen from true to false', () => {
    service.setToggle()
    expect(service.isOpen()).toBe(true)

    service.setToggle()
    expect(service.isOpen()).toBe(false)
  })
})
