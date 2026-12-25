import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight, Tv, Key, CheckCircle2, Smartphone, Shield } from 'lucide-react';
import { useSiteConfig } from '../context/ConfigContext';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const HowItWorksPage: React.FC = () => {
  const { getWhatsAppLink } = useSiteConfig();

  const breadcrumbs = [
    { name: 'Início', path: '/' },
    { name: 'Como Funciona', path: '/como-funciona' },
  ];

  const howItWorksSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Como funciona, como adquirir e ativar a UniTV',
    description:
      'Guia passo a passo explicando o que é a UniTV, como instalar no sistema Android, como adquirir um plano e como ativar o código de recarga.',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Verifique seu dispositivo Android e internet',
        text: 'Certifique-se de possuir uma Smart TV Android/Google TV, TV Box, Amazon Fire TV Stick ou smartphone Android conectado à internet banda larga.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Instale o aplicativo oficial UniTV',
        text: 'Baixe a versão dedicada para TV ou Mobile seguindo nosso guia de instalação ou auxílio no WhatsApp.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Adquira e ative seu código de 16 dígitos',
        text: 'Escolha seu plano (Mensal, Trimestral, Semestral ou Anual) pelo WhatsApp e insira o código de recarga na aba Perfil do aplicativo.',
      },
    ],
  };

  return (
    <>
      <SEOHead
        title="Como Funciona a UniTV — Guia de Uso, Planos e Ativação"
        description="Entenda como funciona a UniTV em aparelhos Android, requisitos de internet, como adquirir seu plano pré-pago e ativar o código de 16 dígitos."
        canonicalPath="/como-funciona"
        breadcrumbs={breadcrumbs}
        schemaData={howItWorksSchema}
      />

      {/* Page Hero */}
      <section className="bg-[#070b14] obsidian-hero-glow text-white py-14 lg:py-20 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />

          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.04em] uppercase text-orange-400">
              Guia Explicativo Completo · Da Instalação ao Uso Diário
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-[-0.035em] leading-[1.08]">
              Como Funciona a UniTV: O que é, como adquirir, ativar e utilizar
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-[1.7]">
              Tudo o que você precisa saber sobre a plataforma UniTV explicado de forma clara, técnica e objetiva
              para tirar suas dúvidas antes de instalar ou contratar.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <section className="py-16 lg:py-24 bg-[#f6f8fb] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Section 1: O que é UniTV & Como funciona */}
          <div id="cf-tecnologia" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-mono-tabular font-semibold tracking-[0.04em] text-[#ea580c]">
                01. O QUE É E COMO FUNCIONA
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold tracking-[-0.03em] text-[#070b14]">
                O que é a UniTV e qual sua tecnologia de funcionamento?
              </h2>
              <p className="text-base text-slate-600 leading-[1.7]">
                A UniTV é uma aplicação multimídia projetada nativamente para o sistema operacional Android (presente
                em Smart TVs Android TV/Google TV, aparelhos TV Box, Amazon Fire TV Stick e celulares Android).
              </p>
              <p className="text-base text-slate-600 leading-[1.7]">
                Seu funcionamento dispensa antenas externas, cabos coaxiais ou visitas técnicas: toda a comunicação
                é realizada pela sua conexão de internet doméstica (Wi-Fi ou cabo de rede) ou dados móveis 4G/5G no
                smartphone. O aplicativo organiza todo o catálogo em categorias intuitivas, com sistema de busca por
                nome, lista de favoritos e ajuste inteligente de resolução.
              </p>
            </div>

            <div className="lg:col-span-5 studio-card rounded-2xl p-6 sm:p-7 space-y-4">
              <h3 className="text-base font-display font-bold text-[#070b14]">Requisitos técnicos básicos:</h3>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Aparelho compatível:</strong> Smart TV Android/Google TV, TV Box, Fire TV Stick ou
                    Celular Android.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Velocidade de internet:</strong> Mínimo de 15 Mbps (recomendado 30 Mbps+ para alta
                    definição e 4K).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Espaço livre:</strong> Cerca de 150 MB disponíveis na memória interna do dispositivo.
                  </span>
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  to="/dispositivos-compativeis"
                  className="text-xs font-semibold text-orange-600 hover:text-orange-700 inline-flex items-center gap-1"
                >
                  <span>Consultar compatibilidade por marca de TV</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <hr className="border-slate-200" />

          {/* Section 2: Como Adquirir, Ativar e Utilizar */}
          <div id="cf-etapas" className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="studio-card rounded-2xl p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono-tabular font-semibold tracking-[0.04em] text-[#ea580c]">02. COMO ADQUIRIR</span>
                <Shield className="w-5 h-5 text-[#ea580c]" />
              </div>
              <h3 className="text-xl font-display font-bold tracking-[-0.02em] text-[#070b14]">Aquisição segura e sem fidelidade</h3>
              <p className="text-sm text-slate-600 leading-[1.7]">
                Para adquirir a UniTV, você escolhe o plano desejado (Mensal de 30 dias, Trimestral de 90 dias,
                Semestral de 180 dias ou Anual de 365 dias) diretamente com nosso atendimento autorizado no WhatsApp.
              </p>
              <p className="text-sm text-slate-600 leading-[1.7]">
                Por funcionar no sistema pré-pago, você paga apenas pelo período escolhido via Pix ou cartão, sem
                fidelidade e sem renovações automáticas indesejadas.
              </p>
              <Link
                to="/planos"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#ea580c] hover:text-[#c2410c] pt-2 transition-colors"
              >
                <span>Ver Planos e Preços</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="studio-card rounded-2xl p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono-tabular font-semibold tracking-[0.04em] text-[#ea580c]">03. COMO ATIVAR</span>
                <Key className="w-5 h-5 text-[#ea580c]" />
              </div>
              <h3 className="text-xl font-display font-bold tracking-[-0.02em] text-[#070b14]">Ativação imediata por código ou conta</h3>
              <p className="text-sm text-slate-600 leading-[1.7]">
                Após a confirmação do seu pedido no WhatsApp, você recebe seu Código de Recarga de 16 dígitos.
              </p>
              <p className="text-sm text-slate-600 leading-[1.7]">
                Com o aplicativo UniTV aberto na sua TV ou celular, basta acessar a aba <strong>Perfil</strong>,
                clicar em <strong>Código de Recarga</strong>, digitar os 16 números e confirmar. O tempo contratado é
                liberado instantaneamente na sua tela.
              </p>
              <Link
                to="/blog/recarga-unitv-como-comprar-e-ativar"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#ea580c] hover:text-[#c2410c] pt-2 transition-colors"
              >
                <span>Ver como comprar e ativar recarga</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="studio-card rounded-2xl p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono-tabular font-semibold tracking-[0.04em] text-[#ea580c]">04. COMO UTILIZAR</span>
                <Tv className="w-5 h-5 text-[#ea580c]" />
              </div>
              <h3 className="text-xl font-display font-bold tracking-[-0.02em] text-[#070b14]">Uso simples no dia a dia</h3>
              <p className="text-sm text-slate-600 leading-[1.7]">
                No uso diário, recomendamos vincular um endereço de e-mail e senha dentro da aba Perfil do
                aplicativo. Assim, sua conta fica salva na nuvem da UniTV.
              </p>
              <p className="text-sm text-slate-600 leading-[1.7]">
                Você pode navegar pelas categorias usando o controle remoto da TV, salvar seus conteúdos favoritos,
                configurar senha de Controle Parental e consultar quantos dias restam no seu plano a qualquer
                momento.
              </p>
              <Link
                to="/como-instalar"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#ea580c] hover:text-[#c2410c] pt-2 transition-colors"
              >
                <span>Ver tutoriais de instalação</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* CTA Box */}
          <div className="bg-[#070b14] obsidian-hero-glow border border-white/[0.08] text-white rounded-2xl p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl font-display font-bold tracking-[-0.025em]">
                Restou alguma dúvida sobre como a UniTV funciona no seu aparelho?
              </h2>
              <p className="text-sm text-slate-300 leading-[1.7]">
                Nossa equipe atende todos os dias pelo WhatsApp para orientar a instalação e explicar todos os
                detalhes de funcionamento.
              </p>
            </div>
            <a
              href={getWhatsAppLink('howItWorks')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 text-sm font-bold text-white bg-[#059669] hover:bg-[#047857] rounded-xl transition-all shadow-[0_8px_24px_-8px_rgba(5,150,105,0.55)] text-center lg:whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-5 h-5 shrink-0" />
              <span>Tirar Dúvidas no WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
