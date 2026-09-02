import { useEffect, useRef, useState } from "react";

export default function Dropdown({
  placeholder = "انتخاب کنید",
  options = [],
  value,
  onChange,
}) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={dropdownRef} className="relative w-full">

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="
          w-full
          h-11
          px-4
          rounded-lg
          bg-(--bg-secondary)
          hover:bg-(--hover-bg)
          transition-colors
          flex
          items-center
          justify-between
          cursor-pointer
        "
      >
        <span>
          {value || placeholder}
        </span>

        <span
          className={`
            transition-transform
            ${open ? "rotate-180" : ""}
          `}
        >
          ▼
        </span>
      </button>

      {open && (
        <div
          className="
            absolute
            top-full
            right-0
            mt-2
            w-full

            rounded-lg
            bg-(--bg-primary)
            border
            border-(--border-primary)

            shadow-xl

            overflow-hidden
            z-50
          "
        >
          {options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                onChange(option);
                setOpen(false);
              }}
              className="
                w-full
                px-4
                py-3

                text-right

                hover:bg-(--hover-bg)
                hover:text-(--accent)
                transition-colors
                cursor-pointer
              "
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}