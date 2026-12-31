import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  href?: string;
  onClick?: () => void;
};

export default function Logo({ className, href = "#top", onClick }: LogoProps) {
  return (
    <a className={cn("brand", className)} href={href} aria-label="Mannat Event & Catering — back to top" onClick={onClick}>
      <span className="brand__mark" aria-hidden="true">
        <Image
          src="/images/logo-mt.png"
          alt=""
          width={234}
          height={227}
          sizes="56px"
          className="brand__logo"
        />
      </span>
      <span className="brand__text">
        <span className="brand__name">Mannat</span>
        <span className="brand__sub">Event &amp; Catering</span>
      </span>
    </a>
  );
}
