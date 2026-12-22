// Shopify refuses to create apps from a browser session that was opened without a passkey or
// two-step authentication. The user must close that session before the CLI opens the browser.
import { createInterface } from 'node:readline/promises';

console.log(`
Before you log in, close your current Shopify session:

  1. Open https://admin.shopify.com in your browser.
  2. Click your store name at the bottom left, then click "Log out".
     If the page asks for your email, you are already logged out.

Then log in with your PASSKEY or TWO-STEP AUTHENTICATION.
Do not use only a password, an email code or Google: Shopify refuses them.
`);
const rl = createInterface({ input: process.stdin, output: process.stdout });
await rl.question('Press Enter when you are logged out... ');
rl.close();
