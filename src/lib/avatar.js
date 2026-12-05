import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Profile photo as a data URI, for use inside ImageResponse (OG images). */
export async function getAvatarDataUri() {
  const buf = await readFile(join(process.cwd(), "src", "assets", "profile", "ashik.png"));
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}
