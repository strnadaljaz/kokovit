import { siteDiscoverySkill } from "@/lib/agent-skill";

export function GET() {
    return new Response(siteDiscoverySkill, {
        headers: { "Content-Type": "text/markdown; charset=utf-8" },
    });
}
