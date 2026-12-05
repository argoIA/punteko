import Image, { type StaticImageData } from "next/image";

type WalletLinkProps = {
  href: string;
  badge: StaticImageData;
  label: string;
  onClick: () => void;
};

export function WalletLink({ href, badge, label, onClick }: WalletLinkProps) {
  return (
    <a href={href} onClick={onClick} className="w-44">
      <Image src={badge} alt={label} loading="eager" className="h-auto w-full" />
    </a>
  );
}
