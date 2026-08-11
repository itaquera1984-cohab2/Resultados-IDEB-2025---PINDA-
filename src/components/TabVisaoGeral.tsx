import React, { useState } from 'react';
import { PERFORMANCE_BANDS, TOP_IMPROVED_ESCOLAS, ESCOLAS_DATA } from '../data/escolasData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { PieChart as PieIcon, BarChart2, Target, CheckCircle2, TrendingUp, Award, Layers, ArrowUpRight } from 'lucide-react';

interface TabVisaoGeralProps {
  onSelectSchool: (id: number) => void;
}

export const TabVisaoGeral: React.FC<TabVisaoGeralProps> = ({ onSelectSchool }) => {
  const [chartType, setChartType] = useState<'bar' | 'pie'>('bar');

  // Calculate top 5 performers in 2025
  const topPerformers = [...ESCOLAS_DATA]
    .sort((a, b) => (b.i25 ?? 0) - (a.i25 ?? 0))
    .slice(0, 5);

  const chartData = PERFORMANCE_BANDS.map(b => ({
    name: b.label,
    quantidade: b.count,
    color: b.color,
    percent: b.percentage
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Distribution Chart */}
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs lg:col-span-2 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-6 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-base font-serif italic text-slate-700 flex items-center gap-2">
                <BarChart2 className="w-5 h-5 text-[#0284C7]" /> Distribuição das Escolas por Faixa de Desempenho (2025)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Visão consolidada das 37 unidades escolares nos níveis do IDEB</p>
            </div>
            
            <div className="flex items-center bg-slate-100 p-1 rounded border border-slate-200">
              <button
                onClick={() => setChartType('bar')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                  chartType === 'bar' ? 'bg-[#0284C7] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BarChart2 className="w-3.5 h-3.5" /> Barras
              </button>
              <button
                onClick={() => setChartType('pie')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                  chartType === 'pie' ? 'bg-[#0284C7] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <PieIcon className="w-3.5 h-3.5" /> Rosca
              </button>
            </div>
          </div>

          <div className="h-72 w-full">
            {chartType === 'bar' ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 20, left: 0, bottom: 10 }}>
                  <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={12} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '6px', color: '#fff', fontSize: '12px' }}
                    formatter={(value: any) => [`${value} unidades`, 'Quantidade']}
                  />
                  <Bar dataKey="quantidade" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={95}
                    paddingAngle={4}
                    dataKey="quantidade"
                    label={({ name, quantidade, percent }) => `${name}: ${quantidade} (${percent}%)`}
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-pie-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '6px', color: '#fff', fontSize: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Legend Details */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-slate-100">
            {PERFORMANCE_BANDS.map((band) => (
              <div key={band.label} className="p-2.5 rounded border border-slate-200 bg-slate-50">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600 uppercase">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: band.color }}></span>
                  {band.label}
                </div>
                <div className="text-xl font-mono font-bold text-slate-900 mt-1">
                  {band.count} <span className="text-xs font-sans font-normal text-slate-500">({band.percentage}%)</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Strategic Summary Panel */}
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-base font-serif italic text-slate-700 mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
              <Target className="w-5 h-5 text-[#0284C7]" /> Destaques Estratégicos
            </h3>

            <div className="space-y-3.5 text-sm">
              <div className="p-3.5 bg-slate-50 rounded border border-slate-200 hover:border-emerald-500/50 transition-colors">
                <span className="text-emerald-700 font-bold flex items-center gap-1.5 text-xs uppercase">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Escolas Acima de 7,0:
                </span>
                <p className="text-slate-700 text-xs mt-1.5 leading-relaxed">
                  8 unidades atingiram nível de excelência igual ou superior a 7,0 no ciclo 2025.
                </p>
              </div>

              <div className="p-3.5 bg-slate-50 rounded border border-slate-200 hover:border-sky-500/50 transition-colors">
                <span className="text-[#0284C7] font-bold flex items-center gap-1.5 text-xs uppercase">
                  <TrendingUp className="w-4 h-4 text-[#0284C7]" /> Taxa de Aprovação Média:
                </span>
                <p className="text-slate-700 text-xs mt-1.5 leading-relaxed">
                  Mantida em 99,4% na rede municipal, garantindo alto fluxo regular de alunos.
                </p>
              </div>

              <div className="p-3.5 bg-slate-50 rounded border border-slate-200 hover:border-amber-500/50 transition-colors">
                <span className="text-amber-800 font-bold flex items-center gap-1.5 text-xs uppercase">
                  <Award className="w-4 h-4 text-amber-600" /> Desempenho em Matemática:
                </span>
                <p className="text-slate-700 text-xs mt-1.5 leading-relaxed">
                  Média da rede alcançou 238,5 pontos Saeb, registrando evolução contínua no aprendizado.
                </p>
              </div>
            </div>
          </div>

          {/* Comparison Note: Setores */}
          <div className="mt-4 p-3 bg-slate-100 rounded border border-slate-200 text-xs">
            <div className="flex items-center justify-between text-slate-800 font-bold">
              <span className="flex items-center gap-1"><Layers className="w-3.5 h-3.5 text-[#0284C7]" /> Setor 1 (6,96) • Liderança Territorial</span>
              <span className="text-emerald-700 font-bold">6 Setores Ativos</span>
            </div>
            <p className="text-slate-600 text-[11px] mt-1">
              Divisão geográfica em 6 setores municipais possibilita acompanhamento pedagógico localizado e metas customizadas.
            </p>
          </div>
        </div>
      </div>

      {/* Highlights Rows: Top Performers & Most Improved */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top 5 Performers 2025 */}
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs">
          <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-3">
            <h3 className="text-base font-serif italic text-slate-700 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-600" /> Top 5 Maiores Notas do IDEB 2025
            </h3>
            <span className="text-xs text-slate-500 font-semibold uppercase text-[10px]">Excelência Municipal</span>
          </div>

          <div className="space-y-2.5">
            {topPerformers.map((e, idx) => (
              <div
                key={e.id}
                onClick={() => onSelectSchool(e.id)}
                className="flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100/80 rounded border border-slate-200 cursor-pointer transition-all hover:border-[#0284C7]"
              >
                <div className="flex items-center gap-3 truncate pr-2">
                  <span className={`w-6 h-6 rounded flex items-center justify-center font-mono font-bold text-xs ${
                    idx === 0 ? 'bg-amber-400 text-slate-900' : idx === 1 ? 'bg-slate-300 text-slate-900' : idx === 2 ? 'bg-amber-700 text-white' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {idx + 1}
                  </span>
                  <div>
                    <div className="text-xs font-bold text-slate-900 truncate">{e.nome}</div>
                    <div className="text-[11px] text-slate-500">{e.setor} • {e.bairro}</div>
                  </div>
                </div>
                <div className="text-right whitespace-nowrap">
                  <span className="text-lg font-mono font-bold text-[#0284C7]">{e.i25?.toFixed(2).replace('.', ',')}</span>
                  <div className="text-[10px] text-emerald-700 flex items-center gap-0.5 justify-end font-semibold">
                    <ArrowUpRight className="w-3 h-3" /> IDEB 2025
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Most Improved Schools */}
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs">
          <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-3">
            <h3 className="text-base font-serif italic text-slate-700 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" /> Maior Evolução (Ciclo 2023 ➔ 2025)
            </h3>
            <span className="text-xs text-slate-500 font-semibold uppercase text-[10px]">Destaques de Crescimento</span>
          </div>

          <div className="space-y-2.5">
            {TOP_IMPROVED_ESCOLAS.map((e) => (
              <div
                key={e.id}
                onClick={() => onSelectSchool(e.id)}
                className="flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100/80 rounded border border-slate-200 cursor-pointer transition-all hover:border-emerald-500"
              >
                <div className="truncate pr-2">
                  <div className="text-xs font-bold text-slate-900 truncate">{e.nome}</div>
                  <div className="text-[11px] text-slate-500">
                    Evoluiu de <span className="text-slate-700 font-semibold">{e.de.toFixed(2).replace('.', ',')}</span> para <span className="text-emerald-700 font-mono font-bold">{e.para.toFixed(2).replace('.', ',')}</span>
                  </div>
                </div>
                <div className="text-right whitespace-nowrap">
                  <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded border border-emerald-200">
                    {e.delta}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
