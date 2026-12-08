import { cookies } from "next/headers";

const COOKIE_NAME = "punteko_login_code";
const COOKIE_MAX_AGE_SECONDS = 10 * 60;

export type LoginCode = {
  email: string;
  sentAt: Date;
};

export async function saveLoginCode(email: string, sentAt: Date): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, JSON.stringify({ email, sentAt: sentAt.toISOString() }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/entrar",
    maxAge: COOKIE_MAX_AGE_SECONDS,
  });
}

export async function readLoginCode(): Promise<LoginCode | null> {
  const cookieStore = await cookies();
  const value = cookieStore.get(COOKIE_NAME)?.value;
  if (!value) {
    return null;
  }
  try {
    const { email, sentAt } = JSON.parse(value);
    const sentAtDate = new Date(sentAt);
    if (typeof email !== "string" || Number.isNaN(sentAtDate.getTime())) {
      return null;
    }
    return { email, sentAt: sentAtDate };
  } catch {
    return null;
  }
}

export async function clearLoginCode(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete({ name: COOKIE_NAME, path: "/entrar" });
}
