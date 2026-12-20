import { getCloudflareEnv } from "@/lib/cloudflare";

export const ADMIN_SESSION_COOKIE = "admin_session";
export const ADMIN_SESSION_MAX_AGE = 60 * 60 * 8;

function toBase64Url(bytes: Uint8Array): string {
    let binary = "";
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value: string): Uint8Array {
    const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="));
    return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
    const buffer = new ArrayBuffer(bytes.length);
    new Uint8Array(buffer).set(bytes);
    return buffer;
}

async function getSigningKey(secret: string): Promise<CryptoKey> {
    if (new TextEncoder().encode(secret).length < 32) {
        throw new Error("ADMIN_SESSION_SECRET must be at least 32 bytes.");
    }
    return crypto.subtle.importKey(
        "raw",
        new TextEncoder().encode(secret),
        { name: "HMAC", hash: "SHA-256" },
        false,
        ["sign", "verify"]
    );
}

export async function createAdminSession(secret: string): Promise<string> {
    const expiresAt = Math.floor(Date.now() / 1000) + ADMIN_SESSION_MAX_AGE;
    const message = String(expiresAt);
    const signature = await crypto.subtle.sign(
        "HMAC",
        await getSigningKey(secret),
        new TextEncoder().encode(message)
    );
    return `${message}.${toBase64Url(new Uint8Array(signature))}`;
}

export async function verifyAdminSession(
    token: string | undefined,
    secret: string
): Promise<boolean> {
    if (!token) return false;
    const [expiresAt, signature, extra] = token.split(".");
    if (!expiresAt || !signature || extra !== undefined) return false;

    const expiry = Number(expiresAt);
    if (!Number.isSafeInteger(expiry) || expiry <= Math.floor(Date.now() / 1000)) {
        return false;
    }

    try {
        return await crypto.subtle.verify(
            "HMAC",
            await getSigningKey(secret),
            toArrayBuffer(fromBase64Url(signature)),
            new TextEncoder().encode(expiresAt)
        );
    } catch {
        return false;
    }
}

export function getAdminSessionToken(request: Request): string | undefined {
    const cookieHeader = request.headers.get("cookie");
    if (!cookieHeader) return undefined;

    const cookie = cookieHeader
        .split(";")
        .map((part) => part.trim())
        .find((part) => part.startsWith(`${ADMIN_SESSION_COOKIE}=`));

    if (!cookie) return undefined;
    try {
        return decodeURIComponent(cookie.slice(ADMIN_SESSION_COOKIE.length + 1));
    } catch {
        return undefined;
    }
}

export function getSessionCookie(token: string, secure: boolean): string {
    return `${ADMIN_SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; Max-Age=${ADMIN_SESSION_MAX_AGE}; HttpOnly; SameSite=Strict${secure ? "; Secure" : ""}`;
}

export function clearSessionCookie(secure: boolean): string {
    return `${ADMIN_SESSION_COOKIE}=; Path=/; Max-Age=0; HttpOnly; SameSite=Strict${secure ? "; Secure" : ""}`;
}

export async function isAdminRequest(request: Request): Promise<boolean> {
    const env = await getCloudflareEnv();
    return verifyAdminSession(getAdminSessionToken(request), env.ADMIN_SESSION_SECRET ?? "");
}

export async function authenticateAdmin(
    email: string,
    password: string
): Promise<boolean> {
    const env = await getCloudflareEnv();
    if (!env.ADMIN_EMAIL || !env.ADMIN_PASSWORD || !env.ADMIN_SESSION_SECRET) {
        throw new Error("Admin authentication secrets are not configured.");
    }

    const [emailDigest, configuredEmailDigest, passwordDigest, configuredPasswordDigest] =
        await Promise.all([
            crypto.subtle.digest("SHA-256", new TextEncoder().encode(email)),
            crypto.subtle.digest("SHA-256", new TextEncoder().encode(env.ADMIN_EMAIL)),
            crypto.subtle.digest("SHA-256", new TextEncoder().encode(password)),
            crypto.subtle.digest("SHA-256", new TextEncoder().encode(env.ADMIN_PASSWORD)),
        ]);

    const equalDigest = (left: ArrayBuffer, right: ArrayBuffer) => {
        const leftBytes = new Uint8Array(left);
        const rightBytes = new Uint8Array(right);
        let difference = 0;
        for (let index = 0; index < leftBytes.length; index += 1) {
            difference |= leftBytes[index] ^ rightBytes[index];
        }
        return difference === 0;
    };

    return equalDigest(emailDigest, configuredEmailDigest) &&
        equalDigest(passwordDigest, configuredPasswordDigest);
}
