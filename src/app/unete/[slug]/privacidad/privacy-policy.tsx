import { PolicySection } from "@/components/policy-section";

type PrivacyPolicyProps = {
  businessName: string;
  legalName: string;
  legalAddress: string;
  contactEmail: string;
};

export function PrivacyPolicy({
  businessName,
  legalName,
  legalAddress,
  contactEmail,
}: PrivacyPolicyProps) {
  const contactLink = (
    <a href={`mailto:${contactEmail}`} className="underline">
      {contactEmail}
    </a>
  );

  return (
    <article className="flex flex-col gap-10 text-base leading-7 tracking-normal text-neutral-700">
      <header className="flex flex-col">
        <h1 className="mb-4 text-3xl font-semibold text-neutral-900">Política de privacidad</h1>
        <p className="text-sm leading-6 tracking-normal">Tarjeta de sellos de {businessName}</p>
        <p className="text-sm leading-6 tracking-normal">Última actualización: 3 de diciembre de 2026</p>
      </header>

      <PolicySection title="Quién es responsable de tus datos">
        <p>
          {legalName} ({businessName}), con dirección en {legalAddress}. Punteko gestiona la tarjeta
          por encargo suyo. Para cualquier duda sobre tus datos, escribe a {contactLink}.
        </p>
      </PolicySection>

      <PolicySection title="Qué datos usamos">
        <p>
          Tu nombre, apellidos y email, la fecha de tus consentimientos y los sellos y premios de tu
          tarjeta. Sin tu nombre, apellidos y email no podemos crearla.
        </p>
      </PolicySection>

      <PolicySection title="Para qué los usamos">
        <ul className="list-disc space-y-2 pl-5">
          <li>Para gestionar tu tarjeta de sellos, con tu consentimiento.</li>
          <li>
            Para enviarte promociones de {businessName}, solo si marcas esa casilla. No es necesario
            para tener la tarjeta.
          </li>
        </ul>
        <p>
          Puedes retirar cualquiera de los dos consentimientos cuando quieras. Esto no afecta a lo que
          se haya hecho antes con tus datos. Si retiras el de la tarjeta, la borraremos.
        </p>
      </PolicySection>

      <PolicySection title="Quién más los recibe">
        <p>
          No vendemos tus datos. Los tratan los proveedores que hacen funcionar el servicio: Supabase
          (base de datos), Vercel (alojamiento web) y Resend (emails). Si añades la tarjeta a Apple
          Wallet o Google Wallet, también la reciben Apple o Google.
        </p>
        <p>
          Algunos pueden tratar datos fuera del Espacio Económico Europeo. En ese caso se aplican las
          garantías que exige el RGPD, como las cláusulas contractuales tipo de la Comisión Europea o
          el Marco de Privacidad de Datos UE-EE. UU.
        </p>
      </PolicySection>

      <PolicySection title="Cuánto tiempo los guardamos">
        <p>Hasta que pidas que los borremos o {businessName} deje de usar Punteko.</p>
      </PolicySection>

      <PolicySection title="Tus derechos">
        <p>
          Puedes pedir el acceso, la rectificación, la supresión, la limitación o la portabilidad de
          tus datos, u oponerte a su uso, escribiendo a {contactLink}. Si crees que no los hemos tratado
          bien, puedes reclamar ante la{" "}
          <a href="https://www.aepd.es" className="underline">
            Agencia Española de Protección de Datos
          </a>
          .
        </p>
      </PolicySection>
    </article>
  );
}
