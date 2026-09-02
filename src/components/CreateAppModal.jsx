import { useState } from "react";

export default function CreateAppModal({ open, onClose }) {
    const [currentStep, setCurrentStep] = useState(0);

    const steps = [
        {
            title: "جزییات",
            description: "نام اپلیکیشن شما",
        },
        {
            title: "فریم‌ورک",
            description: "چارچوب برنامه‌ی خود را تعریف کنید",
        },
        {
            title: "نوع دیتابیس",
            description: "انتخاب نوع دیتابیس",
        },
        {
            title: "صورتحساب",
            description: "جزئیات پرداخت",
        },
        {
            title: "نهایی‌سازی",
            description: "بازبینی و ثبت",
        },
    ];

    function handleNext() {
        if (currentStep < steps.length - 1) {
            setCurrentStep((current) => current + 1);
        }
    }

    function handleBack() {
        if (currentStep > 0) {
            setCurrentStep((current) => current - 1);
        }
    }

    function handleClose() {
        setCurrentStep(0);
        onClose();
    }

    return (
        <div
            className={`
                fixed inset-0 z-100
                flex items-center justify-center
                p-6
                transition-opacity duration-200
                ${
                    open
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 pointer-events-none"
                }
            `}
        >
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
                onClick={handleClose}
            />

            {/* Modal */}
            <div
                className={`
                    relative
                    w-full max-w-5xl
                    h-620px
                    flex flex-col
                    rounded-2xl
                    bg-(--bg-primary)
                    border border-(--border-primary)
                    shadow-2xl
                    overflow-hidden
                    transition-all duration-200 ease-out
                    ${
                        open
                            ? "opacity-100 scale-100 translate-y-0"
                            : "opacity-0 scale-95 translate-y-2"
                    }
                `}
            >
                {/* Close */}
                <button
                    onClick={handleClose}
                    className="
                        absolute top-5 left-5 z-20
                        w-9 h-9
                        flex items-center justify-center
                        rounded-lg
                        hover:bg-(--hover-bg)
                        hover:text-(--accent)
                        transition-colors
                        cursor-pointer
                    "
                >
                    <i className="ki-duotone ki-cross text-xl">
                        <span className="path1"></span>
                        <span className="path2"></span>
                    </i>
                </button>

                {/* Header */}
                <div className="shrink-0 px-8 pt-8 pb-6">
                    <h2 className="text-xl font-bold">
                        ایجاد اپلیکیشن
                    </h2>
                </div>

                {/* Content */}
                <div className="flex flex-1 min-h-0">
                    {/* Steps */}
                    <div className="w-72 shrink-0 px-8 pb-8">
                        <div className="relative h-full">
                            {steps.map((step, index) => {
                                const isActive = index === currentStep;
                                const isCompleted = index < currentStep;

                                return (
                                    <div
                                        key={step.title}
                                        className="relative flex gap-4"
                                    >
                                        {/* Number */}
                                        <div className="relative flex flex-col items-center">
                                            <div
                                                className={`
                                                    w-11 h-11
                                                    shrink-0
                                                    flex items-center justify-center
                                                    rounded-lg
                                                    text-sm font-bold
                                                    transition-colors
                                                    ${
                                                        isActive || isCompleted
                                                            ? "bg-(--accent-soft) text-(--accent)"
                                                            : "bg-(--bg-secondary) opacity-50"
                                                    }
                                                `}
                                            >
                                                {index + 1}
                                            </div>

                                            {/* Connector */}
                                            {index < steps.length - 1 && (
                                                <div
                                                    className={`
                                                        w-px h-16 my-1
                                                        transition-colors
                                                        ${
                                                            isCompleted
                                                                ? "bg-(--accent)"
                                                                : "bg-(--border-primary)"
                                                        }
                                                    `}
                                                />
                                            )}
                                        </div>

                                        {/* Step Info */}
                                        <div className="pt-1">
                                            <div
                                                className={`
                                                    text-sm font-semibold
                                                    transition-colors
                                                    ${
                                                        isActive
                                                            ? "text-(--accent)"
                                                            : ""
                                                    }
                                                `}
                                            >
                                                {step.title}
                                            </div>

                                            <div className="mt-1 text-xs opacity-50 leading-5">
                                                {step.description}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="w-px bg-(--border-primary)" />

                    {/* Form Area */}
                    <div className="flex-1 min-w-0 flex flex-col px-8 pb-8">
                        <div className="flex-1 min-h-0">
                            <div className="text-sm opacity-50 mb-6">
                                مرحله {currentStep + 1} از {steps.length}
                            </div>

                            <div className="text-lg font-bold">
                                {steps[currentStep].title}
                            </div>

                            <div className="mt-2 text-sm opacity-50">
                                {steps[currentStep].description}
                            </div>

                            {/* Form will be added here */}
                            <div className="mt-8">
                                محتوای فرم این مرحله...
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="shrink-0 flex items-center justify-between pt-6 border-t border-(--border-primary)">
                            <button
                                onClick={handleBack}
                                disabled={currentStep === 0}
                                className="
                                    h-10 px-5
                                    rounded-lg
                                    bg-(--bg-secondary)
                                    hover:bg-(--hover-bg)
                                    transition-colors
                                    cursor-pointer
                                    disabled:opacity-30
                                    disabled:cursor-not-allowed
                                "
                            >
                                قبلی
                            </button>

                            <button
                                onClick={handleNext}
                                className="
                                    h-10 px-5
                                    flex items-center gap-2
                                    rounded-lg
                                    bg-(--accent)
                                    text-white
                                    hover:bg-(--accent-hover)
                                    transition-colors
                                    cursor-pointer
                                "
                            >
                                <span>
                                    {currentStep === steps.length - 1
                                        ? "ثبت"
                                        : "ادامه"}
                                </span>

                                {currentStep < steps.length - 1 && (
                                    <i className="ki-duotone ki-right-square text-lg">
                                        <span className="path1"></span>
                                        <span className="path2"></span>
                                    </i>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}