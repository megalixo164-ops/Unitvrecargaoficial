import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, MessageCircle, Tv, Gift, Shield, Key, RefreshCw, Smartphone, CheckCircle2, Play } from 'lucide-react';
import { useSiteConfig } from '../context/ConfigContext';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BLOG_POSTS, BlogPost } from '../data/blogPosts';

export const BlogArticleVisual: React.FC<{ post: BlogPost; heightClass?: string }> = ({
  post,
  heightClass = 'h-48',
}) => {
  const [imgError, setImgError] = useState(false);

  const themeGradients: Record<BlogPost['visualTheme'], string> = {
    orange: 'from-slate-900 via-slate-900 to-orange-950 border-orange-500/30',
    blue: 'from-slate-900 via-slate-900 to-blue-950 border-blue-500/30',
    purple: 'from-slate-900 via-slate-900 to-purple-950 border-purple-500/30',
    emerald: 'from-slate-900 via-slate-900 to-emerald-950 border-emerald-500/30',
  };

  const renderIcon = () => {
    const cls = 'w-5 h-5 text-orange-400';
    switch (post.iconType) {
      case 'tv':
        return <Tv className={cls} />;
      case 'gift':
        return <Gift className={cls} />;
      case 'shield':
        return <Shield className={cls} />;
      case 'key':
        return <Key className={cls} />;
      case 'refresh':
        return <RefreshCw className={cls} />;
      case 'smartphone':
        return <Smartphone className={cls} />;
      case 'check':
        return <CheckCircle2 className={cls} />;
      default:
        return <Play className={cls} />;
    }
  };

  return (
    <div
      className={`group w-full aspect-video rounded-xl bg-gradient-to-br ${themeGradients[post.visualTheme]} border overflow-hidden relative flex flex-col justify-between`}
    >
      {!imgError && post.coverImage ? (
        <picture className="w-full h-full block">
          <source srcSet={post.coverImage.replace(/\.(jpg|jpeg|png)$/i, '.webp')} type="image/webp" />
          <img
            src={post.coverImage}
            alt={post.coverAlt}
            width={800}
            height={450}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
          />
        </picture>
      ) : (
        <>
          <div className="p-4 flex items-center justify-between relative z-10">
            <span className="text-[11px] font-mono-tabular font-semibold text-white/95 bg-slate-950/75 backdrop-blur-xs px-2.5 py-1 rounded-md border border-white/15">
              {post.category.toUpperCase()}
            </span>
            <div className="w-8 h-8 rounded-lg bg-slate-950/75 backdrop-blur-xs border border-white/15 flex items-center justify-center">
              {renderIcon()}
            </div>
          </div>

          <div className="p-4 relative z-10 flex items-center justify-between text-xs text-slate-200">
            <span className="font-medium">Guia Passo a Passo</span>
          </div>
        </>
      )}
    </div>
  );
};

export const BlogIndexPage: React.FC = () => {
  const { getWhatsAppLink } = useSiteConfig();
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    'Todos',
    'Planos e Ativação',
    'Avaliação e Recursos',
  ];

  const filteredPosts = [...BLOG_POSTS]
    .sort((a, b) => {
      const pubDiff = b.publishedAt.localeCompare(a.publishedAt);
      if (pubDiff !== 0) return pubDiff;
      const updDiff = b.updatedAt.localeCompare(a.updatedAt);
      if (updDiff !== 0) return updDiff;
      return Number(b.id) - Number(a.id);
    })
    .filter((post) => {
      const matchesCat = selectedCategory === 'Todos' || post.category === selectedCategory;
      const matchesQuery =
        searchQuery.trim() === '' ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesQuery;
    });

  const breadcrumbs = [
    { name: 'Início', path: '/' },
    { name: 'Blog e Tutoriais', path: '/blog' },
  ];

  return (
    <>
      <SEOHead
        title="Blog UniTV — Planos, Preços, Recarga e Renovação"
        description="Guias para comprar e renovar sua UniTV com segurança: compare planos, preços, recarga com código de 16 dígitos via PIX e contratação pelo WhatsApp."
        canonicalPath="/blog"
        breadcrumbs={breadcrumbs}
      />

      {/* Page Hero */}
      <section className="bg-[#070b14] obsidian-hero-glow text-white py-14 lg:py-20 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />

          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.04em] uppercase text-orange-400">
              Guias de Compra e Renovação · Planos, Preços e Recarga
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-[-0.035em] leading-[1.08]">
              Blog UniTV: Planos, Recarga e Contratação
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-[1.7]">
              Conteúdos diretos para quem deseja escolher o melhor plano, conferir preços atualizados, comprar
              recarga com código de 16 dígitos e renovar com segurança pelo WhatsApp.
            </p>

            <div className="pt-2 max-w-xl relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 mt-1" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar artigo (ex: preço, plano anual, recarga 16 dígitos, renovar)..."
                aria-label="Buscar artigos no blog"
                className="w-full pl-11 pr-4 py-3.5 bg-white/[0.05] border border-white/[0.12] rounded-xl text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-orange-400/70 focus:bg-white/[0.08] transition-colors"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Blog Articles Listing */}
      <section className="py-14 lg:py-20 bg-[#f6f8fb] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Category Selector */}
          <div className="flex items-center gap-2 p-1.5 bg-white rounded-xl border border-slate-200/80 shadow-2xs mb-10 overflow-x-auto no-scrollbar max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[42px] px-4 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 active:scale-[0.98] ${
                  selectedCategory === cat
                    ? 'bg-[#070b14] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#070b14] hover:bg-slate-100/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="studio-card rounded-2xl p-5 flex flex-col justify-between hover:border-slate-300 transition-all"
              >
                <div>
                  <Link to={`/blog/${post.slug}`} className="block mb-4">
                    <BlogArticleVisual post={post} />
                  </Link>

                  {/* Unboxed metadata with typographic separators */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mb-2.5">
                    <span>{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readingTime}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={post.updatedAt}>{post.updatedAt}</time>
                  </div>

                  <h2 className="text-lg font-display font-bold tracking-[-0.02em] text-[#070b14] leading-snug">
                    <Link to={`/blog/${post.slug}`} className="hover:text-[#ea580c] transition-colors">
                      {post.title}
                    </Link>
                  </h2>

                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-[1.65]">{post.excerpt}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ea580c] hover:text-[#c2410c] transition-colors"
                  >
                    <span>Ler guia completo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Conversion Banner */}
          <div className="mt-14 bg-[#070b14] obsidian-hero-glow border border-white/[0.08] text-white rounded-2xl p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl font-display font-bold tracking-[-0.025em]">
                Precisa de auxílio prático para instalar ou ativar sua UniTV?
              </h2>
              <p className="text-sm text-slate-300 leading-[1.65]">
                Nossa equipe envia o código do Downloader e acompanha sua instalação ou recarga pelo WhatsApp.
              </p>
            </div>
            <a
              href={getWhatsAppLink('blog')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 text-sm font-bold text-white bg-[#059669] hover:bg-[#047857] rounded-xl transition-all shadow-[0_8px_24px_-8px_rgba(5,150,105,0.55)] text-center lg:whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Falar com Suporte no WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
