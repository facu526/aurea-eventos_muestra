import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#F3EEE5",
          background: "#080A09",
          fontSize: 36,
          fontWeight: 500,
          letterSpacing: "-0.06em",
        }}
      >
        A
      </div>
    ),
    size,
  );
}
