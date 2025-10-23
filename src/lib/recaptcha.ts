/**
 * Google reCAPTCHA v3 integration utilities
 */

export interface RecaptchaResponse {
  success: boolean;
  score?: number;
  action?: string;
  challenge_ts?: string;
  hostname?: string;
  'error-codes'?: string[];
}

/**
 * Verify reCAPTCHA token with Google's API
 */
export async function verifyRecaptcha(token: string): Promise<{
  success: boolean;
  score?: number;
  error?: string;
}> {
  const secretKey = process.env.RECAPTCHA_SECRET_KEY;

  if (!secretKey) {
    console.error('RECAPTCHA_SECRET_KEY is not configured');
    return {
      success: false,
      error: 'reCAPTCHA not configured'
    };
  }

  try {
    const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        secret: secretKey,
        response: token,
      }),
    });

    const data: RecaptchaResponse = await response.json();

    if (!data.success) {
      console.error('reCAPTCHA verification failed:', data['error-codes']);
      return {
        success: false,
        error: 'reCAPTCHA verification failed'
      };
    }

    // For reCAPTCHA v3, check the score (0.0 = bot, 1.0 = human)
    // Recommended threshold is 0.5, but you can adjust based on your needs
    // Set to 0.9 for testing (will block most submissions), or 0.5 for production
    const minScore = process.env.NODE_ENV === 'development' && process.env.RECAPTCHA_TEST_MODE === 'true' ? 0.9 : 0.5;
    // Log the score for debugging (you can see your actual scores)
    console.log(`reCAPTCHA score: ${data.score} (minimum required: ${minScore})`);

    if (data.score !== undefined && data.score < minScore) {
      console.log(`❌ reCAPTCHA BLOCKED: Score ${data.score} < ${minScore}`);
      return {
        success: false,
        score: data.score,
        error: 'Suspicious activity detected'
      };
    }

    console.log(`✅ reCAPTCHA PASSED: Score ${data.score} >= ${minScore}`);
    return {
      success: true,
      score: data.score
    };

  } catch (error) {
    console.error('Error verifying reCAPTCHA:', error);
    return {
      success: false,
      error: 'reCAPTCHA verification error'
    };
  }
}

/**
 * Load reCAPTCHA script dynamically
 */
export function loadRecaptchaScript(siteKey: string): Promise<void> {
  return new Promise((resolve, reject) => {
    // Check if already loaded
    if (window.grecaptcha) {
      resolve();
      return;
    }

    // Check if script is already being loaded
    const existingScript = document.querySelector('script[src*="recaptcha"]');
    if (existingScript) {
      existingScript.addEventListener('load', () => resolve());
      existingScript.addEventListener('error', reject);
      return;
    }

    // Load the script
    const script = document.createElement('script');
    script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
    script.async = true;
    script.defer = true;

    script.onload = () => {
      // Wait for grecaptcha to be ready
      const checkReady = () => {
        if (window.grecaptcha && window.grecaptcha.ready) {
          window.grecaptcha.ready(() => {
            resolve();
          });
        } else {
          setTimeout(checkReady, 100);
        }
      };
      checkReady();
    };

    script.onerror = reject;

    document.head.appendChild(script);
  });
}

/**
 * Execute reCAPTCHA and get token
 */
export async function executeRecaptcha(siteKey: string, action: string): Promise<string> {
  if (!window.grecaptcha) {
    throw new Error('reCAPTCHA not loaded');
  }

  return new Promise((resolve, reject) => {
    window.grecaptcha.ready(() => {
      window.grecaptcha.execute(siteKey, { action })
        .then(resolve)
        .catch(reject);
    });
  });
}

// Extend Window interface for TypeScript
declare global {
  interface Window {
    grecaptcha: {
      ready: (callback: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}