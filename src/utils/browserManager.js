import { chromium } from 'playwright';

// Browser Manager - Handles browser lifecycle and state

class BrowserManager {
	constructor() {
		this.browser = null;
		this.page = null;
	}

	// Initialize and launch browser if not already running
	async init() {
		if (!this.browser) {
			console.log('🚀 Launching browser...');
			this.browser = await chromium.launch({
				headless: false,
				args: [
					'--disable-blink-features=AutomationControlled',
					'--disable-extensions',
					'--no-sandbox',
					'--disable-dev-shm-usage',
				],
			});
			this.page = await this.browser.newPage();
			console.log('✅ Browser ready');
		}
		return { browser: this.browser, page: this.page };
	}

	// Navigate to a URL
	async navigate(url) {
		if (!this.page) {
			await this.init();
		}
		console.log(`🌐 Navigating to: ${url}`);
		await this.page.goto(url, { waitUntil: 'networkidle' });
		console.log('✅ Navigation complete');
	}

	// Get current page instance
	getPage() {
		return this.page;
	}

	// Close browser and cleanup
	async close() {
		if (this.browser) {
			await this.browser.close();
			this.browser = null;
			this.page = null;
			console.log('🔒 Browser closed');
		}
	}
}

// Create singleton instance
const browserManager = new BrowserManager();

export default browserManager;
