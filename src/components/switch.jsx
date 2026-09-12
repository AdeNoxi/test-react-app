import { useId } from "react";

export default function Switch({ checked, onChange, label, disabled = false }) {
    const id = useId();

    return (
        <label
            htmlFor={id}
            className={`flex items-center gap-3 select-none
                ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}
            `}
        >
            <button
                type="button"
                onClick={() => !disabled && onChange(!checked)}
                className={`
                    relative block w-11 h-6 rounded-full p-0 border-none outline-none
                    transition-colors duration-200 
                    ${checked ? "bg-(--accent)" : "bg-(--bg-secondary)"}
                `}
            >
                <span
                    className={`
                        absolute top-1/2 -translate-y-1/2 right-0.5
                        w-5 h-5 rounded-full bg-(--bg-primary) shadow-sm
                        transition-transform duration-200 ease-out
                        ${checked ? "-translate-x-5" : "translate-x-0"}
                    `}
                />
            </button>
            {label && <span className="text-sm font-medium">{label}</span>}
        </label>
    );
}