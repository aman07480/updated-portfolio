"use client";

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { navLinks } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const NavLinks = () => (
    <>
      {navLinks.map((link) => (
        <Link
          key={link.name}
          href={link.href}
          onClick={() => setIsOpen(false)}
          className={cn(
            "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent/50 hover:text-accent-foreground",
            pathname === link.href
              ? "bg-accent text-accent-foreground"
              : "text-foreground"
          )}
        >
          {link.name}
        </Link>
      ))}
    </>
  );


  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-black bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold text-primary">
          Portfolio
        </Link>
        <nav className="hidden md:flex md:items-center md:gap-2">
          <NavLinks />
        </nav>
        <div className="md:hidden">
          <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden border-t">
          <nav className="flex flex-col items-center gap-4 px-2 pt-2 pb-4">
            <NavLinks />
          </nav>
        </div>
      )}
    </header>
  );
}
