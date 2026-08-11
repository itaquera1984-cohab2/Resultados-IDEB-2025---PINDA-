import React from 'react';
import { TabType } from '../types';
import { LayoutDashboard, FolderTree, Trophy, TrendingUp, BarChart3, School, Sliders, FileSpreadsheet, BookOpen, HelpCircle, GraduationCap } from 'lucide-react';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  onExportReport: () => void;
  onOpenTutorial: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, onExportReport, onOpenTutorial }) => {
  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'visao-geral', label: 'Visão Geral & KPIs', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'setores', label: 'Análise por Setores', icon: <FolderTree className="w-4 h-4" /> },
    { id: 'benchmarking', label: 'Benchmarking Regional', icon: <Trophy className="w-4 h-4" /> },
    { id: 'historico', label: 'Linha Histórica (2021-2025)', icon: <TrendingUp className="w-4 h-4" /> },
    { id: 'componentes', label: 'LP x MAT & Gap', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'comparativo', label: 'Escola vs. Rede / Município', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'unidades', label: 'Detalhamento por Escola', icon: <School className="w-4 h-4" /> },
    { id: 'simulador', label: 'Simulador de Metas 2027', icon: <Sliders className="w-4 h-4" /> },
  ];

  return (
    <div className="sticky top-0 z-40 shadow-md">
      {/* 1. INSTITUTIONAL OFFICIAL HEADER */}
      <header
        id="tutorial-header-brand"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 20px',
          borderBottom: '2px solid #003366',
          fontFamily: 'Arial, sans-serif',
          backgroundColor: '#f8f9fa',
        }}
        className="flex-col md:flex-row gap-3 md:gap-0"
      >
        {/* Lado Esquerdo: Brasão do Município */}
        <div style={{ flex: '0 0 80px', textAlign: 'left' }} className="flex items-center justify-center md:justify-start">
          <img
            src="/brasao.png"
            alt="Brasão de Pindamonhangaba"
            style={{ maxHeight: '75px', width: 'auto' }}
            onError={(e) => {
              // Fallback gracefully if image fails to render
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>

        {/* Centro: Título do Sistema e Identificação Institucional */}
        <div style={{ flex: 1, textAlign: 'center', padding: '0 15px' }}>
          <h1 style={{ margin: 0, fontSize: '18px', color: '#003366', fontWeight: 'bold', textTransform: 'uppercase' }} className="leading-snug">
            Prefeitura Municipal de Pindamonhangaba
          </h1>
          <h2 style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#333333', fontWeight: 600 }}>
            Secretaria Municipal de Educação
          </h2>
          <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: '#555555' }}>
            GT — Grupo de Trabalho de Indicadores e Equidade Educacional
          </p>
        </div>

        {/* Lado Direito: Botão do Tutorial Guiado no Header Institucional */}
        <div style={{ flex: '0 0 160px', textAlign: 'right' }} className="flex justify-center md:justify-end">
          <button
            onClick={onOpenTutorial}
            id="tutorial-help-btn"
            className="flex items-center gap-1.5 bg-white hover:bg-sky-50 text-[#003366] text-xs font-bold px-3 py-1.5 rounded-lg border border-[#003366]/30 transition-all cursor-pointer shadow-xs hover:border-[#0284C7]"
            title="Abrir o Modo Tutorial Guiado de Navegação e Análise"
          >
            <GraduationCap className="w-4 h-4 text-[#0284C7]" />
            <span>Modo Tutorial</span>
          </button>
        </div>
      </header>

      {/* 2. NAVIGATION TAB BAR */}
      <div id="tutorial-nav-tabs" className="bg-[#0F172A] px-4 md:px-8 py-2.5 flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-2 border-b-4 border-[#0284C7]">
        <nav className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none w-full lg:w-auto">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#334155] text-white border-b-2 border-[#0284C7] shadow-xs'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 justify-end">
          <button
            onClick={onOpenTutorial}
            className="flex lg:hidden items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-sky-400 text-xs font-bold px-3 py-1.5 rounded transition-colors shadow-xs cursor-pointer whitespace-nowrap border border-slate-700"
            title="Abrir Tutorial Guiado"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Tutorial</span>
          </button>

          <button
            onClick={onExportReport}
            id="tutorial-export-btn"
            className="flex items-center gap-2 bg-[#0284C7] hover:bg-[#0369a1] text-white text-xs font-bold px-3.5 py-1.5 rounded transition-colors shadow-xs cursor-pointer whitespace-nowrap"
            title="Exportar dados consolidados em CSV"
          >
            <FileSpreadsheet className="w-4 h-4 text-white" />
            <span className="hidden sm:inline">Exportar Relatório</span>
            <span className="sm:hidden">CSV</span>
          </button>
        </div>
      </div>
    </div>
  );
};

