import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PlanItem } from '../config/siteConfig';
import { useSiteConfig } from '../context/ConfigContext';

interface UnitvGiftCardVisualProps {
  plan: PlanItem;
  size?: 'grid' | 'hero';
}

interface RibbonPalette {
  topRibbon: string;
  bottomRibbon: string;
  periodGradient: string;
  daysGradient: string;
  daysColor: string;
  badgeBorder: string;
  cardGlow: string;
}

function getGiftCardPalette(planId: string): RibbonPalette {
  switch (planId) {
    case 'trimestral':
      return {
        topRibbon:
          'radial-gradient(ellipse 95% 65% at 15% 18%, rgba(249,115,22,0.92) 0%, rgba(251,146,60,0.68) 38%, rgba(255,255,255,0) 70%), radial-gradient(ellipse 80% 55% at 88% 30%, rgba(37,99,235,0.85) 0%, rgba(124,58,237,0.55) 45%, rgba(255,255,255,0) 72%)',
        bottomRibbon:
          'radial-gradient(ellipse 90% 60% at 8% 72%, rgba(236,72,153,0.85) 0%, rgba(249,115,22,0.5) 40%, rgba(255,255,255,0) 70%), radial-gradient(ellipse 95% 70% at 92% 78%, rgba(37,99,235,0.95) 0%, rgba(79,70,229,0.72) 42%, rgba(255,255,255,0) 74%)',
        periodGradient: 'from-orange-500 via-amber-500 to-blue-600',
        daysGradient: 'from-orange-500 via-rose-500 to-blue-700',
        daysColor: 'text-indigo-800',
        badgeBorder: 'from-amber-400 via-rose-500 to-blue-600',
        cardGlow: 'shadow-[0_18px_40px_-10px_rgba(124,58,237,0.5)]',
      };
    case 'semestral':
      return {
        topRibbon:
          'radial-gradient(ellipse 95% 62% at 20% 16%, rgba(236,72,153,0.88) 0%, rgba(168,85,247,0.65) 40%, rgba(255,255,255,0) 70%), radial-gradient(ellipse 80% 58% at 86% 26%, rgba(14,165,233,0.85) 0%, rgba(59,130,246,0.5) 45%, rgba(255,255,255,0) 72%)',
        bottomRibbon:
          'radial-gradient(ellipse 88% 62% at 10% 74%, rgba(249,115,22,0.78) 0%, rgba(236,72,153,0.48) 42%, rgba(255,255,255,0) 70%), radial-gradient(ellipse 95% 70% at 90% 80%, rgba(124,58,237,0.92) 0%, rgba(37,99,235,0.68) 45%, rgba(255,255,255,0) 74%)',
        periodGradient: 'from-rose-500 via-purple-600 to-sky-600',
        daysGradient: 'from-rose-500 via-violet-600 to-blue-700',
        daysColor: 'text-purple-800',
        badgeBorder: 'from-pink-500 via-violet-500 to-sky-500',
        cardGlow: 'shadow-[0_18px_40px_-10px_rgba(168,85,247,0.42)]',
      };
    case 'anual':
      return {
        topRibbon:
          'radial-gradient(ellipse 90% 60% at 14% 20%, rgba(249,115,22,0.92) 0%, rgba(245,158,11,0.62) 36%, rgba(255,255,255,0) 68%), radial-gradient(ellipse 85% 65% at 88% 22%, rgba(29,78,216,0.9) 0%, rgba(56,189,248,0.6) 44%, rgba(255,255,255,0) 74%)',
        bottomRibbon:
          'radial-gradient(ellipse 92% 62% at 8% 72%, rgba(59,130,246,0.88) 0%, rgba(124,58,237,0.52) 42%, rgba(255,255,255,0) 72%), radial-gradient(ellipse 92% 68% at 92% 82%, rgba(37,99,235,0.95) 0%, rgba(14,165,233,0.65) 42%, rgba(255,255,255,0) 74%)',
        periodGradient: 'from-orange-500 via-amber-500 to-sky-600',
        daysGradient: 'from-orange-500 via-rose-500 to-blue-600',
        daysColor: 'text-slate-900',
        badgeBorder: 'from-orange-400 via-sky-500 to-blue-700',
        cardGlow: 'shadow-[0_18px_40px_-10px_rgba(37,99,235,0.45)]',
      };
    default: // mensal
      return {
        topRibbon:
          'radial-gradient(ellipse 92% 65% at 16% 18%, rgba(249,115,22,0.92) 0%, rgba(239,68,68,0.65) 38%, rgba(255,255,255,0) 70%), radial-gradient(ellipse 80% 58% at 86% 24%, rgba(236,72,153,0.82) 0%, rgba(168,85,247,0.5) 42%, rgba(255,255,255,0) 72%)',
        bottomRibbon:
          'radial-gradient(ellipse 88% 60% at 12% 72%, rgba(59,130,246,0.88) 0%, rgba(14,165,233,0.5) 42%, rgba(255,255,255,0) 72%), radial-gradient(ellipse 95% 70% at 90% 80%, rgba(37,99,235,0.94) 0%, rgba(124,58,237,0.6) 44%, rgba(255,255,255,0) 74%)',
        periodGradient: 'from-orange-500 via-rose-500 to-blue-700',
        daysGradient: 'from-orange-500 via-rose-600 to-blue-600',
        daysColor: 'text-blue-700',
        badgeBorder: 'from-orange-400 via-rose-500 to-blue-600',
        cardGlow: 'shadow-[0_18px_40px_-10px_rgba(249,115,22,0.42)]',
      };
  }
}

