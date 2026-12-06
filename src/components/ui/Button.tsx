interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  large?: boolean;
  variant?: "primary" | "secondary";
}

export default function Button({
  children,
  href,
  onClick,
  className = "",
  large = false,
  variant = "secondary",
}: ButtonProps) {
  const baseClasses = `inline-block font-mono rounded transition-colors ${
    large ? "px-8 py-4 text-base" : "px-6 py-3 text-sm"
  } ${
    variant === "primary"
      ? "bg-honey text-warm-white hover:bg-honey-light"
      : "border border-honey-dark text-honey-dark hover:bg-honey-subtle"
  } ${className}`;

  if (href) {
    return (
      <a href={href} className={baseClasses}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={baseClasses}>
      {children}
    </button>
  );
}
