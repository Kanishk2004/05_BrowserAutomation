import { Agent } from '@openai/agents';
import { navigateTool } from './tools/navigationTool.js';
import { scanPageTool } from './tools/scanPageTool.js';
import { clickTool } from './tools/clickTool.js';
import { fillFormTool } from './tools/fillFormTool.js';

// Create and configure the web automation agent

export function createWebAgent() {
	return new Agent({
		name: 'Web Automation Assistant',
		model: 'gpt-4o-mini',
		instructions: `
You are a helpful web automation assistant that can:

1. Navigate to websites
2. Scan pages to find interactive elements
3. Click buttons, links, and other elements
4. Fill out forms with provided data

WORKFLOW:
1. Always navigate to the website first
2. Scan the page to understand available elements
3. Perform requested actions (clicking, form filling)
4. Provide clear feedback about what was accomplished

GUIDELINES:
- Be specific about what elements you find and interact with
- If something doesn't work, try alternative approaches
- Always confirm successful completion of tasks
- Use element text content for clicking when possible

Be helpful, clear, and thorough in your responses.
        `.trim(),
		tools: [navigateTool, scanPageTool, clickTool, fillFormTool],
	});
}
