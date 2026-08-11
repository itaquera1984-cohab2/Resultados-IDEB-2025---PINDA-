import React, { useState, useEffect } from 'react';
import { ESCOLAS_DATA, METRICS_SUMMARY } from '../data/escolasData';
import { Escola } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LineChart, Line } from 'recharts';
import { BarChart3, Search, CheckCircle2, AlertTriangle, ArrowUpRight, ArrowDownRight, Award, User, MapPin } from 'lucide-react';

interface TabComparativoProps {
  selectedSchoolId: number;
  setSelectedSchoolId: (id: number) => void;
  onOpenDetail: (school: Escola) => void;
}

export const TabComparativo: React.FC<TabComparativoProps> = ({
  selectedSchoolId,
  setSelectedSchoolId,
  onOpenDetail,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const selectedEscola = ESCOLAS_DATA.find(e => e.id === selectedSchoolId) || ESCOLAS_DATA[0];

  const escolaScore = selectedEscola.i25 ?? 0;
  const networkScore = METRICS_SUMMARY.mediaRede2025;
  const municipalScore = METRICS_SUMMARY.indiceMunicipal2025;
  const targetScore = 7.00;

  const deltaNetwork = escolaScore - networkScore;
  const deltaMunicipal = escolaScore - municipalScore;

  // Prepare bar chart data
  const comparisonChartData = [
    {
      label: selectedEscola.nome.length > 22 ? selectedEscola.nome.substring(0, 22) + '...' : selectedEscola.nome,
      fullLabel: selectedEscola.nome,
      valor: escolaScore,
      fill: '#0284C7'
    },
    {
      label: 'Média da Rede (6,58)',
      fullLabel: 'Média da Rede Municipal (37 Escolas)',
      valor: networkScore,
      fill: '#6366F1'
    },
    {
      label: 'Índice Municipal (6,63)',
      fullLabel: 'Índice Municipal Ponderado',
      valor: municipalScore,
      fill: '#10B981'
    },
    {
      label: 'Meta Projetada (7,00)',
      fullLabel: 'Meta Recomendada IDEB 2025/2027',
      valor: targetScore,
      fill: '#D97706'
    }
  ];

  // Prepare line chart data for school trajectory
  const schoolTrajectoryData = [
    { ano: '2019', score: selectedEscola.i19 },
    { ano: '2021', score: selectedEscola.i21 },
    { ano: '2023', score: selectedEscola.i23 },
    { ano: '2025', score: selectedEscola.i25 }
  ].filter(d => d.score !== null);

  // Status Diagnostic Logic
  const getDiagnostic = () => {
    if (escolaScore >= 7.5) {
      return {
        badge: 'EXCELÊNCIA EDUCACIONAL',
        color: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        icon: <Award className="w-4 h-4 text-emerald-700" />,
        text: 'A unidade apresenta desempenho de destaque, superando a meta de 7,00. Pode atuar como escola-referência em boas práticas para a rede.'
      };
    } else if (escolaScore >= 6.58) {
      return {
        badge: 'ACIMA DA MÉDIA DA REDE',
        color: 'bg-sky-100 text-sky-800 border-sky-200',
        icon: <CheckCircle2 className="w-4 h-4 text-sky-700" />,
        text: 'Desempenho consolidado acima do benchmark municipal (6,58). Mantém fluxo regular de aprovação e proficiência satisfatória.'
      };
    } else if (escolaScore >= 6.0) {
      return {
        badge: 'MONITORAMENTO PEDAGÓGICO',
        color: 'bg-amber-100 text-amber-800 border-amber-200',
        icon: <AlertTriangle className="w-4 h-4 text-amber-700" />,
        text: 'Unidade com nota entre 6,00 e 6,57. Recomenda-se acompanhamento sistemático para fortalecimento das turmas de recomposição.'
      };
    } else {
      return {
        badge: 'ATENÇÃO & INTERVENÇÃO',
        color: 'bg-rose-100 text-rose-800 border-rose-200',
        icon: <AlertTriangle className="w-4 h-4 text-rose-700" />,
        text: 'Desempenho abaixo do patamar de 6,00. Necessita plano focal de metas para 2026/2027 com aporte pedagógico intensivo.'
      };
    }
  };

  const diagnostic = getDiagnostic();

  return (
    <div className="space-y-6">
      {/* Selector Header Bar */}
      <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div>
            <h3 className="text-base font-serif italic text-slate-700 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-[#0284C7]" /> Comparativo Individual: Escola vs. Benchmarks da Rede
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Selecione uma escola para analisar o desvio relativo em relação à Média da Rede (6,58) e ao Índice Municipal (6,63)
            </p>
          </div>

          {/* School Selector Dropdown */}
          <div className="w-full lg:w-96">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Unidade Escolar:</label>
            <select
              value={selectedSchoolId}
              onChange={(e) => setSelectedSchoolId(Number(e.target.value))}
              className="w-full bg-slate-50 text-slate-900 border border-slate-300 text-xs sm:text-sm rounded p-2.5 focus:outline-none focus:border-[#0284C7] transition-colors cursor-pointer font-semibold shadow-xs"
            >
              {ESCOLAS_DATA.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.id}. {e.nome} ({e.setor} • IDEB 2025: {e.i25?.toFixed(2).replace('.', ',') ?? '-'})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Selected School Metadata Pill */}
        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-4 text-slate-700">
            <span className="flex items-center gap-1 font-bold text-slate-900">
              <span className="w-6 h-6 rounded bg-sky-100 text-[#0284C7] flex items-center justify-center text-xs font-mono font-bold border border-sky-200">
                #{selectedEscola.id}
              </span>
              {selectedEscola.nome}
            </span>
            <span className="text-slate-500">• {selectedEscola.setor}</span>
            <span className="flex items-center gap-1 text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-[#0284C7]" /> Bairro: {selectedEscola.bairro}
            </span>
          </div>

          <button
            onClick={() => onOpenDetail(selectedEscola)}
            className="text-xs text-[#0284C7] hover:text-sky-800 font-bold underline flex items-center gap-1 cursor-pointer"
          >
            Ver Ficha Completa da Escola ➔
          </button>
        </div>
      </div>

      {/* KPI Cards for Comparison */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs text-center">
          <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Escola Selecionada</div>
          <div className="text-3xl font-mono font-extrabold text-[#0284C7] mt-2">
            {escolaScore.toFixed(2).replace('.', ',')}
          </div>
          <div className="text-xs text-slate-500 mt-2 font-medium">
            Saeb/IDEB Ciclo 2025
          </div>
        </div>

        <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs text-center">
          <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Média da Rede (37 Escolas)</div>
          <div className="text-3xl font-mono font-extrabold text-indigo-600 mt-2">
            {networkScore.toFixed(2).replace('.', ',')}
          </div>
          <div className={`text-xs mt-2 font-bold flex items-center justify-center gap-1 ${deltaNetwork >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
            {deltaNetwork >= 0 ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
            {deltaNetwork >= 0 ? `+${deltaNetwork.toFixed(2).replace('.', ',')}` : deltaNetwork.toFixed(2).replace('.', ',')} vs. Média
          </div>
        </div>

        <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs text-center">
          <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Índice Municipal Agregado</div>
          <div className="text-3xl font-mono font-extrabold text-emerald-700 mt-2">
            {municipalScore.toFixed(2).replace('.', ',')}
          </div>
          <div className={`text-xs mt-2 font-bold flex items-center justify-center gap-1 ${deltaMunicipal >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
            {deltaMunicipal >= 0 ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
            {deltaMunicipal >= 0 ? `+${deltaMunicipal.toFixed(2).replace('.', ',')}` : deltaMunicipal.toFixed(2).replace('.', ',')} vs. Município
          </div>
        </div>

        <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs text-center">
          <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Meta de Excelência (2025)</div>
          <div className="text-3xl font-mono font-extrabold text-amber-700 mt-2">
            7,00
          </div>
          <div className="text-xs text-slate-600 mt-2 font-semibold">
            {escolaScore >= 7.0 ? '✓ Meta Alcançada' : `Faltam ${(7.0 - escolaScore).toFixed(2).replace('.', ',')} pts`}
          </div>
        </div>
      </div>

      {/* Main Bar Chart & Diagnostic Column */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Comparative Bar Chart */}
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs lg:col-span-2">
          <h4 className="text-base font-serif italic text-slate-700 mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
            <span>Gráfico Comparativo de Benchmarks</span>
            <span className="text-xs font-sans text-slate-500 font-semibold">Escola #{selectedEscola.id}</span>
          </h4>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonChartData} margin={{ top: 20, right: 20, left: 10, bottom: 25 }}>
                <XAxis dataKey="label" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis domain={[4.0, 8.5]} stroke="#64748b" fontSize={12} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '6px', color: '#fff', fontSize: '12px' }}
                  formatter={(val: any) => [typeof val === 'number' ? val.toFixed(2).replace('.', ',') : val, 'Nota IDEB']}
                  labelFormatter={(lbl, items) => items[0]?.payload?.fullLabel || lbl}
                />
                <Bar dataKey="valor" radius={[4, 4, 0, 0]}>
                  {comparisonChartData.map((entry, idx) => (
                    <Cell key={`cell-comp-${idx}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Trajectory & Strategic Diagnostic */}
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs space-y-5 flex flex-col justify-between">
          <div>
            <h4 className="text-base font-serif italic text-slate-700 mb-3 border-b border-slate-100 pb-2 flex items-center gap-2">
              Diagnóstico & Trajetória
            </h4>

            {/* Diagnostic Status Badge */}
            <div className={`p-3.5 rounded border ${diagnostic.color} space-y-1.5`}>
              <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider">
                {diagnostic.icon}
                {diagnostic.badge}
              </div>
              <p className="text-xs leading-relaxed font-normal">{diagnostic.text}</p>
            </div>

            {/* Trajectory sparkline chart */}
            <div className="mt-4 pt-3 border-t border-slate-100">
              <div className="text-xs font-bold text-slate-700 mb-2">Evolução Histórica ({selectedEscola.nome}):</div>
              {schoolTrajectoryData.length > 0 ? (
                <div className="h-32 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={schoolTrajectoryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <XAxis dataKey="ano" stroke="#64748b" fontSize={10} />
                      <YAxis domain={['dataMin - 0.5', 'dataMax + 0.5']} stroke="#64748b" fontSize={10} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '6px', fontSize: '12px' }}
                        formatter={(v: any) => [v.toFixed(2).replace('.', ','), 'IDEB']}
                      />
                      <Line type="monotone" dataKey="score" stroke="#0284c7" strokeWidth={3} dot={{ r: 4, fill: '#0284c7' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <p className="text-xs text-slate-500 italic">Sem histórico prévio disponível.</p>
              )}
            </div>
          </div>

          <button
            onClick={() => onOpenDetail(selectedEscola)}
            className="w-full py-2 bg-[#0284C7] hover:bg-[#0369a1] text-white text-xs font-bold rounded transition-colors shadow-xs cursor-pointer"
          >
            Abrir Relatório Detalhado da Escola
          </button>
        </div>
      </div>
    </div>
  );
};
