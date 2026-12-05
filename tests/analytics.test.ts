import { afterEach, describe, expect, it, vi } from 'vitest';
import { analyticsPath, analyticsReferrer } from '@/lib/analytics';
afterEach(() => vi.unstubAllGlobals());
describe('analytics privacy boundaries', () => {
  it('removes queries and avoids exposing private or unknown routes and referrer details', () => {
    expect(analyticsPath('/face-swap?email=private@example.com#secret')).toBe('/face-swap');
    expect(analyticsPath('/api/assets/private-id/download')).toBe('/other');
    expect(analyticsPath('/blog/guide-to-face-swaps')).toBe('/blog/guide-to-face-swaps');
    expect(analyticsReferrer('https://example.com/private?token=secret')).toBe('https://example.com/');
    expect(analyticsReferrer('javascript:alert(1)')).toBe('');
  });
});
