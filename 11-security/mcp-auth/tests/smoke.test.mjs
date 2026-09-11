import test from 'node:test';
import assert from 'node:assert/strict';

test('scaffold metadata is coherent', async () => {
	const payload = {
		ok: true,
		module: 'mcp-auth',
		category: '11-security'
	};

	assert.equal(payload.ok, true);
	assert.equal(payload.module, 'mcp-auth');
	assert.equal(payload.category, '11-security');
});
