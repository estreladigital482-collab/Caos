import { Link, useRouterState } from "@tanstack/react-router";
import { Smartphone, Monitor, Tv } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { to: "/", label: "Mobile", icon: Smartphone },
  { to: "/desktop", label: "Desktop", icon: Monitor },
  { to: "/tv", label: "TV", icon: Tv },
] as const;

export function ViewSwitcher() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 rounded-full border border-border bg-card/80 backdrop-blur-xl p-1 shadow-glow-soft">
      {items.map(({ to, label, icon: Icon }) => {
        const active = path === to;
        return (
          <Link
            key={to}
            to={to}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </Link>
        );
      })}
    </div>
  );
}
