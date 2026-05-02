/**
 * Quick smoke test to verify backend setup
 * Run with: node test-setup.js
 */

import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
dotenv.config({ path: join(__dirname, '.env') });

console.log('🔍 Checking backend setup...\n');

let hasErrors = false;

// Check Node version
const nodeVersion = process.version;
console.log(`✓ Node.js version: ${nodeVersion}`);
if (parseInt(nodeVersion.slice(1)) < 18) {
  console.error('❌ Node.js 18+ is required');
  hasErrors = true;
}

// Check required dependencies
const requiredDeps = ['express', 'axios', 'cors', 'dotenv'];
console.log('\n📦 Checking dependencies:');
for (const dep of requiredDeps) {
  try {
    await import(dep);
    console.log(`  ✓ ${dep}`);
  } catch (error) {
    console.error(`  ❌ ${dep} - Not installed`);
    hasErrors = true;
  }
}

// Check environment variables
console.log('\n🔐 Checking environment variables:');
const requiredEnvVars = {
  'AI_API_KEY': 'REQUIRED - Anthropic API key',
  'PORT': 'Optional (defaults to 3001)',
  'GITHUB_TOKEN': 'Optional (for higher rate limits)',
  'FRONTEND_URL': 'Optional (defaults to http://localhost:5173)'
};

for (const [key, description] of Object.entries(requiredEnvVars)) {
  const value = process.env[key];
  if (key === 'AI_API_KEY') {
    if (!value || value === 'your_anthropic_api_key_here') {
      console.error(`  ❌ ${key} - ${description}`);
      hasErrors = true;
    } else {
      console.log(`  ✓ ${key} - Configured`);
    }
  } else {
    if (value) {
      console.log(`  ✓ ${key} - ${value}`);
    } else {
      console.log(`  ℹ ${key} - ${description}`);
    }
  }
}

// Check if services can be imported
console.log('\n🔧 Checking services:');
try {
  await import('./src/services/githubService.js');
  console.log('  ✓ GitHub service');
} catch (error) {
  console.error('  ❌ GitHub service - Import failed');
  hasErrors = true;
}

try {
  await import('./src/services/aiService.js');
  console.log('  ✓ AI service');
} catch (error) {
  console.error('  ❌ AI service - Import failed');
  hasErrors = true;
}

// Summary
console.log('\n' + '='.repeat(50));
if (hasErrors) {
  console.error('❌ Setup has errors. Please fix them before starting the server.');
  console.log('\nNext steps:');
  console.log('1. Run: npm install');
  console.log('2. Add your Anthropic API key to .env file');
  console.log('3. Run this test again: node test-setup.js');
  process.exit(1);
} else {
  console.log('✅ Backend setup looks good!');
  console.log('\nYou can now start the server:');
  console.log('  npm start');
  process.exit(0);
}
