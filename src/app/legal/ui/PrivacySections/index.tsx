import { PolicySection } from "@/components/PolicySection";
import { ContactLink } from "../ContactLink";
import { HOLDER } from "../../lib/holder";

export function PrivacySections() {
  return (
    <>
      <PolicySection title="Quién es responsable de tus datos">
        <p>
          {HOLDER.name}, titular de Punteko, es responsable de los datos de los negocios que usan
          Punteko y de quien escribe a <ContactLink />.
        </p>
      </PolicySection>

      <PolicySection title="Qué datos usamos">
        <p>
          El email del dueño del negocio, los datos de su negocio y lo que nos envíes por email.
        </p>
      </PolicySection>

      <PolicySection title="Para qué los usamos">
        <ul className="list-disc space-y-2 pl-5">
          <li>Para darte acceso al panel y prestar el servicio que has contratado.</li>
          <li>Para responderte si nos escribes, por nuestro interés legítimo en atenderte.</li>
        </ul>
        <p>No te enviamos publicidad.</p>
      </PolicySection>

      <PolicySection title="Quién más los recibe">
        <p>
          No vendemos tus datos. Los tratan los proveedores que hacen funcionar el servicio: Supabase
          (base de datos y acceso), Vercel (alojamiento web) y Resend (emails).
        </p>
        <p>
          Algunos pueden tratar datos fuera del Espacio Económico Europeo. En ese caso se aplican las
          garantías que exige el RGPD, como las cláusulas contractuales tipo de la Comisión Europea o
          el Marco de Privacidad de Datos UE-EE. UU.
        </p>
      </PolicySection>

      <PolicySection title="Cuánto tiempo los guardamos">
        <p>
          Mientras tu negocio use Punteko. Los emails que nos envíes, el tiempo necesario para
          responderte.
        </p>
      </PolicySection>

      <PolicySection title="Cookies">
        <p>
          Solo usamos las cookies técnicas necesarias para mantener tu sesión al entrar en el panel.
          No usamos cookies analíticas ni de publicidad, por eso no te pedimos consentimiento.
        </p>
      </PolicySection>

      <PolicySection title="Si tienes una tarjeta de sellos">
        <p>
          Tus datos los gestiona el negocio de la tarjeta. Su política de privacidad está en el reverso
          de la tarjeta y en su página de registro.
        </p>
      </PolicySection>

      <PolicySection title="Tus derechos">
        <p>
          Puedes pedir el acceso, la rectificación, la supresión, la limitación o la portabilidad de
          tus datos, u oponerte a su uso, escribiendo a <ContactLink />. Si crees que no los hemos
          tratado bien, puedes reclamar ante la{" "}
          <a href="https://www.aepd.es" className="underline">
            Agencia Española de Protección de Datos
          </a>
          .
        </p>
      </PolicySection>
    </>
  );
}
