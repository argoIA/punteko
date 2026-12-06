import { HOLDER } from "./holder";

export function ContactLink() {
  return (
    <a href={`mailto:${HOLDER.email}`} className="underline">
      {HOLDER.email}
    </a>
  );
}
