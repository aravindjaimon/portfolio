import { Mark } from "@/components/mark";
import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        background: "transparent",
      }}
    >
      <Mark size={32} color="#254fff" />
    </div>,
    size
  );
}
