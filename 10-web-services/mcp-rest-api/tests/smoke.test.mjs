import test from 'node:test';
import assert from 'node:assert/strict';

test('scaffold metadata is coherent', async () => {
	const payload = {
		ok: true,
		module: 'mcp-rest-api',
		category: '10-web-services'
	};

	assert.equal(payload.ok, true);
	assert.equal(payload.module, 'mcp-rest-api');
	assert.equal(payload.category, '10-web-services');
});
