import { getCloudflareEnv } from "@/lib/cloudflare";
import {
    authenticateAdmin,
    createAdminSession,
    getSessionCookie,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return Response.json({ error: "Invalid request." }, { status: 400 });
    }

    if (
        typeof body !== "object" ||
        body === null ||
        !("email" in body) ||
        !("password" in body) ||
        typeof body.email !== "string" ||
        typeof body.password !== "string"
    ) {
        return Response.json({ error: "Invalid request." }, { status: 400 });
    }

    try {
        if (!(await authenticateAdmin(body.email, body.password))) {
            return Response.json({ error: "Invalid credentials." }, { status: 401 });
        }

        const env = await getCloudflareEnv();
        const token = await createAdminSession(env.ADMIN_SESSION_SECRET ?? "");
        return Response.json(
            { authenticated: true },
            {
                headers: {
                    "Set-Cookie": getSessionCookie(
                        token,
                        new URL(request.url).protocol === "https:"
                    ),
                },
            }
        );
    } catch (error) {
        console.error("Could not authenticate admin:", error);
        return Response.json(
            { error: "Admin authentication is unavailable." },
            { status: 503 }
        );
    }
}
