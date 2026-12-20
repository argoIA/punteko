import { PolicySection } from "@/components/PolicySection";
import { ContactLink } from "../ContactLink";
import { HOLDER } from "../../lib/holder";

export function LegalNoticeSection() {
  return (
    <PolicySection title="Aviso legal">
      <p>
        Punteko ofrece tarjetas de sellos en Apple Wallet y Google Wallet para cafeterías y
        restaurantes. El titular de esta web es:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>Nombre: {HOLDER.name}</li>
        <li>NIE: {HOLDER.taxId}</li>
        <li>Dirección: {HOLDER.address}</li>
        <li>
          Email: <ContactLink />
        </li>
      </ul>
    </PolicySection>
  );
}
