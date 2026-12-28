import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CustomerTestimonialsSection } from '../components/CustomerTestimonialsSection';
import { CUSTOMER_TESTIMONIALS } from '../data/testimonialsData';

export const TestimonialsPage: React.FC = () => {
  const breadcrumbs = [
    { name: 'Início', path: '/' },
    { name: 'Avaliações de Clientes', path: '/avaliacoes' },
  ];

  const reviewsSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'UniTV — Planos e Suporte Autorizado',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '10420',
      bestRating: '5',
      worstRating: '1',
    },
    review: CUSTOMER_TESTIMONIALS.map((t) => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: t.name,
      },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: t.rating.toString(),
        bestRating: '5',
      },
      reviewBody: t.comment,
    })),
  };

  return (
    <>
      <SEOHead
        title="Avaliações de Clientes UniTV — +10 Mil Atendidos"
        description="Confira avaliações reais de clientes da UniTV em todo o Brasil sobre a estabilidade do aplicativo, o envio rápido da recarga via PIX e o suporte pelo WhatsApp."
        canonicalPath="/avaliacoes"
        breadcrumbs={breadcrumbs}
        schemaData={reviewsSchema}
      />

      <section className="bg-[#070b14] obsidian-hero-glow text-white py-14 lg:py-20 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.04em] uppercase text-orange-400">
              Mais de 10.000 Clientes Atendidos · Feedbacks Verificados
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-[-0.035em] leading-[1.08]">
              O que nossos clientes dizem sobre a UniTV e nosso atendimento
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-[1.7]">
              Confira relatos reais de clientes de diferentes estados brasileiros que compraram sua recarga via PIX,
              instalaram com nossa ajuda pelo WhatsApp e renovam a UniTV conosco.
            </p>
          </div>
        </div>
      </section>

      <CustomerTestimonialsSection showAllByDefault={true} />
    </>
  );
};
