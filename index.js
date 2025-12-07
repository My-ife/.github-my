/**
 * Entry point for the application with Vercel Speed Insights integration
 * 
 * Note: Speed Insights must be injected early in the application lifecycle
 * on the client side to track web performance metrics accurately.
 */

// Import Vercel Speed Insights
import { injectSpeedInsights } from '@vercel/speed-insights';

/**
 * Initialize Vercel Speed Insights
 * This must be called on the client side to start monitoring performance
 */
if (typeof window !== 'undefined') {
  injectSpeedInsights();
  console.log('Vercel Speed Insights initialized successfully');
}

// Your application code here
console.log('Application started');
