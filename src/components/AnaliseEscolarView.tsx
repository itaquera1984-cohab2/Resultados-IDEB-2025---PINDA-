import React from 'react';
import { Escola } from '../types';
import { ESCOLAS_DATA } from '../data/escolasData';
import { calcDeltaPct, getMovementStatus, getAlertInfo, calcNetworkYearAverages, calcSectorYearAverages } from '../utils/saebCalculations';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { TrendingUp, BarChart2, AlertTriangle, ArrowUpRight, ArrowDownRight, Minus, CheckCircle, ShieldAlert } from 'lucide-react';

interface AnaliseEscolarViewProps {
  escola: Escola;
  onClose?: () => void;
}

export const AnaliseEscolarView: React.FC<AnaliseEscolarViewProps> = ({ escola, onClose }) => {
  const n21 = escola.n_21 ?? escola.i21;
  const n23 = escola.n_23 ?? escola.i23;
  const n25 = escola.n_25 ?? escola.i25;

  const delta2321 = calcDeltaPct(n23, n21);
  const delta2523 = calcDeltaPct(n25, n23);

  const status2321 = getMovementStatus(delta2321);
  const status2523 = getMovementStatus(delta2523);

  const alertInfo = getAlertInfo(escola);

  // Network & Sector averages for Chart 2
  const net21 = calcNetworkYearAverages(ESCOLAS_DATA, '21').avgN;
  const net23 = calcNetworkYearAverages(ESCOLAS_DATA, '23').avgN;
  const net25 = calcNetworkYearAverages(ESCOLAS_DATA, '25').avgN;

  const sec21 = calcSectorYearAverages(ESCOLAS_DATA, escola.setor, '21').avgN;
  const sec23 = calcSectorYearAverages(ESCOLAS_DATA, escola.setor, '23').avgN;
  const sec25 = calcSectorYearAverages(ESCOLAS_DATA, escola.setor, '25').avgN;

  // Chart 1 Data: Autocomparativo
  const chart1Data = [
    { ano: '2021', nota: n21 },
    { ano: '2023', nota: n23, deltaLabel: delta2321 != null ? `${delta2321 > 0 ? '+' : ''}${delta2321}% (${status2321})` : null },
    { ano: '2025', nota: n25, deltaLabel: delta2523 != null ? `${delta2523 > 0 ? '+' : ''}${delta2523}% (${status2523})` : null },
  ].filter(d => d.nota !== null);

  // Chart 2 Data: Benchmarking
  const chart2Data = [
    { ano: '2021', escolaNota: n21, redeNota: net21, setorNota: sec21 },
    { ano: '2023', escolaNota: n23, redeNota: net23, setorNota: sec23 },
    { ano: '2025', escolaNota: n25, redeNota: net25, setorNota: sec25 },
  ];

  const renderStatusBadge = (status: string, delta: number | null) => {
    if (delta == null) return <span className="text-slate-400 font-medium">Sem dados anteriores</span>;
    if (status === 'Aumento') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
          <ArrowUpRight className="w-3.5 h-3.5 text-emerald-700" />
          Aumento ({delta > 0 ? `+${delta}` : delta}%)
        </span>
      );
    }
    if (status === 'Redução') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold bg-rose-100 text-rose-800 border border-rose-300">
          <ArrowDownRight className="w-3.5 h-3.5 text-rose-700" />
          Redução ({delta}%)
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
        <Minus className="w-3.5 h-3.5 text-amber-700" />
        Estagnação ({delta > 0 ? `+${delta}` : delta}%)
      </span>
    );
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-lg p-6 space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-[#0284C7] text-white text-xs font-mono font-bold px-2 py-0.5 rounded">
              #{escola.id}
            </span>
            <h2 className="text-lg font-bold text-slate-900">{escola.nome}</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Análise Escolar Detalhada • {escola.setor} • {escola.bairro || 'Pindamonhangaba'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Alert Status Pill */}
          <div className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 ${alertInfo.badgeBg}`}>
            {alertInfo.level === 'VERMELHO' ? <ShieldAlert className="w-4 h-4 text-rose-600" /> :
             alertInfo.level === 'AMARELO' ? <AlertTriangle className="w-4 h-4 text-amber-600" /> :
             <CheckCircle className="w-4 h-4 text-emerald-600" />}
            <span>{alertInfo.badgeText}</span>
          </div>

          {onClose && (
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-700 font-bold px-2 py-1 text-sm cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Alert Reason Banner if any */}
      {alertInfo.level !== 'NORMAL' && (
        <div className={`p-4 rounded-lg border ${alertInfo.level === 'VERMELHO' ? 'bg-rose-50 border-rose-200 text-rose-900' : 'bg-amber-50 border-amber-200 text-amber-900'} text-xs space-y-1`}>
          <div className="font-bold flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
            <AlertTriangle className="w-4 h-4" />
            Sinalização do Diagnóstico Automático:
          </div>
          <ul className="list-disc list-inside space-y-0.5 font-medium pl-1">
            {alertInfo.reasons.map((r, idx) => (
              <li key={idx}>{r}</li>
            ))}
          </ul>
        </div>
      )}

      {/* KPI Movement Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-center space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Nota Padronizada (N 2021)</span>
          <div className="text-2xl font-mono font-bold text-slate-800">
            {n21 != null ? n21.toFixed(2).replace('.', ',') : 'Sem dado'}
          </div>
          <div className="text-[11px] text-slate-500">Ciclo de Pandemia</div>
        </div>

        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-center space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Nota Padronizada (N 2023)</span>
          <div className="text-2xl font-mono font-bold text-[#0284C7]">
            {n23 != null ? n23.toFixed(2).replace('.', ',') : 'Sem dado'}
          </div>
          <div className="mt-1">
            {renderStatusBadge(status2321, delta2321)}
          </div>
        </div>

        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-center space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Nota Padronizada (N 2025)</span>
          <div className="text-2xl font-mono font-bold text-slate-900">
            {n25 != null ? n25.toFixed(2).replace('.', ',') : 'Sem dado'}
          </div>
          <div className="mt-1">
            {renderStatusBadge(status2523, delta2523)}
          </div>
        </div>
      </div>

      {/* TWO DISTINCT LINE CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* GRÁFICO 1: Autocomparativo da Escola */}
        <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs space-y-3">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#0284C7]" /> GRÁFICO 1: Autocomparativo da Escola
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Evolução da Nota Padronizada (N) com variações percentuais por ciclo
            </p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chart1Data} margin={{ top: 25, right: 25, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="ano" stroke="#64748b" fontSize={12} />
                <YAxis domain={[4.5, 8.5]} stroke="#64748b" fontSize={12} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '6px', color: '#fff', fontSize: '12px' }}
                  formatter={(val: any) => [typeof val === 'number' ? val.toFixed(2).replace('.', ',') : val, 'Nota Padronizada (N)']}
                />
                <Line
                  type="monotone"
                  dataKey="nota"
                  name="Nota da Escola (N)"
                  stroke="#0284c7"
                  strokeWidth={3.5}
                  dot={{ r: 6, fill: '#0284c7', strokeWidth: 2, stroke: '#ffffff' }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Annotations breakdown below Chart 1 */}
          <div className="p-3 bg-slate-50 rounded border border-slate-200 text-xs space-y-1">
            <div className="font-bold text-slate-700">Anotações da Linha de Evolução:</div>
            <div className="flex flex-wrap gap-4 text-slate-600">
              <div>• 2021 ➔ 2023: {delta2321 != null ? <span className={`font-bold ${delta2321 > 0 ? 'text-emerald-700' : delta2321 < 0 ? 'text-rose-700' : 'text-amber-700'}`}>{delta2321 > 0 ? `+${delta2321}%` : `${delta2321}%`} ({status2321})</span> : 'N/A'}</div>
              <div>• 2023 ➔ 2025: {delta2523 != null ? <span className={`font-bold ${delta2523 > 0 ? 'text-emerald-700' : delta2523 < 0 ? 'text-rose-700' : 'text-amber-700'}`}>{delta2523 > 0 ? `+${delta2523}%` : `${delta2523}%`} ({status2523})</span> : 'N/A'}</div>
            </div>
          </div>
        </div>

        {/* GRÁFICO 2: Benchmarking / Comparativo de Contexto */}
        <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs space-y-3">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-indigo-600" /> GRÁFICO 2: Benchmarking (Comparativo)
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Escola vs. Média da Rede Municipal vs. Média do {escola.setor}
            </p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chart2Data} margin={{ top: 20, right: 25, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="ano" stroke="#64748b" fontSize={12} />
                <YAxis domain={[5.0, 8.0]} stroke="#64748b" fontSize={12} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '6px', color: '#fff', fontSize: '12px' }}
                  formatter={(val: any) => [typeof val === 'number' ? val.toFixed(2).replace('.', ',') : val, '']}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />

                {/* Linha A (Destaque): Evolução da Escola */}
                <Line
                  type="monotone"
                  dataKey="escolaNota"
                  name={`Linha A: ${escola.nome.length > 20 ? escola.nome.substring(0,20)+'...' : escola.nome}`}
                  stroke="#0284c7"
                  strokeWidth={3.5}
                  dot={{ r: 6, fill: '#0284c7', strokeWidth: 2, stroke: '#ffffff' }}
                />

                {/* Linha B (Tracejada): Média da Rede */}
                <Line
                  type="monotone"
                  dataKey="redeNota"
                  name="Linha B: Média da Rede Municipal"
                  stroke="#6366f1"
                  strokeWidth={2.5}
                  strokeDasharray="6 6"
                  dot={{ r: 4, fill: '#6366f1' }}
                />

                {/* Linha C (Pontilhada): Média do Setor */}
                <Line
                  type="monotone"
                  dataKey="setorNota"
                  name={`Linha C: Média do ${escola.setor}`}
                  stroke="#10b981"
                  strokeWidth={2.5}
                  strokeDasharray="3 3"
                  dot={{ r: 4, fill: '#10b981' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Context legend box */}
          <div className="p-3 bg-slate-50 rounded border border-slate-200 text-xs space-y-1">
            <div className="font-bold text-slate-700">Métricas de Contexto (2025):</div>
            <div className="grid grid-cols-3 gap-2 text-[11px] font-mono text-center">
              <div className="bg-sky-100 p-1 rounded text-[#0284C7] font-bold">Escola: {n25 != null ? n25.toFixed(2) : '-'}</div>
              <div className="bg-indigo-100 p-1 rounded text-indigo-800 font-bold">Rede: {net25 != null ? net25.toFixed(2) : '-'}</div>
              <div className="bg-emerald-100 p-1 rounded text-emerald-800 font-bold">{escola.setor}: {sec25 != null ? sec25.toFixed(2) : '-'}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
