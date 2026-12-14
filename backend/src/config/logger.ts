const SENSITIVE_PATTERNS: RegExp[] = [
  /Bearer\s+[A-Za-z0-9\-._~+/]+=*/gi, // Matches Bearer tokens in Authorization headers
  /AIza[0-9A-Za-z\-_]{10,}/g, // Matches Google API keys
  /ya29\.[0-9A-Za-z\-_]+/g, // Matches OAuth 2.0 access tokens
  /GOCSPX-[0-9A-Za-z\-_]+/g, // Matches Google Cloud service account keys
  /AQ\.[0-9A-Za-z\-_]+/g, // Matches Google Cloud service account keys (alternative format)
];

function redact(message: string): string {
    let sanitized = message;
    for (const pattern of SENSITIVE_PATTERNS) {
        sanitized = sanitized.replace(pattern, '[REDACTED]');
    }
    return sanitized;
}

function formatLine(level: string, message: string): string {
    return `${new Date().toISOString()} | ${level} | ${redact(message)}`;
}

export const logger = {
    info(message: string): void {
        console.log(formatLine('INFO', message));
    },
    warn(message: string): void {
        console.warn(formatLine('WARN', message));
    },
    error(message: string): void {
        console.error(formatLine('ERROR', message));
    },
}

