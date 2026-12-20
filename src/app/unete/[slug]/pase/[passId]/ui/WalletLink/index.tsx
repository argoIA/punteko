import Image, { type StaticImageData } from "next/image";

type WalletLinkProps = {
  href: string;
  badge: StaticImageData;
  label: string;
  onClick: () => void;
};

export function WalletLink({ href, badge, label, onClick }: WalletLinkProps) {
  return (
    <a href={href} onClick={onClick}>
      <Image src={badge} alt={label} loading="eager" className="h-13 w-auto" />
    </a>
  );
}
