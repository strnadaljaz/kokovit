import { createHash } from "node:crypto";
import { siteDiscoverySkill } from "@/lib/agent-skill";
import { SITE_ORIGIN } from "@/lib/site-resources";

export function GET() {
    const digest = createHash("sha256").update(siteDiscoverySkill, "utf8").digest("hex");
    return Response.json({
        $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
        skills: [{
            name: "kokovit-site-discovery",
            type: "skill-md",
            description: "Discover public Kokovit pages through a read-only MCP tool.",
            url: `${SITE_ORIGIN}/agent-skills/site-discovery/SKILL.md`,
            digest: `sha256:${digest}`,
        }],
    });
}
