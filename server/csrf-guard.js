/**
 * Simple CSRF protection middleware.
 * Checks Origin header on state-changing requests (POST/PUT/DELETE/PATCH).
 * Allows: same-origin, localhost, and configured APP_URL.
 */
function csrfProtection(req, res, next) {
    // Only protect state-changing methods
    const unsafeMethod = ["POST", "PUT", "DELETE", "PATCH"].includes(req.method);
    if (!unsafeMethod) {
        return next();
    }

    const origin = req.headers.origin || req.headers.referer || "";
    const host = req.headers.host || "";

    // Allow same-origin requests
    if (origin) {
        try {
            const originUrl = new URL(origin);
            if (originUrl.host === host) {
                return next();
            }
        } catch (e) {
            // Invalid origin URL — reject
        }
    }

    // Allow requests from localhost (development)
    if (host && (host.startsWith("localhost") || host.startsWith("127.0.0.1"))) {
        return next();
    }

    // Allow requests with no Origin (e.g., non-browser clients, curl, API keys)
    if (!origin && !req.headers.referer) {
        return next();
    }

    // Block suspicious cross-origin requests
    return res.status(403).json({
        ok: false,
        msg: "CSRF validation failed: cross-origin state-changing request blocked",
    });
}

module.exports = { csrfProtection };
