import React, { useState } from 'react';
import { HISTORICAL_DATA, ESCOLAS_DATA, SETORES_DATA } from '../data/escolasData';
import { Escola, SetorName } from '../types';
import { calcDeltaPct, getMovementStatus, getAlertInfo } from '../utils/saebCalculations';
import { AnaliseEscolarView } from './AnaliseEscolarView';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { TrendingUp, Layers, Check, Info, Search, Filter, ShieldAlert, AlertTriangle, ArrowUpRight, ArrowDownRight, Minus, BarChart2, MapPin, Building2, Calendar, Award } from 'lucide-react';

const SCHOOL_COLORS = [
  '#0284c7', // Sky
  '#10b981', // Emerald
  '#f59e0b', // Amber
  '#8b5cf6', // Purple
  '#ec4899', // Pink
  '#06b6d4', // Cyan
  '#f97316', // Orange
  '#6366f1', // Indigo
];

export const TabHistorico: React.FC = () => {
  const [visibleSeries, setVisibleSeries] = useState({
    rede: true,
    municipio: true,
    meta: true
  });

  const [selectedSchoolId, setSelectedSchoolId] = useState<number>(1);
  const [showAnaliseEscolar, setShowAnaliseEscolar] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'evolucao' | 'setores' | 'ranking' | 'alertas'>('evolucao');
  const [selectedSetor, setSelectedSetor] = useState<SetorName>('Setor 1');

  const toggleSeries = (key: keyof typeof visibleSeries) => {
    setVisibleSeries(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const selectedEscola = ESCOLAS_DATA.find(e => e.id === selectedSchoolId) || ESCOLAS_DATA[0];

  // Ranking calculation sorted by IDEB 2025 / N 2025
  const rankedEscolas = [...ESCOLAS_DATA].sort((a, b) => {
    const valA = a.ideb_25 ?? a.i25 ?? 0;
    const valB = b.ideb_25 ?? b.i25 ?? 0;
    return valB - valA;
  });

  const alertEscolas = ESCOLAS_DATA.map(e => ({ escola: e, info: getAlertInfo(e) })).filter(item => item.info.level !== 'NORMAL');

  // Sector-specific data for 'setores' timeline view
  const sectorEscolas = ESCOLAS_DATA.filter(e => e.setor === selectedSetor);
  const currentSetorSummary = SETORES_DATA.find(s => s.id === selectedSetor);

  // Sector Timeline Chart Data
  const sectorYears = ['2019', '2021', '2023', '2025'];
  const sectorChartData = sectorYears.map(ano => {
    const row: Record<string, any> = { ano };
    let sum = 0;
    let count = 0;

    sectorEscolas.forEach(escola => {
      let val: number | null = null;
      if (ano === '2019') val = escola.i19 ?? null;
      if (ano === '2021') val = escola.i21 ?? escola.n_21 ?? null;
      if (ano === '2023') val = escola.i23 ?? escola.n_23 ?? null;
      if (ano === '2025') val = escola.ideb_25 ?? escola.i25 ?? escola.n_25 ?? null;

      if (val !== null) {
        row[escola.nome] = Number(val.toFixed(2));
        sum += val;
        count++;
      } else {
        row[escola.nome] = null;
      }
    });

    row['Média do Setor'] = count > 0 ? Number((sum / count).toFixed(2)) : null;
    return row;
  });

  // Calculate sector top grower
  const sectorGrowers = sectorEscolas.map(e => {
    const base = e.n_21 ?? e.i21 ?? e.n_23 ?? e.i23;
    const curr = e.ideb_25 ?? e.i25 ?? e.n_25;
    const diff = (curr != null && base != null) ? curr - base : -99;
    return { escola: e, diff };
  }).sort((a, b) => b.diff - a.diff);

  const topSectorGrower = sectorGrowers[0]?.diff > -90 ? sectorGrowers[0] : null;

  // Timeline feedback generator per school
  const getTimelineFeedback = (escola: Escola) => {
    const i21 = escola.i21 ?? escola.n_21;
    const i23 = escola.i23 ?? escola.n_23;
    const i25 = escola.ideb_25 ?? escola.i25 ?? escola.n_25;

    if (i25 == null) {
      return {
        status: 'Sem Dados 2025',
        badgeClass: 'bg-slate-100 text-slate-700 border-slate-300',
        text: 'Unidade escolar sem dados apurados para o ciclo de 2025.'
      };
    }

    if (i21 != null && i23 != null) {
      const deltaTotal = i25 - i21;
      const deltaRecente = i25 - i23;

      if (i25 >= i23 && i23 >= i21) {
        return {
          status: 'Crescimento Contínuo',
          badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          text: `Evolução constante ao longo de todos os ciclos (+${deltaTotal.toFixed(2)} pts acumulados desde 2021). Atingiu a nota máxima da unidade em 2025.`
        };
      } else if (deltaRecente >= 0.4) {
        return {
          status: 'Aceleração Recente',
          badgeClass: 'bg-sky-100 text-sky-800 border-sky-300',
          text: `Forte aceleração no ciclo 2025 com avanço de +${deltaRecente.toFixed(2)} pts em relação a 2023, demonstrando alta efetividade pedagógica.`
        };
      } else if (deltaRecente <= -0.3) {
        return {
          status: 'Inflexão / Alerta',
          badgeClass: 'bg-rose-100 text-rose-800 border-rose-300',
          text: `Oscilação negativa de ${deltaRecente.toFixed(2)} pts frente a 2023. Requer acompanhamento pedagógico priorizado e plano de ação do GT.`
        };
      } else {
        return {
          status: 'Estabilidade',
          badgeClass: 'bg-amber-100 text-amber-800 border-amber-300',
          text: `Desempenho estável no ciclo recente (${deltaRecente >= 0 ? '+' : ''}${deltaRecente.toFixed(2)} pts vs. 2023). Mantém patamar consolidado.`
        };
      }
    }

    if (i23 != null) {
      const delta = i25 - i23;
      if (delta >= 0) {
        return {
          status: 'Evolução Recente',
          badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          text: `Avanço positivo de +${delta.toFixed(2)} pts do ciclo 2023 para 2025.`
        };
      } else {
        return {
          status: 'Atenção Recente',
          badgeClass: 'bg-amber-100 text-amber-800 border-amber-300',
          text: `Variação de ${delta.toFixed(2)} pts entre 2023 e 2025. Requer monitoramento contínuo.`
        };
      }
    }

    return {
      status: 'Consolidação',
      badgeClass: 'bg-blue-100 text-blue-800 border-blue-300',
      text: `Unidade escolar integrada na medição recente com nota final 2025 de ${i25.toFixed(2)}.`
    };
  };

  return (
    <div className="space-y-6">
      {/* Top Controls & School Inspector Launcher */}
      <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-[#0284C7] text-white p-1 rounded font-mono font-bold text-xs">
                MÓDULO
              </span>
              <h3 className="text-base font-bold text-slate-900">
                Análise Histórica do IDEB / SAEB (2021 - 2025)
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Consolidado longitudinal das 36 escolas da Rede Municipal de Pindamonhangaba
            </p>
          </div>

          {/* School Selector & Análise Escolar Button */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto">
            <select
              value={selectedSchoolId}
              onChange={(e) => {
                setSelectedSchoolId(Number(e.target.value));
                setShowAnaliseEscolar(true);
              }}
              className="bg-slate-50 text-slate-900 border border-slate-300 text-xs rounded p-2 focus:outline-none focus:border-[#0284C7] font-semibold cursor-pointer min-w-[280px]"
            >
              {ESCOLAS_DATA.map((e) => (
                <option key={e.id} value={e.id}>
                  #{e.id} - {e.nome} ({e.setor})
                </option>
              ))}
            </select>

            <button
              onClick={() => setShowAnaliseEscolar(!showAnaliseEscolar)}
              className={`px-4 py-2 rounded text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                showAnaliseEscolar
                  ? 'bg-slate-800 text-white shadow-xs'
                  : 'bg-[#0284C7] text-white hover:bg-[#0369a1] shadow-xs'
              }`}
            >
              <BarChart2 className="w-4 h-4" />
              {showAnaliseEscolar ? 'Ocultar Análise Escolar' : 'Ver Análise Escolar'}
            </button>
          </div>
        </div>

        {/* Dynamic Embedded Analise Escolar View */}
        {showAnaliseEscolar && (
          <div className="mt-6 pt-6 border-t border-slate-200">
            <AnaliseEscolarView
              escola={selectedEscola}
              onClose={() => setShowAnaliseEscolar(false)}
            />
          </div>
        )}
      </div>

      {/* Historical Evolution Chart Container */}
      <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-base font-serif italic text-slate-700 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#0284C7]" /> Evolução Histórica da Rede (2019 - 2025)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Comparativo longitudinal da média da rede (36 unidades) vs. Índice Municipal e Metas Projetadas
            </p>
          </div>

          {/* Series Toggle Controls */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-100 p-1.5 rounded border border-slate-200">
            <button
              onClick={() => toggleSeries('rede')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                visibleSeries.rede ? 'bg-[#0284C7] text-white shadow-xs' : 'text-slate-600 opacity-60'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-white"></span>
              Rede Municipal
            </button>
            <button
              onClick={() => toggleSeries('municipio')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                visibleSeries.municipio ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 opacity-60'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-white"></span>
              Índice Municipal
            </button>
            <button
              onClick={() => toggleSeries('meta')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                visibleSeries.meta ? 'bg-amber-600 text-white shadow-xs' : 'text-slate-600 opacity-60'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-white"></span>
              Meta Indicativa
            </button>
          </div>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={HISTORICAL_DATA} margin={{ top: 20, right: 30, left: 10, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.8} />
              <XAxis dataKey="ano" stroke="#64748b" fontSize={12} tickLine={false} />
              <YAxis domain={[5.0, 7.5]} stroke="#64748b" fontSize={12} tickLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '6px', color: '#fff', fontSize: '12px' }}
                formatter={(val: any) => [typeof val === 'number' ? val.toFixed(2).replace('.', ',') : val, '']}
              />
              <Legend wrapperStyle={{ color: '#64748b', fontSize: '12px' }} />

              {visibleSeries.rede && (
                <Line
                  type="monotone"
                  dataKey="rede"
                  name="Média da Rede (36 Escolas)"
                  stroke="#0284c7"
                  strokeWidth={3.5}
                  dot={{ r: 6, fill: '#0284c7', strokeWidth: 2, stroke: '#ffffff' }}
                  activeDot={{ r: 8 }}
                />
              )}

              {visibleSeries.municipio && (
                <Line
                  type="monotone"
                  dataKey="municipio"
                  name="Índice Municipal Agregado"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  strokeDasharray="5 5"
                  dot={{ r: 5, fill: '#10b981', strokeWidth: 2, stroke: '#ffffff' }}
                />
              )}

              {visibleSeries.meta && (
                <Line
                  type="monotone"
                  dataKey="meta"
                  name="Meta Indicativa do IDEB"
                  stroke="#d97706"
                  strokeWidth={2}
                  strokeDasharray="3 3"
                  dot={{ r: 4, fill: '#d97706' }}
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sub-tabs for Ranking & Alerts */}
      <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-wrap border-b border-slate-200 gap-1">
          <button
            onClick={() => setActiveTab('evolucao')}
            className={`py-2 px-4 text-xs font-bold border-b-2 cursor-pointer transition-colors ${
              activeTab === 'evolucao'
                ? 'border-[#0284C7] text-[#0284C7]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Resumo do Histórico
          </button>
          <button
            onClick={() => setActiveTab('setores')}
            className={`py-2 px-4 text-xs font-bold border-b-2 cursor-pointer transition-colors flex items-center gap-1.5 ${
              activeTab === 'setores'
                ? 'border-[#0284C7] text-[#0284C7] bg-sky-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <MapPin className="w-3.5 h-3.5 text-[#0284C7]" />
            Linha do Tempo por Setor
          </button>
          <button
            onClick={() => setActiveTab('ranking')}
            className={`py-2 px-4 text-xs font-bold border-b-2 cursor-pointer transition-colors ${
              activeTab === 'ranking'
                ? 'border-[#0284C7] text-[#0284C7]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Ranking da Rede (36 Escolas)
          </button>
          <button
            onClick={() => setActiveTab('alertas')}
            className={`py-2 px-4 text-xs font-bold border-b-2 cursor-pointer transition-colors flex items-center gap-1.5 ${
              activeTab === 'alertas'
                ? 'border-rose-600 text-rose-600 bg-rose-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
            Alertas e Vulnerabilidades ({alertEscolas.length})
          </button>
        </div>

        {activeTab === 'evolucao' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
            {/* Historical Matrix Table */}
            <div className="lg:col-span-2">
              <h4 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#0284C7]" /> Resumo Consolidado por Edição do Saeb/IDEB
              </h4>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left text-slate-700">
                  <thead className="text-[11px] text-slate-500 uppercase font-bold bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4">Edição</th>
                      <th className="py-3 px-4 text-center">Média Rede</th>
                      <th className="py-3 px-4 text-center">Índice Municipal</th>
                      <th className="py-3 px-4 text-center">Meta Indicativa</th>
                      <th className="py-3 px-4 text-center">Escolas com Dados</th>
                      <th className="py-3 px-4 text-center">Variação vs. Anterior</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-sans">
                    <tr className="hover:bg-slate-50/80">
                      <td className="py-3 px-4 font-bold text-slate-900">2019 (Pré-Pandemia)</td>
                      <td className="py-3 px-4 text-center font-mono font-bold text-[#0284C7]">6,68</td>
                      <td className="py-3 px-4 text-center font-mono font-bold text-emerald-700">6,70</td>
                      <td className="py-3 px-4 text-center font-mono text-amber-700 font-semibold">6,50</td>
                      <td className="py-3 px-4 text-center text-slate-500">12 unidades</td>
                      <td className="py-3 px-4 text-center text-slate-400">-</td>
                    </tr>
                    <tr className="hover:bg-slate-50/80">
                      <td className="py-3 px-4 font-bold text-slate-900">2021 (Pandemia)</td>
                      <td className="py-3 px-4 text-center font-mono font-bold text-[#0284C7]">6,22</td>
                      <td className="py-3 px-4 text-center font-mono font-bold text-emerald-700">6,30</td>
                      <td className="py-3 px-4 text-center font-mono text-amber-700 font-semibold">6,60</td>
                      <td className="py-3 px-4 text-center text-slate-500">27 unidades</td>
                      <td className="py-3 px-4 text-center text-rose-600 font-bold">-0,46 (Pandemia)</td>
                    </tr>
                    <tr className="hover:bg-slate-50/80">
                      <td className="py-3 px-4 font-bold text-slate-900">2023 (Recomposição)</td>
                      <td className="py-3 px-4 text-center font-mono font-bold text-[#0284C7]">6,45</td>
                      <td className="py-3 px-4 text-center font-mono font-bold text-emerald-700">6,50</td>
                      <td className="py-3 px-4 text-center font-mono text-amber-700 font-semibold">6,80</td>
                      <td className="py-3 px-4 text-center text-slate-500">33 unidades</td>
                      <td className="py-3 px-4 text-center text-emerald-700 font-bold">+0,23 (Retomada)</td>
                    </tr>
                    <tr className="bg-sky-50/70 border-l-4 border-[#0284C7]">
                      <td className="py-3 px-4 font-bold text-[#0284C7] flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> 2025 (Consolidação)
                      </td>
                      <td className="py-3 px-4 text-center font-mono font-bold text-[#0284C7] text-sm">6,58</td>
                      <td className="py-3 px-4 text-center font-mono font-bold text-emerald-700 text-sm">6,63</td>
                      <td className="py-3 px-4 text-center font-mono text-amber-700 font-bold text-sm">7,00</td>
                      <td className="py-3 px-4 text-center font-bold text-emerald-800">36 unidades (100%)</td>
                      <td className="py-3 px-4 text-center text-emerald-700 font-bold">+0,13 (Consolidação)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Analytical Context Card */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <Info className="w-4 h-4 text-[#0284C7]" /> Análise Longitudinal
              </h4>

              <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
                <div className="p-3 bg-slate-50 rounded border border-slate-200">
                  <span className="font-bold text-[#0284C7] block mb-1 uppercase text-[10px]">Recuperação Contínua</span>
                  A rede municipal de 36 escolas reverteu a queda de 2021 durante a crise sanitária, superando a média de 2023 em +0,13 pontos em 2025.
                </div>

                <div className="p-3 bg-slate-50 rounded border border-slate-200">
                  <span className="font-bold text-purple-700 block mb-1 uppercase text-[10px]">Universalização dos Dados</span>
                  Em 2019, apenas 12 escolas possuíam nota apurada. Em 2025, a cobertura atingiu 100% com todas as 36 unidades escolares mapeadas.
                </div>

                <div className="p-3 bg-slate-50 rounded border border-slate-200">
                  <span className="font-bold text-emerald-700 block mb-1 uppercase text-[10px]">Avanço e Consistência</span>
                  O Índice Municipal evoluiu de 6,50 (2023) para 6,63 (2025), com crescimento contínuo de +0,13 pontos, comprovando a estabilidade e evolução pedagógica da rede.
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'setores' && (
          <div className="space-y-6 pt-2">
            {/* Sector Selector Bar */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#0284C7]" />
                  Selecione o Setor Pedagógico / Territorial:
                </label>
                <span className="text-[11px] text-slate-500">
                  {sectorEscolas.length} unidades escolares mapeadas no {selectedSetor}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                {SETORES_DATA.map((setor) => {
                  const isSelected = selectedSetor === setor.id;
                  return (
                    <button
                      key={setor.id}
                      onClick={() => setSelectedSetor(setor.id)}
                      className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#0284C7] text-white border-[#0284C7] shadow-sm'
                          : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-xs font-bold ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                          {setor.id}
                        </span>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
                        }`}>
                          {setor.totalEscolas} esc.
                        </span>
                      </div>
                      <div className={`text-[11px] font-mono font-bold ${isSelected ? 'text-sky-100' : 'text-[#0284C7]'}`}>
                        Média 2025: {setor.mediaSetor2025.toFixed(2)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sector KPI Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-sky-50/70 border border-sky-200 rounded-lg">
                <div className="flex items-center justify-between text-xs text-sky-800 font-bold mb-1">
                  <span>MÉDIA DO {selectedSetor.toUpperCase()}</span>
                  <MapPin className="w-4 h-4 text-[#0284C7]" />
                </div>
                <div className="text-2xl font-black text-[#0284C7] font-mono">
                  {currentSetorSummary?.mediaSetor2025.toFixed(2) ?? '-'}
                </div>
                <div className="text-[11px] text-slate-600 mt-1">
                  Média da Rede: <strong>6,58</strong> ({
                    currentSetorSummary?.deltaVsRede && currentSetorSummary.deltaVsRede >= 0
                      ? `+${currentSetorSummary.deltaVsRede.toFixed(2)} vs rede`
                      : `${currentSetorSummary?.deltaVsRede?.toFixed(2)} vs rede`
                  })
                </div>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <div className="flex items-center justify-between text-xs text-slate-600 font-bold mb-1">
                  <span>UNIDADES NO SETOR</span>
                  <Building2 className="w-4 h-4 text-slate-500" />
                </div>
                <div className="text-2xl font-black text-slate-900 font-mono">
                  {sectorEscolas.length}
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  100% com cobertura no SAEB/IDEB 2025
                </div>
              </div>

              <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-lg">
                <div className="flex items-center justify-between text-xs text-emerald-800 font-bold mb-1">
                  <span>DESTAQUE DO SETOR (2025)</span>
                  <Award className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="text-xl font-bold text-emerald-900 truncate" title={currentSetorSummary?.maiorNotaEscola}>
                  {currentSetorSummary?.maiorNotaEscola?.replace('EM ', '') ?? '-'}
                </div>
                <div className="text-xs font-mono font-bold text-emerald-700 mt-1">
                  IDEB 2025: {currentSetorSummary?.maiorNota.toFixed(2) ?? '-'}
                </div>
              </div>

              <div className="p-4 bg-purple-50/70 border border-purple-200 rounded-lg">
                <div className="flex items-center justify-between text-xs text-purple-800 font-bold mb-1">
                  <span>MAIOR AVANÇO HISTÓRICO</span>
                  <TrendingUp className="w-4 h-4 text-purple-600" />
                </div>
                <div className="text-xl font-bold text-purple-900 truncate" title={topSectorGrower?.escola.nome}>
                  {topSectorGrower?.escola.nome.replace('EM ', '') ?? '-'}
                </div>
                <div className="text-xs font-mono font-bold text-purple-700 mt-1">
                  Crescimento: {topSectorGrower && topSectorGrower.diff > 0 ? `+${topSectorGrower.diff.toFixed(2)} pts` : 'Em consolidação'}
                </div>
              </div>
            </div>

            {/* Sector Multi-Line Timeline Chart */}
            <div className="bg-slate-50 p-5 rounded-lg border border-slate-200">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#0284C7]" />
                    Linha do Tempo das Escolas do {selectedSetor} (2019 - 2025)
                  </h4>
                  <p className="text-xs text-slate-500">
                    Trajetória comparativa individual de cada unidade escolar pertencente ao {selectedSetor}
                  </p>
                </div>
              </div>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={sectorChartData} margin={{ top: 15, right: 20, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.6} />
                    <XAxis dataKey="ano" stroke="#475569" fontSize={12} tickLine={false} />
                    <YAxis domain={[4.5, 8.5]} stroke="#475569" fontSize={12} tickLine={false} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '6px', color: '#fff', fontSize: '11px' }}
                      formatter={(val: any) => [typeof val === 'number' ? val.toFixed(2).replace('.', ',') : val, '']}
                    />
                    <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />

                    {/* Sector Average Line */}
                    <Line
                      type="monotone"
                      dataKey="Média do Setor"
                      name={`Média do ${selectedSetor}`}
                      stroke="#0f172a"
                      strokeWidth={3}
                      strokeDasharray="4 4"
                      dot={{ r: 5, fill: '#0f172a' }}
                    />

                    {/* School Lines */}
                    {sectorEscolas.map((escola, idx) => {
                      const strokeColor = SCHOOL_COLORS[idx % SCHOOL_COLORS.length];
                      return (
                        <Line
                          key={escola.id}
                          type="monotone"
                          dataKey={escola.nome}
                          name={escola.nome.replace('EM ', '').replace('PROFª ', 'PROF. ')}
                          stroke={strokeColor}
                          strokeWidth={2}
                          dot={{ r: 4, fill: strokeColor }}
                          activeDot={{ r: 6 }}
                          connectNulls={true}
                        />
                      );
                    })}
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* School Timeline Feedback List */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Info className="w-4 h-4 text-[#0284C7]" />
                    Feedback de Linha do Tempo e Diagnóstico das Escolas do {selectedSetor}
                  </h4>
                  <p className="text-xs text-slate-500">
                    Parecer técnico individualizado sobre a trajetória longitudinal de cada unidade do setor
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sectorEscolas.map((escola) => {
                  const feedback = getTimelineFeedback(escola);
                  const i19 = escola.i19;
                  const i21 = escola.i21 ?? escola.n_21;
                  const i23 = escola.i23 ?? escola.n_23;
                  const i25 = escola.ideb_25 ?? escola.i25 ?? escola.n_25;

                  return (
                    <div
                      key={escola.id}
                      className="p-4 bg-white rounded-lg border border-slate-200 shadow-xs hover:border-sky-300 transition-all flex flex-col justify-between space-y-3"
                    >
                      <div>
                        {/* School Info Header */}
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded">
                                #{escola.id}
                              </span>
                              <span className="text-[11px] text-slate-400 font-medium">
                                {escola.bairro}
                              </span>
                            </div>
                            <h5 className="font-bold text-slate-900 text-xs md:text-sm mt-0.5">
                              {escola.nome}
                            </h5>
                          </div>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold border ${feedback.badgeClass}`}>
                            {feedback.status}
                          </span>
                        </div>

                        {/* Timeline Values Chips */}
                        <div className="grid grid-cols-4 gap-1 bg-slate-50 p-2 rounded border border-slate-100 my-2 text-center text-[11px]">
                          <div>
                            <span className="block text-[9px] text-slate-400 uppercase font-semibold">2019</span>
                            <span className="font-mono font-bold text-slate-700">
                              {i19 ? i19.toFixed(1) : '-'}
                            </span>
                          </div>
                          <div>
                            <span className="block text-[9px] text-slate-400 uppercase font-semibold">2021</span>
                            <span className="font-mono font-bold text-slate-700">
                              {i21 ? i21.toFixed(2) : '-'}
                            </span>
                          </div>
                          <div>
                            <span className="block text-[9px] text-slate-400 uppercase font-semibold">2023</span>
                            <span className="font-mono font-bold text-slate-700">
                              {i23 ? i23.toFixed(2) : '-'}
                            </span>
                          </div>
                          <div className="bg-sky-100/80 rounded border border-sky-200">
                            <span className="block text-[9px] text-[#0284C7] uppercase font-bold">2025</span>
                            <span className="font-mono font-extrabold text-[#0284C7]">
                              {i25 ? i25.toFixed(2) : '-'}
                            </span>
                          </div>
                        </div>

                        {/* Qualitative Feedback Text */}
                        <p className="text-xs text-slate-600 leading-relaxed bg-slate-50/60 p-2.5 rounded border border-slate-200/80">
                          {feedback.text}
                        </p>
                      </div>

                      {/* Card Footer & Inspector Trigger */}
                      <div className="pt-2 flex justify-between items-center border-t border-slate-100 text-xs">
                        <span className="text-[11px] text-slate-500 truncate max-w-[180px]">
                          {escola.bairro ? `Bairro: ${escola.bairro}` : escola.setor}
                        </span>

                        <button
                          onClick={() => {
                            setSelectedSchoolId(escola.id);
                            setShowAnaliseEscolar(true);
                          }}
                          className="text-xs bg-[#0284C7] hover:bg-[#0369a1] text-white px-3 py-1 rounded font-bold cursor-pointer transition-colors shadow-xs"
                        >
                          Análise Escolar
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ranking' && (
          <div className="space-y-4 pt-2">
            <div className="flex justify-between items-center text-xs text-slate-500">
              <span>Classificação completa por IDEB 2025 (36 Escolas)</span>
              <span>Clique na escola para acionar o diagnóstico autocomparativo</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-slate-700">
                <thead className="text-[11px] text-slate-500 uppercase font-bold bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3 text-center">Pos.</th>
                    <th className="py-2.5 px-3">Escola</th>
                    <th className="py-2.5 px-3">Setor</th>
                    <th className="py-2.5 px-3 text-center">N 2021</th>
                    <th className="py-2.5 px-3 text-center">N 2023</th>
                    <th className="py-2.5 px-3 text-center">N 2025</th>
                    <th className="py-2.5 px-3 text-center">IDEB 2025</th>
                    <th className="py-2.5 px-3 text-center">Status Movimento</th>
                    <th className="py-2.5 px-3 text-center">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-sans">
                  {rankedEscolas.map((e, idx) => {
                    const n21 = e.n_21 ?? e.i21;
                    const n23 = e.n_23 ?? e.i23;
                    const n25 = e.n_25 ?? e.i25;
                    const deltaPct = calcDeltaPct(n25, n23);
                    const status = getMovementStatus(deltaPct);
                    const alert = getAlertInfo(e);

                    return (
                      <tr
                        key={e.id}
                        className={`hover:bg-sky-50/60 transition-colors ${
                          e.id === selectedSchoolId ? 'bg-sky-100/60 font-semibold' : ''
                        }`}
                      >
                        <td className="py-2.5 px-3 text-center font-bold text-slate-500">
                          #{idx + 1}
                        </td>
                        <td className="py-2.5 px-3 font-medium text-slate-900">
                          <span className="block font-bold">{e.nome}</span>
                          <span className="text-[10px] text-slate-400">{e.bairro}</span>
                        </td>
                        <td className="py-2.5 px-3 text-slate-500">{e.setor}</td>
                        <td className="py-2.5 px-3 text-center font-mono">{n21?.toFixed(2) ?? '-'}</td>
                        <td className="py-2.5 px-3 text-center font-mono">{n23?.toFixed(2) ?? '-'}</td>
                        <td className="py-2.5 px-3 text-center font-mono font-bold text-[#0284C7]">{n25?.toFixed(2) ?? '-'}</td>
                        <td className="py-2.5 px-3 text-center font-mono font-extrabold text-slate-900 bg-slate-50">
                          {e.ideb_25?.toFixed(1) ?? e.i25?.toFixed(1) ?? '-'}
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          {status === 'Aumento' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                              <ArrowUpRight className="w-3 h-3 text-emerald-700" /> Aumento ({deltaPct}%)
                            </span>
                          )}
                          {status === 'Redução' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800">
                              <ArrowDownRight className="w-3 h-3 text-rose-700" /> Redução ({deltaPct}%)
                            </span>
                          )}
                          {status === 'Estagnação' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                              <Minus className="w-3 h-3 text-amber-700" /> Estagnação ({deltaPct}%)
                            </span>
                          )}
                          {status === 'Sem dado' && (
                            <span className="text-slate-400 text-[10px]">Sem anterior</span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <button
                            onClick={() => {
                              setSelectedSchoolId(e.id);
                              setShowAnaliseEscolar(true);
                            }}
                            className="text-xs bg-[#0284C7] hover:bg-[#0369a1] text-white px-2.5 py-1 rounded font-bold cursor-pointer"
                          >
                            Análise Escolar
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'alertas' && (
          <div className="space-y-4 pt-2">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs space-y-1">
              <h5 className="font-bold text-slate-800 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                Critérios do Diagnóstico Automático de Vulnerabilidade
              </h5>
              <p className="text-slate-600">
                • <strong>Alerta Crítico (Vermelho)</strong>: IDEB 2025 &lt; 5.8 OU Queda brusca de Nota Padronizada ($N_{2025} - N_{2023} \le -0,70$ pts).
              </p>
              <p className="text-slate-600">
                • <strong>Atenção (Amarelo)</strong>: IDEB 2025 entre 5.8 e 6.0.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {alertEscolas.map(({ escola, info }) => (
                <div
                  key={escola.id}
                  className={`p-4 rounded-lg border ${
                    info.level === 'VERMELHO'
                      ? 'bg-rose-50/60 border-rose-300'
                      : 'bg-amber-50/60 border-amber-300'
                  } space-y-2`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-slate-500">#{escola.id} • {escola.setor}</span>
                      <h5 className="font-bold text-slate-900 text-sm">{escola.nome}</h5>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold border ${info.badgeBg}`}>
                      {info.badgeText}
                    </span>
                  </div>

                  <div className="text-xs space-y-1 text-slate-700">
                    <div className="font-bold text-slate-800">Motivos da Sinalização:</div>
                    <ul className="list-disc list-inside space-y-0.5 font-medium pl-1 text-[11px]">
                      {info.reasons.map((r, idx) => (
                        <li key={idx}>{r}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 flex justify-between items-center border-t border-slate-200/60 text-xs">
                    <div className="font-mono text-slate-600">
                      N 23: <strong>{escola.n_23?.toFixed(2) ?? '-'}</strong> ➔ N 25: <strong className="text-slate-900">{escola.n_25?.toFixed(2) ?? '-'}</strong>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedSchoolId(escola.id);
                        setShowAnaliseEscolar(true);
                      }}
                      className="text-xs bg-slate-900 hover:bg-slate-800 text-white px-2.5 py-1 rounded font-bold cursor-pointer"
                    >
                      Ver no Autocomparativo
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
