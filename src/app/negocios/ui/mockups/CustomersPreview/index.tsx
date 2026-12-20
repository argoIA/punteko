const CUSTOMERS = [
  { name: "Lucía Ferrer", visits: 12, share: "100%", tag: "loyal" },
  { name: "Diego Romero", visits: 9, share: "75%", tag: "loyal" },
  { name: "Ana Pérez", visits: 4, share: "33%", tag: null },
  { name: "Mateo Silva", visits: 1, share: "8%", tag: "away" },
] as const;

const TAGS = {
  loyal: { label: "Fiel", className: "bg-success-bg text-success-text" },
  away: { label: "Sin venir 30 días", className: "bg-danger-bg text-danger-text" },
};

export function CustomersPreview() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-1 rounded-2xl bg-bg p-4 lg:w-[420px] lg:p-6 lg:[zoom:1.1]">
      <div className="flex items-center gap-2 pb-2">
        <p className="flex-1 text-sm leading-5 font-semibold text-text">Tus mejores clientes</p>
        <p className="w-18 shrink-0 text-right text-xs text-text-muted">Visitas/mes</p>
      </div>
      {CUSTOMERS.map((customer) => (
        <div key={customer.name} className="flex flex-col gap-1.5 border-t border-surface py-2">
          <div className="flex items-center gap-2">
            <p className="flex-1 text-sm leading-5 font-medium text-text">{customer.name}</p>
            <span className="flex w-29 shrink-0 justify-end">
              {customer.tag && (
                <span className={`flex h-5.5 items-center rounded-full px-2 text-xs font-medium whitespace-nowrap ${TAGS[customer.tag].className}`}>
                  {TAGS[customer.tag].label}
                </span>
              )}
            </span>
            <span className="w-6 shrink-0 text-right font-mono text-[13px] leading-5 text-text-muted">{customer.visits}</span>
          </div>
          <span className="flex h-1 rounded-full bg-stamp-empty">
            <span className="h-1 rounded-full bg-primary" style={{ width: customer.share }} />
          </span>
        </div>
      ))}
    </div>
  );
}
