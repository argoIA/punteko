const CORNERS = [
  "top-0 left-0 rounded-tl-2xl border-t-4 border-l-4",
  "top-0 right-0 rounded-tr-2xl border-t-4 border-r-4",
  "bottom-0 left-0 rounded-bl-2xl border-b-4 border-l-4",
  "right-0 bottom-0 rounded-br-2xl border-r-4 border-b-4",
];

export function ScanFrame() {
  return (
    <div aria-hidden="true" className="relative size-70">
      {CORNERS.map((corner) => (
        <span key={corner} className={`absolute size-11 border-white ${corner}`} />
      ))}
    </div>
  );
}
