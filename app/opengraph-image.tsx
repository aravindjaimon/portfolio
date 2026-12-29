import { ImageResponse } from "next/og";
import { personalInfo } from "@/lib/data";
import { archivoFonts } from "./fonts/archivo";

export const alt =
  "Aravind Jaimon, lead software engineer. I was engineer number one.";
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
        background: "#EEF2F5",
        color: "#10151B",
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
          background: "#FF6229",
        }}
      />
      <div style={{ display: "flex", fontSize: 34 }}>Aravind Jaimon</div>
      <div
        style={{
          display: "flex",
          width: 1000,
          fontSize: 116,
          lineHeight: 0.98,
          letterSpacing: -5,
        }}
      >
        {personalInfo.headline}
      </div>
      <div style={{ display: "flex", fontSize: 34 }}>
        {`${personalInfo.title}, RaftLabs`}
      </div>
    </div>,
    { ...size, fonts: await archivoFonts() }
  );
}
