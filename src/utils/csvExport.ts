import { ESCOLAS_DATA } from '../data/escolasData';

export function exportConsolidatedReportCSV() {
  const headers = [
    'ID',
    'Nome da Escola',
    'Setor',
    'MAT 2021',
    'LP 2021',
    'N 2021',
    'MAT 2023',
    'LP 2023',
    'N 2023',
    'MAT 2025',
    'LP 2025',
    'N 2025',
    'IDEB 2025',
    'Status vs Rede (6.58)',
    'Bairro'
  ];
  
  const rows = ESCOLAS_DATA.map(e => {
    const score = e.ideb_25 ?? e.i25 ?? 0;
    const status = score >= 6.58 ? 'Acima da Média da Rede' : 'Abaixo da Média da Rede';
    return [
      e.id,
      `"${e.nome.replace(/"/g, '""')}"`,
      `"${e.setor}"`,
      e.mat_21 !== null && e.mat_21 !== undefined ? e.mat_21.toFixed(2) : '-',
      e.lp_21 !== null && e.lp_21 !== undefined ? e.lp_21.toFixed(2) : '-',
      e.n_21 !== null && e.n_21 !== undefined ? e.n_21.toFixed(2) : '-',
      e.mat_23 !== null && e.mat_23 !== undefined ? e.mat_23.toFixed(2) : '-',
      e.lp_23 !== null && e.lp_23 !== undefined ? e.lp_23.toFixed(2) : '-',
      e.n_23 !== null && e.n_23 !== undefined ? e.n_23.toFixed(2) : '-',
      e.mat_25 !== null && e.mat_25 !== undefined ? e.mat_25.toFixed(2) : '-',
      e.lp_25 !== null && e.lp_25 !== undefined ? e.lp_25.toFixed(2) : '-',
      e.n_25 !== null && e.n_25 !== undefined ? e.n_25.toFixed(2) : '-',
      e.ideb_25 !== null && e.ideb_25 !== undefined ? e.ideb_25.toFixed(1) : '-',
      `"${status}"`,
      `"${(e.bairro || '').replace(/"/g, '""')}"`
    ].join(';');
  });

  const csvContent = '\uFEFF' + [headers.join(';'), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `SIMED_Relatorio_Consolidado_Pindamonhangaba_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
