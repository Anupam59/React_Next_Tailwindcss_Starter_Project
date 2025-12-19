export default function Button({
                                   children,
                                   variant = "primary",
                                   size = "md",
                                   className = "",
                                   onClick,
                                   disabled = false,
                                   loading = false,
                                   icon = null,
                               }) {
    const base =
        "relative rounded font-medium transition flex items-center justify-center gap-2";

    const sizeStyles = {
        sm: "px-2 py-1 text-sm",
        md: "px-4 py-2 text-base",
        lg: "px-6 py-3 text-lg",
    };

    const styles = {
        primary: "bg-primary text-white hover:bg-blue-700",
        secondary: "bg-secondary text-white hover:bg-orange-600",
        outline:
            "border border-primary text-primary hover:bg-primary hover:text-white",
    };

    const disabledStyles =
        disabled || loading
            ? "opacity-50 cursor-not-allowed pointer-events-none"
            : "";

    const combinedClass = `${base} ${sizeStyles[size]} ${styles[variant]} ${disabledStyles} ${className}`;

    return (
        <button className={combinedClass} onClick={onClick} disabled={disabled}>
            {/* Spinner */}
            {loading && (
                <span className="absolute h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            )}

            {/* Content (invisible but space preserved) */}
            <span className={loading ? "invisible" : "flex items-center gap-2"}>
        {icon}
                {children}
      </span>
        </button>
    );
}
