// Writes shopify.app.toml from the template and keeps the client_id of the shop app.
// The Shopify CLI replaces the file with default URLs when it creates an app, so this
// script runs again after that step and before each deploy.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const FILE = 'shopify.app.toml';
const CLIENT_ID = /^client_id\s*=\s*"([^"]*)"/m;

const clientId = existsSync(FILE) ? (readFileSync(FILE, 'utf8').match(CLIENT_ID)?.[1] ?? '') : '';
if (process.argv.includes('--require-app') && !clientId) {
  console.error('The app does not exist yet. First run: npm run create-app');
  process.exit(1);
}
const template = readFileSync('basilic.app.template.toml', 'utf8');
writeFileSync(FILE, template.replace(CLIENT_ID, `client_id = "${clientId}"`));
if (process.argv.includes('--next')) {
  console.log(`
The app exists. Before you deploy, open https://dev.shopify.com, go to Apps > your app > Settings and:

  1. Click "Enable network access". Shopify asks for your passkey.
  2. In "Protected customer data", request Level 1 with the reason "App functionality".

Then run: npm run deploy
`);
}
