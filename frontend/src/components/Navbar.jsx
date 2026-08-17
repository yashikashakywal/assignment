import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/service-centres", label: "Service Centres" },
  { to: "/about", label: "About & Contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-circuit-navy text-porcelain">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <NavLink to="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-voltage text-circuit-navy font-display font-bold">
            ⚡
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">EV MITRA</span>
        </NavLink>

        <nav className="hidden gap-8 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? "text-voltage" : "text-porcelain/80 hover:text-porcelain"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <NavLink
          to="/service-centres"
          className="rounded-full bg-voltage px-4 py-2 text-sm font-semibold text-circuit-navy transition-transform hover:scale-[1.03]"
        >
          Find a centre
        </NavLink>
      </div>

      {/* mobile nav */}
      <nav className="flex gap-5 overflow-x-auto border-t border-white/10 px-5 py-2 md:hidden">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            className={({ isActive }) =>
              `whitespace-nowrap text-sm font-medium ${
                isActive ? "text-voltage" : "text-porcelain/70"
              }`
            }
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
