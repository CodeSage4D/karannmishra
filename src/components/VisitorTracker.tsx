"use client";

import { useEffect } from "react";

export default function VisitorTracker() {
    useEffect(() => {
        // Collect basic visitor footprint without strictly identifying personal data
        const trackVisitor = async () => {
            try {
                const payload = {
                    userAgent: navigator.userAgent,
                    language: navigator.language,
                    screenResolution: `${window.screen.width}x${window.screen.height}`,
                    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                    timestamp: new Date().toISOString(),
                    pathname: window.location.pathname,
                };

                // Fire and forget to our analytics API
                await fetch('/api/track', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                    keepalive: true,
                });

            } catch (error) {
                console.error("Telemetry error:", error);
            }
        };

        // Delay slightly to not block critical rendering
        const timer = setTimeout(() => {
            trackVisitor();
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    // Background headless component
    return null;
}
