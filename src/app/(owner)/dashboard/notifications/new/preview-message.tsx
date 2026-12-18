type PreviewMessageProps = {
  children: string;
};

export function PreviewMessage({ children }: PreviewMessageProps) {
  return children ? (
    <p className="wrap-anywhere text-text text-balance">{children}</p>
  ) : (
    <p className="text-text-placeholder">Tu mensaje aparecerá aquí</p>
  );
}
