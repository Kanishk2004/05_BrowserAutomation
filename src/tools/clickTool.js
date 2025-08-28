import { tool } from '@openai/agents';
import z from 'zod';
import browserManager from '../utils/browserManager.js';

// Tool for clicking elements on the page

export const clickTool = tool({
	name: 'click',
	description: 'Click on page elements using text content or CSS selector',
	parameters: z.object({
		method: z
			.enum(['text', 'selector'])
			.default('text')
			.describe('How to find the element'),
		target: z
			.string()
			.describe(
				'Text content to find (for text method) or CSS selector (for selector method)'
			),
		waitTime: z
			.number()
			.default(1000)
			.describe('Time to wait after clicking (milliseconds)'),
	}),
	async execute({ method, target, waitTime }) {
		try {
			const page = browserManager.getPage();
			if (!page) {
				return 'Error: No browser page available. Please navigate to a website first.';
			}

			console.log(`🖱️ Attempting to click ${method}: "${target}"`);

			if (method === 'text') {
				// Click by text content
				await page.click(`text=${target}`);
			} else {
				// Click by CSS selector
				await page.waitForSelector(target, { timeout: 5000 });
				await page.click(target);
			}

			await page.waitForTimeout(waitTime);
			console.log(`✅ Successfully clicked: ${target}`);

			return `Successfully clicked element: ${target}`;
		} catch (error) {
			console.log(`❌ Click failed: ${error.message}`);
			return `Click failed: ${error.message}`;
		}
	},
});
