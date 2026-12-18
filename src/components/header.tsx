import type { ReactNode } from "react";
import { LogoLink } from "./logo-link";

type HeaderProps = {
  homeHref?: "/" | "/dashboard";
  children?: ReactNode;
};

export function Header({ homeHref = "/dashboard", children }: HeaderProps) {
  return (
    <header className="flex h-16 items-center justify-between px-5">
      <LogoLink href={homeHref} />
      {children}
    </header>
  );
}
