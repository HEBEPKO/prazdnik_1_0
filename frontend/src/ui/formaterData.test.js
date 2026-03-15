import { describe, it, expect } from 'vitest';
import { formatData, formatTime } from './formaterData.js';

describe('formaterData', () => {
  it('formatData returns DD-MM-YY', () => {
    const d = new Date(2026, 2, 8); // 8 March 2026
    expect(formatData(d)).toBe('08-03-26');
  });

  it('formatData pads single digit day/month', () => {
    const d = new Date(2026, 0, 5); // 5 Jan 2026
    expect(formatData(d)).toBe('05-01-26');
  });

  it('formatTime returns HH:MM', () => {
    const d = new Date(2026, 0, 1, 19, 30);
    expect(formatTime(d)).toBe('19:30');
  });

  it('formatTime pads single digit hours/minutes', () => {
    const d = new Date(2026, 0, 1, 9, 5);
    expect(formatTime(d)).toBe('09:05');
  });
});
