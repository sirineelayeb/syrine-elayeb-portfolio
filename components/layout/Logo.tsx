import Link from "next/link";

interface LogoProps {
  onClick?: () => void;
}

export default function Logo({ onClick }: LogoProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="group inline-flex items-center gap-3"
    >
      <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl !bg-black !text-white shadow-lg shadow-black/10 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-xl">
        <span className="absolute inset-[3px] rounded-[9px] border border-white/20" />

        <span className="relative font-serif text-lg font-semibold tracking-[-2px] !text-white">
          SE
        </span>
      </span>

      <span className="text-base font-semibold tracking-tight text-foreground transition-colors">
        Syrine Elayeb
      </span>
    </Link>
  );
}
