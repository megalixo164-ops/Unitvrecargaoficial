import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageCircle,
  ChevronDown,
  ArrowRight,
  Tv,
  Smartphone,
  HelpCircle,
  BookOpen,
  Layers,
  ShieldCheck,
  Zap,
  Wifi,
  Lock,
  Download,
} from 'lucide-react';
import { useSiteConfig } from '../context/ConfigContext';
import { SEOHead } from '../components/SEOHead';
import { FAQ_ITEMS } from '../data/faqData';
import { CustomerTestimonialsSection } from '../components/CustomerTestimonialsSection';
import { PlanGiftCardGrid } from '../components/PlanGiftCardGrid';

export const HomePage: React.FC = () => {
  const { config, getWhatsAppLink } = useSiteConfig();
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const salesFaqs = FAQ_ITEMS.slice(0, 5);

  const annualPlan = config.plans.find((p) => p.id === 'anual') || config.plans[3];
  const monthlyPlan = config.plans.find((p) => p.id === 'mensal') || config.plans[0];
  const quarterlyPlan = config.plans.find((p) => p.id === 'trimestral') || config.plans[1];

  const homeSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'UniTV',
      operatingSystem: 'Android TV, Google TV, Fire OS, Android 5.0+',
      applicationCategory: 'MultimediaApplication',
      description:
        'Plataforma digital de entretenimento para Smart TVs Android, TV Box, Amazon Fire TV Stick e dispositivos móveis Android.',
      offers: config.plans.map((plan) => ({
        '@type': 'Offer',
        name: plan.name,
        price: plan.price.replace(/[^\d,]/g, '').replace(',', '.'),
        priceCurrency: 'BRL',
        availability: 'https://schema.org/InStock',
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: salesFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];

  const quickInstallDevices = [
    {
      title: 'TV Box Android',
      subtitle: 'Instalação rápida via Downloader ou USB',
      path: '/como-instalar?dispositivo=tv-box',
      icon: Layers,
    },
    {
      title: 'Smart TV Android / Google TV',
      subtitle: 'TCL, Philips, Philco, Sony e AOC',
      path: '/como-instalar?dispositivo=smart-tv-android',
      icon: Tv,
    },
    {
      title: 'Amazon Fire TV Stick',
      subtitle: 'Código direto no app Downloader',
      path: '/como-instalar?dispositivo=fire-tv-stick',
      icon: Zap,
    },
    {
      title: 'Celular e Tablet Android',
      subtitle: 'App Mobile APK + permissões simples',
      path: '/como-instalar?dispositivo=celular-android',
      icon: Smartphone,
    },
  ];

  const usageProTips = [
    {
      kicker: 'Antes de Ativar',
      title: 'Vincular Conta no App UniTV',
      description:
        'Essencial ao criar seu acesso ou ativar seu código de recarga UniTV. Vincular seu e-mail ou número no menu Perfil garante a segurança da sua assinatura caso troque ou formate o aparelho.',
      linkPath: '/blog/recarga-unitv-como-comprar-e-ativar',
      linkLabel: 'Ver como comprar e ativar recarga',
      icon: Lock,
    },
    {
      kicker: 'Estabilidade Máxima',
      title: 'Melhore a Conexão na TV Box e Smart TV',
      description:
        'Para assistir canais ao vivo e conteúdos em Alta Definição (HD/FHD/4K) sem travamentos, prefira conectar sua TV Box ou Smart TV via cabo de rede (Ethernet) ou Wi-Fi 5GHz com pelo menos 15 Mbps.',
      linkPath: '/como-funciona',
      linkLabel: 'Ver requisitos de conexão',
      icon: Wifi,
    },
    {
      kicker: 'Dispositivo Ideal',
      title: 'Qual Aparelho Usar com a UniTV?',
      description:
        'O aplicativo oficial roda de forma nativa em qualquer TV Box Android, Smart TV Android, Fire TV Stick e Celular Android. Tem TV Samsung ou LG? Basta conectar um Fire Stick ou TV Box na porta HDMI.',
      linkPath: '/dispositivos-compativeis',
      linkLabel: 'Consultar aparelhos compatíveis',
      icon: Tv,
    },
  ];

  const topicHubCards = [
    {
      title: 'Como Instalar no seu Aparelho',
      description: 'Passo a passo rápido para Smart TV Android, TV Box, Fire TV Stick e Celular.',
      path: '/como-instalar',
      linkText: 'Abrir Guia de Instalação',
      icon: Tv,
    },
    {
      title: 'Aparelhos e TVs Compatíveis',
      description: 'Consulte se sua TV aceita instalação direta ou como usar em Samsung e LG.',
      path: '/dispositivos-compativeis',
      linkText: 'Verificar Compatibilidade',
      icon: Smartphone,
    },
    {
      title: 'Como Funciona a UniTV',
      description: 'Entenda a plataforma, velocidade de internet e ativação por código de 16 dígitos.',
      path: '/como-funciona',
      linkText: 'Ver Como Funciona',
      icon: Layers,
    },
    {
      title: 'Planos e Gift Cards de Recarga',
      description: 'Compare Mensal, Trimestral, Semestral e Anual e receba seu código de 16 dígitos via PIX.',
      path: '/planos',
      linkText: 'Ver Planos e Preços',
      icon: Zap,
    },
    {
      title: 'Dúvidas Frequentes (FAQ)',
      description: 'Respostas diretas sobre recarga, renovação, pagamento via Pix e suporte.',
      path: '/duvidas-frequentes',
      linkText: 'Abrir Central de Ajuda',
      icon: HelpCircle,
    },
    {
      title: 'Blog e Tutoriais UniTV',
      description: 'Artigos práticos, dicas de configuração e análises completas da plataforma.',
      path: '/blog',
      linkText: 'Acessar Artigos do Blog',
      icon: BookOpen,
    },
  ];

  return (
    <>
      <SEOHead
        title="UniTV — Recarga, Renovação e Planos no App UniTV"
        description="Compre sua recarga ou renovação no app da UniTV com código de 16 dígitos via PIX. Planos a partir de R$ 29,90 e atendimento pelo WhatsApp."
        canonicalPath="/"
        schemaData={homeSchema}
      />

      {/* 1. HERO EDITORIAL MIDNIGHT OBSIDIAN */}
      <section
        id="sec-hero"
        className="relative bg-[#070b14] obsidian-hero-glow text-white overflow-hidden border-b border-white/[0.08]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-22 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Direct Sales Pitch + Plan Shortcuts (7 cols) */}
            <div className="min-w-0 lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.03em] text-slate-400">
                <span className="text-orange-400 uppercase">Aplicativo UniTV Oficial</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span>Código entregue na hora após o PIX</span>
              </div>

              <h1
                className="font-display font-bold tracking-[-0.035em] text-white leading-[1.06]"
                style={{ fontSize: 'clamp(2rem, 4.4vw, 3.55rem)' }}
              >
                UniTV com{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-400">
                  suporte humanizado
                </span>{' '}
                e ajuda especializada na ativação.
              </h1>

              <p className="text-base sm:text-[17px] text-slate-300 leading-[1.7] max-w-2xl">
                Compre sua <strong className="text-white font-semibold">renovação ou recarga no app da UniTV</strong> com código de
                16 dígitos enviado na hora pelo WhatsApp após o PIX, além de auxílio passo a passo na ativação.
              </p>

              {/* Main Sales Action Buttons (1 primary emerald, 1 calm hairline) */}
              <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href={getWhatsAppLink('renewal')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[54px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-[14px] sm:text-[15px] font-bold text-white bg-[#059669] hover:bg-[#047857] rounded-xl transition-all duration-150 shadow-[0_8px_24px_-8px_rgba(5,150,105,0.55)] active:scale-[0.98] text-center"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Comprar Recarga ou Renovação</span>
                </a>

                <Link
                  to="/planos/anual"
                  className="min-h-[54px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[14px] sm:text-[15px] font-semibold text-white bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.12] rounded-xl transition-all duration-150 active:scale-[0.98] text-center"
                >
                  <span>Anual ({annualPlan.price})</span>
                  <ArrowRight className="w-4 h-4 text-orange-400 shrink-0" aria-hidden="true" />
                </Link>
              </div>

              {/* Clean unboxed quick plan shortcuts (no colored bullet dots) */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[13px] text-slate-400">
                <Link
                  to="/planos/mensal"
                  className="hover:text-white transition-colors font-medium inline-flex items-center gap-1"
                >
                  <span>Mensal <span className="font-mono-tabular text-slate-200">{monthlyPlan.price}</span></span>
                </Link>
                <span aria-hidden="true" className="text-slate-700">·</span>
                <Link
                  to="/planos/trimestral"
                  className="hover:text-white transition-colors font-medium inline-flex items-center gap-1"
                >
                  <span>Trimestral <span className="font-mono-tabular text-slate-200">{quarterlyPlan.price}</span></span>
                </Link>
                <span aria-hidden="true" className="text-slate-700">·</span>
                <a
                  href="#planos"
                  className="text-orange-400 hover:text-orange-300 font-semibold inline-flex items-center gap-1 transition-colors"
                >
                  <span>Comparar Gift Cards</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* 3 Quiet Hairline Pillars inside Hero */}
              <div className="pt-5 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="space-y-1">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.04em] text-orange-400">
                    Pagamento &amp; PIX
                  </div>
                  <div className="text-sm font-bold text-white">Suporte Humanizado</div>
                  <div className="text-xs text-slate-400 leading-relaxed">
                    Atendimento direto no WhatsApp com envio na hora
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.04em] text-slate-300">
                    Código 16 Dígitos
                  </div>
                  <div className="text-sm font-bold text-white">Guia de Instalação</div>
                  <div className="text-xs text-slate-400 leading-relaxed">
                    Auxílio passo a passo para TV Box, Smart TV e Celular
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.04em] text-emerald-400">
                    Assinatura UniTV
                  </div>
                  <div className="text-sm font-bold text-white">Conta Vinculada</div>
                  <div className="text-xs text-slate-400 leading-relaxed">
                    Segurança da sua recarga e renovação cumulativa
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Official App Interface Preview (Clean Glass Hairline Frame) */}
            <div className="min-w-0 lg:col-span-5">
              <div className="obsidian-panel rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-[0_28px_70px_-30px_rgba(0,0,0,0.8)]">
                <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <picture className="shrink-0 bg-white p-1 rounded-md">
                        <source srcSet="/assets/images/logo_unitv.webp" type="image/webp" />
                        <img
                          src={config.officialLogoUrl}
                          alt="Logotipo UniTV"
                          width={22}
                          height={22}
                          loading="eager"
                          decoding="async"
                          className="h-5 w-5 object-contain"
                        />
                      </picture>
                      <span className="text-xs sm:text-sm font-bold text-white">Prévia do App Oficial UniTV</span>
                    </div>
                    <span className="text-[11px] font-semibold text-orange-400">TV · TV Box · Celular</span>
                  </div>

                  <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                    <picture className="block w-full">
                      <source
                        media="(max-width: 640px)"
                        srcSet="/assets/images/previa_interface_unitv_mobile.webp"
                        type="image/webp"
                      />
                      <source srcSet="/assets/images/previa_interface_unitv.webp" type="image/webp" />
                      <img
                        src="/assets/aistudio/Pr_via_Neon_do_App_UniTV_71255ce8.png"
                        alt="Prévia oficial da interface do aplicativo UniTV na Smart TV, TV Box e no Celular Android"
                        width={1200}
                        height={794}
                        loading="eager"
                        decoding="async"
                        fetchPriority="high"
                        className="w-full h-auto object-cover block"
                      />
                    </picture>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-400">
                    <span>Canais SD/HD/FHD/4K, Filmes, Séries e Kids</span>
                    <Link
                      to="/como-instalar"
                      className="text-orange-400 hover:text-orange-300 font-bold inline-flex items-center gap-1 shrink-0"
                    >
                      <span>Baixar App</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PLANOS E PREÇOS - VITRINE PROFISSIONAL EM FORMATO GIFT CARD */}
      <section id="planos" className="py-16 lg:py-24 bg-[#070b14] text-white border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-semibold tracking-[0.04em] uppercase text-sky-400 mb-2.5">
              UniTV Planos e Preços · Gift Cards Oficiais de 16 Dígitos
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-display font-bold text-white tracking-[-0.03em] leading-[1.12]">
              Escolha seu Gift Card e Recarregue sua UniTV
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
              Clique em qualquer plano para ver todos os detalhes, tirar dúvidas e finalizar sua recarga pelo WhatsApp via PIX.
            </p>
          </div>

          <PlanGiftCardGrid headingLevel="h3" />

          {/* Fast Renewal Callout Strip right under Plans (Clean Obsidian Hairline) */}
          <div
            id="sec-recarga-rapida"
            className="mt-12 obsidian-panel rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
          >
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-xs font-semibold tracking-[0.04em] uppercase text-emerald-400">
                Recarga e Renovação Rápida no App UniTV
              </div>
              <h3 className="text-lg sm:text-xl font-display font-bold tracking-[-0.02em] text-white">
                Compre sua Renovação ou Recarga na Hora via PIX
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Receba seu código de 16 dígitos pelo WhatsApp para renovar ou recarregar sua conta no app da UniTV
                sem perder nenhum dia acumulado.
              </p>
            </div>
            <div className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a
                href={getWhatsAppLink('renewal')}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-6 py-3 bg-[#059669] hover:bg-[#047857] text-white text-[13px] font-bold rounded-xl inline-flex items-center justify-center gap-2 shadow-[0_6px_20px_-8px_rgba(5,150,105,0.55)] active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Comprar Recarga ou Renovação</span>
              </a>
              <Link
                to="/planos"
                className="min-h-[48px] px-5 py-3 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] text-slate-100 text-[13px] font-semibold rounded-xl inline-flex items-center justify-center gap-1.5 active:scale-[0.98]"
              >
                <span>Ver planos</span>
                <ArrowRight className="w-4 h-4 text-orange-400" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMO COMPRAR E ATIVAR SUA RECARGA UNITV — PASSO A PASSO EM 4 ETAPAS */}
      <section id="sec-como-funciona" className="py-16 lg:py-24 bg-[#f6f8fb] border-b border-slate-200/75">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-semibold tracking-[0.04em] uppercase text-[#ea580c] mb-2.5">
              Fluxo Rápido · Do PIX até o Código de 16 Dígitos
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-display font-bold text-slate-950 tracking-[-0.03em] leading-[1.14]">
              Como Comprar e Ativar sua Recarga UniTV
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Comprar sua assinatura ou recarga UniTV oficial é simples, seguro e acompanhado no WhatsApp:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            <div className="studio-card rounded-2xl p-6 sm:p-7 space-y-3.5">
              <div className="text-xs font-mono-tabular font-semibold text-[#ea580c]">01.</div>
              <h3 className="text-base sm:text-lg font-display font-bold text-slate-950 tracking-[-0.02em]">
                Escolha seu Plano UniTV
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Veja os planos UniTV:{' '}
                <Link to="/planos/mensal" className="font-semibold text-[#ea580c] hover:underline">
                  Mensal ({monthlyPlan.price})
                </Link>
                ,{' '}
                <Link to="/planos/trimestral" className="font-semibold text-[#ea580c] hover:underline">
                  Trimestral ({quarterlyPlan.price})
                </Link>{' '}
                ou{' '}
                <Link to="/planos/anual" className="font-semibold text-[#ea580c] hover:underline">
                  Anual ({annualPlan.price})
                </Link>
                , para ativar ou renovar no app da UniTV.
              </p>
            </div>

            <div className="studio-card rounded-2xl p-6 sm:p-7 space-y-3.5">
              <div className="text-xs font-mono-tabular font-semibold text-[#ea580c]">02.</div>
              <h3 className="text-base sm:text-lg font-display font-bold text-slate-950 tracking-[-0.02em]">
                Pague via PIX com Segurança
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Comprar recarga UniTV via PIX é imediato. A confirmação do pagamento acontece em poucos instantes direto
                no atendimento.
              </p>
            </div>

            <div className="studio-card rounded-2xl p-6 sm:p-7 space-y-3.5">
              <div className="text-xs font-mono-tabular font-semibold text-[#ea580c]">03.</div>
              <h3 className="text-base sm:text-lg font-display font-bold text-slate-950 tracking-[-0.02em]">
                Código UniTV na Hora
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Assim que confirmado, você recebe imediatamente no WhatsApp seu código oficial de recarga de 16 dígitos
                pronto para uso.
              </p>
            </div>

            <div className="studio-card rounded-2xl p-6 sm:p-7 space-y-3.5">
              <div className="text-xs font-mono-tabular font-semibold text-[#ea580c]">04.</div>
              <h3 className="text-base sm:text-lg font-display font-bold text-slate-950 tracking-[-0.02em]">
                Ative e Vincule sua Conta
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Abra o app UniTV em <strong className="text-slate-900">Perfil &gt; Código de Recarga</strong>, digite os 16 números, vincule sua
                conta e aproveite todo o catálogo!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DOWNLOAD E INSTALAÇÃO RÁPIDA POR APARELHO + DICAS DE USO */}
      <section id="sec-instalacao-rapida" className="py-14 lg:py-20 bg-white border-b border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Quick Device Selector */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-orange-600 mb-2">
                  UniTV Download e Instalação Rápida
                </div>
                <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-950 tracking-tight">
                  Em qual aparelho você vai instalar a UniTV?
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
                  Clique no seu dispositivo para abrir o passo a passo de instalação e baixar o aplicativo oficial:
                </p>
              </div>
              <Link
                to="/como-instalar"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-orange-600 hover:text-orange-700 shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>Ver guia completo de instalação</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
              {quickInstallDevices.map((dev) => {
                const DevIcon = dev.icon;
                return (
                  <Link
                    key={dev.title}
                    to={dev.path}
                    className="group bg-[#070b14] hover:bg-[#0d1426] text-white rounded-2xl p-6 border border-white/[0.08] hover:border-orange-400/50 transition-all duration-200 flex items-start justify-between gap-3 active:scale-[0.99]"
                  >
                    <div className="space-y-3">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/[0.1] flex items-center justify-center text-orange-400 group-hover:bg-orange-500/15 transition-colors">
                        <DevIcon className="w-5 h-5" />
                      </div>
                      <h3 className="text-sm sm:text-base font-display font-bold text-white group-hover:text-orange-300 transition-colors">
                        {dev.title}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed">{dev.subtitle}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-orange-400 group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
                  </Link>
                );
              })}
            </div>

            {/* Connection Tip Bar */}
            <div className="mt-5 bg-[#f6f8fb] border border-slate-200/80 rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-[13px] text-slate-700">
              <div className="flex items-center gap-2.5">
                <Wifi className="w-4 h-4 text-[#ea580c] shrink-0" />
                <span>
                  <strong className="text-slate-950 font-semibold">Dica rápida de estabilidade:</strong> Para melhor qualidade na TV
                  Box ou Smart TV, use internet via cabo de rede (Ethernet) ou Wi-Fi 5GHz com pelo menos 15 Mbps
                  estáveis.
                </span>
              </div>
              <a
                href="#planos"
                className="font-bold text-[#ea580c] hover:text-orange-700 shrink-0 inline-flex items-center gap-1"
              >
                <span>Escolher plano</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* 3 Pro Tips Cards (Vincular Conta, Estabilidade TV Box, Aparelho Recomendado) */}
          <div id="sec-dicas-uso" className="pt-8 border-t border-slate-200/80">
            <div className="max-w-2xl mb-8">
              <div className="text-xs font-semibold tracking-[0.04em] uppercase text-[#ea580c] mb-2">
                Dicas Essenciais para Usar sua Assinatura UniTV
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-950 tracking-[-0.03em]">
                Prepare seu aparelho e proteja seu código de recarga
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
              {usageProTips.map((tip) => {
                const TipIcon = tip.icon;
                return (
                  <div
                    key={tip.title}
                    className="studio-card rounded-2xl p-6 flex flex-col justify-between space-y-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#ea580c]">
                          {tip.kicker}
                        </span>
                        <TipIcon className="w-4 h-4 text-slate-400" />
                      </div>
                      <h3 className="text-base sm:text-lg font-display font-bold text-slate-950 tracking-[-0.02em]">
                        {tip.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{tip.description}</p>
                    </div>
                    <Link
                      to={tip.linkPath}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ea580c] hover:text-orange-700 pt-3.5 border-t border-slate-100"
                    >
                      <span>{tip.linkLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. PROVA SOCIAL ENXUTA (+10 MIL CLIENTES ATENDIDOS) */}
      <CustomerTestimonialsSection showAllByDefault={false} />

      {/* 6. NAVEGAÇÃO POR TÓPICOS (TUDO ORGANIZADO EM SUAS PÁGINAS) */}
      <section id="sec-topicos" className="py-16 lg:py-24 bg-white border-b border-slate-200/75">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-xs font-semibold tracking-[0.04em] uppercase text-[#ea580c] mb-2">
              Central Completa do Portal
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-display font-bold text-slate-950 tracking-[-0.03em] leading-[1.15]">
              Mais informações organizadas por tópico
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Acesse diretamente qualquer seção do portal para consultar tutoriais detalhados, regras e artigos:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {topicHubCards.map((item) => {
              const IconComponent = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="group studio-card rounded-2xl p-6 flex flex-col justify-between active:scale-[0.99]"
                >
                  <div className="space-y-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#f6f8fb] border border-slate-200/80 flex items-center justify-center text-[#ea580c] group-hover:bg-[#070b14] group-hover:text-white group-hover:border-[#070b14] transition-colors">
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base sm:text-lg font-display font-bold text-slate-950 group-hover:text-[#ea580c] transition-colors tracking-[-0.02em]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-slate-100 inline-flex items-center justify-between text-xs font-bold text-slate-900 group-hover:text-[#ea580c] transition-colors">
                    <span>{item.linkText}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Guias sobre Recarga e Instalação UniTV (Atalhos Rápidos de Conteúdo e Conversão) */}
          <div className="mt-10 pt-8 border-t border-slate-200/80">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-base sm:text-lg font-display font-extrabold text-slate-950">
                  Guias Práticos sobre Recarga, Código de 16 Dígitos e Instalação UniTV
                </h3>
                <p className="text-xs text-slate-600">
                  Conteúdos rápidos para escolher o plano, pagar via PIX, receber e ativar seu código no aplicativo:
                </p>
              </div>
              <Link
                to="/blog"
                className="text-xs font-bold text-orange-600 hover:text-orange-700 inline-flex items-center gap-1 shrink-0"
              >
                <span>Ver todos os guias</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {[
                { label: 'Unitv: preço, planos e como contratar', path: '/blog/unitv-preco-planos-e-como-contratar' },
                { label: 'Onde comprar recarga UniTV com segurança', path: '/blog/onde-comprar-recarga-unitv-com-seguranca' },
                { label: 'Recarga UniTV pelo melhor preço', path: '/blog/onde-comprar-recarga-unitv-pelo-melhor-preco' },
                { label: 'Recarga UniTV com código de 16 dígitos', path: '/blog/como-comprar-recarga-unitv-16-digitos' },
                { label: 'Recarga UniTV: como comprar e ativar', path: '/blog/recarga-unitv-como-comprar-e-ativar' },
                { label: 'Qual o melhor plano UniTV (Mensal ou Anual)', path: '/blog/qual-o-melhor-plano-unitv' },
                { label: 'Como renovar UniTV pelo WhatsApp', path: '/blog/como-renovar-unitv' },
                { label: 'UniTV ou IPTV / OpTV: qual vale mais a pena?', path: '/blog/unitv-ou-iptv-qual-melhor-para-assinar' },
              ].map((guide) => (
                <Link
                  key={guide.path}
                  to={guide.path}
                  className="min-w-0 min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#f6f8fb] hover:bg-orange-50/60 border border-slate-200/80 hover:border-orange-300/80 text-xs font-semibold text-slate-700 hover:text-slate-950 flex items-center justify-between gap-2 transition-colors"
                >
                  <span className="truncate min-w-0">{guide.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#ea580c] shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. DÚVIDAS RÁPIDAS ANTES DE ASSINAR */}
      <section id="sec-faq" className="py-16 lg:py-24 bg-[#f6f8fb] border-b border-slate-200/70">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <div className="text-xs font-semibold uppercase tracking-[0.06em] text-[#ea580c] mb-2.5">
              Dúvidas sobre Recarga e Assinatura UniTV
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-[#070b14] tracking-[-0.03em]">
              Perguntas Frequentes Antes de Comprar
            </h2>
          </div>

          <div className="space-y-3">
            {salesFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl overflow-hidden transition-all studio-card ${
                    isOpen ? 'border-[#ea580c]/40 ring-1 ring-[#ea580c]/15' : 'hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full px-5 sm:px-6 py-4.5 text-left flex items-center justify-between gap-4"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-[15px] font-bold text-[#070b14] leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#ea580c]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-2 text-sm text-slate-600 leading-[1.7] border-t border-slate-100">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/duvidas-frequentes"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#ea580c] hover:text-[#c2410c] py-2 px-4 transition-colors"
            >
              <span>Ver todas as perguntas frequentes</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. CHAMADA FINAL OBSIDIAN */}
      <section className="relative py-16 lg:py-24 bg-[#070b14] obsidian-hero-glow text-white overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.04em] uppercase text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            <span>Comprar Recarga UniTV Oficial · Ativação na Hora via PIX</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-[42px] font-display font-bold tracking-[-0.03em] leading-[1.12] max-w-3xl mx-auto">
            Escolha seu plano para comprar a renovação ou recarga no app da UniTV
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-[1.7]">
            Receba seu código oficial de 16 dígitos imediatamente no WhatsApp após a confirmação do PIX, com suporte
            humano para ativar e renovar.
          </p>

          {/* Direct Plan Checkout Buttons (1 primary emerald + 3 calm hairline) */}
          <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <a
              href={getWhatsAppLink('renewal')}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[52px] inline-flex items-center justify-center gap-2 px-4 py-3.5 text-[13px] font-bold text-white bg-[#059669] hover:bg-[#047857] rounded-xl transition-all shadow-[0_8px_24px_-8px_rgba(5,150,105,0.55)] active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Renovar Agora</span>
            </a>

            <Link
              to="/planos/mensal"
              className="min-h-[52px] inline-flex items-center justify-center gap-2 px-4 py-3.5 text-[13px] font-semibold text-white bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] hover:border-white/[0.2] rounded-xl transition-all active:scale-[0.98]"
            >
              <span>Mensal · <span className="font-mono-tabular">{monthlyPlan.price}</span></span>
            </Link>

            <Link
              to="/planos/trimestral"
              className="min-h-[52px] inline-flex items-center justify-center gap-2 px-4 py-3.5 text-[13px] font-semibold text-white bg-white/[0.04] hover:bg-white/[0.09] border border-violet-400/40 hover:border-violet-400/70 rounded-xl transition-all active:scale-[0.98]"
            >
              <span>Trimestral · <span className="font-mono-tabular">{quarterlyPlan.price}</span></span>
            </Link>

            <Link
              to="/planos/anual"
              className="min-h-[52px] inline-flex items-center justify-center gap-2 px-4 py-3.5 text-[13px] font-semibold text-white bg-white/[0.04] hover:bg-white/[0.09] border border-orange-400/40 hover:border-orange-400/70 rounded-xl transition-all active:scale-[0.98]"
            >
              <span>Anual · <span className="font-mono-tabular">{annualPlan.price}</span></span>
            </Link>
          </div>

          <p className="text-xs text-slate-400 pt-2">
            Precisa renovar sua assinatura UniTV ou tirar dúvidas antes de comprar?{' '}
            <Link to="/duvidas-frequentes" className="text-orange-400 hover:text-orange-300 font-semibold underline">
              Consulte nossas perguntas frequentes
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
};
