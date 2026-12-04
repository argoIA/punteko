import type { ReactNode } from "react";
import { Logo } from "./logo";

type HeaderProps = {
  children?: ReactNode;
};

export function Header({ children }: HeaderProps) {
  return (
    <header className="flex h-16 items-center justify-between px-5">
      <Logo />
      {children}
    </header>
  );
}
