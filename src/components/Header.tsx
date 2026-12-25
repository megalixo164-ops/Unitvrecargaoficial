import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle, ChevronRight } from 'lucide-react';
import { useSiteConfig } from '../context/ConfigContext';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { config, getWhatsAppLink } = useSiteConfig();

  const getPageMessageKey = () => {
    const path = location.pathname;
    if (path.startsWith('/teste-gratis')) return 'freeTrial';
    if (path.startsWith('/planos')) return 'plans';
    if (path.startsWith('/como-instalar')) return 'installation';
    if (path.startsWith('/como-funciona')) return 'howItWorks';
    if (path.startsWith('/dispositivos-compativeis')) return 'compatibility';
    if (path.startsWith('/duvidas-frequentes')) return 'faq';
    if (path.startsWith('/blog')) return 'blog';
    if (path.startsWith('/contato')) return 'contact';
    return 'home';
  };

  const primaryNavLinks = [
    { label: 'Teste Grátis', path: '/teste-gratis' },
    { label: 'Planos', path: '/planos' },
    { label: 'Como Instalar', path: '/como-instalar' },
    { label: 'Clientes', path: '/avaliacoes' },
    { label: 'Blog', path: '/blog' },
  ];

  const allMobileLinks = [
    { label: 'Página Inicial', path: '/' },
    { label: 'Teste Grátis de 3 Dias', path: '/teste-gratis' },
    { label: 'Planos e Preços', path: '/planos' },
    { label: 'Avaliações de Clientes (+10 mil)', path: '/avaliacoes' },
    { label: 'Como Funciona', path: '/como-funciona' },
    { label: 'Como Instalar', path: '/como-instalar' },
    { label: 'Dispositivos Compatíveis', path: '/dispositivos-compativeis' },
    { label: 'Dúvidas Frequentes', path: '/duvidas-frequentes' },
    { label: 'Blog e Tutoriais', path: '/blog' },
    { label: 'Contato', path: '/contato' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 w-full max-w-full overflow-x-clip bg-white/92 backdrop-blur-xl border-b border-slate-200/75">
      {/* Slim editorial announcement bar (no decorative status dots or rainbow bar) */}
      <div className="bg-[#070b14] text-slate-300 border-b border-white/[0.06] text-[11px] sm:text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-3 overflow-hidden">
          <div className="flex items-center gap-2 min-w-0 flex-1 tracking-[0.01em]">
            <span className="font-semibold text-white shrink-0">UniTV Oficial</span>
            <span aria-hidden="true" className="text-slate-600 shrink-0">·</span>
            <span className="truncate min-w-0 text-slate-300">
              A partir de <strong className="font-mono-tabular text-white font-semibold">R$ 24,15/mês</strong> no Anual · Código entregue na hora via PIX
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 shrink-0 font-medium">
            <Link to="/teste-gratis" className="text-slate-300 hover:text-white transition-colors">
              Teste Grátis 3 Dias
            </Link>
            <span aria-hidden="true" className="text-slate-700">·</span>
            <Link to="/planos" className="text-orange-400 hover:text-orange-300 transition-colors">
              Ver Planos →
            </Link>
          </div>
        </div>
      </div>

      {/* Main 3-zone top bar: clean typography links with underline indicator */}
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8 h-[68px]">
        {/* Zone 1: Brand lockup */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2.5 text-slate-950 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 rounded-lg"
          aria-label="UniTV Página Inicial"
        >
          <picture className="shrink-0">
            <source srcSet="/assets/images/logo_unitv.webp" type="image/webp" />
            <img
              src={config.officialLogoUrl}
              alt="Logotipo Oficial UniTV"
              width={34}
              height={34}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="h-8.5 w-8.5 object-contain mix-blend-multiply"
            />
          </picture>
          <span className="font-display font-bold text-[22px] tracking-[-0.03em]">UniTV</span>
        </Link>

        {/* Zone 2: Clean typographic nav links with subtle active underline */}
        <nav aria-label="Navegação Principal" className="hidden md:flex items-center gap-7 lg:gap-8 text-[14px]">
          {primaryNavLinks.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? 'text-slate-950 font-bold'
                    : 'text-slate-600 font-medium hover:text-slate-950'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full transition-opacity duration-150 ${
                    active ? 'bg-[#ea580c] opacity-100' : 'opacity-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single crisp primary action + mobile trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={getWhatsAppLink(getPageMessageKey())}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 sm:px-5 py-2 text-[13px] font-bold text-white bg-[#059669] hover:bg-[#047857] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 shadow-[0_1px_2px_rgba(5,150,105,0.2),0_6px_16px_-6px_rgba(5,150,105,0.45)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">WhatsApp</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] p-2 rounded-xl text-slate-800 hover:text-slate-950 bg-slate-100 hover:bg-slate-200/80 transition-colors active:scale-[0.96]"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-2xl max-h-[calc(100dvh-6rem)] overflow-y-auto">
          <div className="divide-y divide-slate-100 border border-slate-200/80 rounded-2xl overflow-hidden bg-white">
            {allMobileLinks.map((item) => {
              const active = isActive(item.path);
              const isPlans = item.path === '/planos';
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`min-h-[48px] flex items-center justify-between gap-2 px-4 py-3 text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-[#070b14] text-white'
                      : isPlans
                        ? 'bg-orange-50/70 text-slate-950 hover:bg-orange-50'
                        : 'text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="truncate">{item.label}</span>
                    {isPlans && !active && (
                      <span className="text-[11px] font-mono-tabular font-semibold text-orange-700 shrink-0">
                        · R$ 29,90+
                      </span>
                    )}
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-orange-400' : 'text-slate-400'
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          <div className="pt-1">
            <a
              href={getWhatsAppLink(getPageMessageKey())}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-bold text-white bg-[#059669] hover:bg-[#047857] rounded-xl shadow-sm active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Falar com Suporte no WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
