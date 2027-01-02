"use client";

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Menu, Instagram } from 'lucide-react';
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { cn } from '@/lib/utils';

interface NavLink {
  href: string;
  label: string;
  isExternal?: boolean;
  isPrimary?: boolean;
}

interface HeaderProps {
  links: NavLink[];
  className?: string;
  logoText?: string;
}

const Header: React.FC<HeaderProps> = ({ links, className, logoText = '✦ Resonance Kinesiology' }) => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className={cn(
      "sticky top-0 z-50 transition-all duration-500",
      isScrolled 
        ? "bg-white/80 backdrop-blur-lg border-b border-dyad-soft/20 py-3 shadow-sm" 
        : "bg-transparent py-5",
      className
    )}>
      <nav className="container mx-auto px-6 max-w-6xl flex justify-between items-center">
        <Link to="/" className="text-xl md:text-2xl font-serif tracking-wider text-dyad-dark font-bold hover:text-dyad-accent transition-all duration-300">
          {logoText}
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-1">
          {links.map((link, index) => {
            const active = isActive(link.href);
            
            if (link.isExternal) {
              return (
                <Button key={index} asChild variant="ghost" className="rounded-full px-5 text-sm font-medium text-dyad-dark hover:bg-dyad-soft/30 transition-all">
                  <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
                </Button>
              );
            }
            
            return (
              <Button
                key={index}
                asChild
                variant="ghost"
                className={cn(
                  "rounded-full px-5 text-sm font-medium transition-all",
                  active
                    ? "bg-dyad-dark text-white hover:bg-dyad-dark/90 hover:text-white"
                    : "text-dyad-dark hover:bg-dyad-soft/30",
                  link.isPrimary && "bg-dyad-accent text-white hover:bg-dyad-accent/90 hover:text-white ml-2"
                )}
              >
                <Link to={link.href} aria-current={active ? "page" : undefined}>{link.label}</Link>
              </Button>
            );
          })}
        </div>

        {/* Mobile Navigation */}
        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="hover:bg-dyad-soft/30 rounded-full" aria-label="Open navigation menu">
              <Menu className="h-6 w-6 text-dyad-dark" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" aria-describedby={undefined} className="w-[300px] bg-dyad-background-soft border-l border-dyad-soft/30 p-0">
            <div className="flex flex-col h-full">
              {/* SheetContent supplies the close button. */}
              <div className="p-6 border-b border-dyad-soft/20">
                <SheetTitle className="font-serif font-bold text-dyad-dark text-lg">Menu</SheetTitle>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-3">
                {links.map((link, index) => {
                  const active = isActive(link.href);
                  
                  if (link.isExternal) {
                    return (
                      <Button
                        key={index}
                        asChild
                        variant="outline"
                        className="w-full justify-start text-base h-12 rounded-xl border-dyad-soft/30 hover:bg-dyad-soft/10"
                      >
                        <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
                      </Button>
                    );
                  }

                  return (
                    <SheetClose asChild key={index}>
                      <Button
                        asChild
                        variant={active ? "default" : "outline"}
                        className={cn(
                          "w-full justify-start text-base h-12 rounded-xl border-dyad-soft/30",
                          active ? "bg-dyad-dark text-white" : "hover:bg-dyad-soft/10"
                        )}
                      >
                        <Link to={link.href} aria-current={active ? "page" : undefined}>{link.label}</Link>
                      </Button>
                    </SheetClose>
                  );
                })}
              </div>
              <div className="p-8 border-t border-dyad-soft/20 bg-dyad-soft/5">
                <p className="text-[10px] text-dyad-dark/70 uppercase tracking-[0.2em] font-bold mb-4">Contact</p>
                <a href="mailto:daniele.kinesiology@gmail.com" className="block text-sm text-dyad-dark/80 hover:text-dyad-dark mb-2">daniele.kinesiology@gmail.com</a>
                <a href="tel:+61424174067" className="block text-sm text-dyad-dark/80 hover:text-dyad-dark mb-4">0424 174 067</a>
                <a 
                  href="https://www.instagram.com/resonance.with.daniele" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-sm text-dyad-accent font-bold hover:text-dyad-dark transition-colors"
                >
                  <Instagram className="h-4 w-4 mr-2" />
                  @resonance.with.daniele
                </a>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
};

export default Header;