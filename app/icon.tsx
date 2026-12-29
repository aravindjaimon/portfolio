import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Favicon: the orange dot. */
export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        padding: 1,
        background: "transparent",
      }}
    >
      <div style={{ flex: 1, borderRadius: "50%", background: "#FF6229" }} />
    </div>,
    size
  );
}
