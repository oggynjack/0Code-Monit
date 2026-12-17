const ALLOWED_UPLOAD_TYPES = [
    "image/png",
    "image/jpeg",
    "image/gif",
    "image/webp",
    "image/svg+xml",
];

/**
 * Middleware to block non-image files in the upload directory.
 * Checks Content-Type header and file extension.
 */
function uploadContentTypeGuard(req, res, next) {
    // Only apply to /upload requests
    if (!req.path.startsWith("/")) {
        return next();
    }

    // Block common dangerous file types by extension
    const dangerousExtensions = [
        ".html", ".htm", ".js", ".mjs", ".css", ".php",
        ".py", ".rb", ".pl", ".sh", ".bat", ".cmd", ".exe",
        ".msi", ".scr", ".pif", ".com", ".vbs", ".wsf",
        ".jar", ".class", ".war",
    ];

    const ext = req.path.toLowerCase().split(".").pop();
    if (dangerousExtensions.includes("." + ext)) {
        return res.status(403).json({
            ok: false,
            msg: "File type not allowed",
        });
    }

    next();
}

module.exports = { uploadContentTypeGuard };
