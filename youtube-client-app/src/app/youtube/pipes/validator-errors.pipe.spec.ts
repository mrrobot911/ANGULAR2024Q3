import { ValidatorErrorsPipe } from './validator-errors.pipe'

describe('ValidatorErrorsPipe', () => {
  it('create an instance', () => {
    const pipe = new ValidatorErrorsPipe()
    expect(pipe).toBeTruthy()
  })
})
