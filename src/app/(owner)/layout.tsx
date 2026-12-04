export default function OwnerLayout({ children }: LayoutProps<"/">) {
  return <div className="flex flex-1 flex-col bg-canvas">{children}</div>;
}
