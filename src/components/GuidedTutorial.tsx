import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TabType } from '../types';
import { 
  HelpCircle, 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Sparkles, 
  CheckCircle2, 
  BookOpen, 
  LayoutDashboard, 
  FolderTree, 
  TrendingUp, 
  BarChart3, 
  Sliders, 
  Info,
  GraduationCap,
  Lightbulb,
  Eye,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Layers,
  MousePointerClick,
  Maximize2,
  Minimize2
} from 'lucide-react';

export interface TutorialSlide {
  subtitle: string;
  description: string;
  technicalDetails?: string;
  bulletPoints?: string[];
}

export interface TutorialStep {
  id: string;
  tabId: TabType;
  targetId: string;
  title: string;
  badge: string;
  category: 'funcionalidade' | 'interpretativo' | 'geral';
  icon: React.ReactNode;
  arrowDirection?: 'left' | 'right' | 'top' | 'bottom';
  slides: TutorialSlide[];
}

interface GuidedTutorialProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
}

const TUTORIAL_STEPS: TutorialStep[] = [
  {
    id: 'step-1-brand',
    tabId: 'visao-geral',
    targetId: 'tutorial-header-brand',
    title: 'Cabeçalho Institucional SIMED',
    badge: 'Identidade & Módulo Oficial',
    category: 'geral',
    icon: <GraduationCap className="w-5 h-5 text-sky-500" />,
    arrowDirection: 'top',
    slides: [
      {
        subtitle: 'Sistema de Monitoramento da Educação de Pindamonhangaba',
        description: 'O SIMED reúne e processa os microdados dos ciclos do SAEB/IDEB (2021, 2023 e 2025) de todas as 36 escolas da rede municipal em uma interface analítica de alta precisão.',
        bulletPoints: [
          'Integração oficial com a Secretaria de Educação',
          'Base de dados unificada de 36 unidades escolares ativas',
          'Acesso imediato ao Módulo de Gestão Estratégica'
        ]
      },
      {
        subtitle: 'Finalidade Pedagógica e Tomada de Decisão',
        description: 'Construído para subsidiar a atuação dos Gestores de Rede, Coordenadores e Diretores com diagnósticos claros sobre a aprendizagem e equidade territorial.',
        bulletPoints: [
          'Identificação precisa de focos de intervenção',
          'Acompanhamento do teto de desempenho e médias',
          'Apoio à pactuação de metas para o ciclo SAEB 2027'
        ]
      }
    ]
  },
  {
    id: 'step-2-nav',
    tabId: 'visao-geral',
    targetId: 'tutorial-nav-tabs',
    title: 'Barra de Abas de Análise',
    badge: 'Navegação por Módulos',
    category: 'funcionalidade',
    icon: <BookOpen className="w-5 h-5 text-indigo-500" />,
    arrowDirection: 'top',
    slides: [
      {
        subtitle: 'Acesso Rápido às 8 Perspectivas Analíticas',
        description: 'Clique em qualquer uma das abas para alternar instantaneamente o foco do seu diagnóstico educacional.',
        bulletPoints: [
          'Visão Geral: Painel executivo e indicadores chave',
          'Análise por Setores: Diagnóstico dos 6 setores pedagógicos',
          'Benchmarking Regional: Comparativo com o Vale do Paraíba',
          'Linha Histórica: Evolução longitudinal de 2021 a 2025'
        ]
      },
      {
        subtitle: 'Módulos Avançados de Diagnóstico',
        description: 'Aprofunde a investigação pedagógica acessando as perspectivas de proficiência e simulação.',
        bulletPoints: [
          'LP x MAT & Gap: Raciocínio matemático vs. Leitura/Escrita',
          'Escolas & Comparativo: Raio-X individualizado por unidade',
          'Simulador 2027: Projeção preditiva do IDEB futuro'
        ]
      }
    ]
  },
  {
    id: 'step-3-kpis',
    tabId: 'visao-geral',
    targetId: 'tutorial-kpi-cards',
    title: 'Painel de Indicadores Globais (KPIs)',
    badge: 'Métricas Executivas da Rede',
    category: 'interpretativo',
    icon: <LayoutDashboard className="w-5 h-5 text-[#0284C7]" />,
    arrowDirection: 'top',
    slides: [
      {
        subtitle: 'Interpretação dos Números da Rede (2025)',
        description: 'Estes cartões consolidam o desempenho macro da rede municipal de ensino de Pindamonhangaba.',
        bulletPoints: [
          '36 Escolas: 100% de cobertura das unidades avaliadas',
          'Média da Rede (6,58): Média aritmética simples entre todas as 36 escolas',
          'Índice Municipal Agregado (6,63): Resultado oficial INEP ponderado pelo fluxo de alunos'
        ]
      },
      {
        subtitle: 'Teto e Escolas na Faixa de Excelência',
        description: 'Acompanhamento do topo de desempenho e da meta de consolidação de aprendizagem.',
        bulletPoints: [
          'Teto de Desempenho (8,00): Registrado pela EM Dulce Pedrosa',
          'Excelência (8 Escolas): 22,2% das unidades já atingiram IDEB ≥ 7,0',
          'Atalho de Filtro: Clique nos cartões interativos para isolar dados'
        ]
      }
    ]
  },
  {
    id: 'step-4-export',
    tabId: 'visao-geral',
    targetId: 'tutorial-export-btn',
    title: 'Botão de Exportação de Dados CSV',
    badge: 'Download & Relatórios',
    category: 'funcionalidade',
    icon: <Layers className="w-5 h-5 text-emerald-500" />,
    arrowDirection: 'right',
    slides: [
      {
        subtitle: 'Relatório Completo em 1-Clique',
        description: 'O botão de exportação permite baixar a tabela de dados completa de todas as 36 escolas em formato CSV.',
        bulletPoints: [
          'Exporta notas de IDEB 2021, 2023 e 2025',
          'Inclui proficiências em Língua Portuguesa e Matemática',
          'Registra setor pedagógico, bairro e médias calculadas'
        ]
      },
      {
        subtitle: 'Integração com Ferramentas Externas',
        description: 'Utilize o arquivo baixado para compor apresentações de reuniões de rede, pareceres ou análises no Excel/PowerBI.',
        bulletPoints: [
          'Compatível com Microsoft Excel, Google Sheets e LibreOffice',
          'Codificação UTF-8 padronizada sem perda de acentuação',
          'Ideal para relatórios formais da Secretaria de Educação'
        ]
      }
    ]
  },
  {
    id: 'step-5-setores-tab',
    tabId: 'setores',
    targetId: 'tutorial-tab-content',
    title: 'Módulo de Análise por Setores',
    badge: 'Equidade e Diagnóstico Territorial',
    category: 'interpretativo',
    icon: <FolderTree className="w-5 h-5 text-emerald-500" />,
    arrowDirection: 'top',
    slides: [
      {
        subtitle: 'Divisão Pedagógica nos 6 Setores de Gestão',
        description: 'Organiza as 36 escolas municipais nos Setores 1, 4, 5, 7, 9 e 10 para identificar disparidades geográficas.',
        bulletPoints: [
          'Permite analisar médias específicas de cada região do município',
          'Mapeia escolas que atuam acima ou abaixo da média do seu próprio setor',
          'Auxilia na distribuição equitativa de equipes de apoio pedagógico'
        ]
      },
      {
        subtitle: 'Análise de Vulnerabilidade e Suporte Prioritário',
        description: 'Setores com maior concentração de notas intermediárias exigem intervenção direcionada de formação continuada.',
        bulletPoints: [
          'Setor 1 destaca-se com a maior média da rede (6,97)',
          'Setor 7 requer atenção focada (média de 6,18)',
          'Possibilita trocas de boas práticas entre escolas vizinhas'
        ]
      }
    ]
  },
  {
    id: 'step-6-historico-tab',
    tabId: 'historico',
    targetId: 'tutorial-tab-content',
    title: 'Linha Histórica e Evolução (2021-2025)',
    badge: 'Trajetória Longitudinal',
    category: 'interpretativo',
    icon: <TrendingUp className="w-5 h-5 text-amber-500" />,
    arrowDirection: 'top',
    slides: [
      {
        subtitle: 'Acompanhamento do Crescimento na Série Temporal',
        description: 'Veja como a rede e cada escola evoluíram nos últimos três ciclos oficiais do SAEB.',
        bulletPoints: [
          'Acompanhe o impacto das políticas públicas pós-2021',
          'Alterne entre a nota escalar do IDEB e as proficiências SAEB',
          'Identifique escolas com padrão de evolução consistente'
        ]
      },
      {
        subtitle: 'Filtros de Distribuição e Faixas de Desempenho',
        description: 'Classifique as escolas pelas 4 faixas de desempenho: Atenção (< 6,0), Intermediário (6,0-6,5), Consolidado (6,6-7,0) e Excelência (> 7,0).',
        bulletPoints: [
          'Visão gráfica em histograma e curvas de tendência',
          'Mapeamento direto de oscilações positivas ou quedas'
        ]
      }
    ]
  },
  {
    id: 'step-7-componentes-tab',
    tabId: 'componentes',
    targetId: 'tutorial-tab-content',
    title: 'Proficiências e Gap (LP x MAT)',
    badge: 'Leitura, Escrita e Raciocínio Lógico',
    category: 'interpretativo',
    icon: <BarChart3 className="w-5 h-5 text-purple-500" />,
    arrowDirection: 'top',
    slides: [
      {
        subtitle: 'Análise do Descompasso Entre Áreas de Conhecimento',
        description: 'Mede o desempenho na escala padronizada do SAEB (0 a 500) comparando Matemática com Língua Portuguesa.',
        bulletPoints: [
          'Calcula o "Gap de Aprendizagem" em pontos na escala SAEB',
          'Permite diagnosticar se o desafio da escola é em cálculo/problemas ou compreensão leitora',
          'Matriz em Quadrantes para alocação instantânea do foco pedagógico'
        ]
      }
    ]
  },
  {
    id: 'step-8-simulador-tab',
    tabId: 'simulador',
    targetId: 'tutorial-tab-content',
    title: 'Simulador de Metas e Projeções 2027',
    badge: 'Planejamento Estratégico Futuro',
    category: 'funcionalidade',
    icon: <Sliders className="w-5 h-5 text-teal-500" />,
    arrowDirection: 'top',
    slides: [
      {
        subtitle: 'Modelagem Preditiva para o Próximo Ciclo do SAEB',
        description: 'Ajuste os seletores de crescimento em pontos na escala SAEB para projetar a nova nota estimada do IDEB da rede e por escola.',
        bulletPoints: [
          'Simule ganhos em Português e Matemática de forma independente',
          'Pactue metas viáveis com equipes gestoras de cada escola',
          'Acompanhe quantas novas escolas atingirão a faixa de Excelência'
        ]
      }
    ]
  }
];

