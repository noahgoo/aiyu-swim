/**
 * Honeypot utilities for bot detection
 * Honeypots are hidden fields that humans can't see but bots will fill out
 */

/**
 * Generate honeypot field names that look legitimate but are actually traps
 */
export const HONEYPOT_FIELDS = {
  // Common field names that bots might try to fill
  website: 'website',
  url: 'url',
  phone: 'phone',
  company: 'company',

  // Disguised as required fields (but hidden with CSS)
  fullName: 'full_name',
  emailAddress: 'email_address',

  // Time-based trap (should be empty if filled quickly by bot)
  timeCheck: 'time_check'
} as const;

/**
 * Validate honeypot fields - returns true if request passes (human), false if fails (bot)
 */
export function validateHoneypot(formData: Record<string, unknown>): {
  success: boolean;
  reason?: string;
} {
  // Check if any honeypot fields are filled (they should be empty)
  for (const [fieldName, fieldKey] of Object.entries(HONEYPOT_FIELDS)) {
    const value = formData[fieldKey];
    if (value && value.toString().trim() !== '') {
      console.log(`Honeypot triggered: ${fieldKey} field was filled with "${value}"`);
      return {
        success: false,
        reason: `Honeypot field filled: ${fieldName}`
      };
    }
  }

  return { success: true };
}

/**
 * Get honeypot CSS styles to hide fields from humans
 */
export function getHoneypotStyles(): string {
  return `
    .honeypot-field {
      position: absolute !important;
      left: -9999px !important;
      top: -9999px !important;
      opacity: 0 !important;
      pointer-events: none !important;
      tab-index: -1 !important;
      width: 0 !important;
      height: 0 !important;
      border: none !important;
      margin: 0 !important;
      padding: 0 !important;
      font-size: 0 !important;
      line-height: 0 !important;
    }
  `;
}