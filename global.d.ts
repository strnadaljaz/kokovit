/// <reference types="@cloudflare/workers-types" />

declare module '@splidejs/react-splide' {
  import * as React from 'react';
  export const Splide: React.ComponentType<Record<string, unknown>>;
  export const SplideSlide: React.ComponentType<Record<string, unknown>>;
  export default Splide;
}

declare module '@splidejs/splide' {
  const Splide: Record<string, unknown>;
  export default Splide;
}

interface CloudflareEnv {
  kokovit: D1Database;
  ADMIN_EMAIL?: string;
  ADMIN_PASSWORD?: string;
  ADMIN_SESSION_SECRET?: string;
}
