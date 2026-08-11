import React from 'react';
import { Escola } from '../types';
import { METRICS_SUMMARY } from '../data/escolasData';
import { X, Award, CheckCircle2, AlertTriangle, ArrowUpRight, ArrowDownRight, MapPin, User, School, Calendar, FileText, Share2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface EscolaDetailDrawerProps {
  escola: Escola | null;
  onClose: () => void;
}

export const EscolaDetailDrawer: React.FC<EscolaDetailDrawerProps> = ({ escola, onClose }) => {
  if (!escola || typeof escola !== 'object' || !('nome' in escola)) return null;

  const score25 = escola.i25 ?? 0;
  const isAboveNetwork = score25 >= METRICS_SUMMARY.mediaRede2025;
  const isExcelencia = score25 >= 7.0;
  const deltaNetwork = score25 - METRICS_SUMMARY.mediaRede2025;

  const trajectoryData = [
    { ano: '2019', score: escola.i19 },
    { ano: '2021', score: escola.i21 },
    { ano: '2023', score: escola.i23 },
    { ano: '2025', score: escola.i25 }
  ].filter(d => d.score !== null);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs transition-opacity animate-in fade-in duration-200">
      <div className="w-full max-w-xl bg-white border-l border-slate-200 h-full overflow-y-auto p-6 flex flex-col justify-between shadow-xl">
        <div>
          {/* Header Bar */}
          <div className="flex justify-between items-start pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="bg-sky-100 text-[#0284C7] p-2.5 rounded border border-sky-200">
                <School className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#0284C7] uppercase tracking-wider font-mono">Unidade #{escola.id} • {escola.setor}</span>
                <h2 className="text-lg font-serif italic text-slate-900 leading-snug">{escola.nome}</h2>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Metadata Chips */}
          <div className="grid grid-cols-2 gap-3 mt-4 text-xs">
            <div className="p-3 bg-slate-50 rounded border border-slate-200 flex items-center gap-2 text-slate-700">
              <MapPin className="w-4 h-4 text-[#0284C7] shrink-0" />
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-bold block">Bairro / Região</span>
                <span className="font-semibold">{escola.bairro || 'Zona Municipal'}</span>
              </div>
            </div>
            <div className="p-3 bg-slate-50 rounded border border-slate-200 flex items-center gap-2 text-slate-700">
              <School className="w-4 h-4 text-emerald-600 shrink-0" />
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-bold block">Setor Educacional</span>
                <span className="font-semibold">{escola.setor}</span>
              </div>
            </div>
          </div>

          {/* Performance Status Summary */}
          <div className="mt-5 p-4 rounded bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500 uppercase font-bold">Resultado Atual (IDEB 2025)</span>
              {isExcelencia ? (
                <span className="bg-emerald-100 text-emerald-800 text-xs px-2.5 py-0.5 rounded border border-emerald-200 font-bold flex items-center gap-1 uppercase">
                  <Award className="w-3.5 h-3.5 text-emerald-700" /> Excelência (≥7,0)
                </span>
              ) : isAboveNetwork ? (
                <span className="bg-sky-100 text-sky-800 text-xs px-2.5 py-0.5 rounded border border-sky-200 font-bold flex items-center gap-1 uppercase">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-700" /> Acima da Média
                </span>
              ) : (
                <span className="bg-amber-100 text-amber-800 text-xs px-2.5 py-0.5 rounded border border-amber-200 font-bold flex items-center gap-1 uppercase">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-700" /> Abaixo da Média
                </span>
              )}
            </div>

            <div className="flex items-baseline justify-between">
              <div className="text-4xl font-mono font-extrabold text-[#0284C7]">{score25.toFixed(2).replace('.', ',')}</div>
              <div className={`text-xs font-bold flex items-center gap-1 ${deltaNetwork >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                {deltaNetwork >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                {deltaNetwork >= 0 ? `+${deltaNetwork.toFixed(2).replace('.', ',')}` : deltaNetwork.toFixed(2).replace('.', ',')} vs Média da Rede (6,58)
              </div>
            </div>
          </div>

          {/* Historical Matrix Grid */}
          <div className="mt-5">
            <h3 className="text-xs uppercase font-bold text-slate-500 mb-3 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#0284C7]" /> Histórico Longitudinal de Avaliações
            </h3>
            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
                <span className="text-slate-500 block text-[10px] font-bold">2019</span>
                <span className="text-sm font-mono font-bold text-slate-800 mt-1 block">{escola.i19 !== null ? escola.i19.toFixed(1).replace('.', ',') : '-'}</span>
              </div>
              <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
                <span className="text-slate-500 block text-[10px] font-bold">2021</span>
                <span className="text-sm font-mono font-bold text-slate-800 mt-1 block">{escola.i21 !== null ? escola.i21.toFixed(1).replace('.', ',') : '-'}</span>
              </div>
              <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
                <span className="text-slate-500 block text-[10px] font-bold">2023</span>
                <span className="text-sm font-mono font-bold text-slate-800 mt-1 block">{escola.i23 !== null ? escola.i23.toFixed(1).replace('.', ',') : '-'}</span>
              </div>
              <div className="p-2.5 bg-sky-50 rounded border border-sky-200">
                <span className="text-[#0284C7] block text-[10px] font-bold">2025</span>
                <span className="text-sm font-mono font-extrabold text-[#0284C7] mt-1 block">{escola.i25 !== null ? escola.i25.toFixed(1).replace('.', ',') : '-'}</span>
              </div>
            </div>
          </div>

          {/* Trajectory Sparkline */}
          <div className="mt-5">
            <h3 className="text-xs uppercase font-bold text-slate-500 mb-2">Curva de Tendência Histórica</h3>
            <div className="h-32 w-full bg-slate-50 p-2 rounded border border-slate-200">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trajectoryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="ano" stroke="#64748b" fontSize={10} />
                  <YAxis domain={[4.5, 8.5]} stroke="#64748b" fontSize={10} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '6px', fontSize: '12px' }}
                    formatter={(v: any) => [v.toFixed(2).replace('.', ','), 'IDEB']}
                  />
                  <Line type="monotone" dataKey="score" stroke="#0284c7" strokeWidth={3} dot={{ r: 5, fill: '#0284c7' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Action Recommendations */}
          <div className="mt-5 p-4 rounded bg-slate-50 border border-slate-200 space-y-2 text-xs">
            <h4 className="font-bold text-slate-800 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-amber-600" /> Diretrizes de Orientação Pedagógica
            </h4>
            <p className="text-slate-600 leading-relaxed font-normal">
              {score25 >= 7.0
                ? 'Promover compartilhamento de metodologias ativas com outras unidades do setor. Manter monitoramento dos indicadores de frequência dos alunos.'
                : score25 >= 6.58
                ? 'Reforçar turmas de recomposição de aprendizagem para os alunos em nível intermediário de proficiência. Focar na consolidação de habilidades em Matemática.'
                : 'Priorizar apoio pedagógico contínuo com planos de ação personalizados para reforço escolar e monitoramento mensal de frequência e rendimento.'}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex gap-3">
          <button
            onClick={() => {
              window.print();
            }}
            className="flex-1 py-2.5 bg-[#0284C7] hover:bg-[#0369a1] text-white font-bold text-xs rounded transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            Imprimir Ficha da Unidade
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded border border-slate-200 transition-colors cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
