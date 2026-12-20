import { HOLDER } from "../../lib/holder";

export function ContactLink() {
  return (
    <a href={`mailto:${HOLDER.email}`} className="underline">
      {HOLDER.email}
    </a>
  );
}