export const GuidedTutorial: React.FC<GuidedTutorialProps> = ({
  activeTab,
  setActiveTab,
  isOpen,
  onClose,
  onOpen,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [mode, setMode] = useState<'arrow' | 'modal'>('arrow');
  const [dontShowAgain, setDontShowAgain] = useState<boolean>(false);
  const [welcomeModalOpen, setWelcomeModalOpen] = useState<boolean>(false);
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);

  const step = TUTORIAL_STEPS[currentStepIndex];
  const slide = step.slides[currentSlideIndex] || step.slides[0];

  // Check initial preference on mount
  useEffect(() => {
    const pref = localStorage.getItem('simed_tutorial_suppressed');
    if (!pref) {
      const timer = setTimeout(() => {
        setWelcomeModalOpen(true);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, []);

  // Update target rectangle bounds whenever step or open state changes
  useEffect(() => {
    if (!isOpen) return;

    const targetId = step.targetId;
    
    const updateTargetPosition = () => {
      if (!targetId) {
        setTargetRect(null);
        return;
      }
      const el = document.getElementById(targetId);
      if (el) {
        const rect = el.getBoundingClientRect();
        setTargetRect(rect);
      } else {
        setTargetRect(null);
      }
    };

    // Scroll element into view smoothly
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      setTimeout(updateTargetPosition, 250);
    } else {
      updateTargetPosition();
    }

    window.addEventListener('resize', updateTargetPosition);
    window.addEventListener('scroll', updateTargetPosition, true);

    return () => {
      window.removeEventListener('resize', updateTargetPosition);
      window.removeEventListener('scroll', updateTargetPosition, true);
    };
  }, [currentStepIndex, isOpen, step.targetId, activeTab]);

  const handleStartTutorial = () => {
    setWelcomeModalOpen(false);
    setCurrentStepIndex(0);
    setCurrentSlideIndex(0);
    setActiveTab(TUTORIAL_STEPS[0].tabId);
    onOpen();
  };

  const handleDismissWelcome = () => {
    setWelcomeModalOpen(false);
    if (dontShowAgain) {
      localStorage.setItem('simed_tutorial_suppressed', 'true');
    }
  };

  const handleNextSlide = () => {
    if (currentSlideIndex < step.slides.length - 1) {
      setCurrentSlideIndex(prev => prev + 1);
    } else {
      // Advance to next step
      handleNextStep();
    }
  };

  const handlePrevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prev => prev - 1);
    } else if (currentStepIndex > 0) {
      // Go to previous step's last slide
      const prevStepIdx = currentStepIndex - 1;
      setCurrentStepIndex(prevStepIdx);
      setActiveTab(TUTORIAL_STEPS[prevStepIdx].tabId);
      setCurrentSlideIndex(TUTORIAL_STEPS[prevStepIdx].slides.length - 1);
    }
  };

  const handleNextStep = () => {
    if (currentStepIndex < TUTORIAL_STEPS.length - 1) {
      const nextStepIdx = currentStepIndex + 1;
      setCurrentStepIndex(nextStepIdx);
      setCurrentSlideIndex(0);
      setActiveTab(TUTORIAL_STEPS[nextStepIdx].tabId);
    } else {
      handleComplete();
    }
  };

  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      const prevStepIdx = currentStepIndex - 1;
      setCurrentStepIndex(prevStepIdx);
      setCurrentSlideIndex(0);
      setActiveTab(TUTORIAL_STEPS[prevStepIdx].tabId);
    }
  };

  const handleJumpToStep = (index: number) => {
    setCurrentStepIndex(index);
    setCurrentSlideIndex(0);
    setActiveTab(TUTORIAL_STEPS[index].tabId);
  };

  const handleComplete = () => {
    if (dontShowAgain) {
      localStorage.setItem('simed_tutorial_suppressed', 'true');
    }
    onClose();
  };

  // Calculate Popover Position & Arrow Coordinates relative to target
  const getCalloutPositionStyles = (): React.CSSProperties => {
    if (!targetRect || typeof window === 'undefined') {
      return { 
        position: 'fixed',
        top: '50%', 
        left: '50%', 
        transform: 'translate(-50%, -50%)',
        maxWidth: '520px',
        width: '92%',
        maxHeight: 'calc(100vh - 80px)'
      };
    }

    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    const isMobile = windowWidth < 640;

    if (isMobile) {
      // On mobile screens, anchor at bottom with safe inset for mobile browser toolbars
      return {
        position: 'fixed',
        left: '12px',
        right: '12px',
        bottom: '32px',
        maxHeight: 'calc(100vh - 100px)',
        zIndex: 60
      };
    }

    // Desktop positioning logic: Ensure card + footer never get cut off by bottom of screen or taskbar
    const popoverWidth = 460;
    const estimatedPopoverHeight = 360; // Approximate height of the card
    const safeBottomMargin = 60; // 60px safety clearance for Windows taskbar and OS dock

    const targetCenterX = targetRect.left + targetRect.width / 2;

    // Calculate optimal horizontal position (left)
    let leftPos = Math.max(20, Math.min(targetCenterX - popoverWidth / 2, windowWidth - popoverWidth - 24));
    if (step.targetId === 'tutorial-export-btn') {
      leftPos = Math.max(20, windowWidth - popoverWidth - 28);
    } else if (step.targetId === 'tutorial-header-brand') {
      leftPos = Math.max(24, Math.min(targetRect.left, windowWidth - popoverWidth - 24));
    }

    // Calculate optimal vertical position (top) with strict taskbar clearance
    let topPos = targetRect.bottom + 16;

    // If placing below target exceeds viewport bottom minus safety margin, position popover above target or clamp
    if (topPos + estimatedPopoverHeight > windowHeight - safeBottomMargin) {
      if (targetRect.top - estimatedPopoverHeight - 16 > 20) {
        // Place above target
        topPos = targetRect.top - estimatedPopoverHeight - 16;
      } else {
        // Clamp top so footer is always safely above bottom edge
        topPos = Math.max(20, windowHeight - estimatedPopoverHeight - safeBottomMargin);
      }
    }

    return {
      position: 'fixed',
      top: `${topPos}px`,
      left: `${leftPos}px`,
      width: `${popoverWidth}px`,
      maxHeight: `calc(100vh - ${topPos + 30}px)`,
      zIndex: 60
    };
  };

  return (
    <>
      {/* 1. FIRST ACCESS WELCOME POPUP DIALOG */}
      <AnimatePresence>
        {welcomeModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 10 }}
              className="bg-white rounded-xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden"
            >
              <div className="bg-gradient-to-r from-[#003366] to-[#0284C7] p-6 text-white relative">
                <button
                  onClick={handleDismissWelcome}
                  className="absolute top-4 right-4 text-white/80 hover:text-white bg-black/10 hover:bg-black/20 p-1.5 rounded-full transition-colors cursor-pointer"
                  title="Fechar"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-3">
                  <div className="bg-white/10 p-3 rounded-lg border border-white/20">
                    <Sparkles className="w-7 h-7 text-amber-300" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-sky-200 font-bold">
                      Prefeitura de Pindamonhangaba
                    </span>
                    <h2 className="text-xl font-bold leading-snug">
                      Bem-vindo ao SIMED!
                    </h2>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-sm text-slate-700 leading-relaxed">
                  Deseja realizar o <strong>Tour Guiado no Modo Seta e Apontamento</strong> para conhecer os recursos, botões e aprender a <strong>interpretar os resultados do IDEB/SAEB</strong>?
                </p>

                <div className="bg-sky-50 border border-sky-200 rounded-lg p-3 text-xs text-sky-900 flex items-start gap-2.5">
                  <MousePointerClick className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                  <span>
                    No modo seta, caixas explicativas flutuantes apontam diretamente para os botões e áreas da tela com slides de orientações técnicas.
                  </span>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="welcome-dont-show"
                    checked={dontShowAgain}
                    onChange={(e) => setDontShowAgain(e.target.checked)}
                    className="w-4 h-4 text-[#0284C7] rounded border-slate-300 focus:ring-[#0284C7] cursor-pointer"
                  />
                  <label htmlFor="welcome-dont-show" className="text-xs text-slate-600 cursor-pointer select-none">
                    Não mostrar esta tela automaticamente nos próximos acessos
                  </label>
                </div>

                <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                  <button
                    onClick={handleDismissWelcome}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded transition-colors cursor-pointer"
                  >
                    Agora não, explorar sozinho
                  </button>
                  <button
                    onClick={handleStartTutorial}
                    className="flex items-center gap-2 bg-[#0284C7] hover:bg-[#0369a1] text-white text-xs font-bold px-5 py-2 rounded-lg transition-colors shadow-xs cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Iniciar Tour Guiado com Setas</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. OVERLAY & SPOTLIGHT HIGHLIGHT AROUND TARGET ELEMENT */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 pointer-events-auto">
            {/* Backdrop Dimmed Layer */}
            <div 
              className="absolute inset-0 bg-slate-950/50 backdrop-blur-[1px] transition-opacity duration-300"
              onClick={handleComplete}
            />

            {/* Target Ring Highlight Overlay */}
            {targetRect && (
              <motion.div
                initial={false}
                animate={{
                  top: targetRect.top - 6,
                  left: targetRect.left - 6,
                  width: targetRect.width + 12,
                  height: targetRect.height + 12,
                }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="absolute rounded-xl border-2 border-sky-400 bg-sky-400/10 shadow-[0_0_0_9999px_rgba(15,23,42,0.55)] pointer-events-none z-50 ring-4 ring-sky-400/40"
              />
            )}

            {/* CALLOUT POPOVER CARD WITH DIRECTIONAL ARROW (MODO SETA) */}
            <motion.div
              style={getCalloutPositionStyles()}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.25 }}
              className={`absolute z-50 bg-white rounded-xl shadow-2xl border-2 border-[#0284C7] overflow-hidden flex flex-col ${
                mode === 'modal' ? 'fixed inset-auto top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-2xl w-full max-h-[85vh]' : ''
              }`}
            >
              {/* TOP HEADER WITH ARROW POINTER BANNER */}
              <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-[#003366] text-white px-4 py-3 flex items-center justify-between border-b border-slate-700">
                <div className="flex items-center gap-2.5">
                  <div className="bg-[#0284C7] p-1.5 rounded-lg text-white shadow-xs">
                    {step.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-sky-300 bg-sky-950/90 px-2 py-0.5 rounded border border-sky-700/60">
                        Recurso {currentStepIndex + 1} de {TUTORIAL_STEPS.length}
                      </span>
                      <span className="text-[11px] text-slate-300 font-medium hidden sm:inline">
                        • {step.badge}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-white mt-0.5 truncate max-w-[280px]">
                      {step.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setMode(mode === 'arrow' ? 'modal' : 'arrow')}
                    className="text-slate-300 hover:text-white p-1.5 rounded-lg hover:bg-slate-700/80 transition-colors hidden sm:flex cursor-pointer"
                    title={mode === 'arrow' ? 'Expandir para Modo Modal' : 'Mudar para Modo Seta Flutuante'}
                  >
                    {mode === 'arrow' ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={handleComplete}
                    className="text-slate-300 hover:text-white p-1.5 rounded-lg hover:bg-slate-700/80 transition-colors cursor-pointer"
                    title="Fechar Tutorial"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* DIRECTIONAL ARROW CALLOUT INDICATOR (GRAPHIC POINTER) */}
              {mode === 'arrow' && (
                <div className="bg-sky-50 border-b border-sky-100 px-4 py-2 flex items-center justify-between text-xs text-sky-900 font-semibold">
                  <div className="flex items-center gap-2">
                    <div className="p-1 bg-[#0284C7] text-white rounded-full animate-bounce">
                      <ArrowUp className="w-3.5 h-3.5" />
                    </div>
                    <span className="uppercase text-[10px] tracking-wider font-extrabold text-[#0284C7]">
                      Apontando para este botão / recurso na tela
                    </span>
                  </div>

                  {/* Slide count indicator */}
                  <div className="flex items-center gap-1 bg-white px-2 py-0.5 rounded border border-sky-200 text-[11px] text-slate-700 font-mono">
                    Slide {currentSlideIndex + 1}/{step.slides.length}
                  </div>
                </div>
              )}

              {/* CARD BODY WITH SLIDE CONTENT */}
              <div className="p-4 sm:p-5 space-y-3 overflow-y-auto max-h-[60vh]">
                {/* Slide Subtitle */}
                <div className="border-l-3 border-[#0284C7] pl-3 py-0.5">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                    {slide.subtitle}
                  </h4>
                </div>

                {/* Technical / Feature Description */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-200">
                  {slide.description}
                </p>

                {/* Bullet Points Options */}
                {slide.bulletPoints && slide.bulletPoints.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                      Opções & Recursos Desta Seção:
                    </span>
                    <ul className="space-y-1">
                      {slide.bulletPoints.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-800">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0284C7] shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Slide Dots Navigator */}
                {step.slides.length > 1 && (
                  <div className="pt-2 flex items-center justify-center gap-1.5">
                    {step.slides.map((_, sIdx) => (
                      <button
                        key={sIdx}
                        onClick={() => setCurrentSlideIndex(sIdx)}
                        className={`transition-all rounded-full cursor-pointer ${
                          sIdx === currentSlideIndex 
                            ? 'w-5 h-2 bg-[#0284C7]' 
                            : 'w-2 h-2 bg-slate-300 hover:bg-slate-400'
                        }`}
                        title={`Ver Slide ${sIdx + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* CARD FOOTER WITH STEP SLIDE NAVIGATION CONTROLS */}
              <div className="bg-slate-50 px-4 py-3 border-t border-slate-200 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={handlePrevSlide}
                    disabled={currentStepIndex === 0 && currentSlideIndex === 0}
                    className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Anterior</span>
                  </button>

                  <button
                    onClick={handleNextSlide}
                    className="flex items-center gap-1 px-3.5 py-1.5 text-xs font-bold text-white bg-[#0284C7] hover:bg-[#0369a1] rounded-lg transition-colors shadow-xs cursor-pointer"
                  >
                    <span>
                      {currentSlideIndex < step.slides.length - 1
                        ? 'Próximo Slide'
                        : currentStepIndex < TUTORIAL_STEPS.length - 1
                        ? 'Próximo Botão'
                        : 'Concluir Tour'}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {/* Step Dots indicator */}
                  <div className="hidden sm:flex items-center gap-1 mr-1">
                    {TUTORIAL_STEPS.map((_, stIdx) => (
                      <button
                        key={stIdx}
                        onClick={() => handleJumpToStep(stIdx)}
                        className={`w-2 h-2 rounded-full cursor-pointer transition-all ${
                          stIdx === currentStepIndex ? 'bg-[#0284C7] w-4' : 'bg-slate-300 hover:bg-slate-400'
                        }`}
                        title={`Ir para Recurso ${stIdx + 1}`}
                      />
                    ))}
                  </div>

                  {/* Explicit Skip/Exit Button */}
                  <button
                    onClick={handleComplete}
                    className="text-xs text-slate-500 hover:text-slate-800 font-medium px-2 py-1 rounded hover:bg-slate-200/60 transition-colors cursor-pointer"
                    title="Encerrar tutorial a qualquer momento"
                  >
                    Pular
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
