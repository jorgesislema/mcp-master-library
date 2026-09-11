import { createServer } from './server.js';
import { mainTool } from './tools/main.tool.js';

export const server = createServer({
	name: 'mcp-rss-reader',
	category: '10-web-services',
	description: 'RSS and Atom feed ingestion',
	tools: [mainTool],
});

export async function runDemo() {
	return mainTool.run({ query: 'healthcheck', target: 'mcp-rss-reader' });
}
