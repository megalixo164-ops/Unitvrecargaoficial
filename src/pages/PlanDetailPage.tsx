import React, { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  MessageCircle,
  Check,
  ShieldCheck,
  Zap,
  ChevronDown,
  ArrowLeft,
  ArrowRight,
  CreditCard,
  Smartphone,
  RefreshCw,
} from 'lucide-react';
import { useSiteConfig } from '../context/ConfigContext';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { UnitvGiftCardVisual } from '../components/PlanGiftCardGrid';
import { buildWhatsAppUrl } from '../config/siteConfig';

export const PlanDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { config } = useSiteConfig();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const plan = config.plans.find((item) => item.id === slug);

  if (!plan) {
    return <Navigate to="/planos" replace />;
  }

  const otherPlans = config.plans.filter((item) => item.id !== plan.id);
  const whatsappUrl = buildWhatsAppUrl(config.whatsapp.rawNumber, plan.whatsappMessage);
  const numericPrice = plan.price.replace(/[^\d,]/g, '').replace(',', '.');
  const baseUrl = config.siteUrl.replace(/\/$/, '');

  const breadcrumbs = [
    { name: 'Início', path: '/' },
    { name: 'Planos e Preços', path: '/planos' },
    { name: plan.cardTitle, path: `/planos/${plan.id}` },
  ];

  const planSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: `${plan.cardTitle} (${plan.durationDays})`,
      description: plan.seoDescription,
      image: `${baseUrl}${config.officialLogoUrl}`,
      sku: `UNITV-${plan.id.toUpperCase()}-${plan.daysNumber}D`,
      brand: {
        '@type': 'Brand',
        name: 'UniTV',
      },
      offers: {
        '@type': 'Offer',
        url: `${baseUrl}/planos/${plan.id}`,
        priceCurrency: 'BRL',
        price: numericPrice,
        availability: 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
        seller: {
          '@type': 'Organization',
          name: `${config.brandName} — ${config.portalSubtitle}`,
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: plan.planFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <>
      <SEOHead
        title={plan.seoTitle}
        description={plan.seoDescription}
        canonicalPath={`/planos/${plan.id}`}
        breadcrumbs={breadcrumbs}
        schemaData={planSchema}
      />

      {/* Hero Product Showcase (Dark Gift Card Theme) */}
      <section className="relative bg-[#050a18] text-white py-10 sm:py-14 lg:py-20 border-b border-slate-800/90 overflow-hidden">
        <div
          className="pointer-events-none absolute -top-32 left-1/3 w-[min(560px,100vw)] h-[560px] rounded-full bg-gradient-to-tr from-sky-600/15 via-violet-600/20 to-orange-500/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumbs items={breadcrumbs} dark />

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Gift Card Visual Column */}
            <div className="min-w-0 lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-[390px] rounded-3xl bg-gradient-to-b from-[#111b3a] via-[#15183b] to-[#1e153b] border border-violet-500/35 p-6 sm:p-9 shadow-[0_24px_60px_-20px_rgba(124,58,237,0.5)]">
                <div className="absolute top-3.5 right-3.5 z-20 rounded-full bg-[#0a0f22]/90 border border-white/15 px-3 py-1 text-xs font-bold text-slate-100 leading-none">
                  {plan.durationDays}
                </div>
                {plan.featured && (
                  <div className="absolute top-3.5 left-3.5 z-20 rounded-full bg-violet-600/95 border border-violet-300/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white leading-none">
                    Mais escolhido
                  </div>
                )}
                <UnitvGiftCardVisual plan={plan} size="hero" />
                <p className="mt-5 text-center text-xs text-slate-300/90">
                  Gift Card digital com código oficial de 16 dígitos enviado pelo WhatsApp.
                </p>
              </div>
            </div>

            {/* Product Info & Checkout Column */}
            <div className="min-w-0 lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <span className="text-sky-400">{plan.heroBadge}</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-emerald-400">Envio Imediato via PIX</span>
              </div>

              <h1
                className="font-display font-extrabold tracking-tight text-white leading-[1.12]"
                style={{ fontSize: 'clamp(1.85rem, 4vw, 3rem)' }}
              >
                {plan.cardTitle} — {plan.durationDays}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {plan.heroSubtitle}
              </p>

              {/* Price Box */}
              <div className="rounded-2xl bg-[#0c142c] border border-slate-800/95 p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800 pb-4">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Valor da recarga pré-paga
                    </div>
                    <div className="mt-1 text-4xl sm:text-5xl font-extrabold font-mono-tabular text-white tracking-tight leading-none">
                      {plan.price}
                    </div>
                  </div>
                  <div className="text-left sm:text-right">
                    <div className="text-xs font-bold text-emerald-400">
                      {plan.savingsLabel || 'Pagamento único sem fidelidade'}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-300 mt-0.5">
                      {plan.equivalentMonthly || `${plan.durationDays} de acesso`}
                    </div>
                  </div>
                </div>

                {/* Included checklist */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                      <span
                        className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        <Check className="w-3 h-3 text-emerald-400 stroke-[3]" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Primary WhatsApp Checkout Button */}
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[54px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm sm:text-base font-extrabold shadow-lg shadow-emerald-600/25 transition-all active:scale-[0.98] text-center"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>Finalizar Compra no WhatsApp</span>
                  </a>

                  <Link
                    to="/planos"
                    className="min-h-[54px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs sm:text-sm font-bold transition-colors text-center"
                  >
                    <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Ver todos os planos</span>
                  </Link>
                </div>

                {/* Micro trust cues */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[11px] sm:text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                    Código enviado após confirmação do PIX
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    Suporte humanizado na ativação
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CreditCard className="w-3.5 h-3.5 text-violet-400" aria-hidden="true" />
                    PIX ou consulte cartão
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Rich Content: Details & Who It's Ideal For */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="min-w-0 lg:col-span-7 space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-orange-600">
                Sobre este Gift Card UniTV
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-950 tracking-tight">
                Tudo sobre o {plan.name} ({plan.durationDays})
              </h2>
              {plan.detailParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}

              <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1">
                  <Smartphone className="w-5 h-5 text-orange-600" aria-hidden="true" />
                  <div className="text-xs font-extrabold text-slate-950">Multi-aparelhos</div>
                  <p className="text-xs text-slate-600">Smart TV Android, TV Box, Fire Stick e Celular.</p>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1">
                  <RefreshCw className="w-5 h-5 text-violet-600" aria-hidden="true" />
                  <div className="text-xs font-extrabold text-slate-950">Soma Cumulativa</div>
                  <p className="text-xs text-slate-600">Renove antes do vencimento sem perder dias.</p>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" aria-hidden="true" />
                  <div className="text-xs font-extrabold text-slate-950">Sem Fidelidade</div>
                  <p className="text-xs text-slate-600">Recarga 100% pré-paga, sem cobrança automática.</p>
                </div>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 space-y-4">
                <h3 className="text-lg font-display font-extrabold text-slate-950">
                  Para quem o {plan.name} é ideal?
                </h3>
                <ul className="space-y-3">
                  {plan.idealFor.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span
                        className="w-5 h-5 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-slate-200 space-y-2.5">
                  <h4 className="text-sm font-extrabold text-slate-950">
                    Como ativar o código de 16 dígitos
                  </h4>
                  <ol className="space-y-1.5 text-xs sm:text-sm text-slate-600 list-decimal list-inside">
                    <li>Finalize seu pedido clicando no botão do WhatsApp.</li>
                    <li>Efetue o PIX e receba seu código de 16 dígitos na hora.</li>
                    <li>Abra o app UniTV em <strong>Perfil &gt; Código de Recarga</strong>.</li>
                    <li>Digite os 16 números e aproveite os {plan.durationDays}!</li>
                  </ol>
                  <div className="pt-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Comprar {plan.name} ({plan.price})</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plan-Specific FAQ */}
      <section className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="text-xs font-bold uppercase tracking-wider text-orange-600 mb-2">
              Tire suas dúvidas
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-950 tracking-tight">
              Perguntas Frequentes sobre o {plan.name}
            </h2>
          </div>

          <div className="space-y-3">
            {plan.planFaqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl overflow-hidden border transition-all ${
                    isOpen ? 'bg-white border-orange-300 shadow-sm' : 'bg-white border-slate-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-display font-bold text-sm sm:text-base text-slate-950 hover:bg-slate-50 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-orange-600' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Compare Other Gift Cards */}
      <section className="py-12 sm:py-16 bg-[#050a18] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-sky-400 mb-1.5">
                Compare outras opções de recarga
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight">
                Outros Gift Cards UniTV
              </h2>
            </div>
            <Link
              to="/planos"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-sky-400 hover:text-sky-300 shrink-0"
            >
              <span>Ver tabela completa</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
            {otherPlans.map((other) => (
              <Link
                key={other.id}
                to={`/planos/${other.id}`}
                className={`group min-w-0 relative rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between transition-all duration-300 ${
                  other.featured
                    ? 'bg-[#0c142c] border-2 border-violet-500/85 hover:border-violet-400'
                    : 'bg-[#0a1226] border border-slate-800/95 hover:border-indigo-400/70'
                }`}
              >
                <div className="relative rounded-xl bg-gradient-to-b from-[#131d3d] via-[#17183c] to-[#1f163b] border border-white/5 px-3 py-5 overflow-hidden">
                  <div className="absolute top-2.5 right-2.5 z-20 rounded-full bg-[#0a0f22]/90 border border-white/15 px-2.5 py-1 text-[11px] font-semibold text-slate-100 leading-none">
                    {other.durationDays}
                  </div>
                  <UnitvGiftCardVisual plan={other} size="grid" />
                </div>

                <div className="pt-4 px-1 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-display font-extrabold text-white group-hover:text-sky-300 transition-colors">
                      {other.cardTitle}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-400">{other.periodSubtitle}</p>
                    <div className="mt-3 text-3xl font-extrabold font-mono-tabular text-white leading-none">
                      {other.price}
                    </div>
                  </div>
                  <div className="mt-4 w-full min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-500 text-slate-950 text-xs sm:text-sm font-extrabold">
                    <span>{other.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Commercial Disclaimer */}
          <div className="mt-8 rounded-xl bg-slate-900/80 border border-slate-800 p-4 text-xs text-slate-400">
            <p>
              <strong className="text-slate-200">Informação Comercial:</strong> {config.commercialDisclaimer}
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
