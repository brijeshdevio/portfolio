import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          borderRadius: "42px",
          backgroundColor: "#0B0B14",
          border: "4px solid rgba(139, 92, 246, 0.55)",
          backgroundImage:
            "radial-gradient(circle at 50% 38%, rgba(139, 92, 246, 0.34), rgba(99, 102, 241, 0.12) 55%, rgba(11, 11, 20, 0) 100%)",
        }}
      >
        <div
          style={{
            color: "#A78BFA",
            fontSize: "108px",
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          B
        </div>
        <div
          style={{
            position: "absolute",
            right: "34px",
            bottom: "36px",
            width: "18px",
            height: "18px",
            borderRadius: "9999px",
            backgroundColor: "#67E8F9",
          }}
        />
      </div>
    ),
    size
  );
}
