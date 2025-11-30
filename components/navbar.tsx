"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "../lib/utils";
import AuthButton from "./AuthButton";
import ConnectWalletButton from './ConnectWalletButton';

const navItems = [
  { name: "Home", href: "/" },
  { name: "Submit Proposal", href: "/submit" },
  { name: "Proposals", href: "/proposals" },
  { name: "Dashboard", href: "/dashboard" },
];

export function Navbar() {
  const pathname = usePathname();

  // The new navbar will be a sticky glassmorphism header
  return (
    <header className="sticky top-0 z-50 w-full border-b border-purple-400/20 bg-black/30 backdrop-blur-lg">
      <div className="container mx-auto flex h-16 items-center px-4">
        <Link href="/" className="mr-6 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
          DARF
        </Link>
        <nav className="flex items-center space-x-6 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "transition-colors hover:text-white",
                pathname === item.href ? "text-white font-semibold" : "text-gray-400"
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center space-x-4">
          <ConnectWalletButton />
          <AuthButton />
        </div>
      </div>
    </header>
  );
}

