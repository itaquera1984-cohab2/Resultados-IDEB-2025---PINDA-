import React, { useState, useMemo, useRef } from 'react';
import { MUNICIPIOS_BENCHMARKING } from '../data/escolasData';
import { MunicipioBenchmarking } from '../types';
import { generateAndDownloadPDF, downloadHtmlReportFile } from '../utils/pdfExport';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, ReferenceLine, CartesianGrid
} from 'recharts';
import {
  Trophy, Award, TrendingUp, Building2, Search, ArrowUpRight, ArrowDownRight,
  ShieldCheck, Layers, Minus, Compass, Landmark, CheckCircle2, FileText, Printer, X, Download, Loader2
} from 'lucide-react';

export const TabBenchmarkingRegional: React.FC = () => {
  const [filterMode, setFilterMode] = useState<'ALL' | 'MEDIO_GRANDE' | 'EIXO_DUTRA'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [showReportModal, setShowReportModal] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [downloadSuccessMessage, setDownloadSuccessMessage] = useState('');
  const reportRef = useRef<HTMLDivElement>(null);

  const handleDownloadPdf = async () => {
    if (!reportRef.current) return;
    try {
      setIsGeneratingPdf(true);
      setDownloadSuccessMessage('');
      await generateAndDownloadPDF(reportRef.current, 'Relatorio_Benchmarking_Pindamonhangaba_IDEB_2025_36_Cidades.pdf');
      setDownloadSuccessMessage('Arquivo PDF baixado com sucesso!');
      setTimeout(() => setDownloadSuccessMessage(''), 6000);
    } catch (err) {
      console.error('Erro ao gerar PDF:', err);
      if (reportRef.current) {
        downloadHtmlReportFile(reportRef.current, 'Relatorio_Benchmarking_Pindamonhangaba_IDEB_2025_36_Cidades.html');
        setDownloadSuccessMessage('Relatório baixado em formato de documento HTML!');
        setTimeout(() => setDownloadSuccessMessage(''), 6000);
      }
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleDownloadHtml = () => {
    if (!reportRef.current) return;
    downloadHtmlReportFile(reportRef.current, 'Relatorio_Benchmarking_Pindamonhangaba_IDEB_2025_36_Cidades.html');
    setDownloadSuccessMessage('Documento baixado com sucesso!');
    setTimeout(() => setDownloadSuccessMessage(''), 6000);
  };

  // 1. Overall Ranking Map across all 36 municipalities
  const overallRankingMap = useMemo(() => {
    const sortedAll = [...MUNICIPIOS_BENCHMARKING].sort((a, b) => {
      if (b.i25 !== a.i25) return b.i25 - a.i25;
      return b.i23 - a.i23;
    });
    const map = new Map<string, number>();
    sortedAll.forEach((m, idx) => map.set(m.id, idx + 1));
    return map;
  }, []);

  // 2. Filter municipalities based on active filter button
  const filteredMunicipios = useMemo(() => {
    let list = [...MUNICIPIOS_BENCHMARKING];
    if (filterMode === 'MEDIO_GRANDE') {
      list = list.filter(m => m.isMedioGrande);
    } else if (filterMode === 'EIXO_DUTRA') {
      list = list.filter(m => m.eixoDutra);
    }

    // Apply search filter if provided
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase();
      list = list.filter(m =>
        m.nome.toLowerCase().includes(term) ||
        m.porteCategory.toLowerCase().includes(term)
      );
    }

    // Sort descending by IDEB 2025, tie-breaker IDEB 2023
    return list.sort((a, b) => {
      if (b.i25 !== a.i25) return b.i25 - a.i25;
      return b.i23 - a.i23;
    });
  }, [filterMode, searchTerm]);

  // 3. Compute Metrics for 36 municipalities
  const regionalAverage = useMemo(() => {
    const sum = MUNICIPIOS_BENCHMARKING.reduce((acc, m) => acc + m.i25, 0);
    return sum / MUNICIPIOS_BENCHMARKING.length; // 228.3 / 36 = 6.3416... -> 6.34
  }, []);

  const pindaData = useMemo(() => MUNICIPIOS_BENCHMARKING.find(m => m.isPinda)!, []);

  // Calculate position in overall ranking across all 36 municipalities
  const pindaRank = useMemo(() => {
    return overallRankingMap.get('pinda') || 7;
  }, [overallRankingMap]);

  // Calculate position in Medium/Large category (SJC = 6.9, Guará = 6.7, Pinda = 6.63)
  const medioGrandeRankPinda = useMemo(() => {
    const list = MUNICIPIOS_BENCHMARKING.filter(m => m.isMedioGrande).sort((a, b) => b.i25 - a.i25);
    const index = list.findIndex(m => m.isPinda);
    return index + 1; // 3ª Colocada
  }, []);

  // 4. Chart Data Preparation
  const chartData = useMemo(() => {
    return filteredMunicipios.map(m => {
      const delta = m.i25 - m.i23;
      return {
        id: m.id,
        nome: m.nome,
        i25: m.i25,
        i23: m.i23,
        delta: parseFloat(delta.toFixed(2)),
        porte: m.porteCategory,
        isPinda: !!m.isPinda,
        fillColor: m.isPinda ? '#f59e0b' : '#0284c7'
      };
    });
  }, [filteredMunicipios]);

  return (
    <div className="space-y-6">
      {/* Top Header & Filter Bar */}
      <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-amber-100 text-amber-800 p-1.5 rounded font-mono font-bold text-xs flex items-center gap-1 border border-amber-200">
              <Trophy className="w-4 h-4 text-amber-600" /> BENCHMARKING REGIONAL COMPLETO
            </span>
            <span className="text-xs text-slate-500 font-semibold">• 36 Cidades da RMVale, Serra & Litoral</span>
          </div>
          <h2 className="text-xl font-serif italic text-slate-900 mt-1">Análise do Protagonismo Educacional de Pindamonhangaba</h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Mapeamento comparativo e estratégico do IDEB 2023 vs. 2025 contemplando todas as 36 redes municipais da Região Metropolitana do Vale do Paraíba.
          </p>
        </div>

        {/* Filter Toggle Buttons & Report Button */}
        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1.5 rounded border border-slate-200">
            <button
              onClick={() => setFilterMode('ALL')}
              className={`px-3 py-1.5 rounded text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                filterMode === 'ALL'
                  ? 'bg-[#0284C7] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Visão Geral (36 Cidades)</span>
            </button>
            <button
              onClick={() => setFilterMode('MEDIO_GRANDE')}
              className={`px-3 py-1.5 rounded text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                filterMode === 'MEDIO_GRANDE'
                  ? 'bg-[#0284C7] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Porte Médio / Grande</span>
            </button>
            <button
              onClick={() => setFilterMode('EIXO_DUTRA')}
              className={`px-3 py-1.5 rounded text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                filterMode === 'EIXO_DUTRA'
                  ? 'bg-[#0284C7] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Eixo Dutra / Central</span>
            </button>
          </div>

          <button
            onClick={() => setShowReportModal(true)}
            className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>Relatório de Imprensa & Mídia</span>
          </button>
        </div>
      </div>

      {/* 4 Executive KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Overall Rank */}
        <div className="bg-white p-5 rounded-lg border border-amber-300 ring-2 ring-amber-400/20 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-amber-500 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-bl uppercase">
            NOSSO MUNICÍPIO
          </div>
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Posição no Ranking Geral</div>
          <div className="text-3xl font-mono font-extrabold text-amber-600 mt-1">{pindaRank}º Lugar Geral</div>
          <div className="text-xs font-semibold text-slate-600 mt-2 flex items-center gap-1">
            <Trophy className="w-3.5 h-3.5 text-amber-500" />
            <span>Top 10 entre todas as 36 cidades da RMVale</span>
          </div>
        </div>

        {/* Card 2: Top 3 Medium/Large */}
        <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Porte Médio / Grande</div>
          <div className="text-3xl font-mono font-extrabold text-[#0284C7] mt-1">{medioGrandeRankPinda}ª Colocada</div>
          <div className="text-xs font-semibold text-slate-600 mt-2 flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-[#0284C7]" />
            <span>Atrás apenas de SJC (6,9) e Guará (6,7)</span>
          </div>
        </div>

        {/* Card 3: Above Regional Avg */}
        <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Acima da Média Regional</div>
          <div className="text-3xl font-mono font-extrabold text-emerald-600 mt-1">6,63 vs 6,34</div>
          <div className="text-xs font-semibold text-emerald-700 mt-2 flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>Pinda está <strong>+0,29 pts</strong> acima das 36 cidades</span>
          </div>
        </div>

        {/* Card 4: Advantage vs Neighbor Tremembé */}
        <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Vantagem sobre Vizinho Direto</div>
          <div className="text-3xl font-mono font-extrabold text-sky-700 mt-1">+0,53 pts</div>
          <div className="text-xs font-semibold text-slate-600 mt-2 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
            <span>Pindamonhangaba (6,63) vs. Tremembé (6,10)</span>
          </div>
        </div>
      </div>

      {/* Strategic Narrative Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-amber-50 to-orange-50/50 p-5 rounded-lg border border-amber-200 shadow-xs">
          <div className="flex items-center gap-2 mb-2">
            <span className="p-1.5 bg-amber-500 text-white rounded">
              <Trophy className="w-4 h-4" />
            </span>
            <h3 className="font-bold text-slate-900 text-sm">Hegemonia no Eixo Dutra</h3>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">
            Pindamonhangaba <strong>(6,63)</strong> supera seus principais concorrentes diretos do Eixo Central da Dutra: <strong>Jacareí (6,50)</strong>, <strong>Taubaté (6,40)</strong>, <strong>Caçapava (6,10)</strong>, <strong>Lorena (5,90)</strong> e <strong>Cruzeiro (5,90)</strong>.
          </p>
        </div>

        <div className="bg-gradient-to-br from-sky-50 to-blue-50/50 p-5 rounded-lg border border-sky-200 shadow-xs">
          <div className="flex items-center gap-2 mb-2">
            <span className="p-1.5 bg-[#0284C7] text-white rounded">
              <Award className="w-4 h-4" />
            </span>
            <h3 className="font-bold text-slate-900 text-sm">Top 3 em Redes de Grande Escala</h3>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">
            Em redes de maior complexidade de gestão, Pinda consolida o <strong>3º lugar regional</strong> (atrás apenas da metrópole SJC e de Guará), demonstrando alta eficiência no atendimento de milhares de estudantes.
          </p>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-teal-50/50 p-5 rounded-lg border border-emerald-200 shadow-xs">
          <div className="flex items-center gap-2 mb-2">
            <span className="p-1.5 bg-emerald-600 text-white rounded">
              <TrendingUp className="w-4 h-4" />
            </span>
            <h3 className="font-bold text-slate-900 text-sm">Distanciamento Territorial</h3>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">
            Larga vantagem de <strong>+0,53 pontos</strong> em relação ao município vizinho limítrofe de <strong>Tremembé (6,10)</strong> e avanço consistente e contínuo no ciclo 2023-2025.
          </p>
        </div>
      </div>

      {/* Chart & Highlights Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Horizontal Bar Chart */}
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs lg:col-span-2">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-6 border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-serif italic text-slate-800 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#0284C7]" /> Ranking Regional IDEB 2025 – 36 Cidades da RMVale
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {filterMode === 'ALL'
                  ? 'Exibindo todos os 36 municípios mapeados da RMVale'
                  : filterMode === 'MEDIO_GRANDE'
                  ? 'Exibindo apenas municípios de Porte Médio e Grande'
                  : 'Exibindo municípios do Eixo Dutra / Região Central'}
              </p>
            </div>
            <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded font-mono font-bold">
              Média Geral: {regionalAverage.toFixed(2).replace('.', ',')}
            </span>
          </div>

          <div style={{ height: `${Math.max(480, filteredMunicipios.length * 28)}px` }} className="w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={chartData}
                margin={{ top: 10, right: 35, left: 140, bottom: 10 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.8} />
                <XAxis type="number" domain={[5.0, 7.8]} stroke="#64748b" fontSize={12} tickLine={false} />
                <YAxis
                  type="category"
                  dataKey="nome"
                  stroke="#1e293b"
                  fontSize={11}
                  fontWeight={600}
                  tickLine={false}
                  width={140}
                />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '6px', color: '#fff', fontSize: '12px' }}
                  formatter={(val: any) => [val.toFixed(2).replace('.', ','), 'IDEB 2025']}
                  labelFormatter={(label) => `Município: ${label}`}
                />
                <ReferenceLine
                  x={regionalAverage}
                  stroke="#64748b"
                  strokeDasharray="4 4"
                  label={{ value: `Média RMVale (${regionalAverage.toFixed(2).replace('.', ',')})`, fill: '#475569', fontSize: 11, position: 'top' }}
                />
                <Bar dataKey="i25" radius={[0, 4, 4, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-bar-${index}`}
                      fill={entry.isPinda ? '#f59e0b' : '#0284c7'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Executive Highlights Side Box */}
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-base font-serif italic text-slate-800 mb-4 border-b border-slate-100 pb-3 flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#0284C7]" />
              Confrontos Diretos Chave
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-amber-50/90 rounded border border-amber-200">
                <span className="text-amber-800 uppercase font-bold text-[10px] block mb-1">
                  Vs. Taubaté (+0,23 pts)
                </span>
                <p className="text-slate-700 leading-relaxed">
                  Pinda atinge <strong>6,63</strong> contra <strong>6,40</strong> de Taubaté, assegurando liderança técnica no Vale Central.
                </p>
              </div>

              <div className="p-3 bg-sky-50/90 rounded border border-sky-200">
                <span className="text-sky-800 uppercase font-bold text-[10px] block mb-1">
                  Vs. Jacareí (+0,13 pts)
                </span>
                <p className="text-slate-700 leading-relaxed">
                  Pinda (6,63) supera Jacareí (6,50) no comparativo direto de redes do Vale do Paraíba.
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded border border-slate-200">
                <span className="text-slate-800 uppercase font-bold text-[10px] block mb-1">
                  Vs. Caçapava (+0,53 pts)
                </span>
                <p className="text-slate-700 leading-relaxed">
                  Caçapava registrou <strong>6,10</strong>, ficando +0,53 pts atrás do resultado de Pindamonhangaba (6,63).
                </p>
              </div>

              <div className="p-3 bg-emerald-50 rounded border border-emerald-200">
                <span className="text-emerald-800 uppercase font-bold text-[10px] block mb-1">
                  Vs. Tremembé (+0,53 pts)
                </span>
                <p className="text-slate-700 leading-relaxed">
                  Vantagem expressiva de +0,53 pontos sobre o município vizinho de Tremembé (6,10).
                </p>
              </div>

              <div className="p-3 bg-purple-50 rounded border border-purple-200">
                <span className="text-purple-800 uppercase font-bold text-[10px] block mb-1">
                  Vs. Lorena e Cruzeiro (+0,73 pts)
                </span>
                <p className="text-slate-700 leading-relaxed">
                  Superação expressiva sobre Lorena (5,90) e Cruzeiro (5,90) no Eixo Dutra.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500 italic">
            * Média geral das 36 cidades da RMVale: {regionalAverage.toFixed(2).replace('.', ',')}. Pindamonhangaba se destaca com 6,63 ({pindaRank}º lugar geral).
          </div>
        </div>
      </div>

      {/* Full Comparative Table with Search */}
      <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-base font-serif italic text-slate-800 flex items-center gap-2">
              <Landmark className="w-5 h-5 text-[#0284C7]" />
              Tabela Comparativa Regional Completa (36 Cidades)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Resultados oficiais do IDEB 2023, IDEB 2025, variação no ciclo e margem de vantagem de Pindamonhangaba
            </p>
          </div>

          {/* Search Input */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                placeholder="Pesquisar município ou porte..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-hidden focus:border-[#0284C7]"
              />
            </div>
            <div className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded whitespace-nowrap">
              {filteredMunicipios.length} / 36 Cidades
            </div>
          </div>
        </div>

        {/* Compact Table */}
        <div className="w-full overflow-x-auto">
          <table className="w-full text-xs text-left text-slate-700 border-collapse">
            <thead className="text-[11px] text-slate-600 uppercase font-bold bg-slate-100 border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-3 text-center">Pos.</th>
                <th className="py-2.5 px-3">Município</th>
                <th className="py-2.5 px-3">Porte / Categoria</th>
                <th className="py-2.5 px-3 text-center">IDEB 2023</th>
                <th className="py-2.5 px-3 text-center">IDEB 2025</th>
                <th className="py-2.5 px-3 text-center">Variação</th>
                <th className="py-2.5 px-3 text-center">Vantagem de Pinda</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans">
              {filteredMunicipios.map((m) => {
                const globalRank = overallRankingMap.get(m.id) || 1;
                const delta = m.i25 - m.i23;
                const isPinda = !!m.isPinda;

                // Difference relative to Pinda
                const diffVsPinda = pindaData.i25 - m.i25;
                let advantageLabel = '0,0';
                let advantageClass = 'bg-slate-100 text-slate-700 border-slate-200';

                if (!isPinda) {
                  if (diffVsPinda > 0) {
                    advantageLabel = `+${diffVsPinda.toFixed(2).replace('.', ',')} pts`;
                    advantageClass = 'bg-emerald-100 text-emerald-800 border-emerald-200 font-bold';
                  } else if (diffVsPinda < 0) {
                    advantageLabel = `${diffVsPinda.toFixed(2).replace('.', ',')} pts`;
                    advantageClass = 'bg-purple-100 text-purple-800 border-purple-200';
                  } else {
                    advantageLabel = 'Igual (6,63)';
                    advantageClass = 'bg-sky-100 text-sky-800 border-sky-200';
                  }
                } else {
                  advantageLabel = 'NOSSO MUNICÍPIO';
                  advantageClass = 'bg-amber-500 text-slate-950 border-amber-600 font-extrabold';
                }

                return (
                  <tr
                    key={m.id}
                    className={`transition-colors ${
                      isPinda
                        ? 'bg-amber-100/90 font-bold border-l-4 border-l-amber-500 text-slate-950'
                        : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="py-2 px-3 text-center font-mono font-bold text-slate-800">
                      #{globalRank}
                    </td>
                    <td className="py-2 px-3">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-900 text-xs">{m.nome}</span>
                        {isPinda && (
                          <span className="bg-amber-500 text-slate-950 text-[9px] uppercase font-extrabold px-1.5 py-0.5 rounded shadow-2xs">
                            ALVO
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-2 px-3">
                      <span className={`inline-block font-semibold text-[10px] px-2 py-0.5 rounded border ${
                        m.isMedioGrande
                          ? 'bg-sky-50 text-[#0284C7] border-sky-200'
                          : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}>
                        {m.porteCategory}
                      </span>
                    </td>
                    <td className="py-2 px-3 text-center font-mono text-slate-600">
                      {m.i23.toFixed(2).replace('.', ',')}
                    </td>
                    <td className="py-2 px-3 text-center">
                      <span className={`text-xs font-mono font-extrabold ${isPinda ? 'text-amber-800' : 'text-[#0284C7]'}`}>
                        {m.i25.toFixed(2).replace('.', ',')}
                      </span>
                    </td>
                    <td className="py-2 px-3 text-center">
                      <span className={`inline-flex items-center gap-0.5 font-mono font-bold text-xs ${
                        delta > 0
                          ? 'text-emerald-700'
                          : delta < 0
                          ? 'text-rose-600'
                          : 'text-slate-600'
                      }`}>
                        {delta > 0 && <ArrowUpRight className="w-3.5 h-3.5" />}
                        {delta < 0 && <ArrowDownRight className="w-3.5 h-3.5" />}
                        {delta === 0 && <Minus className="w-3.5 h-3.5 text-slate-400" />}
                        {delta > 0 ? `+${delta.toFixed(2).replace('.', ',')}` : delta === 0 ? '0,00' : delta.toFixed(2).replace('.', ',')}
                      </span>
                    </td>
                    <td className="py-2 px-3 text-center">
                      <span className={`inline-block font-mono text-[10px] px-2 py-0.5 rounded border ${advantageClass}`}>
                        {advantageLabel}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* REPORT MODAL FOR PRESS & MEDIA */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white w-full max-w-4xl rounded-xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col my-auto">
            {/* Modal Header */}
            <div className="p-4 bg-slate-900 text-white flex justify-between items-center border-b border-slate-800 shrink-0">
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-amber-500 rounded text-slate-950 font-bold">
                  <FileText className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="font-bold text-sm text-white">Relatório Técnico & Guia de Imprensa – IDEB 2025</h3>
                  <p className="text-[11px] text-slate-400">Secretaria Municipal de Educação de Pindamonhangaba (36 Municípios)</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleDownloadPdf}
                  disabled={isGeneratingPdf}
                  className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-slate-950 font-bold text-xs rounded flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs disabled:opacity-50"
                  title="Baixar em formato PDF de alta qualidade"
                >
                  {isGeneratingPdf ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-slate-950" />
                      <span>Gerando PDF...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>Baixar PDF</span>
                    </>
                  )}
                </button>
                <button
                  onClick={handleDownloadHtml}
                  className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs rounded flex items-center gap-1 cursor-pointer transition-colors border border-slate-700"
                  title="Baixar em formato de documento HTML"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Documento HTML</span>
                </button>
                <button
                  onClick={() => window.print()}
                  className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs rounded flex items-center gap-1 cursor-pointer transition-colors border border-slate-700"
                  title="Abrir diálogo de impressão"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Imprimir</span>
                </button>
                <button
                  onClick={() => setShowReportModal(false)}
                  className="p-1.5 text-slate-400 hover:text-white rounded hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Toast Feedback Notification */}
            {downloadSuccessMessage && (
              <div className="bg-emerald-600 text-white text-xs font-bold px-4 py-2 flex items-center justify-between animate-fade-in">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{downloadSuccessMessage}</span>
                </div>
                <button onClick={() => setDownloadSuccessMessage('')} className="text-white hover:text-emerald-200 cursor-pointer">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Modal Body - Printable Document */}
            <div ref={reportRef} className="p-6 overflow-y-auto space-y-6 text-slate-800 text-xs leading-relaxed font-sans select-text bg-white">
              {/* 1. CABEÇALHO INSTITUCIONAL */}
              <div className="border-b-2 border-amber-500 pb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
                      DOCUMENTO TÉCNICO ESTRATÉGICO
                    </span>
                    <h1 className="text-xl font-bold text-slate-900 mt-2 font-serif">
                      Relatório de Desempenho e Benchmarking Regional Completo – IDEB 2025
                    </h1>
                    <p className="text-xs text-slate-600 mt-1 font-semibold">
                      36 Municípios da Região Metropolitana do Vale do Paraíba, Serra da Mantiqueira e Litoral Norte
                    </p>
                  </div>
                  <div className="text-right text-[11px] text-slate-500">
                    <p><strong>Destinatário:</strong> Secretária Municipal de Educação de Pindamonhangaba</p>
                    <p><strong>Assunto:</strong> Posicionamento Estratégico & Media Training</p>
                    <p><strong>Data:</strong> Agosto/2026 | Versão 2.0 (36 Cidades)</p>
                  </div>
                </div>
              </div>

              {/* 2. RESUMO EXECUTIVO (PITCH DE IMPRENSA & NARRATIVA CENTRAL - 5 PILARES) */}
              <div className="bg-amber-50/70 p-4 rounded-lg border border-amber-200 space-y-3">
                <h2 className="font-bold text-sm text-slate-900 flex items-center gap-1.5 uppercase font-serif">
                  <Trophy className="w-4 h-4 text-amber-600" /> RESUMO EXECUTIVO – NARRATIVA CENTRAL E 5 PILARES DE PROTAGONISMO
                </h2>
                <p className="text-slate-800 text-xs leading-relaxed">
                  Pindamonhangaba atingiu a marca de <strong>6,63 no IDEB 2025</strong>, consolidando sua hegemonia pedagógica e eficiência de gestão entre as 36 redes municipais da Região Metropolitana do Vale do Paraíba.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-1">
                  <div className="bg-white p-2.5 rounded border border-amber-200 shadow-2xs">
                    <strong className="text-amber-800 block text-[11px]">1. Acima da Média Regional (+0,29 pts)</strong>
                    <span className="text-[11px] text-slate-600">Pinda (6,63) vs. Média geral das 36 cidades da RMVale (6,34).</span>
                  </div>
                  <div className="bg-white p-2.5 rounded border border-amber-200 shadow-2xs">
                    <strong className="text-amber-800 block text-[11px]">2. Top 3 em Porte Médio / Grande</strong>
                    <span className="text-[11px] text-slate-600">Atrás apenas de SJC (6,9) e Guará (6,7) em redes de alta complexidade.</span>
                  </div>
                  <div className="bg-white p-2.5 rounded border border-amber-200 shadow-2xs">
                    <strong className="text-amber-800 block text-[11px]">3. Hegemonia no Eixo Dutra Central</strong>
                    <span className="text-[11px] text-slate-600">Liderança sobre Taubaté (6,4), Jacareí (6,5), Caçapava (6,1) e Lorena (5,9).</span>
                  </div>
                  <div className="bg-white p-2.5 rounded border border-amber-200 shadow-2xs">
                    <strong className="text-amber-800 block text-[11px]">4. Vantagem sobre Vizinho Direto (+0,53 pts)</strong>
                    <span className="text-[11px] text-slate-600">Larga vantagem de +0,53 pontos sobre Tremembé (6,10).</span>
                  </div>
                  <div className="bg-white p-2.5 rounded border border-amber-200 shadow-2xs md:col-span-2 lg:col-span-2">
                    <strong className="text-amber-800 block text-[11px]">5. Consistência e Equilíbrio na Rede (37 Escolas)</strong>
                    <span className="text-[11px] text-slate-600">100% de cobertura, 8 escolas com IDEB ≥ 7,0 (21,6% da rede) e teto de 8,00 na EM Dulce Pedrosa.</span>
                  </div>
                </div>
              </div>

              {/* ANEXO 1: INDICADORES DA REDE MUNICIPAL DE PINDAMONHANGABA */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center gap-2 border-b border-slate-200 pb-1">
                  <span className="p-1 bg-sky-600 text-white rounded text-[10px] font-bold">ANEXO 1</span>
                  <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 font-serif">
                    Indicadores de Desempenho da Rede Municipal de Pindamonhangaba
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-2 pt-1">
                  <div className="bg-white p-2.5 rounded-lg border border-slate-200 shadow-2xs">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Total de Unidades</span>
                    <div className="text-lg font-mono font-extrabold text-slate-900 mt-0.5">37 <span className="text-xs font-normal text-slate-500">Escolas</span></div>
                    <span className="text-[10px] font-semibold text-sky-700 flex items-center gap-1 mt-1">
                      <CheckCircle2 className="w-3 h-3 text-sky-600" /> 100% Cobertura na Rede
                    </span>
                  </div>

                  <div className="bg-white p-2.5 rounded-lg border border-slate-200 shadow-2xs">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Média IDEB 2025 (Rede)</span>
                    <div className="text-lg font-mono font-extrabold text-sky-700 mt-0.5">6,58</div>
                    <span className="text-[10px] font-semibold text-emerald-700 flex items-center gap-1 mt-1">
                      <ArrowUpRight className="w-3 h-3" /> +0,13 vs. 2023 (6,45)
                    </span>
                  </div>

                  <div className="bg-white p-2.5 rounded-lg border border-slate-200 shadow-2xs">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Índice Municipal Agregado</span>
                    <div className="text-lg font-mono font-extrabold text-emerald-700 mt-0.5">6,63</div>
                    <span className="text-[10px] font-semibold text-slate-500 block mt-1">
                      Ponderado pelo fluxo total
                    </span>
                  </div>

                  <div className="bg-white p-2.5 rounded-lg border border-slate-200 shadow-2xs">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Teto de Performance</span>
                    <div className="text-lg font-mono font-extrabold text-amber-600 mt-0.5">8,00</div>
                    <span className="text-[10px] font-semibold text-amber-800 block mt-1">
                      EM Dulce Pedrosa
                    </span>
                  </div>

                  <div className="bg-white p-2.5 rounded-lg border border-slate-200 shadow-2xs">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Excelência (IDEB ≥ 7,0)</span>
                    <div className="text-lg font-mono font-extrabold text-purple-700 mt-0.5">8 <span className="text-xs font-normal text-slate-500">Escolas</span></div>
                    <span className="text-[10px] font-semibold text-purple-800 block mt-1">
                      21,6% da rede municipal
                    </span>
                  </div>
                </div>
              </div>

              {/* ANEXO 2: BENCHMARKING REGIONAL (KPIS DE PROTAGONISMO) */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center gap-2 border-b border-slate-200 pb-1">
                  <span className="p-1 bg-amber-500 text-slate-950 rounded text-[10px] font-bold">ANEXO 2</span>
                  <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 font-serif">
                    Indicadores Chave de Benchmarking Regional (36 Cidades)
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-1">
                  <div className="bg-white p-2.5 rounded-lg border border-amber-300 ring-1 ring-amber-400/30 shadow-2xs relative">
                    <span className="absolute top-0 right-0 bg-amber-500 text-slate-950 text-[8px] font-bold px-1.5 py-0.5 rounded-bl uppercase">
                      NOSSO MUNICÍPIO
                    </span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Posição no Ranking Geral</span>
                    <div className="text-lg font-mono font-extrabold text-amber-600 mt-0.5">{pindaRank}º Lugar Geral</div>
                    <span className="text-[10px] font-semibold text-slate-600 flex items-center gap-1 mt-1">
                      <Trophy className="w-3 h-3 text-amber-500" /> Entre todas as 36 cidades
                    </span>
                  </div>

                  <div className="bg-white p-2.5 rounded-lg border border-slate-200 shadow-2xs">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Porte Médio / Grande</span>
                    <div className="text-lg font-mono font-extrabold text-sky-700 mt-0.5">3ª Colocada</div>
                    <span className="text-[10px] font-semibold text-slate-600 flex items-center gap-1 mt-1">
                      <Award className="w-3 h-3 text-sky-600" /> Atrás de SJC (6,9) e Guará (6,7)
                    </span>
                  </div>

                  <div className="bg-white p-2.5 rounded-lg border border-slate-200 shadow-2xs">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Acima da Média Regional</span>
                    <div className="text-lg font-mono font-extrabold text-emerald-600 mt-0.5">6,63 vs 6,34</div>
                    <span className="text-[10px] font-semibold text-emerald-700 flex items-center gap-1 mt-1">
                      <ArrowUpRight className="w-3 h-3" /> +0,29 pts acima das 36 cidades
                    </span>
                  </div>

                  <div className="bg-white p-2.5 rounded-lg border border-slate-200 shadow-2xs">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Vantagem sobre Vizinho Direto</span>
                    <div className="text-lg font-mono font-extrabold text-sky-800 mt-0.5">+0,53 pts</div>
                    <span className="text-[10px] font-semibold text-slate-600 flex items-center gap-1 mt-1">
                      <ShieldCheck className="w-3 h-3 text-sky-600" /> Pinda (6,63) vs. Tremembé (6,10)
                    </span>
                  </div>
                </div>
              </div>

              {/* 4. REPRESENTAÇÃO VISUAL / GRÁFICO COMPARATIVO EM BARRAS */}
              <div className="space-y-2 pt-2">
                <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 font-serif">
                  Gráfico do Ranking Regional – Destaque de Pindamonhangaba frente a Cidades Chave
                </h3>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
                  {[
                    { nome: 'Lagoinha', score: 7.4, isPinda: false, label: '7,40 (Pequeno)' },
                    { nome: 'Piquete', score: 7.0, isPinda: false, label: '7,00 (Pequeno)' },
                    { nome: 'São José dos Campos', score: 6.9, isPinda: false, label: '6,90 (Grande)' },
                    { nome: 'Guaratinguetá', score: 6.7, isPinda: false, label: '6,70 (Médio)' },
                    { nome: 'Pindamonhangaba (Nosso Município)', score: 6.63, isPinda: true, label: '6,63 (7º Lugar - Médio-Grande)' },
                    { nome: 'Jacareí', score: 6.5, isPinda: false, label: '6,50 (Médio-Grande)' },
                    { nome: 'Taubaté', score: 6.4, isPinda: false, label: '6,40 (Médio-Grande)' },
                    { nome: 'Caçapava', score: 6.1, isPinda: false, label: '6,10 (Médio)' },
                    { nome: 'Tremembé (Vizinho Direto)', score: 6.1, isPinda: false, label: '6,10 (Pequeno)' },
                    { nome: 'Lorena', score: 5.9, isPinda: false, label: '5,90 (Médio-Pequeno)' },
                    { nome: 'Cruzeiro', score: 5.9, isPinda: false, label: '5,90 (Médio-Pequeno)' }
                  ].map((item, i) => {
                    const widthPct = Math.max(20, ((item.score - 5.0) / 2.6) * 100);
                    return (
                      <div key={`graph-${i}`} className="flex items-center gap-2 text-[11px]">
                        <span className="w-44 truncate font-semibold text-slate-800 text-[10px] text-right">
                          {item.nome}
                        </span>
                        <div className="flex-1 bg-slate-200 rounded-r h-4 relative overflow-hidden flex items-center">
                          <div
                            style={{ width: `${widthPct}%` }}
                            className={`h-full rounded-r transition-all ${
                              item.isPinda ? 'bg-amber-500 font-extrabold' : 'bg-sky-600'
                            }`}
                          />
                          <span className={`absolute left-2 text-[9px] font-bold ${item.isPinda ? 'text-slate-950 font-extrabold' : 'text-slate-700'}`}>
                            {item.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                  <p className="text-[10px] text-slate-500 italic text-right mt-1">
                    * Linha de Média das 36 Cidades da RMVale: 6,34 | Pindamonhangaba: 6,63
                  </p>
                </div>
              </div>

              {/* 3. TABELA DE BENCHMARKING REGIONAL COMPLETA (36 CIDADES) - LAYOUT COMPACTO E RESPONSIVO */}
              <div className="space-y-2">
                <div className="flex justify-between items-center border-b border-slate-200 pb-1">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 font-serif">
                    Tabela de Benchmarking Regional Completa (36 Cidades da RMVale)
                  </h3>
                  <span className="text-[10px] text-slate-500 font-mono font-bold">Ajuste Compacto para Impressão</span>
                </div>

                <div className="w-full">
                  <table className="w-full text-left border-collapse border border-slate-300 text-[10px]">
                    <thead>
                      <tr className="bg-slate-200 text-slate-800 font-bold border-b border-slate-300 uppercase text-[9px]">
                        <th className="p-1.5 text-center w-8">Pos.</th>
                        <th className="p-1.5">Município</th>
                        <th className="p-1.5">Porte</th>
                        <th className="p-1.5 text-center">IDEB 23</th>
                        <th className="p-1.5 text-center">IDEB 25</th>
                        <th className="p-1.5 text-center">Var.</th>
                        <th className="p-1.5 text-center">Vantagem vs Pinda</th>
                      </tr>
                    </thead>
                    <tbody>
                      {MUNICIPIOS_BENCHMARKING.sort((a,b) => b.i25 - a.i25).map((m, idx) => {
                        const isPinda = !!m.isPinda;
                        const delta = m.i25 - m.i23;
                        const advantage = pindaData.i25 - m.i25;
                        return (
                          <tr key={`rep-full-${m.id}`} className={isPinda ? 'bg-amber-100 font-bold border-y-2 border-amber-400 text-slate-950' : idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}>
                            <td className="p-1 text-center font-mono font-bold">#{idx + 1}</td>
                            <td className="p-1 font-semibold">{m.nome} {isPinda ? '(NOSSO MUNICÍPIO)' : ''}</td>
                            <td className="p-1 text-slate-600">{m.porteCategory}</td>
                            <td className="p-1 text-center font-mono">{m.i23.toFixed(2).replace('.', ',')}</td>
                            <td className="p-1 text-center font-mono font-bold text-slate-900">{m.i25.toFixed(2).replace('.', ',')}</td>
                            <td className="p-1 text-center font-mono">{delta > 0 ? `+${delta.toFixed(2).replace('.', ',')}` : delta.toFixed(2).replace('.', ',')}</td>
                            <td className="p-1 text-center font-mono">{isPinda ? 'NOSSO MUNICÍPIO' : advantage > 0 ? `+${advantage.toFixed(2).replace('.', ',')} pts` : advantage === 0 ? 'Igual' : `${advantage.toFixed(2).replace('.', ',')} pts`}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 5. GUIA DE IMPRENSA & MEDIA TRAINING (Q&A PONTUAL E SOUNDBITES) */}
              <div className="space-y-3 pt-2">
                <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 font-serif">
                  Guia de Imprensa & Media Training (Perguntas, Respostas Táticas e Soundbites)
                </h3>

                <div className="p-3 bg-slate-50 rounded border border-slate-200 space-y-1 text-[11px]">
                  <strong className="text-slate-900 block font-bold">Q1: Como responder quando a imprensa citar municípios pequenos do topo (ex: Lagoinha 7,4, Piquete 7,0, São Bento 6,9)?</strong>
                  <p className="text-slate-700">
                    <em>Resposta tática:</em> "Mapeamos com respeito todas as redes, mas há uma diferença crucial de escala: municípios pequenos gerenciam pouquíssimas turmas e poucas centenas de estudantes. Pindamonhangaba administra uma rede viva e robusta de 37 escolas com milhares de alunos. Manter nota 6,63 com equidade em uma rede de grande escala é uma conquista de alta complexidade e eficiência da gestão pública."
                  </p>
                </div>

                <div className="p-3 bg-slate-50 rounded border border-slate-200 space-y-1 text-[11px]">
                  <strong className="text-slate-900 block font-bold">Q2: Como abordar o resultado das maiores redes municipais (SJC 6,9 e Guará 6,7)?</strong>
                  <p className="text-slate-700">
                    <em>Resposta tática:</em> "São José dos Campos é uma metrópole com orçamento significativamente maior. Pindamonhangaba assegura o 3º lugar regional de grande porte, à frente de Jacareí (6,5) e Taubaté (6,4), apresentando uma das melhores razões de rendimento pedagógico por investimento do estado."
                  </p>
                </div>

                <div className="p-3 bg-slate-50 rounded border border-slate-200 space-y-1 text-[11px]">
                  <strong className="text-slate-900 block font-bold">Q3: Qual o principal destaque da comparação com os vizinhos diretos (Tremembé, Taubaté e Caçapava)?</strong>
                  <p className="text-slate-700">
                    <em>Resposta tática:</em> "Pindamonhangaba lidera soberana o Vale Central. Estamos +0,23 pontos à frente de Taubaté (6,40) e mantemos uma margem muito expressiva de +0,53 pontos em relação ao nosso vizinho limítrofe Tremembé (6,10) e a Caçapava (6,10)."
                  </p>
                </div>

                <div className="p-3.5 bg-slate-900 text-white rounded-lg space-y-1.5 shadow-sm">
                  <strong className="text-amber-400 text-[11px] uppercase tracking-wider block font-bold">
                    Soundbites Prontos para TV, Rádio, Reels e Matérias de Imprensa:
                  </strong>
                  <ul className="list-disc pl-4 space-y-1 text-slate-300 text-[11px]">
                    <li>"Pindamonhangaba é a 3ª maior força educacional de grande escala da RMVale, à frente de Taubaté e Jacareí."</li>
                    <li>"Com IDEB 6,63, Pinda supera a média de todas as 36 cidades da região e prova a força da nossa educação pública."</li>
                    <li>"Nossa educação está +0,53 pontos à frente do município vizinho e lidera todo o Vale Central da Dutra."</li>
                  </ul>
                </div>
              </div>

              {/* DIRETRIZES E CONFIRMAÇÃO DE CONVERSÃO / DOWNLOAD EM PDF */}
              <div className="p-4 bg-amber-50 rounded-lg border-2 border-amber-300 flex flex-col sm:flex-row justify-between items-center gap-3 mt-4">
                <div>
                  <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                    <Download className="w-4 h-4 text-amber-700" />
                    Confirmação de Exportação do Relatório Oficial em PDF
                  </h4>
                  <p className="text-[11px] text-slate-700 mt-0.5">
                    Deseja confirmar a conversão e geração deste documento institucional em formato PDF de alta resolução para download imediato?
                  </p>
                </div>
                <button
                  onClick={handleDownloadPdf}
                  disabled={isGeneratingPdf}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-slate-950 font-bold text-xs rounded flex items-center gap-2 cursor-pointer transition-colors shadow-sm whitespace-nowrap disabled:opacity-50"
                >
                  {isGeneratingPdf ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                      <span>Gerando PDF...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>Confirmar e Baixar PDF</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper icon component for Globe
function Globe(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}
