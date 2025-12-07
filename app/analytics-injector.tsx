"use client";

import { useEffect } from "react";
import { inject } from "@vercel/analytics";

/**
 * AnalyticsInjector Component
 * 
 * This component ensures Vercel Web Analytics is properly injected on the client side.
 * It runs the inject() function which initializes analytics tracking for the application.
 * 
 * Note: inject() runs on the client side and does not include route support.
 * The Analytics component from @vercel/analytics/react handles route tracking automatically.
 */
export default function AnalyticsInjector() {
  useEffect(() => {
    // Inject Vercel Web Analytics tracking on the client side
    inject();
  }, []);

  return null;
}
