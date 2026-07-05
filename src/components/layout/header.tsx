"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  ChevronDown,
  ChevronRight,
  ArrowUpRight,
  X,
} from "lucide-react";

function IconMinhaConta({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 15.504 15.503" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M7.75195 10.001C8.99455 10.001 10.002 8.9937 10.002 7.75101C10.002 6.50837 8.99455 5.50101 7.75195 5.50101C6.50931 5.50101 5.50195 6.50837 5.50195 7.75101C5.50195 8.9937 6.50931 10.001 7.75195 10.001Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M15.002 8.106V7.396C15.002 6.886 14.619 6.458 14.112 6.402L13.018 6.28L12.515 5.066L13.203 4.207C13.521 3.809 13.49 3.236 13.129 2.875L12.627 2.373C12.267 2.013 11.693 1.981 11.295 2.299L10.436 2.987L9.222 2.484L9.1 1.39C9.044 0.884 8.616 0.5 8.106 0.5H7.396C6.886 0.5 6.458 0.883 6.402 1.39L6.28 2.484L5.066 2.987L4.207 2.3C3.809 1.982 3.236 2.013 2.875 2.374L2.373 2.876C2.013 3.236 1.981 3.81 2.299 4.208L2.987 5.067L2.484 6.281L1.39 6.403C0.884 6.459 0.5 6.887 0.5 7.397V8.107C0.5 8.617 0.883 9.045 1.39 9.101L2.484 9.223L2.987 10.437L2.3 11.296C1.982 11.694 2.013 12.268 2.374 12.628L2.876 13.13C3.236 13.49 3.81 13.522 4.208 13.204L5.067 12.516L6.281 13.019L6.403 14.113C6.459 14.619 6.887 15.003 7.397 15.003H8.107C8.617 15.003 9.045 14.62 9.101 14.113L9.223 13.019L10.437 12.516L11.296 13.204C11.694 13.522 12.267 13.491 12.628 13.13L13.13 12.628C13.49 12.268 13.522 11.694 13.204 11.296L12.517 10.437L13.02 9.223L14.114 9.101C14.62 9.045 15.004 8.617 15.004 8.107L15.002 8.106Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function IconMeusPedidos({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 15 15.8415" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M3.611 8.18V4.895L10.611 1.784" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M7.921 0.589L14.5 3.513L7.921 6.436C7.652 6.556 7.347 6.556 7.079 6.436L0.5 3.513L7.079 0.589C7.348 0.47 7.653 0.47 7.921 0.589Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M0.5 3.513V11.654C0.5 12.063 0.742 12.435 1.116 12.601L7.079 15.252C7.348 15.371 7.653 15.371 7.921 15.252L13.884 12.601C14.258 12.435 14.5 12.063 14.5 11.654V3.513" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M7.5 6.526V15.251" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function IconSair({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 14.8889 14.8889" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M8.278 0.5H12.167C13.394 0.5 14.389 1.494 14.389 2.722V12.167C14.389 13.394 13.394 14.389 12.167 14.389H8.278" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4.944 11.333L8.833 7.444L4.944 3.556" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M8.833 7.444H0.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function IconEntrar({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" className={className} aria-hidden>
      <path d="M10.8335 3.05556H14.7224C15.9502 3.05556 16.9446 4.05 16.9446 5.27778V14.7222C16.9446 15.95 15.9502 16.9444 14.7224 16.9444H10.8335" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M7.5 13.8889L11.3889 10L7.5 6.11111" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M11.389 10H3.05566" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function IconCarrinho({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" className={className} aria-hidden>
      <path fillRule="evenodd" clipRule="evenodd" d="M11.1963 2.34488C11.5583 2.14376 12.0146 2.27394 12.2158 2.6359L14.502 6.75016H17.0605C17.4748 6.75016 17.8105 7.08594 17.8105 7.50016C17.8105 7.9143 17.4747 8.25016 17.0605 8.25016H16.5L15.9609 14.7287C15.8423 16.1546 14.6502 17.2501 13.2207 17.2502H6.40039C4.97093 17.2501 3.77876 16.1546 3.66016 14.7287L3.12109 8.25016H2.56055C2.14639 8.25016 1.81063 7.9143 1.81055 7.50016C1.81055 7.08594 2.14633 6.75016 2.56055 6.75016H5.11914L7.40527 2.6359C7.60648 2.27394 8.06277 2.14376 8.4248 2.34488C8.78672 2.54611 8.91694 3.00241 8.71582 3.36442L6.83496 6.75016H12.7861L10.9053 3.36442C10.7042 3.00241 10.8344 2.54611 11.1963 2.34488ZM4.625 8.25016L5.15527 14.6037C5.2093 15.251 5.75044 15.7501 6.40039 15.7502H13.2207C13.8708 15.7501 14.412 15.2513 14.4658 14.6037L14.9961 8.25016H4.625Z" fill="currentColor"/>
    </svg>
  );
}
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/features/auth/use-auth";
import { useCartStore } from "@/features/cart/cart-store";
import { CartSidepanel } from "@/components/cart/cart-sidepanel";
import { useHeaderTheme } from "@/hooks/use-header-theme";
import { mockProducts, mockCategories } from "@/mocks";

const staticNavItems = [
  { label: "Eventos", href: "/eventos" },
  { label: "Sobre", href: "/sobre" },
  { label: "Contato", href: "/contato" },
];

const themeStyles = {
  light: {
    header: "bg-[rgba(253,252,251,0.08)] border-[rgba(253,252,251,0.12)]",
    text: "text-[#fdfcfb]",
    navText: "text-[rgba(253,252,251,0.7)]",
    navHover: "hover:text-[#fdfcfb] hover:bg-[rgba(253,252,251,0.08)]",
    chevronBg: "bg-[rgba(253,252,251,0.12)]",
    actionBg: "bg-[rgba(253,252,251,0.08)] hover:bg-[rgba(253,252,251,0.16)]",
    badgeBg: "bg-[#fdfcfb] text-[#2b2927]",
    mobileBtn: "text-[#fdfcfb]/70 hover:text-[#fdfcfb] hover:bg-[rgba(253,252,251,0.12)]",
  },
  dark: {
    header: "bg-[rgba(43,41,39,0.08)] border-[rgba(43,41,39,0.08)]",
    text: "text-[#2b2927]",
    navText: "text-[#6a6662]",
    navHover: "hover:text-[#2b2927] hover:bg-[rgba(43,41,39,0.06)]",
    chevronBg: "bg-[rgba(43,41,39,0.08)]",
    actionBg: "bg-[rgba(43,41,39,0.08)] hover:bg-[rgba(43,41,39,0.14)]",
    badgeBg: "bg-[#2b2927] text-[#fdfcfb]",
    mobileBtn: "text-[#2b2927]/70 hover:text-[#2b2927] hover:bg-[rgba(43,41,39,0.08)]",
  },
} as const;

export function Header() {
  const { customer, access, logout } = useAuth();
  const itemCount = useCartStore((s) => s.itemCount());
  const openCart = useCartStore((s) => s.openCart);
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";
  const initialHeaderTheme = isHome ? "light" : "dark";
  const headerTheme = useHeaderTheme(initialHeaderTheme);

  const t = themeStyles[headerTheme];

  const isDarkHeader = headerTheme === "light";
  const dropdownBg = isDarkHeader ? "bg-[rgba(253,252,251,0.08)]" : "bg-[rgba(43,41,39,0.08)]";
  const dropdownBorder = isDarkHeader ? "border-[rgba(253,252,251,0.16)]" : "border-[rgba(43,41,39,0.16)]";
  const dropdownText = isDarkHeader ? "text-[#fdfcfb]" : "text-[#2b2927]";
  const dropdownHoverBg = isDarkHeader ? "hover:bg-[rgba(253,252,251,0.08)]" : "hover:bg-[rgba(43,41,39,0.08)]";

  // Mobile expandable overlays (search + nav menu)
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileQuery, setMobileQuery] = useState("");
  const mobileInputRef = useRef<HTMLInputElement>(null);
  const overlaysOpen = searchOpen || menuOpen;

  const mobileResults = (
    mobileQuery.trim()
      ? mockProducts.filter((p) =>
          p.name.toLowerCase().includes(mobileQuery.toLowerCase().trim())
        )
      : mockProducts.filter((p) => p.featured)
  ).slice(0, 8);

  const openSearch = useCallback(() => {
    setSearchOpen(true);
    setMenuOpen(false);
  }, []);

  const openMenu = useCallback(() => {
    setMenuOpen(true);
    setSearchOpen(false);
  }, []);

  const closeOverlays = useCallback(() => {
    setSearchOpen(false);
    setMenuOpen(false);
    setMobileQuery("");
    mobileInputRef.current?.blur();
  }, []);

  const submitSearch = useCallback(() => {
    const q = mobileQuery.trim();
    router.push(q ? `/loja?q=${encodeURIComponent(q)}` : "/loja");
    closeOverlays();
  }, [mobileQuery, router, closeOverlays]);

  useEffect(() => {
    if (overlaysOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [overlaysOpen]);

  useEffect(() => {
    if (!overlaysOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeOverlays();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [overlaysOpen, closeOverlays]);

  const mobileMenuItems = [
    { label: "Produtos", type: "menu" as const },
    { label: "Categorias", type: "menu" as const },
    { label: "Eventos", href: "/eventos" },
    { label: "Sobre", href: "/sobre" },
    { label: "Contato", href: "/contato" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 py-2">
      {/* Mobile overlay backdrop */}
      <div
        onClick={closeOverlays}
        className={`fixed inset-0 bg-[rgba(43,41,39,0.9)] transition-opacity duration-[600ms] ease-out lg:hidden ${
          overlaysOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <div
        className={`relative z-10 mx-auto flex max-w-[1440px] flex-col gap-4 overflow-hidden border px-4 py-4 backdrop-blur-[30px] transition-all duration-500 ease-out lg:flex-row lg:items-center lg:justify-between lg:gap-0 lg:overflow-visible lg:pl-8 lg:pr-4 ${t.header} ${
          isHome || overlaysOpen ? "rounded-[32px] lg:rounded-full" : "rounded-full"
        }`}
      >
        {/* Nav bar row */}
        <div className="flex items-center justify-between lg:contents">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 lg:w-[128px]">
            <span
              className={`font-heading text-2xl leading-8 tracking-[-0.6px] whitespace-nowrap transition-colors duration-500 ${t.text}`}
            >
              recreio.estética
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex lg:items-center lg:justify-center lg:gap-6 flex-1">
            {/* Produtos Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger
                className={`group flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium leading-5 tracking-[-0.2px] transition-colors duration-300 outline-none ${t.navText} ${t.navHover}`}
              >
                Produtos
                <span
                  className={`flex items-center rounded-full p-[2px] transition-colors duration-500 ${t.chevronBg}`}
                >
                  <ChevronDown className="h-3 w-3 transition-transform duration-300 group-data-[popup-open]:rotate-180 group-data-[open]:rotate-180" />
                </span>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="center"
                sideOffset={8}
                className={`w-[272px] rounded-[32px] border ${dropdownBorder} ${dropdownBg} p-3 backdrop-blur-[30px] shadow-none flex flex-col gap-0`}
              >
                <Link href="/loja" onClick={closeOverlays} className={`group flex items-center justify-between rounded-[999px] px-4 py-3 transition-colors ${dropdownHoverBg}`}>
                  <span className={`font-sans text-sm font-medium ${dropdownText}`}>Todos os produtos</span>
                  <ChevronRight className={`h-5 w-5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100 ${dropdownText}`} />
                </Link>
                {mockCategories.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/loja?category=${c.slug}`}
                    onClick={closeOverlays}
                    className={`group flex items-center justify-between rounded-[999px] px-4 py-3 transition-colors ${dropdownHoverBg}`}
                  >
                    <span className={`font-sans text-sm font-medium ${dropdownText}`}>{c.name}</span>
                    <ChevronRight className={`h-5 w-5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100 ${dropdownText}`} />
                  </Link>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Categorias — opens dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger
                className={`group flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium leading-5 tracking-[-0.2px] transition-colors duration-300 outline-none ${t.navText} ${t.navHover}`}
              >
                Categorias
                <span
                  className={`flex items-center rounded-full p-[2px] transition-colors duration-500 ${t.chevronBg}`}
                >
                  <ChevronDown className="h-3 w-3 transition-transform duration-300 group-data-[popup-open]:rotate-180 group-data-[open]:rotate-180" />
                </span>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="center"
                sideOffset={8}
                className={`w-[272px] rounded-[32px] border ${dropdownBorder} ${dropdownBg} p-3 backdrop-blur-[30px] shadow-none flex flex-col gap-0`}
              >
                {mockCategories.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/loja?category=${c.slug}`}
                    onClick={closeOverlays}
                    className={`group flex items-center justify-between rounded-[999px] px-4 py-3 transition-colors ${dropdownHoverBg}`}
                  >
                    <span className={`font-sans text-sm font-medium ${dropdownText}`}>{c.name}</span>
                    <ChevronRight className={`h-5 w-5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100 ${dropdownText}`} />
                  </Link>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Static links */}
            {staticNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3 py-2 text-sm font-medium leading-5 tracking-[-0.2px] transition-colors duration-300 ${t.navText} ${t.navHover}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2 lg:w-[128px] lg:justify-end">
            {/* User pill — desktop only */}
            <div className="hidden lg:block">
              {access.isLoggedIn ? (
                <DropdownMenu>
                  <DropdownMenuTrigger
                    className={`inline-flex items-center gap-2 rounded-full pl-2 pr-3 py-[6px] text-sm font-medium leading-5 tracking-[-0.2px] transition-all duration-500 ${t.text} ${t.actionBg}`}
                  >
                    <IconEntrar className="h-5 w-5 shrink-0" />
                    <span className="whitespace-nowrap">Olá, {customer?.firstName ?? "Conta"}</span>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    sideOffset={8}
                    className="w-max min-w-[200px] rounded-[32px] border border-[rgba(255,255,255,0.16)] bg-[rgba(253,252,251,0.16)] p-0 px-2 pt-4 pb-2 backdrop-blur-[10px] shadow-none"
                  >
                    {/* User info */}
                    <div className="px-2">
                      <div className="flex flex-col border-b border-[rgba(253,252,251,0.08)] pb-5 pt-2">
                        <span className="font-sans text-sm font-semibold leading-5 text-[#fdfcfb]">
                          {customer?.firstName} {customer?.lastName}
                        </span>
                        <span className="font-sans text-sm font-normal leading-5 text-[#fdfcfb]">
                          {customer?.email}
                        </span>
                      </div>
                    </div>

                    {/* Menu items + Logout */}
                    <div className="flex flex-col pt-2 pb-0">
                      <Link
                        href="/minha-conta"
                        className="flex items-center justify-between gap-2 rounded-[24px] px-3 py-[10px] text-[#fdfcfb] transition-colors hover:bg-[rgba(253,252,251,0.08)]"
                      >
                        <span className="font-sans text-sm font-medium leading-5">Minha conta</span>
                        <IconMinhaConta className="h-[15px] w-[15px] shrink-0" />
                      </Link>
                      <Link
                        href="/meus-pedidos"
                        className="flex items-center justify-between gap-2 rounded-[24px] px-3 py-[10px] text-[#fdfcfb] transition-colors hover:bg-[rgba(253,252,251,0.08)]"
                      >
                        <span className="font-sans text-sm font-medium leading-5">Meus pedidos</span>
                        <IconMeusPedidos className="h-[15px] w-[15px] shrink-0" />
                      </Link>
                      <button
                        onClick={logout}
                        className="flex w-full items-center justify-between gap-2 rounded-[24px] px-3 py-[10px] text-[#fdfcfb] transition-colors hover:bg-[rgba(253,252,251,0.08)]"
                      >
                        <span className="font-sans text-sm font-medium leading-5">Sair</span>
                        <IconSair className="h-[15px] w-[15px] shrink-0" />
                      </button>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link
                  href={`/login?redirect=${encodeURIComponent(pathname)}`}
                  className={`inline-flex items-center gap-2 rounded-full pl-2 pr-3 py-[6px] text-sm font-medium leading-5 tracking-[-0.2px] transition-all duration-500 ${t.text} ${t.actionBg}`}
                >
                  <IconEntrar className="h-5 w-5 shrink-0" />
                  <span>Entrar</span>
                </Link>
              )}
            </div>

            {/* Cart pill */}
            <button
              onClick={openCart}
              aria-label="Abrir carrinho"
              className={`inline-flex items-center gap-1 rounded-full px-3 py-2.5 text-sm font-medium leading-5 tracking-[-0.2px] transition-all duration-500 lg:px-2 lg:py-[6px] ${t.text} ${t.actionBg}`}
            >
              <IconCarrinho className="h-5 w-5 shrink-0" />
              <span className="w-5 text-center">{itemCount}</span>
            </button>

            {/* Mobile menu toggle / close — mobile only */}
            <button
              onClick={overlaysOpen ? closeOverlays : openMenu}
              aria-label={overlaysOpen ? "Fechar" : "Abrir menu"}
              className={`inline-flex items-center justify-center rounded-full px-3 py-2.5 transition-colors lg:hidden ${t.text} ${t.actionBg}`}
            >
              {overlaysOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile search — homepage only, fades out when the menu opens */}
        {isHome && (
          <div
            className={`grid transition-[grid-template-rows,opacity] duration-[600ms] ease-out lg:hidden ${
              menuOpen ? "pointer-events-none grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"
            }`}
          >
            <div className="overflow-hidden">
            {/* Search input */}
            <div className="flex w-full items-center justify-between rounded-full border border-[rgba(43,41,39,0.16)] bg-[#faf9f7] py-[7px] pl-6 pr-[7px] backdrop-blur-[10px]">
              <input
                ref={mobileInputRef}
                type="text"
                value={mobileQuery}
                onChange={(e) => setMobileQuery(e.target.value)}
                onFocus={openSearch}
                onKeyDown={(e) => {
                  if (e.key === "Enter") submitSearch();
                }}
                placeholder="O que você procura?"
                aria-label="Buscar produtos"
                autoComplete="off"
                spellCheck={false}
                className="min-w-0 flex-1 bg-transparent font-sans text-base leading-6 text-[#2b2927] outline-none placeholder:text-[#8f877e]"
              />
              <button
                type="button"
                onClick={submitSearch}
                aria-label="Buscar"
                className="flex items-center justify-center rounded-full bg-[#2b2927] p-3 transition-transform duration-200 active:scale-95"
              >
                <ArrowUpRight className="h-5 w-5 text-[#fdfcfb]" />
              </button>
            </div>

            {/* Featured products — expands on tap */}
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-[600ms] ease-out ${
                searchOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="pt-4">
                  <div className="flex items-center justify-between pb-4 pt-2">
                    <span className="font-sans text-sm font-medium leading-5 text-[rgba(253,252,251,0.48)]">
                      Produtos em destaque
                    </span>
                  </div>
                  <div className="flex max-h-[55vh] flex-col gap-2 overflow-y-auto pr-2 [mask-image:linear-gradient(to_bottom,black_calc(100%-32px),transparent)]">
                    {mobileResults.map((product) => (
                      <Link
                        key={product.id}
                        href={`/loja/${product.slug}`}
                        onClick={closeOverlays}
                        className="flex items-center gap-4 rounded-2xl transition-colors hover:bg-[rgba(253,252,251,0.06)]"
                      >
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl">
                          <Image
                            src={product.images[0]?.url ?? "/images/placeholder.svg"}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                        <span className="min-w-0 flex-1 truncate font-sans text-base font-medium leading-6 text-[#fdfcfb]">
                          {product.name}
                        </span>
                        <ChevronRight className="h-5 w-5 shrink-0 text-[#fdfcfb]" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            </div>
          </div>
        )}

        {/* Mobile nav menu — expands from the hamburger */}
        <div
          className={`grid transition-[grid-template-rows] duration-[600ms] ease-out lg:hidden ${
            menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <div className="flex flex-col gap-2 px-4 pt-2">
              {mobileMenuItems.map((item, i) => {
                const rowClass = `flex items-center justify-between gap-4 pb-4 pt-2 text-left transition-[opacity,transform] duration-300 ease-out ${
                  menuOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
                } ${
                  i < mobileMenuItems.length - 1
                    ? "border-b border-[rgba(253,252,251,0.08)]"
                    : ""
                }`;
                const itemStyle = {
                  transitionDelay: menuOpen ? `${600 + i * 60}ms` : "0ms",
                };
                const labelClass =
                  "font-sans text-base font-medium leading-6 text-[#fdfcfb]";
                return item.type === "menu" ? (
                  <DropdownMenu key={item.label}>
                    <DropdownMenuTrigger
                      style={itemStyle}
                      className={`${rowClass} w-full outline-none`}
                    >
                      <span className={labelClass}>{item.label}</span>
                      <ChevronRight className="h-5 w-5 shrink-0 text-[#fdfcfb]" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="start"
                      sideOffset={8}
                      className="w-[272px] rounded-[32px] border border-[rgba(253,252,251,0.16)] bg-[rgba(253,252,251,0.08)] p-3 backdrop-blur-[30px] shadow-none flex flex-col gap-0 z-[200]"
                    >
                      <Link href="/loja" onClick={closeOverlays} className="group flex items-center justify-between rounded-[999px] px-4 py-3 transition-colors hover:bg-[rgba(253,252,251,0.08)]">
                        <span className="font-sans text-sm font-medium text-[#fdfcfb]">Todos os produtos</span>
                        <ChevronRight className="h-5 w-5 shrink-0 text-[#fdfcfb] opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                      {mockCategories.map((c) => (
                        <Link
                          key={c.slug}
                          href={`/loja?category=${c.slug}`}
                          onClick={closeOverlays}
                          className="group flex items-center justify-between rounded-[999px] px-4 py-3 transition-colors hover:bg-[rgba(253,252,251,0.08)]"
                        >
                          <span className="font-sans text-sm font-medium text-[#fdfcfb]">{c.name}</span>
                          <ChevronRight className="h-5 w-5 shrink-0 text-[#fdfcfb] opacity-0 transition-opacity group-hover:opacity-100" />
                        </Link>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeOverlays}
                    style={itemStyle}
                    className={rowClass}
                  >
                    <span className={labelClass}>{item.label}</span>
                    <ChevronRight className="h-5 w-5 shrink-0 text-[#fdfcfb]" />
                  </Link>
                );
              })}

              <Link
                href={access.isLoggedIn ? "/minha-conta" : `/login?redirect=${encodeURIComponent(pathname)}`}
                onClick={closeOverlays}
                style={{
                  transitionDelay: menuOpen
                    ? `${600 + mobileMenuItems.length * 60}ms`
                    : "0ms",
                }}
                className={`mt-2 flex items-center justify-center rounded-full border border-[#e4dfd8] px-6 py-3 font-sans text-base leading-6 tracking-[0.4px] text-[#fdfcfb] transition-[opacity,transform,background-color] duration-300 ease-out hover:bg-[rgba(253,252,251,0.06)] ${
                  menuOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
                }`}
              >
                {access.isLoggedIn ? "Minha conta" : "Entrar com sua conta"}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <CartSidepanel />
    </header>
  );
}
