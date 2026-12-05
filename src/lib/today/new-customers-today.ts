import { startOfTodayInMadrid } from "@/domain/today";
import { createOwnerClient } from "@/lib/supabase/server";

export type NewCustomer = {
  id: string;
  name: string;
  joinedAt: Date;
};

export async function listNewCustomersToday(): Promise<NewCustomer[]> {
  const supabase = await createOwnerClient();
  const { data } = await supabase
    .from("customer")
    .select("id, name, created_at")
    .gte("created_at", startOfTodayInMadrid(new Date()).toISOString())
    .order("created_at", { ascending: false })
    .returns<{ id: string; name: string; created_at: string }[]>()
    .throwOnError();

  return data.map((customer) => ({ id: customer.id, name: customer.name, joinedAt: new Date(customer.created_at) }));
}
