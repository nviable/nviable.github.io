/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

/**
 * Cloudflare Worker runtime bindings exposed via `cloudflare:workers` (`env`)
 * for on-demand routes (e.g. the contact form and stock API). All optional so
 * routes can degrade gracefully when bindings/secrets are not configured.
 */
interface CloudflareEnv {
  /** Cloudflare Email Routing `send_email` binding (set in wrangler config). */
  CONTACT_MAILER?: { send(message: unknown): Promise<void> };
  /** Verified "from" address on an Email-Routing-enabled domain. */
  CONTACT_FROM?: string;
  /** Verified destination address that receives form submissions. */
  CONTACT_TO?: string;
  /** Cloudflare Turnstile secret key (set via `wrangler secret put`). */
  TURNSTILE_SECRET_KEY?: string;
  /** D1 database binding for Apple Stock Tracker. */
  DB?: unknown;
  /** Optional webhook URL for restock alerts. */
  RESTOCK_WEBHOOK_URL?: string;
  [key: string]: unknown;
}

declare namespace App {
  interface Locals extends import('@astrojs/cloudflare').Runtime {}
}

/** Workers built-in module for sending email through an Email Routing binding. */
declare module 'cloudflare:email' {
  export class EmailMessage {
    constructor(from: string, to: string, raw: string | ReadableStream);
  }
}

/** Workers built-in module for accessing bindings at runtime. */
declare module 'cloudflare:workers' {
  export const env: CloudflareEnv;
}
