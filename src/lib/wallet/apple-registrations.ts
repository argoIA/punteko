import type { PassVersion } from "@/domain/apple-updates";
import { createAdminClient } from "@/lib/supabase/admin";

const UNIQUE_VIOLATION = "23505";

type Registration = {
  deviceId: string;
  passId: string;
};

export type RegisteredDevice = Registration & {
  pushToken: string;
};

export async function registerDevice(
  { deviceId, passId }: Registration,
  pushToken: string,
): Promise<{ isNew: boolean }> {
  const { error } = await registrations().insert({
    device_library_identifier: deviceId,
    pass_id: passId,
    push_token: pushToken,
  });

  if (!error) {
    return { isNew: true };
  }

  if (error.code !== UNIQUE_VIOLATION) {
    throw error;
  }

  await registrations()
    .update({ push_token: pushToken })
    .match({ device_library_identifier: deviceId, pass_id: passId })
    .throwOnError();
  return { isNew: false };
}

export async function unregisterDevice({ deviceId, passId }: Registration): Promise<void> {
  await registrations()
    .delete()
    .match({ device_library_identifier: deviceId, pass_id: passId })
    .throwOnError();
}

export async function findRegisteredDevices(passIds: string[]): Promise<RegisteredDevice[]> {
  const { data } = await registrations()
    .select("deviceId:device_library_identifier, passId:pass_id, pushToken:push_token")
    .in("pass_id", passIds)
    .overrideTypes<RegisteredDevice[], { merge: false }>()
    .throwOnError();

  return data;
}

export async function findRegisteredPasses(deviceId: string): Promise<PassVersion[]> {
  const { data } = await registrations()
    .select("pass!inner(id, updated_at)")
    .eq("device_library_identifier", deviceId)
    .overrideTypes<{ pass: { id: string; updated_at: string } }[], { merge: false }>()
    .throwOnError();

  return data.map(({ pass }) => ({ passId: pass.id, updatedAt: new Date(pass.updated_at) }));
}

function registrations() {
  return createAdminClient().from("apple_device_registration");
}
