import { describe, expect, it } from 'vitest'
import { formatDay, weatherLabel } from './weather'

describe('weather helpers', () => {
  it('translates known sky conditions', () => {
    expect(weatherLabel('HEAVY_RAIN')).toBe('大雨')
  })

  it('keeps unknown sky conditions readable', () => {
    expect(weatherLabel('NEW_WEATHER')).toBe('NEW_WEATHER')
  })

  it('uses relative labels for the first two days', () => {
    expect(formatDay('2026-07-22', 0)).toBe('今天')
    expect(formatDay('2026-07-23', 1)).toBe('明天')
  })
})
