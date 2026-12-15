import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  manifest: "/punteko.webmanifest",
  appleWebApp: { title: "Punteko" },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#fcfcfc",
  viewportFit: "cover",
};

export default function OwnerLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex flex-1 flex-col bg-canvas pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)]">
      {children}
    </div>
  );
}
