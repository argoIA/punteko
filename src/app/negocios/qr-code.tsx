import encodeQR from "qr";

type QrCodeProps = {
  value: string;
  color: string;
  className: string;
};

export function QrCode({ value, color, className }: QrCodeProps) {
  const modules = encodeQR(value, "raw", { border: 1 });
  const path = modules
    .flatMap((row, y) => row.map((isDark, x) => (isDark ? `M${x} ${y}h1v1h-1z` : "")))
    .join("");

  return (
    <svg viewBox={`0 0 ${modules.length} ${modules.length}`} shapeRendering="crispEdges" aria-hidden="true" className={className}>
      <rect width={modules.length} height={modules.length} fill="#FFFFFF" />
      <path d={path} fill={color} />
    </svg>
  );
}
