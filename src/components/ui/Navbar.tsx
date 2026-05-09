"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Menu, X, GraduationCap, ChevronDown, ShoppingCart, User, Package, LogOut, LayoutDashboard } from "lucide-react";
import Button from "./Button";
import ThemeSwitcher from "./ThemeSwitcher";

const categories = [
  { name: "Technology", slug: "technology" },
  { name: "Marketing", slug: "marketing" },
  { name: "Business", slug: "business" },
  { name: "Mechanical", slug: "mechanical" },
  { name: "Electrical", slug: "electrical" },
];

export default function Navbar() {
  const { data: session } = useSession();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const role = (session?.user as { role?: string })?.role;
  const isAdmin = role === "ADMIN" || role === "MANAGER";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!session) { setCartCount(0); return; }
    fetch("/api/cart")
      .then((r) => r.json())
      .then((data) => Array.isArray(data) && setCartCount(data.length))
      .catch(() => {});
  }, [session]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-dark-900/90 backdrop-blur-xl border-b border-white/5 shadow-xl" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-brand-gradient flex items-center justify-center shadow-glow-sm group-hover:shadow-glow-md transition-shadow">
              <GraduationCap size={18} className="text-white" />
            </div>
            <span className="font-bold text-white text-lg tracking-tight">
              eAI<span className="gradient-text">Academy</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            <div
              className="relative"
              onMouseEnter={() => setCoursesOpen(true)}
              onMouseLeave={() => setCoursesOpen(false)}
            >
              <button className="flex items-center gap-1 px-4 py-2 text-sm text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-all">
                Courses <ChevronDown size={14} className={`transition-transform ${coursesOpen ? "rotate-180" : ""}`} />
              </button>
              {coursesOpen && (
                <div className="absolute top-full left-0 mt-1 w-48 glass rounded-xl shadow-xl border border-white/10 py-1 z-50">
                  {categories.map((c) => (
                    <Link key={c.slug} href={`/courses?category=${c.slug}`}
                      className="block px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors">
                      {c.name}
                    </Link>
                  ))}
                  <div className="border-t border-white/5 mt-1 pt-1">
                    <Link href="/courses" className="block px-4 py-2.5 text-sm gradient-text font-semibold hover:bg-white/5 transition-colors">
                      All Courses →
                    </Link>
                  </div>
                </div>
              )}
            </div>
            <Link href="/#market" className="px-4 py-2 text-sm text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-all">
              Why Upskill
            </Link>
          </nav>

          {/* Right: theme + cart + auth */}
          <div className="hidden md:flex items-center gap-2">
            <ThemeSwitcher />
            {session ? (
              <>
                {/* Cart icon */}
                <Link href="/cart" className="relative p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-all">
                  <ShoppingCart size={18} />
                  {cartCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-brand-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                      {cartCount > 9 ? "9+" : cartCount}
                    </span>
                  )}
                </Link>

                {/* User dropdown */}
                <div className="relative" onMouseEnter={() => setUserOpen(true)} onMouseLeave={() => setUserOpen(false)}>
                  <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:border-brand-500/30 transition-all">
                    <div className="w-6 h-6 rounded-full bg-brand-gradient flex items-center justify-center">
                      <User size={12} className="text-white" />
                    </div>
                    <span className="text-sm text-white/70 max-w-[100px] truncate">{session.user?.name}</span>
                    <ChevronDown size={12} className="text-white/40" />
                  </button>
                  {userOpen && (
                    <div className="absolute top-full right-0 mt-1 w-52 glass rounded-xl shadow-xl border border-white/10 py-1 z-50">
                      <div className="px-4 py-2.5 border-b border-white/5">
                        <p className="text-white text-sm font-semibold truncate">{session.user?.name}</p>
                        <p className="text-white/40 text-xs truncate">{session.user?.email}</p>
                      </div>
                      {isAdmin && (
                        <Link href="/dashboard" className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors">
                          <LayoutDashboard size={14} /> Dashboard
                        </Link>
                      )}
                      <Link href="/my-orders" className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors">
                        <Package size={14} /> My Orders
                      </Link>
                      <Link href="/cart" className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors">
                        <ShoppingCart size={14} /> My Cart {cartCount > 0 && <span className="ml-auto text-brand-500 font-bold text-xs">{cartCount}</span>}
                      </Link>
                      <div className="border-t border-white/5 mt-1">
                        <button onClick={() => signOut({ callbackUrl: "/" })}
                          className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-white/50 hover:text-rose-400 hover:bg-white/5 transition-colors">
                          <LogOut size={14} /> Sign out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost" size="sm">Sign In</Button>
                </Link>
                <Link href="/register">
                  <Button size="sm">Get Started</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile: theme switcher visible */}
          <div className="md:hidden">
            <ThemeSwitcher />
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition-all"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-dark-800/95 backdrop-blur-xl border-t border-white/5">
          <div className="px-4 py-4 space-y-1">
            {categories.map((c) => (
              <Link key={c.slug} href={`/courses?category=${c.slug}`}
                className="block px-4 py-3 text-sm text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-all"
                onClick={() => setMobileOpen(false)}>
                {c.name}
              </Link>
            ))}
            <Link href="/courses" className="block px-4 py-3 text-sm text-white font-semibold rounded-lg hover:bg-white/5"
              onClick={() => setMobileOpen(false)}>
              All Courses
            </Link>
            {session ? (
              <>
                <Link href="/cart" className="flex items-center gap-2 px-4 py-3 text-sm text-white/70 hover:text-white rounded-lg hover:bg-white/5"
                  onClick={() => setMobileOpen(false)}>
                  <ShoppingCart size={15} /> My Cart {cartCount > 0 && `(${cartCount})`}
                </Link>
                <Link href="/my-orders" className="flex items-center gap-2 px-4 py-3 text-sm text-white/70 hover:text-white rounded-lg hover:bg-white/5"
                  onClick={() => setMobileOpen(false)}>
                  <Package size={15} /> My Orders
                </Link>
                {isAdmin && (
                  <Link href="/dashboard" className="flex items-center gap-2 px-4 py-3 text-sm text-white/70 hover:text-white rounded-lg hover:bg-white/5"
                    onClick={() => setMobileOpen(false)}>
                    <LayoutDashboard size={15} /> Dashboard
                  </Link>
                )}
                <button onClick={() => signOut({ callbackUrl: "/" })}
                  className="w-full text-left flex items-center gap-2 px-4 py-3 text-sm text-white/50 hover:text-rose-400 rounded-lg hover:bg-white/5">
                  <LogOut size={15} /> Sign out
                </button>
              </>
            ) : (
              <div className="pt-3 flex gap-3">
                <Link href="/login" className="flex-1" onClick={() => setMobileOpen(false)}>
                  <Button variant="outline" size="sm" className="w-full">Sign In</Button>
                </Link>
                <Link href="/register" className="flex-1" onClick={() => setMobileOpen(false)}>
                  <Button size="sm" className="w-full">Get Started</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
