import orbImg from "@/assets/orb.png";
import { cn } from "@/lib/utils";

export function Orb({ className, glow = true }: { className?: string; glow?: boolean }) {
  return (
    <img
      src={orbImg}
      alt="Caos orb"
      width={1024}
      height={1024}
      loading="lazy"
      className={cn(
        "object-contain select-none pointer-events-none",
        glow && "orb-glow",
        className,
      )}
    />
  );
}
