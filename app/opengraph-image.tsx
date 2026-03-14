import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Tanvi Sharma — Product Designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #18181b 0%, #27272a 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
          padding: "60px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "24px",
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              color: "#fafafa",
              letterSpacing: "-0.02em",
            }}
          >
            Tanvi Sharma
          </div>
          <div
            style={{
              fontSize: 32,
              color: "#a1a1aa",
              fontWeight: 500,
            }}
          >
            Product Designer
          </div>
          <div
            style={{
              display: "flex",
              gap: "12px",
              marginTop: "16px",
            }}
          >
            {["#f97066", "#a78bfa", "#5eead4", "#fbbf24", "#fb7185"].map(
              (color) => (
                <div
                  key={color}
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    backgroundColor: color,
                  }}
                />
              )
            )}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
