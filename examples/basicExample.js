import 'dotenv/config';
import { run } from '@openai/agents';
import { createWebAgent } from '../src/agent.js';
import browserManager from '../src/utils/browserManager.js';

async function basicExample() {
	console.log('🚀 Running Basic Example: Navigate and fill a form\n');

	const agent = createWebAgent();

	try {
		// Example query
		const result = await run(
			agent,
			`Go to https://ui.chaicode.com and sign up with:
            - Name: Kanishk Chandna
            - Email: kanishk@example.com
            - Password: SecurePass123`
		);

		console.log('✅ Result:', result.finalOutput);
	} catch (error) {
		console.error('❌ Error:', error.message);
	} finally {
		await browserManager.close();
	}
}

// Run the example
basicExample();
