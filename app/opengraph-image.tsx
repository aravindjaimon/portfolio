import { Mark } from "@/components/mark";
import { ImageResponse } from "next/og";
import { personalInfo } from "@/lib/data";
import { geistFonts } from "./fonts/geist";

export const alt = "Aravind Jaimon, Senior Software Engineer at RaftLabs.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share card: the opening of the home page. */
export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 64,
        background: "#ffffff",
        color: "#101524",
        fontFamily: "Geist",
        fontWeight: 600,
        position: "relative",
      }}
    >
      <Mark size={122} color="#254fff" />
      <div style={{ display: "flex", fontSize: 34 }}>Kerala, India</div>
      <div
        style={{
          display: "flex",
          width: 1000,
          fontSize: 116,
          lineHeight: 0.98,
          letterSpacing: -5,
        }}
      >
        {personalInfo.name}
      </div>
      <div style={{ display: "flex", fontSize: 34 }}>
        {`${personalInfo.title} & Tech Lead`}
      </div>
    </div>,
    { ...size, fonts: await geistFonts() }
  );
}
