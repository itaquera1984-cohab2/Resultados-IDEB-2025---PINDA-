import React, { useState } from 'react';
import { TabType, Escola } from './types';
import { Header } from './components/Header';
import { KpiCards } from './components/KpiCards';
import { TabVisaoGeral } from './components/TabVisaoGeral';
import { TabSetores } from './components/TabSetores';
import { TabBenchmarkingRegional } from './components/TabBenchmarkingRegional';
import { TabHistorico } from './components/TabHistorico';
import { TabComponentes } from './components/TabComponentes';
import { TabComparativo } from './components/TabComparativo';
import { TabUnidades } from './components/TabUnidades';
import { TabSimulador } from './components/TabSimulador';
import { EscolaDetailDrawer } from './components/EscolaDetailDrawer';
import { GuidedTutorial } from './components/GuidedTutorial';
import { exportConsolidatedReportCSV } from './utils/csvExport';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('visao-geral');
  const [selectedSchoolId, setSelectedSchoolId] = useState<number>(1);
  const [drawerEscola, setDrawerEscola] = useState<Escola | null>(null);
  const [isTutorialOpen, setIsTutorialOpen] = useState<boolean>(false);

  const handleSelectSchool = (id: number) => {
    setSelectedSchoolId(id);
    setActiveTab('comparativo');
  };

  const handleOpenDetail = (school: Escola) => {
    setDrawerEscola(school);
  };

  const handleSelectHighPerformers = () => {
    setActiveTab('unidades');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-800 font-sans selection:bg-[#0284C7]/20 selection:text-[#0284C7]">
      {/* Top Bar Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onExportReport={exportConsolidatedReportCSV}
        onOpenTutorial={() => setIsTutorialOpen(true)}
      />

      {/* Main Content Dashboard */}
      <main id="tutorial-tab-content" className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto w-full space-y-6">
        {/* KPI Executive Summary Row */}
        <KpiCards onSelectHighPerformers={handleSelectHighPerformers} />

        {/* Tab 1: Visão Geral */}
        {activeTab === 'visao-geral' && (
          <TabVisaoGeral onSelectSchool={handleSelectSchool} />
        )}

        {/* Tab 2: Análise por Setores */}
        {activeTab === 'setores' && (
          <TabSetores onSelectSchool={handleOpenDetail} />
        )}

        {/* Tab 3: Benchmarking Regional */}
        {activeTab === 'benchmarking' && (
          <TabBenchmarkingRegional />
        )}

        {/* Tab 4: Linha Histórica */}
        {activeTab === 'historico' && (
          <TabHistorico />
        )}

        {/* Tab 5: Análise por Componente Curricular (LP vs MAT) */}
        {activeTab === 'componentes' && (
          <TabComponentes />
        )}

        {/* Tab 6: Comparativo Escola vs Rede */}
        {activeTab === 'comparativo' && (
          <TabComparativo
            selectedSchoolId={selectedSchoolId}
            setSelectedSchoolId={setSelectedSchoolId}
            onOpenDetail={handleOpenDetail}
          />
        )}

        {/* Tab 7: Detalhamento por Escola (36 Unidades) */}
        {activeTab === 'unidades' && (
          <TabUnidades
            onOpenDetail={handleOpenDetail}
            onExportCsv={exportConsolidatedReportCSV}
          />
        )}

        {/* Tab 8: Simulador de Metas */}
        {activeTab === 'simulador' && (
          <TabSimulador />
        )}
      </main>

      {/* Guided Tutorial Overlay System */}
      <GuidedTutorial
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={isTutorialOpen}
        onClose={() => setIsTutorialOpen(false)}
        onOpen={() => setIsTutorialOpen(true)}
      />

      {/* Footer */}
      <footer className="bg-white mt-12 py-4 px-6 border-t border-slate-200 text-center text-xs text-slate-500 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <span className="font-medium">
            SIMED — Sistema de Monitoramento e Indicadores da Educação Municipal • Prefeitura Municipal de Pindamonhangaba
          </span>
          <span className="text-slate-400">
            Secretaria Municipal de Educação | GT — Grupo de Trabalho de Indicadores e Equidade Educacional
          </span>
        </div>
      </footer>

      {/* Detailed School Profile Drawer Modal */}
      <EscolaDetailDrawer
        escola={drawerEscola}
        onClose={() => setDrawerEscola(null)}
      />
    </div>
  );
};
