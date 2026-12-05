import { NavLink } from "react-router";

const Header = () => {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Traditional Fetch", path: "/trad" },
    { name: "TanStack Query", path: "/rq" },
  ];

  return (
    <header className="w-full bg-slate-950 border-b border-slate-800 shadow-lg">
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500 flex items-center justify-center font-bold text-slate-950 text-xl">
            TQ
          </div>

          <div>
            <h1 className="text-xl font-bold text-white tracking-wide">
              TanStack <span className="text-cyan-400">Query</span>
            </h1>
            <p className="text-xs text-slate-400">
              Zero To Hero
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30"
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Status */}
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          <span className="text-xs text-slate-400 font-medium">
            Learning Mode
          </span>
        </div>

      </nav>
    </header>
  );
};

export default Header;