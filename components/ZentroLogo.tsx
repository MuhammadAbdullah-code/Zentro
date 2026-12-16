import Link from "next/link";
import Image from "next/image";

interface ZentroLogoProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
}

export function ZentroLogo({
  variant = "dark",
  showTagline = true,
}: ZentroLogoProps) {
  const isLight = variant === "light";
  const taglineColor = isLight ? "text-white/75" : "text-[#475569]";

  return (
    <Link href="/" className="inline-flex items-center gap-2.5 group">
      <Image
        src="/images/logo.png"
        alt="ZENTRO Logo"
        width={38}
        height={38}
        className="transition-transform duration-300 group-hover:scale-105 shrink-0"
        priority
      />

      <div className="flex flex-col leading-none">
        <span
          className={`font-heading text-xl font-extrabold tracking-tight ${
            isLight ? "text-white" : "text-[#134247]"
          }`}
        >
          ZENTRO
        </span>
        {showTagline && (
          <span className={`text-[10px] font-medium tracking-wide mt-0.5 ${taglineColor}`}>
            Anything. Anywhere. Anytime.
          </span>
        )}
      </div>
    </Link>
  );
}
