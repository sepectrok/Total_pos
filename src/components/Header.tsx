import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { COMPANY_NAME } from "@/lib/constants";
import logo from "@/assets/logo-total-pos.jpg";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const mainNavLinks = [
  { to: "/especialidades", label: "Especialidades" },
  { to: "/simulacao", label: "Simulação" },
  { to: "/faq", label: "FAQ" },
];

const totalPosLinks = [
  { to: "/quem-somos", label: "Quem Somos" },
  { to: "/como-funciona", label: "Como Funciona" },
  { to: "/despesas-medicas", label: "Despesas Médicas Protegidas" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b">
      <div className="container-narrow mx-auto flex items-center justify-between h-16 md:h-20 px-4">
        <Link to="/" className="flex items-center gap-2 group">
          <img src={logo} alt={COMPANY_NAME} className="h-14 w-14 rounded-lg object-cover transition-transform group-hover:scale-110" />
          <div className="flex flex-col">
            <span className="font-display font-bold text-xl text-foreground leading-tight">
              {COMPANY_NAME}
            </span>
            <span className="text-xs text-muted-foreground leading-tight hidden sm:block">Proteção Completa Pós-Cirurgia</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {/* TOTAL POS dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger className="px-5 py-2.5 rounded-lg text-base font-semibold transition-colors hover:text-secondary hover:bg-secondary/5 text-muted-foreground flex items-center gap-1.5 outline-none">
              TOTAL PÓS <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              {totalPosLinks.map((link) => (
                <DropdownMenuItem key={link.to} asChild>
                  <Link to={link.to} className="w-full cursor-pointer">
                    {link.label}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {mainNavLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-5 py-2.5 rounded-lg text-base font-semibold transition-colors hover:text-secondary hover:bg-secondary/5 ${
                location.pathname === link.to
                  ? "text-secondary bg-secondary/5"
                  : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-6 font-semibold">
            <Link to="/simulacao">Simular Agora</Link>
          </Button>
        </div>

        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-background border-b">
          <nav className="container-narrow mx-auto px-4 py-4 flex flex-col gap-2">
            {/* TOTAL POS mobile submenu */}
            <button
              onClick={() => setMobileSubmenuOpen(!mobileSubmenuOpen)}
              className="flex items-center justify-between px-4 py-3 rounded-lg text-base font-medium text-muted-foreground hover:text-secondary transition-colors"
            >
              TOTAL PÓS
              <ChevronDown className={`h-4 w-4 transition-transform ${mobileSubmenuOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileSubmenuOpen && (
              <div className="ml-4 flex flex-col gap-1">
                {totalPosLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => { setIsOpen(false); setMobileSubmenuOpen(false); }}
                    className="px-4 py-2 rounded-lg text-sm text-muted-foreground hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}

            {mainNavLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={`px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  location.pathname === link.to
                    ? "text-secondary bg-secondary/5"
                    : "text-muted-foreground hover:text-secondary"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full mt-2 font-semibold">
              <Link to="/simulacao" onClick={() => setIsOpen(false)}>Simular Agora</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
