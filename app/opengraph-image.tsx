import { ImageResponse } from "next/og";
import { personalInfo } from "@/lib/data";
import { archivoFonts } from "./fonts/archivo";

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
        background: "#faf9f3",
        color: "#18392f",
        fontFamily: "Archivo Black",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 35,
          right: -90,
          width: 560,
          height: 560,
          borderRadius: "50%",
          background: "#ff995e",
        }}
      />
      <div style={{ display: "flex", fontSize: 34 }}>
        Full-stack TypeScript · Kerala, India
      </div>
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
        {`${personalInfo.title}, RaftLabs`}
      </div>
    </div>,
    { ...size, fonts: await archivoFonts() }
  );
}
