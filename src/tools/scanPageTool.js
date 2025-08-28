import { tool } from '@openai/agents';
import z from 'zod';
import browserManager from '../utils/browserManager.js';

// Tool for scanning and extracting page elements

export const scanPageTool = tool({
	name: 'scanPage',
	description:
		'Scan the current page and find interactive elements like buttons, inputs, links',
	parameters: z.object({
		elementTypes: z
			.array(z.string())
			.default(['button', 'input', 'a', 'select'])
			.describe(
				'Types of elements to find (button, input, a, select, textarea)'
			),
	}),
	async execute({ elementTypes }) {
		try {
			const page = browserManager.getPage();
			if (!page) {
				return 'Error: No browser page available. Please navigate to a website first.';
			}

			console.log(`🔍 Scanning for elements: ${elementTypes.join(', ')}`);

			// Extract elements from the page
			const elements = await page.evaluate((types) => {
				const results = [];

				types.forEach((type) => {
					const elements = document.querySelectorAll(type);
					elements.forEach((el, index) => {
						const rect = el.getBoundingClientRect();
						const isVisible =
							rect.width > 0 &&
							rect.height > 0 &&
							getComputedStyle(el).visibility !== 'hidden' &&
							getComputedStyle(el).display !== 'none';

						if (isVisible) {
							// Get text content
							let text = el.textContent?.trim() || '';
							if (!text && el.placeholder) text = `[${el.placeholder}]`;
							if (!text && el.value) text = `[Value: ${el.value}]`;
							if (!text && el.alt) text = `[${el.alt}]`;

							results.push({
								type: type.toLowerCase(),
								text: text.substring(0, 50),
								id: el.id || '',
								className: el.className.split(' ')[0] || '',
								coordinates: {
									x: Math.round(rect.left + rect.width / 2),
									y: Math.round(rect.top + rect.height / 2),
								},
							});
						}
					});
				});

				return results;
			}, elementTypes);

			console.log(`✅ Found ${elements.length} interactive elements`);

			// Format the response
			const summary = elements
				.slice(0, 15)
				.map(
					(el, i) =>
						`${i + 1}. ${el.type.toUpperCase()}: "${el.text}" ${
							el.id ? `#${el.id}` : ''
						}`
				)
				.join('\n');

			return `Found ${elements.length} interactive elements:\n\n${summary}${
				elements.length > 15
					? `\n... and ${elements.length - 15} more elements`
					: ''
			}`;
		} catch (error) {
			return `Error scanning page: ${error.message}`;
		}
	},
});
