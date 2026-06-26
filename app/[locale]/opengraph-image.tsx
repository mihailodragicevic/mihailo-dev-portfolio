import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "MihailoDev — Mihailo Dragićević, Full Stack Web Developer";

export default function OpengraphImage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const tagline =
    locale === "sr"
      ? "Pravim sajtove koji povećavaju prodaju."
      : "I build websites that drive sales.";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#0a0a0a",
          color: "#f5f5f5",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#4F8EF7",
            marginBottom: 24,
          }}
        >
          MihailoDev
        </div>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>
          Mihailo Dragićević
        </div>
        <div
          style={{
            fontSize: 36,
            color: "#8a8a8e",
            marginTop: 28,
            fontStyle: "italic",
          }}
        >
          {tagline}
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            height: 8,
            backgroundColor: "#4F8EF7",
          }}
        />
      </div>
    ),
    size
  );
}
