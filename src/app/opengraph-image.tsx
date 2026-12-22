import { ImageResponse } from "next/og";

export const alt = "Brijesh Kumar — Full-Stack Product Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          backgroundColor: "#0B0B14",
          padding: "72px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle at 50% 42%, rgba(139, 92, 246, 0.34), rgba(99, 102, 241, 0.12) 38%, rgba(11, 11, 20, 0) 70%)",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "64px",
            height: "64px",
            borderRadius: "16px",
            border: "1.5px solid rgba(139, 92, 246, 0.5)",
            backgroundColor: "rgba(255, 255, 255, 0.04)",
            color: "#A78BFA",
            fontSize: "34px",
            fontWeight: 700,
          }}
        >
          B
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <div
            style={{
              fontSize: "76px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            Brijesh Kumar
          </div>
          <div
            style={{
              fontSize: "38px",
              fontWeight: 500,
              lineHeight: 1.2,
              color: "#A78BFA",
            }}
          >
            Full-Stack Product Engineer
          </div>
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            fontSize: "24px",
            color: "rgba(226, 232, 240, 0.65)",
            letterSpacing: "0.02em",
          }}
        >
          Next.js · TypeScript · PostgreSQL · Prisma
        </div>
      </div>
    ),
    size
  );
}
