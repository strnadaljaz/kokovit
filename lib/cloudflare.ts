import { getCloudflareContext } from "@opennextjs/cloudflare";

export async function getCloudflareEnv() {
    return (await getCloudflareContext({ async: true })).env;
}
