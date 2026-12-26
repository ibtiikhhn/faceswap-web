import { afterEach, describe, expect, it, vi } from 'vitest';
import { api, ApiError, apiErrorFromBody } from '../src/components/api-client';
import { swapErrorDetails } from '../src/components/swap-error';

afterEach(() => vi.unstubAllGlobals());
describe('frontend API error contract', () => {
 it.each([
  [{ message: 'Choose a clearer portrait.', error: 'Other detail' }, 'Choose a clearer portrait.'],
  [{ error: 'No face found.' }, 'No face found.'],
  [{ error: { message: 'Legacy server message.' } }, 'Legacy server message.'],
  [{ message: ' ', error: 'Useful error.' }, 'Useful error.'],
 ])('reads a non-2xx JSON body: %j', async (body, message) => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json(body, { status: 422 })));
  await expect(api('/api/uploads')).rejects.toMatchObject({ name: 'ApiError', message, status: 422 });
 });
 it.each([null, [], 'text', 5, { message: {}, error: { message: false } }])('uses a fallback for unusable JSON: %j', body => {
  expect(apiErrorFromBody(body, 502).message).toBe('Something went wrong.');
 });
 it('handles a non-JSON gateway response without losing its status', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('<html>gateway timeout</html>', { status: 504 })));
  await expect(api('/api/swaps')).rejects.toMatchObject({ status: 504, message: 'Something went wrong.' });
 });
 it('retains metadata in flat and legacy nested error bodies', () => {
  const details = { message: 'Unavailable', code: 'provider_unavailable', retryable: true, task_id: 'task-123' };
  for (const body of [details, { error: details }]) {
   expect(apiErrorFromBody(body, 503)).toMatchObject({ message: details.message, code: details.code, retryable: true, taskId: 'task-123' });
  }
 });
 it('accepts only a boolean true retry flag', () => {
  expect(apiErrorFromBody({ retryable: 'true' }, 503).retryable).toBeUndefined();
 });
 it('keeps successful JSON and no-content responses working', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValueOnce(Response.json({ job: { id: 'j1' } })).mockResolvedValueOnce(new Response(null, { status: 204 })));
  await expect(api('/api/swaps')).resolves.toEqual({ job: { id: 'j1' } });
  await expect(api('/api/delete')).resolves.toBeUndefined();
 });
});

describe('swap recovery actions', () => {
 it.each([422, 410, 502, 503, 504])('keeps the server message for HTTP %s', status => {
  expect(swapErrorDetails(new ApiError('Specific server explanation.', 'custom_code', status)).message).toBe('Specific server explanation.');
 });
 it.each([502, 503])('offers explicit retry only when permitted for HTTP %s', status => {
  expect(swapErrorDetails(new ApiError('Failure', undefined, status, true)).canRetry).toBe(true);
  expect(swapErrorDetails(new ApiError('Failure', undefined, status, false)).canRetry).toBe(false);
  expect(swapErrorDetails(new ApiError('Failure', undefined, status)).canRetry).toBe(false);
 });
 it('never turns a timeout into a retry, even with conflicting metadata', () => {
  expect(swapErrorDetails(new ApiError('Timeout', 'provider_unavailable', 504, true, 'task-7'))).toMatchObject({ kind: 'unknown-completion', canRetry: false, taskId: 'task-7' });
 });
 it('uses codes for failed-job UI when HTTP status is unavailable', () => {
  expect(swapErrorDetails(new ApiError('Face missing', 'NO_FACE_DETECTED')).kind).toBe('invalid-image');
  expect(swapErrorDetails(new ApiError('Retired', 'endpoint_retired')).kind).toBe('retired');
  expect(swapErrorDetails(new ApiError('Unknown', 'completion_unknown')).canRetry).toBe(false);
 });
});
