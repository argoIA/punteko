import Image from "next/image";

type BusinessLogoProps = {
  url: string;
  className: string;
};

export function BusinessLogo({ url, className }: BusinessLogoProps) {
  return (
    <Image
      src={url}
      alt=""
      width={36}
      height={36}
      className={`size-9 shrink-0 border border-surface-active bg-bg object-contain ${className}`}
    />
  );
}
