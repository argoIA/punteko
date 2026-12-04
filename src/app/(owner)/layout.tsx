import type { Metadata } from "next";

export const metadata: Metadata = {
  manifest: "/punteko.webmanifest",
  appleWebApp: { title: "Punteko" },
  icons: { apple: "/punteko-192.png" },
};

export default function OwnerLayout({ children }: LayoutProps<"/">) {
  return <div className="flex flex-1 flex-col bg-canvas">{children}</div>;
}
