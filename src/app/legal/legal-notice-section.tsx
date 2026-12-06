import { PolicySection } from "@/components/policy-section";
import { ContactLink } from "./contact-link";
import { HOLDER } from "./holder";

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
