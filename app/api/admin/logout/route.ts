import { clearSessionCookie } from "@/lib/admin-auth";

export async function POST(request: Request) {
    return new Response(null, {
        status: 204,
        headers: {
            "Set-Cookie": clearSessionCookie(
                new URL(request.url).protocol === "https:"
            ),
        },
    });
}
