import appleWalletBadge from "../../../../../../../components/icons/add-to-apple-wallet.svg";
import googleWalletBadge from "../../../../../../../components/icons/add-to-google-wallet.svg";
import { WalletLink } from "../WalletLink";

type WalletButtonsProps = {
  passId: string;
  onAdd: () => void;
};

export function WalletButtons({ passId, onAdd }: WalletButtonsProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <WalletLink
        href={`/api/wallet/apple/${passId}`}
        badge={appleWalletBadge}
        label="Añadir a Cartera de Apple"
        onClick={onAdd}
      />
      <WalletLink
        href={`/api/wallet/google/${passId}`}
        badge={googleWalletBadge}
        label="Añadir a Google Wallet"
        onClick={onAdd}
      />
    </div>
  );
}
