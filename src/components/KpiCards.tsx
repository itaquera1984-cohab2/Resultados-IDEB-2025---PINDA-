import React from 'react';
import { METRICS_SUMMARY } from '../data/escolasData';
import { CheckCircle2, ArrowUpRight, Trophy, School, Award, TrendingUp } from 'lucide-react';

interface KpiCardsProps {
  onSelectHighPerformers?: () => void;
}

export const KpiCards: React.FC<KpiCardsProps> = ({ onSelectHighPerformers }) => {
  return (
    <div id="tutorial-kpi-cards" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {/* Total de Unidades */}
      <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs hover:shadow-sm transition-all flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Total de Unidades</div>
          <div className="bg-sky-50 p-2 rounded text-sky-700 border border-sky-200">
            <School className="w-4 h-4" />
          </div>
        </div>
        <div className="text-3xl font-mono font-extrabold text-slate-900 mt-2">
          {METRICS_SUMMARY.totalEscolas} <span className="text-xs font-sans font-normal text-slate-500">Escolas</span>
        </div>
        <div className="text-xs text-sky-700 mt-2 flex items-center gap-1 font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5" /> 100% Cobertura na Rede
        </div>
      </div>

      {/* Média IDEB 2025 (Rede) */}
      <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs hover:shadow-sm transition-all flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Média IDEB 2025 (Rede)</div>
          <div className="bg-sky-50 p-2 rounded text-[#0284C7] border border-sky-200">
            <TrendingUp className="w-4 h-4" />
          </div>
        </div>
        <div className="text-3xl font-mono font-extrabold text-[#0284C7] mt-2">
          {METRICS_SUMMARY.mediaRede2025.toFixed(2).replace('.', ',')}
        </div>
        <div className="text-xs text-emerald-600 mt-2 flex items-center gap-1 font-bold">
          <ArrowUpRight className="w-3.5 h-3.5" /> +0,13 vs. 2023 (6,45)
        </div>
      </div>

      {/* Índice Municipal Agregado */}
      <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs hover:shadow-sm transition-all flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Índice Municipal Agregado</div>
          <div className="bg-emerald-50 p-2 rounded text-emerald-700 border border-emerald-200">
            <Award className="w-4 h-4" />
          </div>
        </div>
        <div className="text-3xl font-mono font-extrabold text-emerald-700 mt-2">
          {METRICS_SUMMARY.indiceMunicipal2025.toFixed(2).replace('.', ',')}
        </div>
        <div className="text-xs text-slate-500 mt-2 font-medium">
          Ponderado pelo fluxo total
        </div>
      </div>

      {/* Maior Nota da Rede */}
      <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs hover:shadow-sm transition-all flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Teto de Performance</div>
          <div className="bg-amber-50 p-2 rounded text-amber-700 border border-amber-200">
            <Trophy className="w-4 h-4" />
          </div>
        </div>
        <div className="text-3xl font-mono font-extrabold text-slate-900 mt-2">
          {METRICS_SUMMARY.maiorNota2025.toFixed(2).replace('.', ',')}
        </div>
        <div className="text-xs text-amber-800 font-semibold mt-2 truncate" title={METRICS_SUMMARY.maiorNotaEscola}>
          EM Dulce Pedrosa
        </div>
      </div>

      {/* Escolas em Nível de Excelência (>= 7.0) */}
      <div 
        onClick={onSelectHighPerformers}
        className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs hover:shadow-md hover:border-sky-400 transition-all cursor-pointer group flex flex-col justify-between"
      >
        <div className="flex justify-between items-start">
          <div className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Excelência (IDEB ≥ 7,0)</div>
          <div className="bg-purple-50 p-2 rounded text-purple-700 border border-purple-200 group-hover:bg-purple-100 transition-colors">
            <Award className="w-4 h-4" />
          </div>
        </div>
        <div className="text-3xl font-mono font-extrabold text-purple-700 mt-2">
          8 <span className="text-xs font-sans font-normal text-slate-500">Escolas</span>
        </div>
        <div className="text-xs text-purple-700 mt-2 flex items-center justify-between font-semibold">
          <span>21,6% da rede</span>
          <span className="text-[10px] text-purple-800 underline">Ver lista</span>
        </div>
      </div>
    </div>
  );
};
