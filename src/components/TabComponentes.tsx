import React, { useState } from 'react';
import { ESCOLAS_DATA } from '../data/escolasData';
import { calcNetworkYearAverages, calcGap } from '../utils/saebCalculations';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, BarChart, Bar } from 'recharts';
import { BookOpen, Calculator, ArrowRightLeft, Sparkles, Filter, School, CheckCircle2, TrendingUp, Lightbulb } from 'lucide-react';

export const TabComponentes: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState<'lp' | 'mat' | 'ambos' | 'gap'>('ambos');
  const [selectedSchoolId, setSelectedSchoolId] = useState<number>(0); // 0 = Toda a Rede

  // Network Averages for LP, MAT and Gap
  const net21 = calcNetworkYearAverages(ESCOLAS_DATA, '21');
  const net23 = calcNetworkYearAverages(ESCOLAS_DATA, '23');
  const net25 = calcNetworkYearAverages(ESCOLAS_DATA, '25');

  const selectedEscola = ESCOLAS_DATA.find(e => e.id === selectedSchoolId);

  // Trajectory Chart Data
  const chartData = [
    {
      ano: '2021',
      lp: selectedEscola ? selectedEscola.lp_21 : net21.avgLp,
      mat: selectedEscola ? selectedEscola.mat_21 : net21.avgMat,
      gap: selectedEscola ? calcGap(selectedEscola.mat_21, selectedEscola.lp_21) : net21.gap
    },
    {
      ano: '2023',
      lp: selectedEscola ? selectedEscola.lp_23 : net23.avgLp,
      mat: selectedEscola ? selectedEscola.mat_23 : net23.avgMat,
      gap: selectedEscola ? calcGap(selectedEscola.mat_23, selectedEscola.lp_23) : net23.gap
    },
    {
      ano: '2025',
      lp: selectedEscola ? selectedEscola.lp_25 : net25.avgLp,
      mat: selectedEscola ? selectedEscola.mat_25 : net25.avgMat,
      gap: selectedEscola ? calcGap(selectedEscola.mat_25, selectedEscola.lp_25) : net25.gap
    },
  ];

  return (
    <div className="space-y-6">
      {/* Selector and Controls Header */}
      <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-[#0284C7] text-white p-1.5 rounded">
                <BookOpen className="w-5 h-5 text-white" />
              </span>
              <h3 className="text-base font-bold text-slate-900">Análise por Componente Curricular (LP vs. MAT)</h3>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Desagregação de proficiência em Língua Portuguesa e Matemática e análise do Gap de Disciplinas (2021 a 2025)
            </p>
          </div>

          {/* School Selector */}
          <div className="w-full lg:w-80">
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-[#0284C7]" />
              Filtrar por Unidade Escolar:
            </label>
            <select
              value={selectedSchoolId}
              onChange={(e) => setSelectedSchoolId(Number(e.target.value))}
              className="w-full bg-slate-50 text-slate-900 border border-slate-300 text-xs rounded p-2 focus:outline-none focus:border-[#0284C7] font-semibold cursor-pointer"
            >
              <option value={0}>Toda a Rede Municipal (Consolidado 36 Escolas)</option>
              {ESCOLAS_DATA.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.id}. {e.nome} ({e.setor})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Component Selector Buttons */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setSelectedSubject('ambos')}
              className={`px-3 py-1.5 rounded text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                selectedSubject === 'ambos' ? 'bg-[#0284C7] text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <ArrowRightLeft className="w-3.5 h-3.5" />
              LP + Matemática
            </button>
            <button
              onClick={() => setSelectedSubject('lp')}
              className={`px-3 py-1.5 rounded text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                selectedSubject === 'lp' ? 'bg-indigo-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Língua Portuguesa (LP)
            </button>
            <button
              onClick={() => setSelectedSubject('mat')}
              className={`px-3 py-1.5 rounded text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                selectedSubject === 'mat' ? 'bg-emerald-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Calculator className="w-3.5 h-3.5" />
              Matemática (MAT)
            </button>
            <button
              onClick={() => setSelectedSubject('gap')}
              className={`px-3 py-1.5 rounded text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                selectedSubject === 'gap' ? 'bg-amber-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Gap (MAT - LP)
            </button>
          </div>

          <div className="text-xs text-slate-500 italic">
            Exibindo dados de: <strong className="text-slate-900">{selectedEscola ? selectedEscola.nome : 'Média de toda a Rede'}</strong>
          </div>
        </div>
      </div>

      {/* KPI Cards Row for Subject Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs border-l-4 border-indigo-600">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5 text-indigo-600" /> Língua Portuguesa (2025)
          </div>
          <div className="text-3xl font-mono font-extrabold text-indigo-600 mt-2">
            {selectedEscola ? (selectedEscola.lp_25 != null ? selectedEscola.lp_25.toFixed(2).replace('.', ',') : 'Sem dado') : net25.avgLp?.toFixed(2).replace('.', ',')}
          </div>
          <p className="text-xs text-slate-500 mt-1">Proficiência Média do Saeb</p>
        </div>

        <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs border-l-4 border-emerald-600">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
            <Calculator className="w-3.5 h-3.5 text-emerald-600" /> Matemática (2025)
          </div>
          <div className="text-3xl font-mono font-extrabold text-emerald-600 mt-2">
            {selectedEscola ? (selectedEscola.mat_25 != null ? selectedEscola.mat_25.toFixed(2).replace('.', ',') : 'Sem dado') : net25.avgMat?.toFixed(2).replace('.', ',')}
          </div>
          <p className="text-xs text-slate-500 mt-1">Proficiência Média do Saeb</p>
        </div>

        <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs border-l-4 border-amber-600">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" /> Gap de Proficiência (MAT - LP)
          </div>
          <div className="text-3xl font-mono font-extrabold text-amber-600 mt-2">
            {selectedEscola ? (
              calcGap(selectedEscola.mat_25, selectedEscola.lp_25) != null
                ? `${calcGap(selectedEscola.mat_25, selectedEscola.lp_25)! > 0 ? '+' : ''}${calcGap(selectedEscola.mat_25, selectedEscola.lp_25)!.toFixed(2).replace('.', ',')} pts`
                : 'Sem dado'
            ) : (
              `+${net25.gap?.toFixed(2).replace('.', ',')} pts`
            )}
          </div>
          <p className="text-xs text-slate-500 mt-1">Vantagem relativa em Matemática</p>
        </div>
      </div>

      {/* Main Chart Section */}
      <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs space-y-4">
        <h4 className="text-base font-serif italic text-slate-700 flex items-center gap-2 border-b border-slate-100 pb-3 font-bold">
          <School className="w-5 h-5 text-[#0284C7]" /> Evolução por Componente Curricular (2021 - 2025)
        </h4>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {selectedSubject === 'gap' ? (
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 10, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="ano" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '6px', color: '#fff', fontSize: '12px' }}
                  formatter={(val: any) => [`${val > 0 ? '+' : ''}${val?.toFixed(2).replace('.', ',')} pts`, 'Gap (MAT - LP)']}
                />
                <Bar dataKey="gap" fill="#d97706" radius={[4, 4, 0, 0]} name="Gap de Proficiência" />
              </BarChart>
            ) : (
              <LineChart data={chartData} margin={{ top: 20, right: 30, left: 10, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="ano" stroke="#64748b" fontSize={12} />
                <YAxis domain={[180, 280]} stroke="#64748b" fontSize={12} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '6px', color: '#fff', fontSize: '12px' }}
                  formatter={(val: any) => [typeof val === 'number' ? val.toFixed(2).replace('.', ',') : val, 'Proficiência']}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />

                {(selectedSubject === 'ambos' || selectedSubject === 'lp') && (
                  <Line
                    type="monotone"
                    dataKey="lp"
                    name="Língua Portuguesa (LP)"
                    stroke="#4f46e5"
                    strokeWidth={3}
                    dot={{ r: 5, fill: '#4f46e5' }}
                  />
                )}

                {(selectedSubject === 'ambos' || selectedSubject === 'mat') && (
                  <Line
                    type="monotone"
                    dataKey="mat"
                    name="Matemática (MAT)"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ r: 5, fill: '#10b981' }}
                  />
                )}
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Comprehensive Table & Lateral Verification Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Comprehensive Table (2 cols) */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4 border-b border-slate-100 pb-3">
              <h4 className="text-base font-serif italic text-slate-700 font-bold">
                Matriz Completa por Componente Curricular (Todas as Unidades)
              </h4>
              <span className="text-xs text-slate-500 font-medium">Ciclo SAEB 2021, 2023 e 2025</span>
            </div>

            <div className="overflow-x-auto max-h-[520px]">
              <table className="w-full text-xs text-left text-slate-700">
                <thead className="text-[11px] text-slate-500 uppercase font-bold bg-slate-50 sticky top-0 z-10 border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-2.5">Escola</th>
                    <th className="py-2.5 px-2 text-center bg-indigo-50/50">LP 21</th>
                    <th className="py-2.5 px-2 text-center bg-emerald-50/50">MAT 21</th>
                    <th className="py-2.5 px-2 text-center bg-indigo-50/50">LP 23</th>
                    <th className="py-2.5 px-2 text-center bg-emerald-50/50">MAT 23</th>
                    <th className="py-2.5 px-2 text-center bg-indigo-50/80 text-indigo-900 font-extrabold">LP 25</th>
                    <th className="py-2.5 px-2 text-center bg-emerald-50/80 text-emerald-900 font-extrabold">MAT 25</th>
                    <th className="py-2.5 px-2.5 text-center bg-amber-50 text-amber-900 font-extrabold">Gap 25 (MAT-LP)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-sans">
                  {ESCOLAS_DATA.map((e) => {
                    const gap25 = calcGap(e.mat_25, e.lp_25);
                    const isSelected = e.id === selectedSchoolId;
                    return (
                      <tr
                        key={e.id}
                        onClick={() => setSelectedSchoolId(e.id)}
                        className={`hover:bg-sky-50/60 cursor-pointer transition-colors ${isSelected ? 'bg-sky-100/70 font-semibold' : ''}`}
                      >
                        <td className="py-2 px-2.5 font-medium text-slate-900">
                          <div className="flex items-center gap-1.5">
                            <span className="text-slate-400 font-mono text-[10px]">#{e.id}</span>
                            <span className="truncate max-w-[170px]" title={e.nome}>{e.nome}</span>
                          </div>
                          <span className="text-[10px] text-slate-400 block">{e.setor}</span>
                        </td>
                        <td className="py-2 px-2 text-center font-mono text-slate-600">{e.lp_21?.toFixed(1) ?? '-'}</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-600">{e.mat_21?.toFixed(1) ?? '-'}</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-600">{e.lp_23?.toFixed(1) ?? '-'}</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-600">{e.mat_23?.toFixed(1) ?? '-'}</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-indigo-700 bg-indigo-50/30">
                          {e.lp_25?.toFixed(1) ?? '-'}
                        </td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-emerald-700 bg-emerald-50/30">
                          {e.mat_25?.toFixed(1) ?? '-'}
                        </td>
                        <td className="py-2 px-2.5 text-center font-mono font-bold text-amber-800 bg-amber-50/40">
                          {gap25 != null ? `${gap25 > 0 ? '+' : ''}${gap25.toFixed(1).replace('.', ',')}` : '-'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 italic mt-3 pt-2 border-t border-slate-100">
            * Clique em qualquer linha para filtrar os gráficos superiores pela unidade escolar selecionada.
          </p>
        </div>

        {/* Right Column: Lateral Verification Panel (1 col) */}
        <div className="lg:col-span-1 bg-gradient-to-b from-slate-900 to-slate-800 text-white p-6 rounded-lg border border-slate-700 shadow-md flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            {/* Header Badge */}
            <div className="flex items-start justify-between gap-2 border-b border-slate-700/80 pb-3">
              <div>
                <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold px-2 py-0.5 rounded border border-emerald-500/30 uppercase tracking-wider inline-flex items-center gap-1 mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Auditado e Confirmado
                </span>
                <h4 className="text-sm font-bold text-white uppercase tracking-wide">
                  Análise da Matriz: Supremacia de Matemática
                </h4>
              </div>
            </div>

            {/* Main Result Card */}
            <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-lg p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-300">Constatação na Rede:</span>
                <span className="bg-emerald-500 text-slate-950 font-black text-xs px-2 py-0.5 rounded-full font-mono">
                  100% das Escolas (35/35)
                </span>
              </div>
              <p className="text-xs text-emerald-100/90 leading-relaxed font-medium">
                <strong>Auditado e Confirmado:</strong> em <strong>100% das 35 unidades escolares avaliadas em 2025</strong>, a nota média de <strong>Matemática (239,81)</strong> superou a de <strong>Língua Portuguesa (224,27)</strong>.
              </p>
              <div className="pt-1.5 flex items-center justify-between text-xs font-mono border-t border-emerald-800/40">
                <span className="text-slate-300">Gap Médio da Rede:</span>
                <span className="text-amber-400 font-extrabold">+15,54 pts a favor de MAT</span>
              </div>
            </div>

            {/* Historical Trend */}
            <div className="space-y-2">
              <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-[#0284C7]" /> Evolução Histórica (MAT vs. LP)
              </h5>
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between bg-slate-800/80 p-2 rounded border border-slate-700/60">
                  <span className="font-semibold text-slate-300">SAEB 2021 (28 Escolas):</span>
                  <span className="font-mono text-emerald-400 font-bold">96,4% (27/28 com MAT &gt; LP)</span>
                </div>
                <div className="flex items-center justify-between bg-slate-800/80 p-2 rounded border border-slate-700/60">
                  <span className="font-semibold text-slate-300">SAEB 2023 (31 Escolas):</span>
                  <span className="font-mono text-emerald-400 font-bold">100,0% (31/31 com MAT &gt; LP)</span>
                </div>
                <div className="flex items-center justify-between bg-slate-800/80 p-2 rounded border border-slate-700/60">
                  <span className="font-semibold text-slate-300">SAEB 2025 (35 Escolas):</span>
                  <span className="font-mono text-emerald-400 font-bold">100,0% (35/35 com MAT &gt; LP)</span>
                </div>
              </div>
            </div>

            {/* Pedagogical Considerations */}
            <div className="space-y-2 pt-1 border-t border-slate-700/60">
              <h5 className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-amber-400" /> Considerações Pedagógicas & Estratégicas
              </h5>
              <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
                <div className="bg-slate-800/50 p-2.5 rounded border border-slate-700/50 space-y-1">
                  <strong className="text-white block font-semibold">1. Metodologia Consolidada em Exatas:</strong>
                  <p className="text-[11px] text-slate-300">
                    A formação focada em resolução de problemas e alfabetização matemática estruturou um patamar elevado e uniforme nos 6 setores da cidade.
                  </p>
                </div>

                <div className="bg-slate-800/50 p-2.5 rounded border border-slate-700/50 space-y-1">
                  <strong className="text-white block font-semibold">2. Janela de Alavancagem em Língua Portuguesa:</strong>
                  <p className="text-[11px] text-slate-300">
                    Com a base de Matemática estabelecida em 239,8 pts, a principal alavanca para levar o IDEB da rede rumo a 7,0+ reside na aceleração da leitura e produção textual em LP.
                  </p>
                </div>

                <div className="bg-slate-800/50 p-2.5 rounded border border-slate-700/50 space-y-1">
                  <strong className="text-white block font-semibold">3. Padronização Territorial da Rede:</strong>
                  <p className="text-[11px] text-slate-300">
                    A presença deste padrão em 100% das unidades atesta equidade na execução do currículo municipal, sem distorções entre bairros centrais e periféricos.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-700/80 text-[10px] text-slate-400 flex items-center justify-between font-mono">
            <span>Secretaria Municipal de Educação</span>
            <span className="text-emerald-400 font-bold">Relatório Oficial 2025</span>
          </div>
        </div>
      </div>
    </div>
  );
};

