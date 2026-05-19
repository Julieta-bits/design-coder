import { Link, useLocation } from "@tanstack/react-router";
import { Icon } from "./Icon";

const navItems = [
  { to: "/", label: "Inicio" },
  { to: "/chatbot", label: "Chatbot" },
  { to: "/panel", label: "Panel" },
] as const;

export function AppHeader({ anonymousId }: { anonymousId?: string }) {
  const { pathname } = useLocation();

  return (
    <header className="bg-surface/90 backdrop-blur fixed top-0 left-0 w-full z-50 flex justify-between items-center h-16 px-4 md:px-20 border-b border-outline-variant/40">
      <Link to="/" className="flex items-center gap-3">
        <Icon name="school" filled className="text-primary" />
        <span className="text-[20px] font-bold text-primary tracking-tight">
          Faro UNRaf
        </span>
      </Link>

      <div className="flex items-center gap-3 md:gap-6">
        <nav className="hidden md:flex gap-1">
          {navItems.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={
                  "px-3 py-2 text-[14px] font-semibold tracking-wide rounded-lg transition-colors " +
                  (active
                    ? "text-primary border-b-2 border-primary rounded-none"
                    : "text-on-surface-variant hover:bg-surface-container")
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {anonymousId && (
          <div className="flex items-center gap-1.5 px-3 py-1 bg-surface-container-high rounded-full">
            <Icon name="fingerprint" filled className="text-[18px] text-primary" />
            <span className="text-[13px] font-semibold text-on-surface">
              #{anonymousId}
            </span>
          </div>
        )}

        <button
          aria-label="Cuenta"
          className="text-primary p-2 rounded-full hover:bg-surface-container transition-colors"
        >
          <Icon name="account_circle" />
        </button>
      </div>
    </header>
  );
}