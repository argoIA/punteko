export type PassResult = {
  variant: "success" | "reward" | "danger";
  title: string;
  detail: string;
  stamps?: { count: number; required: number };
  offer?: { label: string; href: string };
  canRetry?: boolean;
};

export function changedPassResult(title: string): PassResult {
  return {
    variant: "danger",
    title,
    detail: "La tarjeta ha cambiado mientras tanto. Vuelve a intentarlo.",
    canRetry: true,
  };
}
