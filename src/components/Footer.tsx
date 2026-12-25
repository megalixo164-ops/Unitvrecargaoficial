import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ShieldCheck, Clock, ExternalLink } from 'lucide-react';
import { useSiteConfig } from '../context/ConfigContext';

export const Footer: React.FC = () => {
  const { config, getWhatsAppLink } = useSiteConfig();

  return (
    <footer className="bg-[#070b14] text-slate-300 border-t border-white/[0.08] relative overflow-hidden">
      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Column 1: Brand & Commercial Identity (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-2.5 bg-white px-3.5 py-2 rounded-xl">
              <picture className="shrink-0">
                <source srcSet="/assets/images/logo_unitv.webp" type="image/webp" />
                <img
                  src={config.officialLogoUrl}
                  alt="Logotipo Oficial UniTV"
                  width={30}
                  height={30}
                  loading="lazy"
                  decoding="async"
                  className="h-7.5 w-7.5 object-contain"
                />
              </picture>
              <span className="font-display font-bold text-lg text-slate-950 tracking-[-0.03em]">
                UniTV
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-[1.7] max-w-sm">
              Portal comercial autorizado especializado em planos de acesso, códigos de recarga de 16 dígitos,
              orientação de teste inicial e suporte técnico passo a passo para dispositivos Android.
            </p>
            <div className="pt-1 space-y-2.5 text-xs text-slate-400 tracking-[0.01em]">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-orange-400 shrink-0" aria-hidden="true" />
                <span>{config.whatsapp.supportHours}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>
                  Atendimento verificado via WhatsApp:{' '}
                  <span className="font-mono-tabular text-slate-200">{config.whatsapp.formattedNumber}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Navegação Principal (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-[12px] font-bold tracking-[0.04em] uppercase text-white">Navegação</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-white transition-colors inline-block py-0.5">
                  Página Inicial
                </Link>
              </li>
              <li>
                <Link to="/teste-gratis" className="text-slate-400 hover:text-white transition-colors inline-block py-0.5">
                  Teste Grátis UniTV
                </Link>
              </li>
              <li>
                <Link to="/planos" className="text-slate-400 hover:text-white transition-colors inline-block py-0.5">
                  Planos e Preços
                </Link>
              </li>
              <li>
                <Link to="/avaliacoes" className="text-slate-400 hover:text-white transition-colors inline-block py-0.5">
                  Avaliações de Clientes
                </Link>
              </li>
              <li>
                <Link to="/como-funciona" className="text-slate-400 hover:text-white transition-colors inline-block py-0.5">
                  Como Funciona
                </Link>
              </li>
              <li>
                <Link to="/como-instalar" className="text-slate-400 hover:text-white transition-colors inline-block py-0.5">
                  Como Instalar
                </Link>
              </li>
              <li>
                <Link to="/dispositivos-compativeis" className="text-slate-400 hover:text-white transition-colors inline-block py-0.5">
                  Dispositivos Compatíveis
                </Link>
              </li>
              <li>
                <Link to="/duvidas-frequentes" className="text-slate-400 hover:text-white transition-colors inline-block py-0.5">
                  Dúvidas Frequentes
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-slate-400 hover:text-white transition-colors inline-block py-0.5">
                  Blog e Tutoriais
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Guias Rápidos & Buscas Comuns (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-[12px] font-bold tracking-[0.04em] uppercase text-white">Guias Mais Acessados</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/blog/unitv-preco-planos-e-como-contratar"
                  className="text-slate-400 hover:text-white transition-colors inline-block py-0.5"
                >
                  Unitv: preço, planos e como contratar
                </Link>
              </li>
              <li>
                <Link
                  to="/blog/onde-comprar-recarga-unitv-com-seguranca"
                  className="text-slate-400 hover:text-white transition-colors inline-block py-0.5"
                >
                  Onde comprar recarga UniTV com segurança
                </Link>
              </li>
              <li>
                <Link
                  to="/blog/como-comprar-recarga-unitv-16-digitos"
                  className="text-slate-400 hover:text-white transition-colors inline-block py-0.5"
                >
                  Recarga UniTV com código de 16 dígitos
                </Link>
              </li>
              <li>
                <Link
                  to="/blog/qual-o-melhor-plano-unitv"
                  className="text-slate-400 hover:text-white transition-colors inline-block py-0.5"
                >
                  Qual o melhor plano UniTV (PIX)
                </Link>
              </li>
              <li>
                <Link
                  to="/blog/como-renovar-unitv"
                  className="text-slate-400 hover:text-white transition-colors inline-block py-0.5"
                >
                  Como renovar UniTV pelo WhatsApp
                </Link>
              </li>
              <li>
                <Link
                  to="/blog/unitv-e-bom-conheca-suas-caracteristicas"
                  className="text-slate-400 hover:text-white transition-colors inline-block py-0.5"
                >
                  UniTV é bom? Veja características
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Atendimento Direto & Legal (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-[12px] font-bold tracking-[0.04em] uppercase text-white">Canais de Atendimento</h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-[1.65]">
              Solicite suporte de instalação, consulte o teste grátis ou adquira seu código de recarga diretamente
              pelo nosso WhatsApp oficial.
            </p>
            <a
              href={getWhatsAppLink('home')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-white bg-[#059669] hover:bg-[#047857] rounded-xl transition-all shadow-[0_6px_20px_-8px_rgba(5,150,105,0.5)] active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Falar no WhatsApp Agora</span>
            </a>

            <div className="pt-4 border-t border-white/[0.08] space-y-2 text-xs">
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-slate-400">
                <Link to="/contato" className="hover:text-white transition-colors">
                  Contato
                </Link>
                <Link to="/politica-de-privacidade" className="hover:text-white transition-colors">
                  Política de Privacidade (LGPD)
                </Link>
                <Link to="/termos-de-uso" className="hover:text-white transition-colors">
                  Termos de Uso
                </Link>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>Sitemap XML</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Commercial Disclaimer & Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/[0.08] space-y-4">
          <p className="text-xs text-slate-400 leading-relaxed max-w-5xl">
            <strong className="text-slate-200 font-semibold">Aviso Comercial e Transparência:</strong>{' '}
            {config.commercialDisclaimer}
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} {config.brandName} — {config.portalSubtitle}. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
