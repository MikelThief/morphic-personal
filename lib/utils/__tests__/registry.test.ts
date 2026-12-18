import { describe, expect, it } from 'vitest'

import { normalizeOpenAICompatibleBaseURL } from '../registry'

describe('normalizeOpenAICompatibleBaseURL', () => {
  it.each([
    ['https://api.deepseek.com', 'https://api.deepseek.com/v1'],
    ['https://api.deepseek.com/v1', 'https://api.deepseek.com/v1'],
    ['https://example.com/api/v2', 'https://example.com/api/v2'],
    [
      'https://example.com/api/v2/chat/completions',
      'https://example.com/api/v2'
    ]
  ])('normalizes %s', (input, expected) => {
    expect(normalizeOpenAICompatibleBaseURL(input)).toBe(expected)
  })
})
