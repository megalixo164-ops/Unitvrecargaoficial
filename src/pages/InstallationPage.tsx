import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MessageCircle, CheckCircle2, Info, ArrowRight, Download, Copy, Check } from 'lucide-react';
import { useSiteConfig } from '../context/ConfigContext';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DEVICE_GUIDES } from '../data/devicesData';

export const InstallationPage: React.FC = () => {
  const { getWhatsAppLink } = useSiteConfig();
  const [searchParams, setSearchParams] = useSearchParams();
  const [copiedCode, setCopiedCode] = useState(false);
  const initialDeviceParam = searchParams.get('dispositivo');

  const DOWNLOADER_CODE = '3311608';
  const handleCopyCode = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(DOWNLOADER_CODE).catch(() => {});
    }
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 2000);
  };

  const [selectedDeviceId, setSelectedDeviceId] = useState<string>(() => {
    const exists = DEVICE_GUIDES.some((d) => d.id === initialDeviceParam);
    return exists && initialDeviceParam ? initialDeviceParam : DEVICE_GUIDES[0].id;
  });

  useEffect(() => {
    if (initialDeviceParam && DEVICE_GUIDES.some((d) => d.id === initialDeviceParam)) {
      setSelectedDeviceId(initialDeviceParam);
    }
  }, [initialDeviceParam]);

  const activeGuide = DEVICE_GUIDES.find((d) => d.id === selectedDeviceId) || DEVICE_GUIDES[0];

  const handleSelectDevice = (id: string) => {
    setSelectedDeviceId(id);
    setSearchParams({ dispositivo: id });
  };

  const breadcrumbs = [
    { name: 'Início', path: '/' },
    { name: 'Como Instalar', path: '/como-instalar' },
  ];

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: `Como instalar a UniTV em ${activeGuide.name}`,
    description: activeGuide.summary,
    totalTime: 'PT5M',
    step: activeGuide.steps.map((s, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: s.title,
      text: s.description,
    })),
  };

  return (
    <>
      <SEOHead
        title="Como Instalar a UniTV — Smart TV, TV Box e Fire Stick"
        description="Tutorial passo a passo para instalar a UniTV na Smart TV Android, Google TV, TV Box, Amazon Fire TV Stick, celular Android e uso em Samsung e LG."
        canonicalPath="/como-instalar"
        breadcrumbs={breadcrumbs}
        schemaData={howToSchema}
      />

      {/* Page Hero */}
      <section className="relative bg-[#070b14] obsidian-hero-glow text-white py-14 sm:py-16 lg:py-22 border-b border-white/[0.08] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumbs items={breadcrumbs} dark />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="text-xs font-semibold tracking-[0.04em] uppercase text-orange-400">
                Central de Instalação Passo a Passo · Downloader by AFTVnews
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-[-0.035em] leading-[1.1]">
                Como Instalar a UniTV no seu Aparelho
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Siga o passo a passo completo abaixo para baixar e instalar a UniTV usando o aplicativo{' '}
                <strong className="text-white">Downloader by AFTVnews</strong> na Play Store e começar a usar no seu
                aparelho.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href={getWhatsAppLink('renewal')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-4 text-sm font-bold text-white bg-[#059669] hover:bg-[#047857] rounded-xl transition-all shadow-[0_8px_24px_-8px_rgba(5,150,105,0.55)] active:scale-[0.98] text-center"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span>Recarga ou Renovação no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Guia Principal: Downloader by AFTVnews + Ativação no Próprio App */}
      <section className="py-12 lg:py-16 bg-[#f6f8fb] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Passo a Passo Downloader + Ativação Automática */}
            <div className="lg:col-span-8 space-y-6">
              {/* Bloco 1: Baixar o Downloader */}
              <div className="studio-card rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div className="w-full sm:w-52 shrink-0 rounded-xl overflow-hidden border border-orange-200/80 bg-[#f27121] shadow-[0_8px_24px_-12px_rgba(234,88,12,0.5)]">
                  <img
                    src="/assets/aistudio/images__9__9a1f0427.png"
                    alt="Aplicativo Downloader by AFTVnews na Google Play Store"
                    width={739}
                    height={415}
                    loading="eager"
                    decoding="async"
                    className="w-full h-auto block object-cover"
                  />
                </div>
                <div className="space-y-3 min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-tabular text-xs font-semibold text-[#ea580c] bg-orange-50 border border-orange-200/70 px-2.5 py-1 rounded-lg shrink-0">
                      PASSO INICIAL
                    </span>
                    <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-950 tracking-[-0.025em]">
                      Baixe o app Downloader by AFTVnews (na Play Store)
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-slate-600 leading-[1.7]">
                    Na sua Smart TV Android, Google TV ou TV Box, abra a loja <strong>Google Play Store</strong>, pesquise
                    por <strong>“Downloader by AFTVnews”</strong> (esse aplicativo laranja da imagem) e faça a instalação.
                    Depois, libere a permissão para instalar apps desconhecidos nas configurações do aparelho,{' '}
                    <strong>abra o app Downloader</strong>, digite o código{' '}
                    <strong className="font-mono-tabular text-slate-950">3311608</strong> na barra de pesquisa e aperte
                    em <strong>Go</strong>.
                  </p>

                  {/* Destaque do Código do Downloader com cópia rápida */}
                  <div className="pt-1 flex flex-wrap items-center gap-3">
                    <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#070b14] border border-slate-800 text-white">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-slate-400">
                        Código Downloader
                      </span>
                      <span className="font-mono-tabular text-lg sm:text-xl font-bold tracking-[0.08em] text-orange-400">
                        {DOWNLOADER_CODE}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-xs font-bold text-slate-900 transition-colors active:scale-[0.98]"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                          <span className="text-[#059669]">Código copiado!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#ea580c]" aria-hidden="true" />
                          <span>Copiar código</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Bloco 2: Passo a Passo de Ativação do Teste Grátis no Próprio App */}
              <div className="studio-card rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-[0.05em] text-[#ea580c]">
                    Ativação Direto no Aplicativo
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-950 tracking-[-0.03em]">
                    Como ativar seu teste grátis da UniTV
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-[1.7]">
                    Siga o passo a passo abaixo para aproveitar seus <strong>3 dias de teste grátis</strong> diretamente
                    pelo próprio aplicativo:
                  </p>
                </div>

                <ol className="space-y-3.5">
                  {[
                    {
                      num: '01',
                      text: (
                        <>
                          <strong>Abra o app Downloader</strong>, coloque o código{' '}
                          <strong className="font-mono-tabular text-slate-950 bg-orange-50 border border-orange-200/80 px-1.5 py-0.5 rounded">
                            3311608
                          </strong>{' '}
                          na barra de pesquisa e aperte em <strong>Go</strong>. Ao acessar a página, clique em{' '}
                          <strong>“Baixar agora”</strong> para iniciar o download do aplicativo.
                        </>
                      ),
                    },
                    {
                      num: '02',
                      text: (
                        <>
                          Após a instalação, abra o aplicativo e clique em <strong>“Próximo”</strong> até avançar por
                          todas as etapas de configuração.
                        </>
                      ),
                    },
                    {
                      num: '03',
                      text: (
                        <>
                          Se o aplicativo solicitar uma atualização, pode atualizar normalmente e, em seguida,
                          continuar o processo.
                        </>
                      ),
                    },
                    {
                      num: '04',
                      text: (
                        <>
                          Se você nunca utilizou o aplicativo neste dispositivo, poderá receber automaticamente{' '}
                          <strong>3 DIAS DE TESTE GRÁTIS</strong>!
                        </>
                      ),
                    },
                    {
                      num: '05',
                      text: (
                        <>
                          Quando aparecer a mensagem oferecendo o período gratuito, basta clicar em{' '}
                          <strong>“Começar agora”</strong> para ativar seu teste.
                        </>
                      ),
                    },
                  ].map((step) => (
                    <li
                      key={step.num}
                      className="flex items-start gap-3.5 p-4 rounded-xl bg-[#f6f8fb] border border-slate-200/80"
                    >
                      <span className="font-mono-tabular text-xs font-semibold text-[#ea580c] bg-orange-50 border border-orange-200/70 px-2.5 py-1 rounded-lg shrink-0 mt-0.5">
                        {step.num}.
                      </span>
                      <p className="text-sm sm:text-[15px] text-slate-700 leading-[1.65]">{step.text}</p>
                    </li>
                  ))}
                </ol>

                <div className="p-4 sm:p-5 rounded-xl bg-emerald-50/80 border border-emerald-200/80 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                    Prontinho! Agora é só aproveitar seus 3 dias de teste e conhecer a plataforma!
                  </p>
                </div>
              </div>
            </div>

            {/* Sidebar: Somente Botão de Recarga ou Renovação */}
            <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
              <div className="bg-[#070b14] obsidian-hero-glow text-white border border-white/[0.08] rounded-2xl p-6 space-y-4">
                <div className="text-xs text-emerald-400 font-semibold uppercase tracking-[0.04em]">
                  Atendimento para Compra e Renovação
                </div>
                <h3 className="text-lg font-display font-bold tracking-[-0.02em]">
                  Já quer comprar sua recarga ou renovar seu plano?
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-[1.65]">
                  Receba seu código oficial de <strong>16 dígitos via PIX</strong> na hora pelo nosso WhatsApp para
                  ativar ou renovar sua conta na UniTV.
                </p>
                <a
                  href={getWhatsAppLink('renewal')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 px-4 py-3.5 text-sm font-bold text-white bg-[#059669] hover:bg-[#047857] rounded-xl transition-all shadow-[0_8px_24px_-8px_rgba(5,150,105,0.55)] active:scale-[0.98] text-center"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Fazer Recarga ou Renovação</span>
                </a>
                <div className="pt-2 border-t border-white/[0.08]">
                  <Link
                    to="/planos"
                    className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-orange-400 hover:text-orange-300 transition-colors"
                  >
                    <span>Ver todos os planos e Gift Cards</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Device Tutorial Section */}
      <section className="py-14 lg:py-20 bg-white border-b border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Segmented Selector (Horizontally scrollable on mobile for zero overflow) */}
          <div className="mb-10">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Escolha seu aparelho para abrir o tutorial correspondente:
            </div>
            <div className="flex items-center gap-2 p-1.5 bg-slate-100 rounded-xl border border-slate-200/90 overflow-x-auto no-scrollbar max-w-full">
              {DEVICE_GUIDES.map((device) => {
                const isSelected = device.id === selectedDeviceId;
                return (
                  <button
                    key={device.id}
                    type="button"
                    onClick={() => handleSelectDevice(device.id)}
                    className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-all whitespace-nowrap shrink-0 active:scale-[0.98] ${
                      isSelected
                        ? 'bg-[#070b14] text-white shadow-xs'
                        : 'text-slate-700 hover:text-slate-950 hover:bg-white/70'
                    }`}
                  >
                    {device.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Device Guide Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Step-by-Step Instructions (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-[#f6f8fb] border border-slate-200/80 rounded-2xl p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#ea580c]">{activeGuide.compatibilityStatus}</span>
                  <span aria-hidden="true">·</span>
                  <span>Tempo estimado: {activeGuide.estimatedTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>Método: {activeGuide.installationMethod}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-950 tracking-[-0.03em]">
                  Tutorial: {activeGuide.name}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{activeGuide.summary}</p>
              </div>

              {/* Steps List */}
              <div className="space-y-4">
                {activeGuide.steps.map((step) => (
                  <div
                    key={step.stepNumber}
                    className="studio-card rounded-2xl p-5 sm:p-6 space-y-3"
                  >
                    <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3">
                      <span className="font-mono-tabular text-xs font-semibold text-[#ea580c] bg-orange-50 border border-orange-200/70 px-2.5 py-1 rounded-lg shrink-0">
                        {step.stepNumber}.
                      </span>
                      <h3 className="text-base sm:text-lg font-display font-bold text-slate-950 tracking-[-0.02em] min-w-0">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                    {step.tip && (
                      <div className="p-3.5 bg-orange-50/60 border border-orange-200/80 rounded-xl flex items-start gap-2.5 text-xs text-slate-800">
                        <Info className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>
                          <strong>Dica técnica:</strong> {step.tip}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Specs & Direct Recharge Box (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              <div className="studio-card rounded-2xl p-6 space-y-4">
                <h3 className="text-base font-display font-bold text-slate-950">Especificações deste Dispositivo</h3>

                <div className="space-y-3 text-xs">
                  <div className="pb-3 border-b border-slate-200">
                    <div className="text-slate-500 mb-0.5">Marcas e Modelos Comuns:</div>
                    <div className="font-semibold text-slate-900">{activeGuide.brandsExamples.join(', ')}</div>
                  </div>
                  <div className="pb-3 border-b border-slate-200">
                    <div className="text-slate-500 mb-0.5">Sistema Requerido:</div>
                    <div className="font-semibold text-slate-900">{activeGuide.systemRequirement}</div>
                  </div>
                  <div className="pb-3 border-b border-slate-200">
                    <div className="text-slate-500 mb-0.5">Conexão Recomendada:</div>
                    <div className="font-semibold text-slate-900">{activeGuide.minInternetSpeed}</div>
                  </div>
                  <div>
                    <div className="text-slate-500 mb-0.5">Espaço Livre Recomendado:</div>
                    <div className="font-semibold text-slate-900">{activeGuide.recommendedStorage}</div>
                  </div>
                </div>
              </div>

              <div className="bg-[#070b14] text-white border border-white/[0.08] rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold uppercase tracking-[0.04em]">
                  <Download className="w-4 h-4" />
                  <span>Recarga e Renovação UniTV</span>
                </div>
                <h3 className="text-lg font-display font-bold">
                  Comprar recarga ou renovar seu plano no WhatsApp
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Após instalar no <strong>{activeGuide.shortName}</strong>, fale no WhatsApp para comprar seu código de
                  recarga de 16 dígitos ou renovar sua assinatura via PIX.
                </p>
                <a
                  href={getWhatsAppLink('renewal')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 text-xs sm:text-sm font-bold text-white bg-[#059669] hover:bg-[#047857] rounded-xl transition-colors text-center"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Recarga ou Renovação no WhatsApp</span>
                </a>
              </div>

              {/* Technical Notes */}
              <div className="studio-card rounded-2xl p-6 space-y-3">
                <h3 className="text-sm font-display font-bold text-slate-900">Recomendações Importantes</h3>
                <ul className="space-y-2.5">
                  {activeGuide.technicalNotes.map((note, index) => (
                    <li key={index} className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visão Geral de Todos os Tutoriais para Indexação SEO */}
      <section className="py-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-display font-bold text-slate-950 mb-6">
            Artigos Complementares de Instalação e Ativação
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              to="/dispositivos-compativeis"
              className="p-4 bg-white border border-slate-200 rounded-xl hover:border-orange-500 transition-colors flex items-center justify-between gap-2 text-xs font-semibold text-slate-800"
            >
              <span>Ver dispositivos e TVs compatíveis</span>
              <ArrowRight className="w-4 h-4 text-orange-600 shrink-0" />
            </Link>
            <Link
              to="/blog/unitv-preco-planos-e-como-contratar"
              className="p-4 bg-white border border-slate-200 rounded-xl hover:border-orange-500 transition-colors flex items-center justify-between gap-2 text-xs font-semibold text-slate-800"
            >
              <span>Unitv: preço, planos e como contratar</span>
              <ArrowRight className="w-4 h-4 text-orange-600 shrink-0" />
            </Link>
            <Link
              to="/blog/como-comprar-recarga-unitv-16-digitos"
              className="p-4 bg-white border border-slate-200 rounded-xl hover:border-orange-500 transition-colors flex items-center justify-between gap-2 text-xs font-semibold text-slate-800"
            >
              <span>Recarga UniTV de 16 dígitos</span>
              <ArrowRight className="w-4 h-4 text-orange-600 shrink-0" />
            </Link>
            <Link
              to="/blog/recarga-unitv-como-comprar-e-ativar"
              className="p-4 bg-white border border-slate-200 rounded-xl hover:border-orange-500 transition-colors flex items-center justify-between gap-2 text-xs font-semibold text-slate-800"
            >
              <span>Recarga: como comprar e ativar</span>
              <ArrowRight className="w-4 h-4 text-orange-600 shrink-0" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
