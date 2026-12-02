"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AppWindow,
  BriefcaseBusiness,
  CircleUserRound,
  FlaskConical,
  ImageIcon,
  Layers3,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelsTopLeft,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { logoutAction } from "@/actions/auth";
import { Button } from "@/coreui/button";
import { Icon } from "@/coreui/icon";
import { joinClassNames } from "@/lib/styles";

interface AdminShellProps {
  children: ReactNode;
  email: string;
}

const navigationGroups = [
  {
    label: "Studio",
    items: [
      { href: "/", label: "Overview", icon: LayoutDashboard },
      { href: "/sections", label: "Pages & sections", icon: PanelsTopLeft },
      { href: "/navigation", label: "Navigation", icon: AppWindow },
      { href: "/seo", label: "Site & SEO", icon: Search },
    ],
  },
  {
    label: "Content",
    items: [
      { href: "/projects", label: "Projects", icon: BriefcaseBusiness },
      { href: "/experiments", label: "Creative Lab", icon: FlaskConical },
      {
        href: "/technology-groups",
        label: "Expertise",
        icon: Layers3,
      },
      { href: "/hobbies", label: "Beyond the screen", icon: Sparkles },
      { href: "/profile", label: "Profile", icon: CircleUserRound },
    ],
  },
  {
    label: "Library",
    items: [{ href: "/media", label: "Media", icon: ImageIcon }],
  },
];

export function AdminShell({ children, email }: AdminShellProps) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isMobileMenuOpen]);

  const renderNavigation = () => (
    <>
      <div className="flex items-center justify-between px-2">
        <Link href="/" className="group inline-flex items-center gap-3">
          <span className="spectrum-orb h-10 w-10 rounded-full transition-transform duration-300 group-hover:rotate-12" />
          <span>
            <span className="block text-sm font-extrabold tracking-[-0.04em]">
              VINCE®
            </span>
            <span className="block text-[0.56rem] font-bold uppercase tracking-[0.18em] text-muted">
              Portfolio studio
            </span>
          </span>
        </Link>
        <button
          ref={closeButtonRef}
          type="button"
          aria-label="Close navigation"
          onClick={() => setIsMobileMenuOpen(false)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted lg:hidden"
        >
          <Icon icon={X} />
        </button>
      </div>

      <nav
        aria-label="Studio navigation"
        className="mt-10 flex-1 space-y-7 overflow-y-auto px-2 pb-6"
      >
        {navigationGroups.map((group) => (
          <div key={group.label}>
            <p className="px-3 text-[0.58rem] font-extrabold uppercase tracking-[0.17em] text-muted/70">
              {group.label}
            </p>
            <div className="mt-2 space-y-1">
              {group.items.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={joinClassNames(
                      "group relative flex items-center gap-3 rounded-2xl px-3 py-2.5 text-[0.76rem] font-bold transition-colors",
                      isActive
                        ? "bg-ink text-canvas"
                        : "text-muted hover:bg-ink/5 hover:text-ink",
                    )}
                  >
                    <span
                      className={joinClassNames(
                        "flex h-7 w-7 items-center justify-center rounded-full transition-colors",
                        isActive
                          ? "spectrum-fill text-ink"
                          : "bg-base-200 text-muted group-hover:text-ink",
                      )}
                    >
                      <Icon icon={item.icon} size={14} />
                    </span>
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="mt-4 rounded-2xl border border-line/80 bg-base-200/60 p-3">
        <div className="flex items-center gap-2.5 px-1">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[0.65rem] font-extrabold text-primary">
            VS
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[0.7rem] font-bold">{email}</span>
            <span className="block text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-muted">
              Administrator
            </span>
          </span>
        </div>
        <form action={logoutAction} className="mt-3">
          <Button type="submit" variant="ghost" size="small" className="w-full">
            <Icon icon={LogOut} size={14} />
            Sign out
          </Button>
        </form>
      </div>
    </>
  );

  return (
    <>
      <a href="#studio-content" className="skip-link">
        Skip to content
      </a>

      <aside className="fixed inset-y-4 left-4 z-40 hidden w-[var(--sidebar-width)] flex-col overflow-hidden rounded-[2rem] border border-line/80 bg-white/82 p-4 shadow-[0_20px_70px_rgba(31,49,38,0.07)] backdrop-blur-xl lg:flex">
        {renderNavigation()}
      </aside>

      <div className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line/70 bg-canvas/85 px-4 backdrop-blur-xl lg:hidden">
        <Link href="/" className="flex items-center gap-2 text-sm font-extrabold">
          <span className="spectrum-orb h-8 w-8 rounded-full" />
          VINCE® STUDIO
        </Link>
        <Button
          variant="secondary"
          size="icon"
          aria-label="Open navigation"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Icon icon={Menu} size={18} />
        </Button>
      </div>

      {isMobileMenuOpen ? (
        <div
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Studio navigation"
          className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-canvas p-4 lg:hidden"
        >
          {renderNavigation()}
        </div>
      ) : null}

      <main
        id="studio-content"
        className="min-h-[100svh] px-4 pb-16 pt-5 sm:px-6 lg:ml-[calc(var(--sidebar-width)+2rem)] lg:px-8 lg:pb-20 lg:pt-8"
      >
        <div className="mx-auto w-full max-w-[1440px]">{children}</div>
      </main>
    </>
  );
}
