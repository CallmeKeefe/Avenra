import {
  AGENT_SEQUENCE,
  currentAgentStep,
  getPreviewTools,
  isFinalStep,
  isPermissionStep,
} from '../lib/companion'
import { bytesToGb, classifyMediaError, formatGb } from '../lib/media'

describe('companion agent lifecycle', () => {
  it('exposes the transparent states in a predictable order', () => {
    expect(AGENT_SEQUENCE.map((step) => step.id)).toEqual([
      'listening',
      'thinking',
      'searching',
      'waiting',
      'reading',
      'generating',
      'completed',
    ])
    expect(AGENT_SEQUENCE.every((step) => step.labelKey.startsWith('companion.state'))).toBe(true)
  })

  it('identifies the permission step and final step', () => {
    expect(isPermissionStep(3)).toBe(true)
    expect(isPermissionStep(2)).toBe(false)
    expect(isFinalStep(AGENT_SEQUENCE.length - 1)).toBe(true)
    expect(currentAgentStep(99).id).toBe('completed')
    expect(currentAgentStep(-5).id).toBe('listening')
  })

  it('keeps every tool idle before the preview starts', () => {
    const tools = getPreviewTools(0, 'idle')
    expect(tools.map((tool) => tool.status)).toEqual(['idle', 'idle', 'idle'])
  })

  it('marks context done once thinking and the search active while searching', () => {
    expect(getPreviewTools(1, 'running').map((tool) => tool.status)).toEqual(['done', 'idle', 'idle'])
    expect(getPreviewTools(2, 'running').map((tool) => tool.status)).toEqual(['done', 'active', 'idle'])
    expect(getPreviewTools(3, 'waiting').map((tool) => tool.status)).toEqual(['done', 'done', 'blocked'])
  })

  it('marks the read step active then done once permitted', () => {
    expect(getPreviewTools(4, 'running').map((tool) => tool.status)).toEqual(['done', 'done', 'active'])
    expect(getPreviewTools(5, 'running').map((tool) => tool.status)).toEqual(['done', 'done', 'done'])
  })

  it('skips the read step when permission is denied', () => {
    expect(getPreviewTools(3, 'failed').map((tool) => tool.status)).toEqual(['done', 'done', 'skipped'])
  })

  it('completes every tool upon success', () => {
    expect(getPreviewTools(6, 'completed').map((tool) => tool.status)).toEqual(['done', 'done', 'done'])
  })
})

describe('media error mapping', () => {
  it('maps browser permission exceptions to designed states', () => {
    expect(classifyMediaError(Object.assign(new Error('x'), { name: 'NotAllowedError' }))).toBe('denied')
    expect(classifyMediaError(Object.assign(new Error('x'), { name: 'NotFoundError' }))).toBe('unavailable')
    expect(classifyMediaError(Object.assign(new Error('x'), { name: 'NotReadableError' }))).toBe('busy')
    expect(classifyMediaError(Object.assign(new Error('x'), { name: 'SecurityError' }))).toBe('insecure')
    expect(classifyMediaError(Object.assign(new Error('x'), { name: 'TypeError' }))).toBe('unsupported')
    expect(classifyMediaError(Object.assign(new Error('x'), { name: 'AbortError' }))).toBe('ended')
    expect(classifyMediaError(new Error('unknown'))).toBe('unavailable')
    expect(classifyMediaError(null)).toBe('unavailable')
  })

  it('formats storage sizes compactly', () => {
    expect(bytesToGb(1024 ** 3)).toBe(1)
    expect(formatGb(12.34)).toBe('12')
    expect(formatGb(4.2)).toBe('4.2')
    expect(formatGb(120)).toBe('120')
    expect(formatGb(Number.NaN)).toBe('0')
  })
})
