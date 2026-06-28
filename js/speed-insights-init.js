/**
 * Vercel Speed Insights Initialization
 * 
 * This script initializes Vercel Speed Insights for tracking web vitals
 * and performance metrics when the site is deployed on Vercel.
 * 
 * Once Speed Insights is enabled in the Vercel Dashboard, the script
 * will automatically track Core Web Vitals including:
 * - LCP (Largest Contentful Paint)
 * - FID (First Input Delay)
 * - CLS (Cumulative Layout Shift)
 * - FCP (First Contentful Paint)
 * - TTFB (Time to First Byte)
 * - INP (Interaction to Next Paint)
 */

(function() {
  'use strict';
  
  // Initialize the queue for Speed Insights events
  window.si = window.si || function() {
    (window.siq = window.siq || []).push(arguments);
  };
  
  // Create and append the Speed Insights script
  // This script URL will be served by Vercel when Speed Insights is enabled
  const script = document.createElement('script');
  script.defer = true;
  script.src = '/_vercel/speed-insights/script.js';
  
  // Handle script load errors gracefully (e.g., in local development)
  script.onerror = function() {
    console.info('Speed Insights: Script not loaded. This is expected in local development. Enable Speed Insights in Vercel Dashboard for production.');
  };
  
  // Append to head or body
  const target = document.head || document.body;
  if (target) {
    target.appendChild(script);
  }
})();
