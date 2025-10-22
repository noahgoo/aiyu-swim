/**
 * Security Testing Script
 * Tests the various security measures implemented in the contact form
 */

const API_BASE = 'http://localhost:3000';

// Test 1: Rate Limiting
async function testRateLimit() {
  console.log('\n🔒 Testing Rate Limiting...');

  const testData = {
    name: 'Test User',
    email: 'test@example.com',
    subject: 'Rate Limit Test',
    message: 'This is a test message for rate limiting.',
    recaptchaToken: 'test-token' // This will fail reCAPTCHA but we're testing rate limiting first
  };

  // First, get CSRF token
  await fetch(`${API_BASE}/api/csrf`, {
    method: 'GET',
    credentials: 'include'
  });

  // Send multiple requests rapidly
  for (let i = 1; i <= 5; i++) {
    try {
      const response = await fetch(`${API_BASE}/api/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(testData),
        credentials: 'include'
      });

      const result = await response.json();
      console.log(`Request ${i}: Status ${response.status}`, result);

      if (response.status === 429) {
        console.log('✅ Rate limiting is working! Got 429 status');
        break;
      }
    } catch (error) {
      console.log(`Request ${i} failed:`, error.message);
    }
  }
}

// Test 2: Honeypot Validation
async function testHoneypot() {
  console.log('\n🍯 Testing Honeypot Fields...');

  // First, get CSRF token
  await fetch(`${API_BASE}/api/csrf`, {
    method: 'GET',
    credentials: 'include'
  });

  const testData = {
    name: 'Test User',
    email: 'test@example.com',
    subject: 'Honeypot Test',
    message: 'This is a test message.',
    // Honeypot fields (these should trigger bot detection)
    website: 'http://spam-bot.com',
    phone: '555-1234',
    company: 'Spam Corp',
    recaptchaToken: 'test-token'
  };

  try {
    const response = await fetch(`${API_BASE}/api/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testData),
      credentials: 'include'
    });

    const result = await response.json();
    console.log(`Response: Status ${response.status}`, result);

    if (response.status === 200 && result.success) {
      console.log('✅ Honeypot is working! Bot request was silently accepted (but not actually sent)');
    }
  } catch (error) {
    console.log('Request failed:', error.message);
  }
}

// Test 3: Blocked Email List
async function testBlockedEmails() {
  console.log('\n🚫 Testing Blocked Email List...');

  // First, get CSRF token
  await fetch(`${API_BASE}/api/csrf`, {
    method: 'GET',
    credentials: 'include'
  });

  const testData = {
    name: 'Test User',
    email: 'ryates@rayengr.com', // This email is in the blocked list
    subject: 'Blocked Email Test',
    message: 'This should be blocked.',
    recaptchaToken: 'test-token'
  };

  try {
    const response = await fetch(`${API_BASE}/api/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testData),
      credentials: 'include'
    });

    const result = await response.json();
    console.log(`Response: Status ${response.status}`, result);

    if (response.status === 403) {
      console.log('✅ Blocked email list is working! Got 403 status');
    }
  } catch (error) {
    console.log('Request failed:', error.message);
  }
}

// Test 4: Missing reCAPTCHA Token
async function testMissingRecaptcha() {
  console.log('\n🤖 Testing Missing reCAPTCHA Token...');

  // First, get CSRF token
  await fetch(`${API_BASE}/api/csrf`, {
    method: 'GET',
    credentials: 'include'
  });

  const testData = {
    name: 'Test User',
    email: 'test@example.com',
    subject: 'No reCAPTCHA Test',
    message: 'This request has no reCAPTCHA token.'
    // No recaptchaToken field
  };

  try {
    const response = await fetch(`${API_BASE}/api/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testData),
      credentials: 'include'
    });

    const result = await response.json();
    console.log(`Response: Status ${response.status}`, result);

    if (response.status === 403) {
      console.log('✅ reCAPTCHA validation is working! Got 403 status for missing token');
    }
  } catch (error) {
    console.log('Request failed:', error.message);
  }
}

// Run all tests
async function runAllTests() {
  console.log('🔐 Starting Security Tests for Contact Form');
  console.log('=========================================');

  try {
    await testRateLimit();
    await new Promise(resolve => setTimeout(resolve, 1000)); // Wait 1 second between tests

    await testHoneypot();
    await new Promise(resolve => setTimeout(resolve, 1000));

    await testBlockedEmails();
    await new Promise(resolve => setTimeout(resolve, 1000));

    await testMissingRecaptcha();

    console.log('\n✅ Security testing completed!');
    console.log('\nNote: These tests verify that security measures are active.');
    console.log('Check your server logs for detailed security event information.');

  } catch (error) {
    console.error('Test suite failed:', error);
  }
}

// Run tests if script is executed directly
if (require.main === module) {
  runAllTests();
}

module.exports = { runAllTests, testRateLimit, testHoneypot, testBlockedEmails, testMissingRecaptcha };