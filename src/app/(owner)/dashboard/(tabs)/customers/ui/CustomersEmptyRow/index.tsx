import { createOwnerClient } from "@/lib/supabase/server";
import { customerColumns } from "../../lib/customer-columns";

export async function CustomersEmptyRow() {
  const supabase = await createOwnerClient();
  const { data: business } = await supabase
    .from("business")
    .select("slug")
    .limit(1)
    .single<{ slug: string }>()
    .throwOnError();

  return (
    <tr>
      <td colSpan={customerColumns.length} className="px-6 py-8 text-center">
        <p className="font-medium text-text">Aún no tienes clientes</p>
        <p className="text-text-muted">
          Comparte el QR de <span className="font-mono">/unete/{business.slug}</span>
        </p>
      </td>
    </tr>
  );
}
