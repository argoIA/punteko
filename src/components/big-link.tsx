import Link from "next/link";
import { bigButtonClass, type BigButtonVariant } from "./big-button-class";

type BigLinkProps = {
  href: string;
  variant: BigButtonVariant;
  label: string;
};

export function BigLink({ href, variant, label }: BigLinkProps) {
  return (
    <Link href={href} className={bigButtonClass(variant)}>
      {label}
    </Link>
  );
}
