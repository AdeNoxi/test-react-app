import { useId } from "react";

export default function Checkbox({ checked, onChange, label, className = "", }) {
  const id = useId();

  return (
    <label
      htmlFor={id}
      className={`flex items-center gap-3 cursor-pointer select-none ${className}`}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />

      <span
        className="
          w-5
          h-5
          rounded-md
          bg-(--bg-secondary)

          transition-all
          duration-200

          peer-checked:bg-(--accent)
          peer-checked:border-(--accent)

          inline-flex
          items-center
          justify-center
        "
      >
        <svg
          viewBox="0 0 24 24"
          className="
            w-3.5
            h-3.5
            text-white

            scale-0
            peer-checked:scale-100

            transition-transform
          "
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 13l4 4L19 7" />
        </svg>
      </span>

      {label && (
        <span className="text-(--text-primary)">
          {label}
        </span>
      )}
    </label>
  );
}