import { ImageResponse } from "next/og";
import { profile } from "@/data";

export const alt = `${profile.name} — ${profile.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const firstName = profile.name.split(" ")[0] ?? profile.name;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#D44316",
        color: "#FFFFFF",
        padding: "72px",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "12px",
          left: "48px",
          fontSize: "240px",
          fontWeight: 800,
          letterSpacing: "-0.05em",
          color: "rgba(255,255,255,0.14)",
          display: "flex",
        }}
      >
        {firstName.toUpperCase()}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
        }}
      >
        <div
          style={{
            fontSize: "26px",
            fontWeight: 700,
            color: "#FFFFFF",
            display: "flex",
          }}
        >
          {`${profile.name} (${profile.monogram})`}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: "20px",
            color: "rgba(255,255,255,0.92)",
          }}
        >
          <span>{profile.location}</span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ fontSize: "22px", color: "rgba(255,255,255,0.88)" }}>©2026</div>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: "-0.04em",
              color: "#FFFFFF",
            }}
          >
            {profile.name.toUpperCase()}
          </div>
          <div
            style={{
              fontSize: "28px",
              fontWeight: 500,
              color: "rgba(255,255,255,0.92)",
            }}
          >
            {profile.role}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            backgroundColor: "#0A0A0A",
            color: "#FFFFFF",
            padding: "16px 24px",
            borderRadius: "10px",
            fontSize: "20px",
            fontWeight: 600,
          }}
        >
          <span>{profile.github.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
    </div>,
    {
      ...size,
    },
  );
}
