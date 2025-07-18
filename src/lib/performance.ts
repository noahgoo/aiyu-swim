// Performance tracking utilities for e-commerce
export const trackPerformance = {
  // Track product page load time
  productView: (productId: string, loadTime: number) => {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "product_view", {
        product_id: productId,
        load_time: loadTime,
        custom_parameter: "aiyu_swimwear",
      });
    }
  },

  // Track add to cart performance
  addToCart: (productId: string, actionTime: number) => {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "add_to_cart", {
        product_id: productId,
        action_time: actionTime,
        custom_parameter: "aiyu_swimwear",
      });
    }
  },

  // Track checkout start performance
  checkoutStart: (actionTime: number) => {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "begin_checkout", {
        action_time: actionTime,
        custom_parameter: "aiyu_swimwear",
      });
    }
  },

  // Track purchase completion
  purchaseComplete: (
    transactionId: string,
    value: number,
    actionTime: number
  ) => {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "purchase", {
        transaction_id: transactionId,
        value: value,
        action_time: actionTime,
        custom_parameter: "aiyu_swimwear",
      });
    }
  },

  // Track Core Web Vitals
  trackWebVitals: (metric: { name: string; value: number }) => {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "web_vitals", {
        event_category: "Web Vitals",
        event_label: metric.name,
        value: Math.round(
          metric.name === "CLS" ? metric.value * 1000 : metric.value
        ),
        non_interaction: true,
        custom_parameter: "aiyu_swimwear",
      });
    }
  },
};

// Declare global gtag for TypeScript
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}