export const UnitvGiftCardVisual: React.FC<UnitvGiftCardVisualProps> = ({ plan, size = 'grid' }) => {
  const { config } = useSiteConfig();
  const palette = getGiftCardPalette(plan.id);
  const isHero = size === 'hero';

  return (
    <div
      className={`relative mx-auto select-none bg-white overflow-hidden flex flex-col justify-between transition-transform duration-300 ${
        isHero
          ? 'w-[250px] sm:w-[285px] aspect-[3/4.05] rounded-[24px] p-4 sm:p-5 border border-white/80'
          : 'w-[186px] sm:w-[196px] aspect-[3/4.05] rounded-[20px] p-3.5 border border-white/75 group-hover:-translate-y-1 group-hover:scale-[1.02]'
      } ${palette.cardGlow}`}
      aria-label={`Gift Card ${plan.cardTitle} — ${plan.durationDays}`}
    >
      {/* Glossy flowing ribbon backgrounds */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: palette.topRibbon }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: palette.bottomRibbon }}
        aria-hidden="true"
      />

      {/* Crisp white inner glow behind typography for unmistakable readability */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 84% 62% at 50% 44%, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.88) 48%, rgba(255,255,255,0.18) 85%, rgba(255,255,255,0) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Classic hanging Gift Card punch-hole cutout */}
      <div className="relative z-10 flex justify-center pt-1">
        <div
          className={`relative rounded-full bg-[#131d3d] shadow-[inset_0_2px_4px_rgba(0,0,0,0.65)] border border-white/55 ${
            isHero ? 'w-16 h-3.5' : 'w-12 h-3'
          }`}
          aria-hidden="true"
        >
          <span
            className={`absolute left-1/2 -translate-x-1/2 rounded-full bg-[#131d3d] shadow-[inset_0_2px_3px_rgba(0,0,0,0.65)] ${
              isHero ? 'w-5 h-5 -top-1.5' : 'w-3.5 h-3.5 -top-1'
            }`}
          />
        </div>
      </div>

      {/* Top label + Plan Period */}
      <div className="relative z-10 text-center mt-1">
        <div
          className={`font-semibold tracking-tight text-slate-900 leading-none ${
            isHero ? 'text-sm sm:text-base' : 'text-[11px]'
          }`}
        >
          Gift Card
        </div>
        <div
          className={`font-display font-black uppercase tracking-tight leading-tight mt-0.5 text-transparent bg-clip-text bg-gradient-to-r ${palette.periodGradient} ${
            isHero ? 'text-2xl sm:text-[26px]' : 'text-[17px]'
          }`}
        >
          {plan.periodShort}
        </div>
      </div>

      {/* Oversized bold days number */}
      <div className="relative z-10 text-center -my-1">
        <div
          className={`font-display font-black tracking-tighter leading-[0.88] text-transparent bg-clip-text bg-gradient-to-br ${palette.daysGradient} drop-shadow-[0_2px_1px_rgba(255,255,255,0.75)] ${
            plan.daysNumber.length >= 3
              ? isHero
                ? 'text-[68px] sm:text-[78px]'
                : 'text-[48px]'
              : isHero
                ? 'text-[84px] sm:text-[96px]'
                : 'text-[60px]'
          }`}
        >
          {plan.daysNumber}
        </div>
        <div
          className={`font-display font-black uppercase tracking-wide leading-none mt-1 ${palette.daysColor} ${
            isHero ? 'text-xl sm:text-2xl' : 'text-[15px]'
          }`}
        >
          DIAS
        </div>
      </div>

      {/* Official UniTV Framed Logo Badge */}
      <div className="relative z-10 mt-1">
        <div
          className={`rounded-2xl p-[2px] bg-gradient-to-r ${palette.badgeBorder} shadow-[0_6px_14px_-4px_rgba(15,23,42,0.28)]`}
        >
          <div
            className={`bg-white/95 rounded-[14px] flex items-center justify-center gap-1.5 ${
              isHero ? 'px-4 py-2.5' : 'px-2.5 py-2'
            }`}
          >
            <picture className="shrink-0">
              <source srcSet="/assets/images/logo_unitv.webp" type="image/webp" />
              <img
                src={config.officialLogoUrl}
                alt="UniTV"
                width={isHero ? 40 : 28}
                height={isHero ? 40 : 28}
                loading={isHero ? 'eager' : 'lazy'}
                decoding="async"
                className={isHero ? 'h-9 w-9 sm:h-10 sm:w-10 object-contain' : 'h-7 w-7 object-contain'}
              />
            </picture>
            <span
              className={`font-display font-black tracking-tight text-blue-950 leading-none ${
                isHero ? 'text-2xl sm:text-3xl' : 'text-xl'
              }`}
            >
              UniTV
            </span>
          </div>
        </div>
      </div>

      {/* Bottom validity line */}
      <div
        className={`relative z-10 text-center font-extrabold uppercase tracking-tight text-slate-900 bg-white/85 rounded-full mx-auto ${
          isHero ? 'text-[11px] px-3 py-1 mt-1' : 'text-[8.5px] px-2.5 py-0.5 mt-1'
        }`}
      >
        UniTV válido por {plan.durationDays.toUpperCase()}
      </div>
    </div>
  );
};

