import Image from "next/image";

interface BrandLogoProps {
  /**
   * Drop the official transparent DZ Cuts logo (e.g. "/dzcuts-logo.png" or "/dzcuts-logo.svg")
   * into `public/` and pass its path here to replace the temporary typographic wordmark.
   */
  logoSrc?: string;
  size?: "sm" | "md" | "lg";
}

export default function BrandLogo({ logoSrc, size = "md" }: BrandLogoProps) {
  if (logoSrc) {
    const dimensions =
      size === "sm"
        ? { width: 140, height: 42, className: "h-9 w-auto" }
        : size === "lg"
          ? { width: 220, height: 66, className: "h-14 w-auto" }
          : { width: 175, height: 52, className: "h-11 w-auto" };

    return (
      <Image
        src={logoSrc}
        alt="DZ Cuts Lawn Care"
        width={dimensions.width}
        height={dimensions.height}
        className={`${dimensions.className} object-contain`}
        priority
      />
    );
  }

  const titleClass =
    size === "sm"
      ? "text-xl"
      : size === "lg"
        ? "text-3xl md:text-4xl"
        : "text-2xl";

  const subClass =
    size === "sm"
      ? "text-[9px] tracking-[0.22em]"
      : size === "lg"
        ? "text-xs tracking-[0.28em]"
        : "text-[10px] tracking-[0.24em]";

  return (
    <span className="inline-flex flex-col leading-none select-none group">
      <span className="inline-flex items-baseline gap-1.5">
        <span
          className={`${titleClass} font-heading font-black italic uppercase tracking-tight text-brand-primary`}
        >
          DZ
        </span>
        <span
          className={`${titleClass} font-heading font-black italic uppercase tracking-tight text-white`}
        >
          CUTS
        </span>
      </span>
      <span className="mt-0.5 flex items-center gap-1.5">
        <span className="h-[3px] w-4 -skew-x-12 bg-brand-primary transition-all duration-200 group-hover:w-6" />
        <span
          className={`${subClass} font-subheading font-extrabold italic uppercase text-brand-offwhite/90`}
        >
          LAWN CARE
        </span>
      </span>
    </span>
  );
}
