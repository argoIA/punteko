export type PassResult = {
  kind: "done" | "full" | "error";
  title: string;
  customer: string;
  detail: string;
  offer?: { label: string; href: string };
  canRetry?: boolean;
};

export function changedPassResult(customer: string): PassResult {
  return {
    kind: "error",
    title: "La tarjeta ha cambiado mientras tanto",
    customer,
    detail: "Vuelve a intentarlo",
    canRetry: true,
  };
}
