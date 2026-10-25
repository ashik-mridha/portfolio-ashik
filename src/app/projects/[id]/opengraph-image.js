import { ImageResponse } from "next/og";
import { getProject, projects } from "@/data/projects";
import { site } from "@/lib/site";
import { getAvatarDataUri } from "@/lib/avatar";

export const alt = "Project preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export default async function Image({ params }) {
  const { id } = await params;
  const project = getProject(id);
  const avatar = await getAvatarDataUri();
  const accent = project?.accent ?? "#6366f1";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: `linear-gradient(135deg, #060814 0%, #11163a 60%, ${accent}55 100%)`,
          color: "#eceefb",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#a5b4fc", letterSpacing: 4, textTransform: "uppercase" }}>
          Project
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 88, fontWeight: 800, lineHeight: 1.05 }}>{project?.title ?? "Project"}</div>
          <div style={{ display: "flex", fontSize: 34, color: "#b0b6d6", marginTop: 20 }}>{project?.subtitle}</div>
          <div style={{ display: "flex", gap: 12, marginTop: 32 }}>
            {(project?.tags ?? []).slice(0, 4).map((t) => (
              <div key={t} style={{ display: "flex", padding: "8px 18px", borderRadius: 999, border: "2px solid #ffffff33", fontSize: 24 }}>
                {t}
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 30, fontWeight: 700 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={avatar}
            width={72}
            height={72}
            alt=""
            style={{ width: 72, height: 72, borderRadius: 36, objectFit: "cover", objectPosition: "50% 20%", border: "3px solid #8b5cf6" }}
          />
          <div style={{ display: "flex" }}>{site.name} · {site.roles[0]}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