interface PlanGiftCardGridProps {
  plans?: PlanItem[];
  headingLevel?: 'h2' | 'h3';
}

export const PlanGiftCardGrid: React.FC<PlanGiftCardGridProps> = ({
  plans,
  headingLevel = 'h3',
}) => {
  const { config } = useSiteConfig();
  const displayPlans = plans || config.plans;
  const TitleTag = headingLevel;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch">
      {displayPlans.map((plan) => (
        <Link
          key={plan.id}
          to={`/planos/${plan.id}`}
          aria-label={`Ver detalhes e comprar ${plan.cardTitle} por ${plan.price}`}
          className={`group min-w-0 relative rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between transition-all duration-300 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
            plan.featured
              ? 'bg-[#0c142c] border-2 border-violet-500/85 shadow-[0_0_32px_-8px_rgba(139,92,246,0.55)] hover:border-violet-400'
              : 'bg-[#0a1226] border border-slate-800/95 hover:border-indigo-400/70 shadow-lg hover:shadow-[0_12px_32px_-12px_rgba(56,189,248,0.28)]'
          }`}
        >
          {/* Featured top edge accent */}
          {plan.featured && (
            <div
              className="pointer-events-none absolute inset-x-4 top-0 h-[2px] bg-gradient-to-r from-sky-400 via-violet-400 to-fuchsia-400 rounded-full"
              aria-hidden="true"
            />
          )}

          {/* Top Gift Card Showcase Area */}
          <div className="relative rounded-xl bg-gradient-to-b from-[#131d3d] via-[#17183c] to-[#1f163b] border border-white/5 px-3 pt-5 pb-5 sm:px-4 sm:pt-6 sm:pb-6 overflow-hidden">
            {/* Subtle ambient glow inside showcase frame */}
            <div
              className={`pointer-events-none absolute inset-0 opacity-60 group-hover:opacity-90 transition-opacity ${
                plan.featured
                  ? 'bg-[radial-gradient(circle_at_50%_55%,rgba(124,58,237,0.35),transparent_65%)]'
                  : 'bg-[radial-gradient(circle_at_50%_55%,rgba(59,130,246,0.22),transparent_65%)]'
              }`}
              aria-hidden="true"
            />

            {/* Duration Pill Top-Right (matching reference layout) */}
            <div className="absolute top-2.5 right-2.5 z-20 rounded-full bg-[#0a0f22]/90 border border-white/15 px-2.5 py-1 text-[11px] font-semibold text-slate-100 leading-none shadow-md">
              {plan.durationDays}
            </div>

            {plan.featured && (
              <div className="absolute top-2.5 left-2.5 z-20 rounded-full bg-violet-600/95 border border-violet-300/40 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white leading-none shadow-md">
                Mais escolhido
              </div>
            )}

            <UnitvGiftCardVisual plan={plan} size="grid" />
          </div>

          {/* Card Details & Price */}
          <div className="pt-4 sm:pt-5 px-1 flex-1 flex flex-col justify-between">
            <div>
              <TitleTag className="text-lg sm:text-[19px] font-display font-extrabold text-white leading-snug tracking-tight group-hover:text-sky-300 transition-colors">
                {plan.cardTitle}
              </TitleTag>
              <p className="mt-1 text-xs sm:text-[13px] text-slate-400 font-medium">
                {plan.periodSubtitle}
              </p>

              <div className="mt-3 sm:mt-4">
                <div className="text-3xl sm:text-[34px] font-extrabold font-mono-tabular text-white tracking-tight leading-none">
                  {plan.price}
                </div>
                <div className="mt-1.5 text-[11px] sm:text-xs font-medium text-slate-400">
                  {plan.equivalentMonthly || 'Sem fidelidade · Código 16 dígitos'}
                </div>
              </div>
            </div>

            {/* Gradient Action Button matching reference screenshot */}
            <div className="mt-5">
              <div className="w-full min-h-[46px] inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-500 group-hover:from-sky-300 group-hover:via-indigo-300 group-hover:to-purple-400 text-slate-950 text-xs sm:text-sm font-extrabold tracking-tight shadow-md transition-all">
                <span>{plan.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};
