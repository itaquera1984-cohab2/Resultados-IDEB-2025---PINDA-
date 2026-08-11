import React, { useState } from 'react';
import { ESCOLAS_DATA } from '../data/escolasData';
import { Escola } from '../types';
import { Search, Filter, Download, ArrowUpDown, School, Eye, CheckCircle2, AlertTriangle, Award } from 'lucide-react';

interface TabUnidadesProps {
  onOpenDetail: (school: Escola) => void;
  onExportCsv: () => void;
}

type SortField = 'id' | 'nome' | 'setor' | 'i19' | 'i21' | 'i23' | 'i25';

export const TabUnidades: React.FC<TabUnidadesProps> = ({ onOpenDetail, onExportCsv }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [setorFilter, setSetorFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'above' | 'below' | 'excelencia'>('all');
  const [sortField, setSortField] = useState<SortField>('id');
  const [sortAsc, setSortAsc] = useState(true);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const filteredEscolas = ESCOLAS_DATA.filter(e => {
    // Search filter
    const matchesSearch =
      e.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (e.bairro && e.bairro.toLowerCase().includes(searchTerm.toLowerCase())) ||
      e.id.toString() === searchTerm;

    // Setor filter
    const matchesSetor =
      setorFilter === 'all' ||
      e.setor === setorFilter;

    // Status filter
    const score = e.i25 ?? 0;
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'above' && score >= 6.58) ||
      (statusFilter === 'below' && score < 6.58) ||
      (statusFilter === 'excelencia' && score >= 7.0);

    return matchesSearch && matchesSetor && matchesStatus;
  }).sort((a, b) => {
    let valA: any = a[sortField];
    let valB: any = b[sortField];

    if (valA === null || valA === undefined) valA = sortAsc ? 999 : -999;
    if (valB === null || valB === undefined) valB = sortAsc ? 999 : -999;

    if (typeof valA === 'string') {
      return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
    }
    return sortAsc ? valA - valB : valB - valA;
  });

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-xs">
        {/* Header and Controls */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-serif italic text-slate-700 flex items-center gap-2">
              <School className="w-5 h-5 text-[#0284C7]" /> Matriz Completa de Desempenho (37 Unidades Escolares)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Visualização analítica consolidada com notas históricas do IDEB, setor e indicador vs. Média da Rede (6,58)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <button
              onClick={onExportCsv}
              className="flex items-center gap-2 bg-[#0284C7] hover:bg-[#0369a1] text-white text-xs font-bold px-3.5 py-2 rounded transition-colors shadow-xs cursor-pointer"
            >
              <Download className="w-4 h-4 text-white" />
              <span>Exportar CSV</span>
            </button>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {/* Search Field */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por nome ou bairro..."
              className="w-full bg-slate-50 text-xs text-slate-900 border border-slate-300 rounded pl-9 pr-3 py-2.5 focus:outline-none focus:border-[#0284C7] transition-colors"
            />
          </div>

          {/* Setor Filter */}
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-300 rounded px-3 py-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span className="text-xs font-bold text-slate-500 shrink-0 uppercase">Setor:</span>
            <select
              value={setorFilter}
              onChange={(e: any) => setSetorFilter(e.target.value)}
              className="bg-transparent text-xs text-slate-900 font-semibold focus:outline-none w-full cursor-pointer"
            >
              <option value="all">Todos os Setores (6 Setores)</option>
              <option value="Setor 1">Setor 1 (7 escolas)</option>
              <option value="Setor 4">Setor 4 (5 escolas)</option>
              <option value="Setor 5">Setor 5 (6 escolas)</option>
              <option value="Setor 7">Setor 7 (6 escolas)</option>
              <option value="Setor 9">Setor 9 (6 escolas)</option>
              <option value="Setor 10">Setor 10 (7 escolas)</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-300 rounded px-3 py-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span className="text-xs font-bold text-slate-500 shrink-0 uppercase">Status:</span>
            <select
              value={statusFilter}
              onChange={(e: any) => setStatusFilter(e.target.value)}
              className="bg-transparent text-xs text-slate-900 font-semibold focus:outline-none w-full cursor-pointer"
            >
              <option value="all">Todas as Unidades</option>
              <option value="above">Acima da Média (≥ 6,58)</option>
              <option value="below">Abaixo da Média (&lt; 6,58)</option>
              <option value="excelencia">Excelência (≥ 7,00)</option>
            </select>
          </div>

          {/* Records Counter */}
          <div className="flex items-center justify-between bg-slate-100 border border-slate-200 rounded px-3 py-2 text-xs text-slate-700">
            <span>Exibindo: <strong className="text-[#0284C7] font-mono font-bold">{filteredEscolas.length}</strong> de 37</span>
            {filteredEscolas.length < 37 && (
              <button
                onClick={() => { setSearchTerm(''); setSetorFilter('all'); setStatusFilter('all'); }}
                className="text-[#0284C7] hover:underline text-[11px] font-bold cursor-pointer"
              >
                Limpar filtros
              </button>
            )}
          </div>
        </div>

        {/* Schools Data Table */}
        <div className="overflow-x-auto rounded border border-slate-200">
          <table className="w-full text-xs text-left text-slate-700">
            <thead className="text-[11px] text-slate-500 uppercase font-bold bg-[#F8FAFC] border-b border-[#E2E8F0]">
              <tr>
                <th
                  onClick={() => handleSort('id')}
                  className="py-3 px-4 cursor-pointer hover:text-slate-900 transition-colors"
                >
                  <div className="flex items-center gap-1"># <ArrowUpDown className="w-3 h-3 text-[#0284C7]" /></div>
                </th>
                <th
                  onClick={() => handleSort('nome')}
                  className="py-3 px-4 cursor-pointer hover:text-slate-900 transition-colors"
                >
                  <div className="flex items-center gap-1">Nome da Escola <ArrowUpDown className="w-3 h-3 text-[#0284C7]" /></div>
                </th>
                <th
                  onClick={() => handleSort('setor')}
                  className="py-3 px-4 text-center cursor-pointer hover:text-slate-900 transition-colors"
                >
                  <div className="flex items-center justify-center gap-1">Setor <ArrowUpDown className="w-3 h-3 text-[#0284C7]" /></div>
                </th>
                <th
                  onClick={() => handleSort('i19')}
                  className="py-3 px-4 text-center cursor-pointer hover:text-slate-900 transition-colors"
                >
                  <div className="flex items-center justify-center gap-1">IDEB 2019 <ArrowUpDown className="w-3 h-3 text-[#0284C7]" /></div>
                </th>
                <th
                  onClick={() => handleSort('i21')}
                  className="py-3 px-4 text-center cursor-pointer hover:text-slate-900 transition-colors"
                >
                  <div className="flex items-center justify-center gap-1">IDEB 2021 <ArrowUpDown className="w-3 h-3 text-[#0284C7]" /></div>
                </th>
                <th
                  onClick={() => handleSort('i23')}
                  className="py-3 px-4 text-center cursor-pointer hover:text-slate-900 transition-colors"
                >
                  <div className="flex items-center justify-center gap-1">IDEB 2023 <ArrowUpDown className="w-3 h-3 text-[#0284C7]" /></div>
                </th>
                <th
                  onClick={() => handleSort('i25')}
                  className="py-3 px-4 text-center cursor-pointer hover:text-slate-900 transition-colors bg-sky-50"
                >
                  <div className="flex items-center justify-center gap-1 text-[#0284C7] font-bold">IDEB 2025 <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="py-3 px-4 text-center">Status vs. Média (6,58)</th>
                <th className="py-3 px-4 text-center">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {filteredEscolas.map((e) => {
                const score = e.i25 ?? 0;
                const isAboveAvg = score >= 6.58;
                const isExcelencia = score >= 7.0;

                return (
                  <tr
                    key={e.id}
                    onClick={() => onOpenDetail(e)}
                    className="hover:bg-slate-50 transition-colors cursor-pointer group"
                  >
                    <td className="py-3 px-4 font-mono font-bold text-slate-500 group-hover:text-[#0284C7]">{e.id}</td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900 group-hover:text-[#0284C7] transition-colors">{e.nome}</div>
                      <div className="text-[11px] text-slate-500">{e.bairro}</div>
                    </td>
                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded text-[11px] font-bold border bg-sky-50 text-[#0284C7] border-sky-200">
                        {e.setor}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center font-mono font-medium">{e.i19 !== null ? e.i19.toFixed(1).replace('.', ',') : '-'}</td>
                    <td className="py-3 px-4 text-center font-mono font-medium">{e.i21 !== null ? e.i21.toFixed(1).replace('.', ',') : '-'}</td>
                    <td className="py-3 px-4 text-center font-mono font-medium">{e.i23 !== null ? e.i23.toFixed(1).replace('.', ',') : '-'}</td>
                    <td className="py-3 px-4 text-center font-mono font-bold text-[#0284C7] text-sm bg-sky-50/50">
                      {e.i25 !== null ? e.i25.toFixed(1).replace('.', ',') : '-'}
                    </td>
                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      {isExcelencia ? (
                        <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-[10px] px-2.5 py-0.5 rounded border border-emerald-200 font-bold uppercase">
                          <Award className="w-3 h-3 text-emerald-700" /> EXCELÊNCIA (≥7,0)
                        </span>
                      ) : isAboveAvg ? (
                        <span className="inline-flex items-center gap-1 bg-sky-100 text-sky-800 text-[10px] px-2.5 py-0.5 rounded border border-sky-200 font-bold uppercase">
                          <CheckCircle2 className="w-3 h-3 text-sky-700" /> ACIMA DA MÉDIA
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 text-[10px] px-2.5 py-0.5 rounded border border-amber-200 font-bold uppercase">
                          <AlertTriangle className="w-3 h-3 text-amber-700" /> ABAIXO DA MÉDIA
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={(evt) => {
                          evt.stopPropagation();
                          onOpenDetail(e);
                        }}
                        className="p-1.5 bg-slate-100 hover:bg-sky-100 text-slate-700 hover:text-[#0284C7] rounded border border-slate-200 transition-colors cursor-pointer"
                        title="Ver detalhes da unidade"
                      >
                        <Eye className="w-4 h-4" />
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
