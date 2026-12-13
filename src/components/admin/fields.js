'use client';

export const inputClass =
  'w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm text-[#2f313d] shadow-sm outline-none transition placeholder:text-[#2f313d]/35 focus:border-[#3d3f4d] focus:ring-2 focus:ring-[#3d3f4d]/15';

export const textareaClass = `${inputClass} min-h-24 resize-y leading-relaxed`;

export function Field({ label, hint, children, className = '' }) {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`}>
      {label ? (
        <span className="text-xs font-semibold uppercase tracking-wide text-[#2f313d]/70">
          {label}
        </span>
      ) : null}
      {children}
      {hint ? <span className="text-xs leading-snug text-[#2f313d]/50">{hint}</span> : null}
    </label>
  );
}

export function TextInput({ value, onChange, ...props }) {
  const controlled = value !== undefined && typeof onChange === 'function';

  return (
    <input
      {...props}
      {...(controlled
        ? { value, onChange: (event) => onChange(event.target.value) }
        : {})}
      className={inputClass}
    />
  );
}

export function TextArea({ value, onChange, rows = 6, ...props }) {
  const controlled = value !== undefined && typeof onChange === 'function';

  return (
    <textarea
      {...props}
      rows={rows}
      {...(controlled
        ? { value, onChange: (event) => onChange(event.target.value) }
        : {})}
      className={textareaClass}
    />
  );
}

export function ColorInput({ value, onChange, ...props }) {
  return (
    <span className="flex items-center gap-2">
      <input
        type="color"
        value={/^#[0-9a-f]{6}$/i.test(value ?? '') ? value : '#3a3c4b'}
        onChange={(event) => onChange(event.target.value)}
        className="h-9 w-12 cursor-pointer rounded-md border border-black/10 bg-white p-1"
      />
      <input
        {...props}
        value={value ?? ''}
        onChange={(event) => onChange(event.target.value)}
        className={`${inputClass} max-w-40 font-mono uppercase`}
      />
    </span>
  );
}

export function SelectInput({ value, onChange, options, ...props }) {
  return (
    <select
      {...props}
      value={value ?? ''}
      onChange={(event) => onChange(event.target.value)}
      className={inputClass}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

export function NumberInput({ value, onChange, ...props }) {
  return (
    <input
      {...props}
      type="number"
      value={Number.isFinite(value) ? value : 0}
      onChange={(event) => {
        const next = Number(event.target.value);
        onChange(Number.isFinite(next) ? next : 0);
      }}
      className={inputClass}
    />
  );
}

export function Checkbox({ checked, onChange, label }) {
  return (
    <span className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-black/10 bg-white px-3 py-2.5 shadow-sm">
      <input
        type="checkbox"
        checked={Boolean(checked)}
        onChange={(event) => onChange(event.target.checked)}
        className="h-4 w-4 accent-[#3d3f4d]"
      />
      <span className="text-sm text-[#2f313d]">{label}</span>
    </span>
  );
}
