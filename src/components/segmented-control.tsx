type SegmentedControlProps<Option extends string> = {
  label: string;
  options: readonly Option[];
  selected: Option;
  onSelect: (option: Option) => void;
};

export function SegmentedControl<Option extends string>({
  label,
  options,
  selected,
  onSelect,
}: SegmentedControlProps<Option>) {
  return (
    <div role="group" aria-label={label} className="flex w-fit gap-1 rounded-control bg-surface p-1">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === selected}
          onClick={() => onSelect(option)}
          className="flex h-9 cursor-pointer items-center rounded-field px-4 text-sm font-medium text-text-muted transition-colors hover:text-text active:bg-surface-active aria-pressed:bg-bg aria-pressed:text-text aria-pressed:shadow-[0_1px_2px_rgb(0_0_0/10%)] motion-reduce:transition-none"
        >
          {option}
        </button>
      ))}
    </div>
  );
}
