import { getCloudflareEnv } from "@/lib/cloudflare";
import {
    getAdminSessionToken,
    verifyAdminSession,
} from "@/lib/admin-auth";

export async function GET(request: Request) {
    try {
        const env = await getCloudflareEnv();
        const authenticated = await verifyAdminSession(
            getAdminSessionToken(request),
            env.ADMIN_SESSION_SECRET ?? ""
        );
        return Response.json({ authenticated });
    } catch (error) {
        console.error("Could not check admin session:", error);
        return Response.json(
            { error: "Admin authentication is unavailable." },
            { status: 503 }
        );
    }
}
