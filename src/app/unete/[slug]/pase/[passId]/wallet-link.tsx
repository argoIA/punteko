type WalletLinkProps = {
  href: string;
  children: string;
};

export function WalletLink({ href, children }: WalletLinkProps) {
  return (
    <a
      href={href}
      className="flex h-12 items-center justify-center rounded-full bg-black px-6 text-base font-semibold text-white"
    >
      {children}
    </a>
  );
}
