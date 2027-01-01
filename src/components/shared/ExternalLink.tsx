import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export function ExternalLink({
  href,
  label,
  variant = "default",
  icon,
  showArrow = true,
  download,
  className = "",
}: {
  href: string | null;
  label: string;
  variant?: "default" | "primary" | "ghost";
  icon?: ReactNode;
  showArrow?: boolean;
  download?: boolean | string;
  className?: string;
}) {
  const variantClass =
    variant === "primary" ? "btn btn-primary" : variant === "ghost" ? "btn btn-ghost" : "btn";

  if (!href) {
    return (
      <span className={`${variantClass} cursor-not-allowed opacity-55 ${className}`}>
        {icon}
        <span>{label} (soon)</span>
      </span>
    );
  }

  const isExternal = href.startsWith("http");
  return (
    <a
      className={`${variantClass} ${className}`}
      href={href}
      {...(download ? { download } : {})}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {icon}
      <span>{label}</span>
      {showArrow && isExternal && <ArrowUpRight size={15} aria-hidden />}
    </a>
  );
}
