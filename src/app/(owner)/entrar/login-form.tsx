"use client";

import { useState } from "react";
import { CodeForm } from "./code-form";
import { EmailForm } from "./email-form";

export function LoginForm() {
  const [email, setEmail] = useState<string | null>(null);

  if (email === null) {
    return <EmailForm onCodeSent={setEmail} />;
  }

  return <CodeForm email={email} onChangeEmail={() => setEmail(null)} />;
}
