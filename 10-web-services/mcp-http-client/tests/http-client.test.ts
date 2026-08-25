import test from 'node:test';
import assert from 'node:assert/strict';

import { normalizeHttpRequest } from '../src/policy.js';
import { callHttp } from '../src/tools/main.tool.js';

test('normalizeHttpRequest applies defaults for approved host', () => {
	const request = normalizeHttpRequest({});

	assert.equal(request.method, 'GET');
	assert.equal(request.url, 'https://example.internal/health');
	assert.equal(request.timeoutMs, 3000);
});

test('normalizeHttpRequest rejects non allowlisted hosts', () => {
	assert.throws(() => normalizeHttpRequest({ url: 'https://evil.example.com/' }), /Host not allowed/);
});

test('callHttp returns normalized request metadata', async () => {
	const result = await callHttp({ method: 'POST', url: 'https://api.internal/jobs', timeoutMs: 5000 });

	assert.equal(result.ok, true);
	assert.equal(result.request.method, 'POST');
	assert.equal(result.request.url, 'https://api.internal/jobs');
	assert.equal(result.request.timeoutMs, 5000);
});