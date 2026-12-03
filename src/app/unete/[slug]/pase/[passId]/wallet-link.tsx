import Image, { type StaticImageData } from "next/image";

type WalletLinkProps = {
  href: string;
  badge: StaticImageData;
  label: string;
};

export function WalletLink({ href, badge, label }: WalletLinkProps) {
  return (
    <a href={href} className="w-44">
      <Image src={badge} alt={label} loading="eager" className="h-auto w-full" />
    </a>
  );
}
