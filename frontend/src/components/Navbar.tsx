import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const links = [
  { to: "/learn", label: "Learn" },
  { to: "/courses", label: "Courses" },
  { to: "/labs", label: "Labs" },
  { to: "/projects", label: "Projects" },
  { to: "/resources", label: "Resources" },
  { to: "/youtube", label: "YouTube" },
  { to: "/about", label: "About" },
];

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [logoutBusy, setLogoutBusy] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const studio = user?.role === "ADMIN" ? "/admin" : user?.role === "INSTRUCTOR" ? "/instructor" : null;

  const signOut = async () => {
    setLogoutError("");
    setLogoutBusy(true);
    try {
      await logout();
      setOpen(false);
    } catch {
      setLogoutError("Could not sign out. Check your connection and try again.");
    } finally {
      setLogoutBusy(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[.07] bg-[#090f14]/90 backdrop-blur-xl">
      <div className="page-wrap flex items-center justify-between gap-3 py-3">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="CyberCode Lab home">
          <img
            src="/cybercode-lab-logo.png"
            alt=""
            className="h-10 w-10 object-contain drop-shadow-[0_0_12px_rgba(98,216,184,0.16)]"
          />
          <span className="font-semibold tracking-tight text-white">CyberCode<span className="text-accent"> Lab</span><span className="ml-2 hidden border-l border-white/10 pl-2 font-mono text-[9px] font-normal uppercase tracking-widest text-slate-500 xl:inline">Learn securely</span></span>
        </Link>
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-[13px] transition ${
                  isActive ? "bg-white/[.07] text-white" : "text-slate-400 hover:bg-white/[.04] hover:text-white"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          {user ? (
            <>
              <Link
                to="/dashboard"
                className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-slate-300 hover:text-white"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full border border-accent/40 bg-ink-800 font-mono text-[10px] text-accent">
                  {initials(user.fullName) || "U"}
                </span>
                <span className="max-w-[9rem] truncate">{user.fullName.split(" ")[0]}</span>
              </Link>
              {studio && (
                <Link to={studio} className="rounded-md px-3 py-1.5 text-sm text-slate-300 hover:text-white">
                  {user.role === "ADMIN" ? "Admin" : "Instructor"}
                </Link>
              )}
              <button type="button" className="rounded-lg px-3 py-1.5 text-sm text-slate-400 transition hover:bg-white/[0.04] hover:text-white disabled:opacity-50" onClick={() => void signOut()} disabled={logoutBusy}>
                {logoutBusy ? "Signing out..." : "Sign out"}
              </button>
            </>
          ) : (
            <>
              <Link to="/signin" className="rounded-md px-3 py-1.5 text-sm text-slate-300 hover:text-white">
                Sign in
              </Link>
              <Link to="/register" className="btn-primary !px-3 !py-1.5">
                Get started
              </Link>
            </>
          )}
        </div>
        <button
          className="rounded-xl border border-white/10 bg-white/[.035] px-3.5 py-2 text-sm text-slate-200 transition hover:border-accent/30 lg:hidden"
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {logoutError && <p className="page-wrap pb-2 text-sm text-red-300" role="alert">{logoutError}</p>}
      {open && (
        <div className="lg:hidden">
          <button
            type="button"
            className="fixed inset-0 z-40 bg-black/50"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <div id="mobile-nav" className="relative z-50 border-t border-white/[.07] bg-[#0a1116] px-4 py-4 shadow-2xl">
            <div className="flex flex-col gap-1">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) =>
                    `rounded-md px-2 py-2.5 ${isActive ? "bg-ink-800 text-white" : "text-slate-300"}`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <div className="my-2 h-px bg-line" />
              {user ? (
                <>
                  <Link to="/dashboard" className="rounded-md px-2 py-2.5">
                    Dashboard
                  </Link>
                  {studio && (
                    <Link to={studio} className="rounded-md px-2 py-2.5">
                      {user.role === "ADMIN" ? "Admin" : "Instructor"}
                    </Link>
                  )}
                  <button
                    type="button"
                    className="rounded-md px-2 py-2.5 text-left disabled:opacity-50"
                    onClick={() => void signOut()}
                    disabled={logoutBusy}
                  >
                    {logoutBusy ? "Signing out..." : "Sign out"}
                  </button>
                </>
              ) : (
                <>
                  <Link to="/signin" className="rounded-md px-2 py-2.5">
                    Sign in
                  </Link>
                  <Link to="/register" className="rounded-md px-2 py-2.5 text-accent">
                    Get started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
