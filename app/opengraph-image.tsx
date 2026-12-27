import { ImageResponse } from "next/og";
export const alt = "Shivanshu Tiwari · Python / Gen AI Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: "radial-gradient(circle at 92% 48%,#0a484a,#070b12 56%)",
        color: "white",
        padding: 80,
      }}
    >
      <svg
        width="530"
        height="580"
        viewBox="-270 -290 540 580"
        style={{ position: "absolute", right: -38, top: 20 }}
      >
        {Array.from({ length: 54 }, (_, i) => (
          <ellipse
            key={i}
            rx="135"
            ry="242"
            fill="none"
            transform={"rotate(" + i * 2.5 + ")"}
            stroke={i % 4 ? "#41cfbb" : "#4b97ff"}
            strokeWidth="1.5"
          />
        ))}
      </svg>
      <div style={{ fontSize: 38, color: "#57efcf" }}>ST / Portfolio</div>
      <div style={{ fontSize: 82, letterSpacing: -4, marginTop: 30 }}>
        Shivanshu Tiwari
      </div>
      <div style={{ fontSize: 39, color: "#57efcf" }}>
        Python / Gen AI Developer
      </div>
    </div>,
    size,
  );
}
