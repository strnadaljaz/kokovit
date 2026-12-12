import { SITE_ORIGIN } from "@/lib/site-resources";

const privatePaths = [
    "Disallow: /admin",
    "Disallow: /api",
    "Disallow: /blagajna",
    "Disallow: /povprasevanje",
];

const searchCrawlerRules = [
    "Allow: /",
    ...privatePaths,
    "Content-Signal: ai-train=no, search=yes, ai-input=no",
];

const robotsTxt = [
    "User-agent: *",
    ...searchCrawlerRules,
    "",
    "User-agent: OAI-SearchBot",
    ...searchCrawlerRules,
    "",
    "User-agent: Claude-SearchBot",
    ...searchCrawlerRules,
    "",
    "User-agent: PerplexityBot",
    ...searchCrawlerRules,
    "",
    "User-agent: GPTBot",
    "Disallow: /",
    "Content-Signal: ai-train=no, search=yes, ai-input=no",
    "",
    "User-agent: ClaudeBot",
    "Disallow: /",
    "Content-Signal: ai-train=no, search=yes, ai-input=no",
    "",
    "User-agent: Google-Extended",
    "Disallow: /",
    "Content-Signal: ai-train=no, search=yes, ai-input=no",
    "",
    "User-agent: Applebot-Extended",
    "Disallow: /",
    "",
    "User-agent: CCBot",
    "Disallow: /",
    "",
    "User-agent: Bytespider",
    "Disallow: /",
    "",
    "User-agent: Amazonbot",
    "Disallow: /",
    "",
    `Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
    `Agentmap: ${SITE_ORIGIN}/.well-known/ai-catalog.json`,
    "",
].join("\n");

export function GET() {
    return new Response(robotsTxt, {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
}
