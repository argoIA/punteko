import Link from "next/link";
import { Header } from "@/components/header";
import { logOut } from "../actions";
import { PanelTabs } from "./panel-tabs";

export default function TabsLayout({ children }: LayoutProps<"/panel">) {
  return (
    <>
      <Header>
        <div className="flex items-center gap-5">
          <form action={logOut}>
            <button type="submit" className="h-11 text-sm font-medium underline">
              Salir
            </button>
          </form>
          <Link
            href="/panel/escanear"
            className="flex h-11 items-center rounded-md bg-neutral-900 px-5 text-sm font-semibold text-white"
          >
            Escanear
          </Link>
        </div>
      </Header>
      <PanelTabs />
      {children}
    </>
  );
}
