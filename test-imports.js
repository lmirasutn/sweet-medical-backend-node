console.log('Starting test...');

try {
  console.log('Testing dotenv...');
  import 'dotenv/config';
  console.log('✓ dotenv OK');
} catch (e) {
  console.error('✗ dotenv error:', e.message);
}

try {
  console.log('Testing express...');
  const express = await import('express');
  console.log('✓ express OK, version:', express.default?.version || express.version);
} catch (e) {
  console.error('✗ express error:', e.message);
}

try {
  console.log('Testing app.js...');
  const app = await import('./app.js');
  console.log('✓ app OK');
} catch (e) {
  console.error('✗ app error:', e.message);
}

try {
  console.log('Testing db.js...');
  const db = await import('./src/config/db.js');
  console.log('✓ db OK');
} catch (e) {
  console.error('✗ db error:', e.message);
}

console.log('Test completed');