import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon: the orange dot on the page colour. */
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        padding: 26,
        background: "#EEF2F5",
      }}
    >
      <div style={{ flex: 1, borderRadius: "50%", background: "#FF6229" }} />
    </div>,
    size
  );
}
