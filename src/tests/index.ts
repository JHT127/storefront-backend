import 'ts-node/register';
import path from 'path';
import Jasmine from 'jasmine';
import dotenv from 'dotenv';
import { execSync } from 'child_process';

// Load test environment variables
dotenv.config({ path: '.env.test' });

const jasmine = new Jasmine();

// Load jasmine.json using a resolved path
jasmine.loadConfigFile(path.resolve(__dirname, '../../spec/jasmine.json'));

// Ensure test database migrations are applied before running tests
try {
	// Reset and apply migrations for the test environment
	execSync('npx db-migrate reset --env test --force', { stdio: 'inherit' });
	execSync('npx db-migrate up --env test', { stdio: 'inherit' });
} catch (err) {
	// If migrations fail, log and continue to let Jasmine report failures
	// eslint-disable-next-line no-console
	console.error('Migration step failed:', err);
}

// Run tests
jasmine.execute();