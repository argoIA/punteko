import Link from "next/link";
import { Logo } from "../Logo";

type LogoLinkProps = {
  href: "/" | "/dashboard" | "/negocios";
};

export function LogoLink({ href }: LogoLinkProps) {
  return (
    <Link href={href} className="-my-2.5 py-2.5">
      <Logo />
    </Link>
  );
}
