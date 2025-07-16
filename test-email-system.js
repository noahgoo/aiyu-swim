#!/usr/bin/env node

const https = require("https");
const http = require("http");

const BASE_URL = "http://localhost:3000";

// Helper function to make HTTP requests
function makeRequest(url, method = "GET", data = null) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    const options = {
      hostname: urlObj.hostname,
      port: urlObj.port,
      path: urlObj.pathname,
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
    };

    if (data) {
      const postData = JSON.stringify(data);
      options.headers["Content-Length"] = Buffer.byteLength(postData);
    }

    const req = (urlObj.protocol === "https:" ? https : http).request(
      options,
      (res) => {
        let body = "";
        res.on("data", (chunk) => {
          body += chunk;
        });
        res.on("end", () => {
          try {
            const parsed = JSON.parse(body);
            resolve({ status: res.statusCode, data: parsed });
          } catch (e) {
            resolve({ status: res.statusCode, data: body });
          }
        });
      }
    );

    req.on("error", (err) => {
      reject(err);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

// Test functions
async function testApiKey() {
  console.log("\n🔑 Testing API Key Configuration...");
  try {
    const result = await makeRequest(`${BASE_URL}/api/test-email`);
    console.log("Status:", result.status);
    console.log("Response:", JSON.stringify(result.data, null, 2));
    return result.data.status === "SUCCESS";
  } catch (error) {
    console.error("❌ API Key test failed:", error.message);
    return false;
  }
}

async function testDomainVerification() {
  console.log("\n🌐 Testing Domain Verification...");
  try {
    const result = await makeRequest(`${BASE_URL}/api/test-email-domain`);
    console.log("Status:", result.status);
    console.log("Response:", JSON.stringify(result.data, null, 2));
    return result.data.status === "SUCCESS";
  } catch (error) {
    console.error("❌ Domain verification test failed:", error.message);
    return false;
  }
}

async function testSimpleEmail() {
  console.log("\n📧 Testing Simple Email Send...");
  try {
    const result = await makeRequest(`${BASE_URL}/api/test-email-simple`);
    console.log("Status:", result.status);
    console.log("Response:", JSON.stringify(result.data, null, 2));
    return result.data.status === "SUCCESS";
  } catch (error) {
    console.error("❌ Simple email test failed:", error.message);
    return false;
  }
}

async function testContactForm() {
  console.log("\n📝 Testing Contact Form Email...");
  try {
    const testData = {
      name: "Test User",
      email: "test@example.com",
      subject: "Test Contact Form",
      message: "This is a test message from the automated test script.",
    };

    const result = await makeRequest(`${BASE_URL}/api/send`, "POST", testData);
    console.log("Status:", result.status);
    console.log("Response:", JSON.stringify(result.data, null, 2));
    return result.status === 200;
  } catch (error) {
    console.error("❌ Contact form test failed:", error.message);
    return false;
  }
}

async function testOrderConfirmation() {
  console.log("\n🛒 Testing Order Confirmation Email...");
  try {
    const testOrderData = {
      orderNumber: "TEST-123",
      orderDate: new Date().toISOString(),
      firstName: "Test",
      lastName: "Customer",
      email: "test@example.com",
      address: "123 Test St",
      city: "Test City",
      state: "CA",
      zipCode: "90210",
      country: "USA",
      total: 99.99,
      items: [
        {
          name: "Test Swimsuit",
          topSize: "M",
          bottomSize: "M",
          quantity: 1,
          price: 99.99,
        },
      ],
    };

    const result = await makeRequest(`${BASE_URL}/api/send-email`, "POST", {
      orderData: testOrderData,
    });
    console.log("Status:", result.status);
    console.log("Response:", JSON.stringify(result.data, null, 2));
    return result.status === 200;
  } catch (error) {
    console.error("❌ Order confirmation test failed:", error.message);
    return false;
  }
}

// Main test runner
async function runAllTests() {
  console.log("🧪 Starting Email System Tests...");
  console.log("=====================================");

  const results = {
    apiKey: await testApiKey(),
    domainVerification: await testDomainVerification(),
    simpleEmail: await testSimpleEmail(),
    contactForm: await testContactForm(),
    orderConfirmation: await testOrderConfirmation(),
  };

  console.log("\n📊 Test Results Summary:");
  console.log("=====================================");
  console.log(
    `API Key Configuration: ${results.apiKey ? "✅ PASS" : "❌ FAIL"}`
  );
  console.log(
    `Domain Verification: ${results.domainVerification ? "✅ PASS" : "❌ FAIL"}`
  );
  console.log(
    `Simple Email Send: ${results.simpleEmail ? "✅ PASS" : "❌ FAIL"}`
  );
  console.log(
    `Contact Form Email: ${results.contactForm ? "✅ PASS" : "❌ FAIL"}`
  );
  console.log(
    `Order Confirmation Email: ${results.orderConfirmation ? "✅ PASS" : "❌ FAIL"}`
  );

  const allPassed = Object.values(results).every((result) => result);
  console.log(
    `\n${allPassed ? "🎉 All tests passed!" : "⚠️  Some tests failed. Check the output above for details."}`
  );

  if (!allPassed) {
    console.log("\n🔧 Troubleshooting Tips:");
    if (!results.apiKey) {
      console.log("- Check that RESEND_API_KEY is set in your .env file");
      console.log('- Verify the API key format starts with "re_"');
    }
    if (!results.domainVerification) {
      console.log("- Verify aiyuswim.com is added to your Resend account");
      console.log("- Check DNS records are properly configured");
    }
    if (!results.simpleEmail) {
      console.log(
        "- Domain verification may be required before sending emails"
      );
      console.log("- Check Resend dashboard for domain status");
    }
    if (!results.contactForm) {
      console.log("- Check the contact form API route implementation");
      console.log("- Verify email templates are properly formatted");
    }
  }
}

// Run the tests
runAllTests().catch(console.error);
