import { ImageResponse } from "next/og";
import { site } from "@/lib/site";
import { getAvatarDataUri } from "@/lib/avatar";

export const alt = `${site.name} - ${site.roles[0]}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const avatar = await getAvatarDataUri();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #060814 0%, #141a47 55%, #4f46e5 140%)",
          color: "#eceefb",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={avatar}
            width={120}
            height={120}
            alt=""
            style={{ width: 120, height: 120, borderRadius: 60, objectFit: "cover", objectPosition: "50% 20%", border: "4px solid #8b5cf6" }}
          />
          <div style={{ display: "flex", fontSize: 30, color: "#a5b4fc", letterSpacing: 6, textTransform: "uppercase" }}>Portfolio</div>
        </div>
        <div style={{ display: "flex", fontSize: 108, fontWeight: 800, marginTop: 40, lineHeight: 1.05 }}>{site.name}</div>
        <div style={{ display: "flex", fontSize: 48, color: "#67e8f9", marginTop: 16 }}>{site.roles[0]}</div>
        <div style={{ display: "flex", fontSize: 30, color: "#b0b6d6", marginTop: 28 }}>React · Next.js · Node.js · Express · MongoDB</div>
      </div>
    ),
    { ...size },
  );
}
