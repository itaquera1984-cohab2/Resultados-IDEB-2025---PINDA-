import React, { useState } from 'react';
import { ESCOLAS_DATA, METRICS_SUMMARY } from '../data/escolasData';
import { Sliders, TrendingUp, Target, RefreshCw, Award, CheckCircle2 } from 'lucide-react';

export const TabSimulador: React.FC = () => {
  const [baseIncrease, setBaseIncrease] = useState<number>(0.20);
  const [sectorBoost, setSectorBoost] = useState<number>(0.10);
  const [focusPriorityIncrease, setFocusPriorityIncrease] = useState<number>(0.35);

  // Calculate projected 2027 score for each school
  const projectedEscolas = ESCOLAS_DATA.map((e) => {
    const current = e.i25 ?? 6.0;
    let boost = baseIncrease;

    // Give an extra boost to Setor 5, 7, 9 or customized
    if (e.setor === 'Setor 7' || e.setor === 'Setor 9' || e.setor === 'Setor 5') {
      boost += sectorBoost;
    }
    if (current < 6.0) {
      boost += focusPriorityIncrease;
    }
    const projected = Math.min(10.0, current + boost);
    return { ...e, projected2027: Number(projected.toFixed(2)) };
  });

  const projectedNetworkAvg = Number(
    (projectedEscolas.reduce((acc, curr) => acc + curr.projected2027, 0) / projectedEscolas.length).toFixed(2)
  );

  const deltaNetworkProjected = projectedNetworkAvg - METRICS_SUMMARY.mediaRede2025;
  const projectedExcelenciaCount = projectedEscolas.filter(e => e.projected2027 >= 7.0).length;

  return (
    <div className="space-y-6">
      {/* Simulation Header */}
      <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-serif italic text-slate-700 flex items-center gap-2">
              <Sliders className="w-5 h-5 text-[#0284C7]" /> Simulador de Impacto e Planejamento de Metas (2027)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Ajuste as premissas de crescimento pedagógico para projetar a Média da Rede no próximo ciclo de avaliação do Saeb
            </p>
          </div>

          <button
            onClick={() => { setBaseIncrease(0.20); setSectorBoost(0.10); setFocusPriorityIncrease(0.35); }}
            className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold px-3 py-2 rounded border border-slate-200 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Redefinir Parâmetros
          </button>
        </div>

        {/* Projected Results Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="p-5 bg-white rounded-lg border border-slate-200 text-center shadow-xs">
            <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Projeção Média da Rede 2027</div>
            <div className="text-3xl font-mono font-extrabold text-[#0284C7] mt-2">
              {projectedNetworkAvg.toFixed(2).replace('.', ',')}
            </div>
            <div className="text-xs text-emerald-700 mt-2 font-bold flex items-center justify-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> +{deltaNetworkProjected.toFixed(2).replace('.', ',')} vs 2025 (6,58)
            </div>
          </div>

          <div className="p-5 bg-white rounded-lg border border-slate-200 text-center shadow-xs">
            <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Escolas com IDEB ≥ 7,0 em 2027</div>
            <div className="text-3xl font-mono font-extrabold text-indigo-600 mt-2">
              {projectedExcelenciaCount} <span className="text-xs font-sans font-normal text-slate-500">({Math.round((projectedExcelenciaCount / 37) * 100)}%)</span>
            </div>
            <div className="text-xs text-indigo-700 mt-2 font-bold">
              +{projectedExcelenciaCount - 8} novas unidades em excelência
            </div>
          </div>

          <div className="p-5 bg-white rounded-lg border border-slate-200 text-center shadow-xs">
            <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Meta de Excelência Geral</div>
            <div className="text-3xl font-mono font-extrabold text-emerald-700 mt-2">
              7,00
            </div>
            <div className="text-xs text-slate-700 mt-2 font-bold">
              {projectedNetworkAvg >= 7.0 ? '✓ Rede atinge meta de 7,00!' : `Defasagem de ${(7.0 - projectedNetworkAvg).toFixed(2).replace('.', ',')} pts`}
            </div>
          </div>
        </div>

        {/* Interactive Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-5 bg-slate-50 rounded-lg border border-slate-200">
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-2">
              <span>Meta Base Geral:</span>
              <span className="text-[#0284C7] font-mono font-bold">+{baseIncrease.toFixed(2).replace('.', ',')} pts</span>
            </div>
            <input
              type="range"
              min="0.0"
              max="1.0"
              step="0.05"
              value={baseIncrease}
              onChange={(e) => setBaseIncrease(parseFloat(e.target.value))}
              className="w-full accent-[#0284C7] cursor-pointer"
            />
            <p className="text-[11px] text-slate-500 mt-1">Crescimento orgânico projetado para todas as 37 unidades.</p>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-2">
              <span>Aporte nos Setores Prioritários:</span>
              <span className="text-indigo-600 font-mono font-bold">+{sectorBoost.toFixed(2).replace('.', ',')} pts</span>
            </div>
            <input
              type="range"
              min="0.0"
              max="1.0"
              step="0.05"
              value={sectorBoost}
              onChange={(e) => setSectorBoost(parseFloat(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
            <p className="text-[11px] text-slate-500 mt-1">Aporte de apoio focado nos Setores 5, 7 e 9.</p>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-2">
              <span>Aporte Extra (IDEB &lt; 6,0):</span>
              <span className="text-emerald-700 font-mono font-bold">+{focusPriorityIncrease.toFixed(2).replace('.', ',')} pts</span>
            </div>
            <input
              type="range"
              min="0.0"
              max="1.0"
              step="0.05"
              value={focusPriorityIncrease}
              onChange={(e) => setFocusPriorityIncrease(parseFloat(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <p className="text-[11px] text-slate-500 mt-1">Impulso adicional focado nas 4 escolas prioritárias.</p>
          </div>
        </div>
      </div>

      {/* Projected Escolas Preview Table */}
      <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs">
        <h4 className="text-base font-serif italic text-slate-700 mb-4 border-b border-slate-100 pb-3 flex items-center gap-2">
          <Target className="w-4 h-4 text-[#0284C7]" /> Tabela de Projeções Individuais por Escola (2027)
        </h4>

        <div className="overflow-x-auto rounded border border-slate-200">
          <table className="w-full text-xs text-left text-slate-700">
            <thead className="text-[11px] text-slate-500 uppercase font-bold bg-[#F8FAFC] border-b border-[#E2E8F0]">
              <tr>
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4">Nome da Escola</th>
                <th className="py-3 px-4 text-center">Setor</th>
                <th className="py-3 px-4 text-center">IDEB 2025 (Atual)</th>
                <th className="py-3 px-4 text-center text-[#0284C7] font-bold bg-sky-50">Projeção 2027</th>
                <th className="py-3 px-4 text-center">Crescimento</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {projectedEscolas.map((e) => {
                const growth = e.projected2027 - (e.i25 ?? 6.0);
                return (
                  <tr key={e.id} className="hover:bg-slate-50">
                    <td className="py-2.5 px-4 font-mono font-bold text-slate-500">{e.id}</td>
                    <td className="py-2.5 px-4 font-bold text-slate-900">{e.nome}</td>
                    <td className="py-2.5 px-4 text-center font-semibold text-[#0284C7]">{e.setor}</td>
                    <td className="py-2.5 px-4 text-center font-mono font-medium">{e.i25?.toFixed(2).replace('.', ',') ?? '-'}</td>
                    <td className="py-2.5 px-4 text-center font-mono font-bold text-[#0284C7] text-sm bg-sky-50/50">
                      {e.projected2027.toFixed(2).replace('.', ',')}
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      <span className="bg-emerald-100 text-emerald-800 text-[11px] font-mono font-bold px-2 py-0.5 rounded border border-emerald-200">
                        +{growth.toFixed(2).replace('.', ',')} pts
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
