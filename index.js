import 'dotenv/config';
import { run } from '@openai/agents';
import prompt from 'prompt-sync';
import { createWebAgent } from './src/agent.js';
import browserManager from './src/utils/browserManager.js';

const promptUser = prompt();

// Main application entry point
async function main() {
	console.log('🤖 AI Web Automation Assistant');
	console.log('================================\n');

	// Create the AI agent
	const webAgent = createWebAgent();

	// Setup cleanup on exit
	process.on('SIGINT', cleanup);
	process.on('SIGTERM', cleanup);
	process.on('exit', cleanup);

	try {
		while (true) {
			// Get user input
			const userQuery = promptUser(
				'💬 What would you like me to do? (or "exit" to quit): '
			);

			if (!userQuery || userQuery.toLowerCase() === 'exit') {
				console.log('\n👋 Goodbye!');
				break;
			}

			console.log('\n🔄 Processing your request...\n');

			// Run the agent with user query
			const result = await run(webAgent, userQuery);

			console.log('\n✅ Task completed!');
			console.log('📋 Result:', result.finalOutput);
			console.log('\n' + '='.repeat(50) + '\n');
		}
	} catch (error) {
		console.error('❌ Error:', error.message);
	} finally {
		await cleanup();
	}
}

// Cleanup function
async function cleanup() {
	try {
		await browserManager.close();
	} catch (error) {
		console.error('Error during cleanup:', error.message);
	}
}

// Start the application
main().catch(console.error);
