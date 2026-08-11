export type SetorName = 'Setor 1' | 'Setor 4' | 'Setor 5' | 'Setor 7' | 'Setor 9' | 'Setor 10';

export interface Escola {
  id: number;
  nome: string;
  setor: SetorName;
  i19?: number | null;
  i21?: number | null;
  i23?: number | null;
  i25?: number | null;
  // SAEB Detailed Scores
  mat_21?: number | null;
  lp_21?: number | null;
  n_21?: number | null;
  mat_23?: number | null;
  lp_23?: number | null;
  n_23?: number | null;
  mat_25?: number | null;
  lp_25?: number | null;
  n_25?: number | null;
  ideb_25?: number | null;
  bairro?: string;
}

export type TabType = 'visao-geral' | 'setores' | 'benchmarking' | 'historico' | 'comparativo' | 'unidades' | 'simulador' | 'componentes';

export interface MunicipioBenchmarking {
  id: string;
  nome: string;
  porteCategory: string;
  i23: number;
  i25: number;
  isPinda?: boolean;
  isMedioGrande?: boolean;
  eixoDutra?: boolean;
}

export interface PerformanceBand {
  label: string;
  count: number;
  color: string;
  bgColor: string;
  borderColor: string;
  min: number;
  max: number;
  percentage: number;
}

export interface MetricSummary {
  totalEscolas: number;
  totalSetores: number;
  mediaRede2025: number;
  indiceMunicipal2025: number;
  maiorNota2025: number;
  maiorNotaEscola: string;
  menorNota2025: number;
  menorNotaEscola: string;
  escolasAcimaMedia: number;
  escolasAcimaSete: number;
}

export interface SetorSummary {
  id: SetorName;
  nome: string;
  totalEscolas: number;
  mediaSetor2025: number;
  deltaVsRede: number;
  maiorNota: number;
  maiorNotaEscola: string;
  menorNota: number;
  menorNotaEscola: string;
  escolasAcimaMediaSetor: number;
  escolasAcimaMediaRede: number;
  escolasAcimaSete: number;
}
