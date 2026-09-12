import { useId } from "react";

export default function Checkbox({ checked, onChange, label, disabled = false }) {
    const id = useId();

    return (
        <label
            htmlFor={id}
            className={`
                flex items-center gap-2.5 select-none
                ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}
            `}
        >
            {/* Checkbox Wrapper */}
            <div className="relative w-5 h-5 flex items-center justify-center shrink-0">
                <input
                    id={id}
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => !disabled && onChange(e.target.checked)}
                    disabled={disabled}
                    className="
                        peer appearance-none w-full h-full rounded-md m-0
                        bg-(--bg-secondary)
                        checked:bg-(--accent) checked:border-(--accent)
                        transition-colors duration-200 cursor-pointer
                        outline-none focus:ring-0
                    "
                />
                
                {/* Custom SVG Check Icon */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity duration-200 z-10">
                    <svg 
                        className="w-3.5 h-3.5 text-white" 
                        viewBox="0 0 14 14" 
                        fill="none" 
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path 
                            d="M11.6666 3.5L5.24992 9.91667L2.33325 7" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>
            </div>

            {/* Label */}
            {label && (
                <span className="text-sm text-(--text-primary) font-medium transition-colors hover:text-(--accent)">
                    {label}
                </span>
            )}
        </label>
    );
}