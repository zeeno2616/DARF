"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "../lib/utils";
import { useEffect, useState } from "react";
import AuthButton from "./AuthButton";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Submit Proposal", href: "/submit" },
  { name: "Proposals", href: "/proposals" },
  { name: "Dashboard", href: "/dashboard" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  // Only show the navbar after client-side hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center px-4">
          <div className="font-bold text-xl mr-6">DARF</div>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navItems.map((item) => (
              <div key={item.href} className="text-foreground/60">
                {item.name}
              </div>
            ))}
          </nav>
          <div className="ml-auto flex items-center space-x-4">
            <AuthButton />
          </div>
        </div>
    </header>
  );
}

  return (
    <header className="border-b">
      <div className="container mx-auto flex h-16 items-center px-4">
        <Link href="/" className="font-bold text-xl mr-6">
          DARF
        </Link>
        <nav className="flex items-center space-x-6 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "transition-colors hover:text-foreground/80",
                pathname === item.href ? "text-foreground font-semibold" : "text-foreground/60"
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center space-x-4">
          <AuthButton />
        </div>
      </div>
    </header>
  );
}

