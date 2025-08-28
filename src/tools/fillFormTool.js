import { tool } from '@openai/agents';
import z from 'zod';
import browserManager from '../utils/browserManager.js';

// Tool for filling out forms

export const fillFormTool = tool({
	name: 'fillForm',
	description: 'Fill form fields with provided data',
	parameters: z.object({
		formData: z
			.array(
				z.object({
					field: z
						.string()
						.describe('Field identifier (placeholder, label, or selector)'),
					value: z.string().describe('Value to enter'),
				})
			)
			.describe('Array of field-value pairs to fill'),
	}),
	async execute({ formData }) {
		try {
			const page = browserManager.getPage();
			if (!page) {
				return 'Error: No browser page available. Please navigate to a website first.';
			}

			console.log(`📝 Filling ${formData.length} form fields...`);
			let successCount = 0;
			const results = [];

			for (const { field, value } of formData) {
				try {
					// Try multiple ways to find the field
					let selector = null;

					// Try by placeholder
					try {
						selector = `input[placeholder*="${field}" i]`;
						await page.waitForSelector(selector, { timeout: 2000 });
					} catch {
						// Try by label text
						try {
							selector = `input[aria-label*="${field}" i]`;
							await page.waitForSelector(selector, { timeout: 2000 });
						} catch {
							// Try by name attribute
							try {
								selector = `input[name*="${field}" i], #${field}`;
								await page.waitForSelector(selector, { timeout: 2000 });
							} catch {
								// Use as direct selector
								selector = field;
								await page.waitForSelector(selector, { timeout: 2000 });
							}
						}
					}

					await page.fill(selector, value);
					console.log(`✅ Filled "${field}" with "${value}"`);
					successCount++;
					results.push({ field, value, success: true });
				} catch (error) {
					console.log(`❌ Failed to fill "${field}": ${error.message}`);
					results.push({ field, value, success: false, error: error.message });
				}
			}

			return `Form filling complete: ${successCount}/${formData.length} fields filled successfully`;
		} catch (error) {
			return `Form filling failed: ${error.message}`;
		}
	},
});
