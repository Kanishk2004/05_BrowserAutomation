import { tool } from '@openai/agents';
import z from 'zod';
import browserManager from '../utils/browserManager.js';

// Tool for navigating to websites

export const navigateTool = tool({
	name: 'navigate',
	description: 'Open browser and navigate to a website',
	parameters: z.object({
		url: z.string().describe('Website URL to visit (e.g., https://google.com)'),
	}),
	async execute({ url }) {
		try {
			await browserManager.navigate(url);
			return `Successfully navigated to ${url}`;
		} catch (error) {
			return `Navigation failed: ${error.message}`;
		}
	},
});
