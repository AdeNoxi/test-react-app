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
                onClick={() => onChange(!checked)}
                className={`
                    flex relative w-11 h-6 rounded-full cursor-pointer
                    transition-colors duration-200
                    ${checked ? "bg-(--accent)" : "bg-(--bg-secondary)"}
                `}
            >
                <span
                    className={`
                        relative w-5 m-0.5 rounded-full
                        bg-white shadow-lg transform transition-transform
                        duration-200 ease-out
                        ${checked ? "-translate-x-5" : "translate-x-0"}
                    `}
                />
            </button>
        </label>
    );
}