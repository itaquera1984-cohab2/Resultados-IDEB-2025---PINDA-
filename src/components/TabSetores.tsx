import React, { useState, useMemo } from 'react';
import { ESCOLAS_DATA, SETORES_DATA, METRICS_SUMMARY } from '../data/escolasData';
import { SetorName, Escola } from '../types';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine, Cell
} from 'recharts';
import {
  FolderTree, School, Award, TrendingUp, ArrowUpRight, ArrowDownRight,
  CheckCircle2, AlertTriangle, Layers, Filter, Search, ChevronRight
} from 'lucide-react';

interface TabSetoresProps {
  onSelectSchool: (school: Escola) => void;
}

export const TabSetores: React.FC<TabSetoresProps> = ({ onSelectSchool }) => {
  const [selectedSetor, setSelectedSetor] = useState<SetorName | 'TODOS'>('TODOS');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'i25' | 'desvioSetor' | 'nome'>('i25');

  // Filter schools based on selected setor and search term
  const filteredEscolas = useMemo(() => {
    return ESCOLAS_DATA.filter(escola => {
      const matchSetor = selectedSetor === 'TODOS' || escola.setor === selectedSetor;
      const matchSearch = escola.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          escola.bairro?.toLowerCase().includes(searchTerm.toLowerCase());
      return matchSetor && matchSearch;
    }).sort((a, b) => {
      if (sortBy === 'nome') return a.nome.localeCompare(b.nome);
      if (sortBy === 'i25') return (b.i25 ?? 0) - (a.i25 ?? 0);
      
      // Sort by deviation vs Setor
      const setorA = SETORES_DATA.find(s => s.id === a.setor)?.mediaSetor2025 ?? 6.58;
      const setorB = SETORES_DATA.find(s => s.id === b.setor)?.mediaSetor2025 ?? 6.58;
      const desvioA = (a.i25 ?? 0) - setorA;
      const desvioB = (b.i25 ?? 0) - setorB;
      return desvioB - desvioA;
    });
  }, [selectedSetor, searchTerm, sortBy]);

  // Chart data for comparing all 6 sectors
  const sectorChartData = SETORES_DATA.map(s => ({
    name: s.nome,
    media: s.mediaSetor2025,
    delta: s.deltaVsRede,
    escolasCount: s.totalEscolas,
    color: s.deltaVsRede >= 0 ? '#0284c7' : '#f59e0b'
  }));

  // Selected Sector Object
  const currentSetorObj = useMemo(() => {
    if (selectedSetor === 'TODOS') return null;
    return SETORES_DATA.find(s => s.id === selectedSetor) || null;
  }, [selectedSetor]);

  return (
    <div className="space-y-6">
      {/* Tab Header Banner */}
      <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-sky-100 text-[#0284C7] p-1.5 rounded font-mono font-bold text-xs flex items-center gap-1">
              <FolderTree className="w-4 h-4" /> 6 SETORES PEDAGÓGICOS
            </span>
            <span className="text-xs text-slate-500 font-semibold">• 37 Unidades Escolares</span>
          </div>
          <h2 className="text-xl font-serif italic text-slate-900 mt-1">Análise Territorial por Setores da Rede Municipal</h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Diagnóstico comparativo entre o desempenho individual da escola, a média do seu setor e o índice global da rede (6,58).
          </p>
        </div>

        {/* Sector Tabs Bar */}
        <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-1.5 rounded border border-slate-200 w-full md:w-auto">
          <button
            onClick={() => setSelectedSetor('TODOS')}
            className={`px-3 py-1.5 rounded text-xs font-bold transition-all cursor-pointer ${
              selectedSetor === 'TODOS'
                ? 'bg-[#0284C7] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            Todos os Setores (37)
          </button>
          {SETORES_DATA.map(s => (
            <button
              key={s.id}
              onClick={() => setSelectedSetor(s.id)}
              className={`px-3 py-1.5 rounded text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                selectedSetor === s.id
                  ? 'bg-[#0284C7] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span>{s.nome}</span>
              <span className={`text-[10px] px-1 rounded ${
                selectedSetor === s.id ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
              }`}>
                {s.totalEscolas}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 6 Sectors Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        {SETORES_DATA.map(s => {
          const isSelected = selectedSetor === s.id;
          const isAboveRede = s.deltaVsRede >= 0;

          return (
            <div
              key={s.id}
              onClick={() => setSelectedSetor(isSelected ? 'TODOS' : s.id)}
              className={`p-4 rounded-lg border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-sky-50/90 border-[#0284C7] ring-2 ring-[#0284C7]/30 shadow-md'
                  : 'bg-white border-slate-200 hover:border-sky-300 hover:shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1">
                    <FolderTree className="w-3.5 h-3.5 text-[#0284C7]" /> {s.nome}
                  </span>
                  <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono font-bold">
                    {s.totalEscolas} esc.
                  </span>
                </div>

                <div className="flex items-baseline justify-between mt-2">
                  <div className="text-2xl font-mono font-extrabold text-[#0284C7]">
                    {s.mediaSetor2025.toFixed(2).replace('.', ',')}
                  </div>
                  <div className={`text-[10px] font-bold flex items-center gap-0.5 ${
                    isAboveRede ? 'text-emerald-700' : 'text-amber-700'
                  }`}>
                    {isAboveRede ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {s.deltaVsRede >= 0 ? `+${s.deltaVsRede.toFixed(2).replace('.', ',')}` : s.deltaVsRede.toFixed(2).replace('.', ',')} vs Rede
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-100 text-[10px] space-y-1 text-slate-500">
                <div className="flex justify-between items-center">
                  <span>Excelência (≥7,0):</span>
                  <span className="font-mono font-bold text-purple-700">{s.escolasAcimaSete} esc.</span>
                </div>
                <div className="flex justify-between items-center truncate">
                  <span>Teto:</span>
                  <span className="font-mono font-bold text-slate-700 truncate" title={s.maiorNotaEscola}>
                    {s.maiorNota.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Sector Comparison Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sector Comparison Bar Chart */}
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs lg:col-span-2">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-6 border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-serif italic text-slate-700 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#0284C7]" /> Média IDEB 2025 por Setor vs. Média da Rede (6,58)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Comparação territorial das médias municipais entre os 6 setores delimitados
              </p>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sectorChartData} margin={{ top: 20, right: 20, left: 0, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.8} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} />
                <YAxis domain={[5.5, 7.5]} stroke="#64748b" fontSize={12} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '6px', color: '#fff', fontSize: '12px' }}
                  formatter={(val: any) => [val.toFixed(2).replace('.', ','), 'Média do Setor']}
                />
                <ReferenceLine y={METRICS_SUMMARY.mediaRede2025} stroke="#0284c7" strokeDasharray="4 4" label={{ value: 'Média Rede (6,58)', fill: '#0284c7', fontSize: 11, position: 'top' }} />
                <ReferenceLine y={7.0} stroke="#10b981" strokeDasharray="3 3" label={{ value: 'Meta Excelência (7,00)', fill: '#10b981', fontSize: 11, position: 'top' }} />
                <Bar dataKey="media" radius={[4, 4, 0, 0]}>
                  {sectorChartData.map((entry, index) => (
                    <Cell
                      key={`cell-setor-${index}`}
                      fill={entry.name === selectedSetor ? '#0369a1' : entry.color}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Selected Sector Strategic Card */}
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-base font-serif italic text-slate-700 mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
              <Layers className="w-5 h-5 text-[#0284C7]" />
              {currentSetorObj ? `Resumo do ${currentSetorObj.nome}` : 'Panorama Geral dos Setores'}
            </h3>

            {currentSetorObj ? (
              <div className="space-y-4 text-xs">
                <div className="p-4 bg-sky-50 rounded border border-sky-200">
                  <span className="text-slate-500 uppercase font-bold text-[10px] block">Média do {currentSetorObj.nome}</span>
                  <div className="text-3xl font-mono font-extrabold text-[#0284C7] mt-1">
                    {currentSetorObj.mediaSetor2025.toFixed(2).replace('.', ',')}
                  </div>
                  <div className={`text-xs font-bold mt-1 flex items-center gap-1 ${
                    currentSetorObj.deltaVsRede >= 0 ? 'text-emerald-700' : 'text-amber-700'
                  }`}>
                    {currentSetorObj.deltaVsRede >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                    {currentSetorObj.deltaVsRede >= 0 ? `+${currentSetorObj.deltaVsRede.toFixed(2).replace('.', ',')}` : currentSetorObj.deltaVsRede.toFixed(2).replace('.', ',')} em relação à média da rede (6,58)
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="p-3 bg-slate-50 rounded border border-slate-200 flex justify-between items-center">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-bold block">Maior Nota do Setor</span>
                      <span className="font-bold text-slate-800 text-xs truncate max-w-[170px] block" title={currentSetorObj.maiorNotaEscola}>
                        {currentSetorObj.maiorNotaEscola}
                      </span>
                    </div>
                    <span className="text-lg font-mono font-extrabold text-emerald-700">
                      {currentSetorObj.maiorNota.toFixed(2).replace('.', ',')}
                    </span>
                  </div>

                  <div className="p-3 bg-slate-50 rounded border border-slate-200 flex justify-between items-center">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-bold block">Menor Nota do Setor</span>
                      <span className="font-bold text-slate-800 text-xs truncate max-w-[170px] block" title={currentSetorObj.menorNotaEscola}>
                        {currentSetorObj.menorNotaEscola}
                      </span>
                    </div>
                    <span className="text-lg font-mono font-extrabold text-slate-700">
                      {currentSetorObj.menorNota.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                </div>

                <div className="p-3 bg-purple-50 rounded border border-purple-200 text-purple-900 flex justify-between items-center">
                  <span className="font-bold">Unidades com IDEB ≥ 7,0:</span>
                  <span className="text-lg font-mono font-extrabold text-purple-700">
                    {currentSetorObj.escolasAcimaSete} de {currentSetorObj.totalEscolas}
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-3.5 text-xs text-slate-600">
                <div className="p-3.5 bg-slate-50 rounded border border-slate-200">
                  <span className="font-bold text-[#0284C7] uppercase text-[10px] block mb-1">Setor 1 (Líder em Desempenho)</span>
                  <p className="leading-relaxed">
                    Alcançou média de <strong>6,96</strong>, impulsionado pela E.M. Dulce Pedrosa (8,00) e E.M. Franco Montoro (7,50).
                  </p>
                </div>

                <div className="p-3.5 bg-slate-50 rounded border border-slate-200">
                  <span className="font-bold text-emerald-700 uppercase text-[10px] block mb-1">Setores 4 e 10 (Acima da Média)</span>
                  <p className="leading-relaxed">
                    O Setor 10 (6,61) e o Setor 4 (6,60) mantiveram-se consistentemente acima do indicador de referência municipal.
                  </p>
                </div>

                <div className="p-3.5 bg-amber-50 rounded border border-amber-200">
                  <span className="font-bold text-amber-800 uppercase text-[10px] block mb-1">Setores 5, 9 e 7 (Prioridade de Acompanhamento)</span>
                  <p className="leading-relaxed">
                    Setor 5 (6,47), Setor 9 (6,43) e Setor 7 (6,12) concentram demandas pedagógicas para intervenção no próximo ciclo.
                  </p>
                </div>
              </div>
            )}
          </div>

          {selectedSetor !== 'TODOS' && (
            <button
              onClick={() => setSelectedSetor('TODOS')}
              className="mt-4 w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded transition-colors cursor-pointer"
            >
              Ver Todos os Setores
            </button>
          )}
        </div>
      </div>

      {/* Detailed Units Comparison Table vs Setor & Network */}
      <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-base font-serif italic text-slate-700 flex items-center gap-2">
              <School className="w-5 h-5 text-[#0284C7]" />
              Detalhamento por Escola: Unidade vs. Média do Setor vs. Média da Rede
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Análise cruzada de cada uma das {filteredEscolas.length} unidades listadas
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar escola ou bairro..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded text-slate-800 focus:outline-none focus:border-[#0284C7] w-full sm:w-64"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded px-2 py-1.5 text-xs">
              <Filter className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-slate-500 text-[11px] font-bold">Ordenar:</span>
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="bg-transparent text-slate-800 font-semibold focus:outline-none cursor-pointer"
              >
                <option value="i25">Maior Nota IDEB 2025</option>
                <option value="desvioSetor">Desvio vs. Média do Setor</option>
                <option value="nome">Nome da Escola</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table view */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-slate-700">
            <thead className="text-[11px] text-slate-500 uppercase font-bold bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Unidade Escolar</th>
                <th className="py-3 px-4">Setor</th>
                <th className="py-3 px-4 text-center">IDEB 2025</th>
                <th className="py-3 px-4 text-center">Média do Setor</th>
                <th className="py-3 px-4 text-center">vs. Média do Setor</th>
                <th className="py-3 px-4 text-center">vs. Média da Rede (6,58)</th>
                <th className="py-3 px-4 text-center">Diagnóstico Pedagógico</th>
                <th className="py-3 px-4 text-center">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans">
              {filteredEscolas.map((escola) => {
                const score2025 = escola.i25 ?? 0;
                const setorObj = SETORES_DATA.find(s => s.id === escola.setor);
                const mediaSetor = setorObj?.mediaSetor2025 ?? 6.58;
                const desvioSetor = score2025 - mediaSetor;
                const desvioRede = score2025 - METRICS_SUMMARY.mediaRede2025;

                const isExcelencia = score2025 >= 7.0;
                const isAboveSetor = desvioSetor >= 0;
                const isAboveRede = desvioRede >= 0;

                return (
                  <tr key={escola.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900 text-xs">{escola.nome}</div>
                      <div className="text-[10px] text-slate-500">Bairro: {escola.bairro || 'Zona Municipal'}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-block bg-sky-100 text-[#0284C7] font-mono font-bold text-[11px] px-2 py-0.5 rounded border border-sky-200">
                        {escola.setor}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="text-sm font-mono font-extrabold text-[#0284C7]">
                        {score2025.toFixed(2).replace('.', ',')}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center font-mono font-semibold text-slate-600">
                      {mediaSetor.toFixed(2).replace('.', ',')}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-flex items-center gap-0.5 font-mono font-bold text-xs ${
                        isAboveSetor ? 'text-emerald-700' : 'text-rose-600'
                      }`}>
                        {isAboveSetor ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                        {isAboveSetor ? `+${desvioSetor.toFixed(2).replace('.', ',')}` : desvioSetor.toFixed(2).replace('.', ',')}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-flex items-center gap-0.5 font-mono font-bold text-xs ${
                        isAboveRede ? 'text-emerald-700' : 'text-amber-700'
                      }`}>
                        {isAboveRede ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                        {isAboveRede ? `+${desvioRede.toFixed(2).replace('.', ',')}` : desvioRede.toFixed(2).replace('.', ',')}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      {isExcelencia ? (
                        <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-200 uppercase inline-flex items-center gap-1">
                          <Award className="w-3 h-3 text-emerald-700" /> Excelência
                        </span>
                      ) : isAboveSetor ? (
                        <span className="bg-sky-100 text-sky-800 text-[10px] font-bold px-2 py-0.5 rounded border border-sky-200 uppercase inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-sky-700" /> Acima do Setor
                        </span>
                      ) : (
                        <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-200 uppercase inline-flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3 text-amber-700" /> Atenção no Setor
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => onSelectSchool(escola)}
                        className="p-1.5 bg-slate-100 hover:bg-[#0284C7] hover:text-white text-slate-600 rounded transition-all cursor-pointer inline-flex items-center gap-1 text-[11px] font-bold"
                        title="Ver ficha completa da unidade"
                      >
                        Ficha <ChevronRight className="w-3 h-3" />
                      </button>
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
