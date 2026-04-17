"use client";

type AdSlotProps = {
  size: "728x90" | "300x250" | "320x50";
  className?: string;
};

const sizeMap = {
  "728x90": { width: 728, height: 90, label: "Leaderboard Ad (728×90)" },
  "300x250": { width: 300, height: 250, label: "Rectangle Ad (300×250)" },
  "320x50": { width: 320, height: 50, label: "Mobile Banner Ad (320×50)" },
};

const isProd = process.env.NODE_ENV === "production";

export default function AdSlot({ size, className = "" }: AdSlotProps) {
  const { width, height, label } = sizeMap[size];

  if (isProd) {
    return (
      <div className={`flex justify-center ${className}`}>
        <ins
          className="adsbygoogle"
          style={{ display: "block", width, height }}
          data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
          data-ad-slot="XXXXXXXXXX"
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex items-center justify-center rounded-lg ${className}`}
      style={{
        width: "100%",
        maxWidth: width,
        height,
        margin: "0 auto",
        border: "2px dashed rgba(255,255,255,0.12)",
        background: "rgba(255,255,255,0.02)",
        color: "#475569",
        fontSize: 12,
      }}
    >
      {label}
    </div>
  );
}
