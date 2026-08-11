import { Escola, MetricSummary, PerformanceBand, SetorSummary, SetorName, MunicipioBenchmarking } from '../types';

export const ESCOLAS_DATA: Escola[] = [
  { id: 1, nome: "EM PROFª ISABEL DO CARMO NOGUEIRA", setor: "Setor 10", i19: null, i21: 6.49, i23: 7.50, i25: 7.0, mat_21: 238.68, lp_21: 218.35, n_21: 6.49, mat_23: 266.26, lp_23: 244.98, n_23: 7.50, mat_25: 248.89, lp_25: 236.72, n_25: 7.02, ideb_25: 7.0, bairro: "Crispim" },
  { id: 2, nome: "EM JOÃO KOLENDA LEMOS", setor: "Setor 5", i19: null, i21: null, i23: 5.71, i25: 5.9, mat_21: null, lp_21: null, n_21: null, mat_23: 216.88, lp_23: 198.27, n_23: 5.71, mat_25: 219.00, lp_25: 204.22, n_25: 5.86, ideb_25: 5.9, bairro: "Araretama" },
  { id: 3, nome: "EM DR. ÂNGELO PAZ DA SILVA", setor: "Setor 5", i19: null, i21: 6.53, i23: 7.04, i25: 7.2, mat_21: 238.43, lp_21: 220.72, n_21: 6.53, mat_23: 259.73, lp_23: 226.60, n_23: 7.04, mat_25: 259.05, lp_25: 235.59, n_25: 7.19, ideb_25: 7.2, bairro: "Cidade Jardim" },
  { id: 4, nome: "EM PROF. ORLANDO PIRES", setor: "Setor 4", i19: 6.2, i21: 5.55, i23: null, i25: 6.1, mat_21: 204.30, lp_21: 202.53, n_21: 5.55, mat_23: null, lp_23: null, n_23: null, mat_25: 232.83, lp_25: 211.05, n_25: 6.24, ideb_25: 6.1, bairro: "Bom Sucesso" },
  { id: 5, nome: "EM PROFª MARIA APARECIDA ARANTES VASQUES", setor: "Setor 1", i19: null, i21: null, i23: 7.56, i25: 6.7, mat_21: null, lp_21: null, n_21: null, mat_23: 267.83, lp_23: 246.93, n_23: 7.56, mat_25: 239.59, lp_25: 226.61, n_25: 6.66, ideb_25: 6.7, bairro: "Mombaça" },
  { id: 6, nome: "EM PROF. MOACYR DE ALMEIDA", setor: "Setor 1", i19: null, i21: 6.38, i23: null, i25: 6.4, mat_21: 233.39, lp_21: 217.75, n_21: 6.38, mat_23: null, lp_23: null, n_23: null, mat_25: 232.10, lp_25: 220.10, n_25: 6.40, ideb_25: 6.4, bairro: "Ribeirão Grande" },
  { id: 7, nome: "EM PROFª GILDA PIORINI MOLICA", setor: "Setor 1", i19: 6.7, i21: 6.60, i23: 6.35, i25: 6.4, mat_21: 226.78, lp_21: 237.03, n_21: 6.60, mat_23: 231.28, lp_23: 218.72, n_23: 6.35, mat_25: 232.16, lp_25: 221.09, n_25: 6.41, ideb_25: 6.4, bairro: "Vila São Judas Tadeu" },
  { id: 8, nome: "EM PADRE ZEZINHO", setor: "Setor 10", i19: null, i21: null, i23: 6.43, i25: 6.6, mat_21: null, lp_21: null, n_21: null, mat_23: 239.37, lp_23: 214.65, n_23: 6.43, mat_25: 234.69, lp_25: 231.27, n_25: 6.65, ideb_25: 6.6, bairro: "Vila São Benedito" },
  { id: 9, nome: "EM DR. FRANCISCO DE ASSIS CESAR", setor: "Setor 9", i19: null, i21: null, i23: 6.51, i25: 6.2, mat_21: null, lp_21: null, n_21: null, mat_23: 234.68, lp_23: 223.68, n_23: 6.51, mat_25: 237.37, lp_25: 207.07, n_25: 6.26, ideb_25: 6.2, bairro: "Residencial Ouro Verde" },
  { id: 10, nome: "EM ARTHUR DE ANDRADE", setor: "Setor 7", i19: null, i21: null, i23: 6.56, i25: 5.8, mat_21: null, lp_21: null, n_21: null, mat_23: 240.25, lp_23: 220.87, n_23: 6.56, mat_25: 215.82, lp_25: 205.02, n_25: 5.81, ideb_25: 5.8, bairro: "Vila Verde" },
  { id: 11, nome: "EM PROFª RACHEL DE AGUIAR LOBERTO", setor: "Setor 9", i19: 7.1, i21: 6.69, i23: 7.23, i25: 7.0, mat_21: 239.48, lp_21: 228.52, n_21: 6.69, mat_23: 255.48, lp_23: 241.44, n_23: 7.23, mat_25: 252.59, lp_25: 233.70, n_25: 7.03, ideb_25: 7.0, bairro: "Vale das Acácias" },
  { id: 12, nome: "EM PROF. FELIX ADIB MIGUEL", setor: "Setor 4", i19: null, i21: 6.44, i23: 6.34, i25: 6.8, mat_21: 231.66, lp_21: 223.16, n_21: 6.44, mat_23: 232.05, lp_23: 217.13, n_23: 6.34, mat_25: 253.13, lp_25: 232.57, n_25: 7.02, ideb_25: 6.8, bairro: "Jardim Doutor Lessa" },
  { id: 13, nome: "EM ABDIAS JUNIOR SANTIAGO E SILVA", setor: "Setor 10", i19: null, i21: 6.40, i23: 6.62, i25: 6.8, mat_21: 229.12, lp_21: 223.67, n_21: 6.40, mat_23: 244.83, lp_23: 219.16, n_23: 6.62, mat_25: 248.22, lp_25: 225.68, n_25: 6.80, ideb_25: 6.8, bairro: "Jardim Santa Cecília" },
  { id: 14, nome: "EM VITO ARDITO", setor: "Setor 5", i19: null, i21: 5.88, i23: 6.47, i25: 6.3, mat_21: 218.05, lp_21: 206.41, n_21: 5.88, mat_23: 235.86, lp_23: 220.01, n_23: 6.47, mat_25: 230.12, lp_25: 217.23, n_25: 6.31, ideb_25: 6.3, bairro: "Araretama" },
  { id: 15, nome: "EM PROFª MARIA ZARA MINE RENOLDI", setor: "Setor 1", i19: null, i21: 6.78, i23: 6.44, i25: 7.0, mat_21: 242.24, lp_21: 230.86, n_21: 6.78, mat_23: 236.79, lp_23: 217.57, n_23: 6.44, mat_25: 245.18, lp_25: 241.39, n_25: 7.03, ideb_25: 7.0, bairro: "Jardim Cristina" },
  { id: 16, nome: "EM PADRE MARIO ANTONIO BONOTTI", setor: "Setor 4", i19: 7.2, i21: 6.38, i23: 6.74, i25: 6.5, mat_21: 227.06, lp_21: 224.75, n_21: 6.38, mat_23: 245.76, lp_23: 224.68, n_23: 6.74, mat_25: 239.46, lp_25: 222.61, n_25: 6.58, ideb_25: 6.5, bairro: "Maria Áurea" },
  { id: 17, nome: "EM JOÃO CESARIO", setor: "Setor 7", i19: null, i21: null, i23: 6.55, i25: 6.8, mat_21: null, lp_21: null, n_21: null, mat_23: 241.43, lp_23: 218.68, n_23: 6.55, mat_25: 249.37, lp_25: 228.06, n_25: 6.87, ideb_25: 6.8, bairro: "Feital" },
  { id: 18, nome: "EM PROFª JULIETA REALE VIEIRA", setor: "Setor 10", i19: 5.9, i21: 5.56, i23: 4.81, i25: 6.1, mat_21: 210.00, lp_21: 197.25, n_21: 5.56, mat_23: 188.80, lp_23: 178.43, n_23: 4.81, mat_25: 226.41, lp_25: 210.32, n_25: 6.11, ideb_25: 6.1, bairro: "Castolira" },
  { id: 19, nome: "EM PROFª YVONE APPARECIDA A. CORREA", setor: "Setor 7", i19: null, i21: 4.98, i23: 5.44, i25: null, mat_21: 192.42, lp_21: 183.82, n_21: 4.98, mat_23: 204.06, lp_23: 197.23, n_23: 5.44, mat_25: null, lp_25: null, n_25: null, ideb_25: null, bairro: "Goiabal" },
  { id: 20, nome: "EM PROFª RUTH AZEVEDO ROMEIRO", setor: "Setor 7", i19: 6.8, i21: 5.84, i23: 6.01, i25: 6.1, mat_21: 217.58, lp_21: 205.05, n_21: 5.84, mat_23: 221.25, lp_23: 210.04, n_23: 6.01, mat_25: 224.48, lp_25: 210.47, n_25: 6.07, ideb_25: 6.1, bairro: "Loteamento Delta" },
  { id: 21, nome: "EM PROF. ALEXANDRE MACHADO SALGADO", setor: "Setor 7", i19: 6.1, i21: 5.70, i23: 5.97, i25: 6.1, mat_21: 216.75, lp_21: 197.81, n_21: 5.70, mat_23: 218.95, lp_23: 210.55, n_23: 5.97, mat_25: 226.83, lp_25: 209.18, n_25: 6.10, ideb_25: 6.1, bairro: "Campinas" },
  { id: 22, nome: "EM PROFª MARIA HELENA RIBEIRO VILELA", setor: "Setor 7", i19: 6.5, i21: 6.12, i23: null, i25: 6.3, mat_21: 225.85, lp_21: 211.33, n_21: 6.12, mat_23: null, lp_23: null, n_23: null, mat_25: 233.48, lp_25: 214.16, n_25: 6.31, ideb_25: 6.3, bairro: "Jardim Regina" },
  { id: 23, nome: "EM PROF. PAULO FREIRE", setor: "Setor 1", i19: 6.5, i21: 6.58, i23: 7.18, i25: 6.7, mat_21: 235.86, lp_21: 226.54, n_21: 6.58, mat_23: 248.61, lp_23: 246.06, n_23: 7.18, mat_25: 240.19, lp_25: 226.14, n_25: 6.66, ideb_25: 6.7, bairro: "Vila Prado" },
  { id: 24, nome: "EM PROF. ELIAS BARGIS MATHIAS", setor: "Setor 5", i19: null, i21: 6.11, i23: 6.34, i25: 6.5, mat_21: 225.73, lp_21: 211.13, n_21: 6.11, mat_23: 236.96, lp_23: 211.77, n_23: 6.34, mat_25: 236.13, lp_25: 221.69, n_25: 6.50, ideb_25: 6.5, bairro: "Araretama" },
  { id: 25, nome: "EM DR. ANDRE FRANCO MONTORO", setor: "Setor 1", i19: 7.2, i21: 6.50, i23: 7.22, i25: 7.5, mat_21: 231.13, lp_21: 226.76, n_21: 6.50, mat_23: 254.07, lp_23: 242.19, n_23: 7.22, mat_25: 261.17, lp_25: 248.12, n_25: 7.46, ideb_25: 7.5, bairro: "Crispim" },
  { id: 26, nome: "EM PROF. AUGUSTO CESAR RIBEIRO", setor: "Setor 4", i19: 7.0, i21: 6.71, i23: 6.86, i25: 7.1, mat_21: 244.09, lp_21: 224.81, n_21: 6.71, mat_23: 245.91, lp_23: 231.16, n_23: 6.86, mat_25: 249.60, lp_25: 241.34, n_25: 7.12, ideb_25: 7.1, bairro: "Vila Rica" },
  { id: 27, nome: "EM PROF. LAURO VICENTE DE AZEVEDO", setor: "Setor 9", i19: null, i21: 6.05, i23: 6.25, i25: 6.8, mat_21: 227.17, lp_21: 206.30, n_21: 6.05, mat_23: 233.63, lp_23: 210.46, n_23: 6.25, mat_25: 247.97, lp_25: 226.62, n_25: 6.82, ideb_25: 6.8, bairro: "Cícero Prado" },
  { id: 28, nome: "EM SERAFIM FERREIRA SR SARA", setor: "Setor 10", i19: 7.2, i21: 6.88, i23: 6.79, i25: 7.1, mat_21: 247.17, lp_21: 231.16, n_21: 6.88, mat_23: 243.43, lp_23: 230.13, n_23: 6.79, mat_25: 252.26, lp_25: 238.41, n_25: 7.11, ideb_25: 7.1, bairro: "Terra dos Ipês II" },
  { id: 29, nome: "EM DULCE PEDROSA ROMEIRO GUIMARAES", setor: "Setor 1", i19: 6.6, i21: 6.93, i23: 6.78, i25: 8.0, mat_21: 244.77, lp_21: 236.28, n_21: 6.93, mat_23: 249.93, lp_23: 222.50, n_23: 6.78, mat_25: 275.46, lp_25: 260.17, n_25: 7.95, ideb_25: 8.0, bairro: "Jardim Boa Vista" },
  { id: 30, nome: "EM PROFª MADALENA C. SALUM BENJAMIM", setor: "Setor 5", i19: null, i21: 6.00, i23: 5.80, i25: 6.4, mat_21: 227.06, lp_21: 203.53, n_21: 6.00, mat_23: 214.48, lp_23: 205.64, n_23: 5.80, mat_25: 238.49, lp_25: 224.51, n_25: 6.60, ideb_25: 6.4, bairro: "Nova Esperança" },
  { id: 31, nome: "EM PROF. JOAQUIM PEREIRA DA SILVA", setor: "Setor 9", i19: null, i21: 6.62, i23: 6.93, i25: 6.6, mat_21: 237.22, lp_21: 226.86, n_21: 6.62, mat_23: 244.75, lp_23: 236.39, n_23: 6.93, mat_25: 240.96, lp_25: 227.27, n_25: 6.69, ideb_25: 6.6, bairro: "Residencial Mantiqueira" },
  { id: 32, nome: "EM JOSE GONCALVES (SEU JUQUINHA)", setor: "Setor 9", i19: null, i21: 5.48, i23: 5.69, i25: 6.1, mat_21: 208.08, lp_21: 195.00, n_21: 5.48, mat_23: 216.17, lp_23: 197.76, n_23: 5.69, mat_25: 226.35, lp_25: 212.68, n_25: 6.15, ideb_25: 6.1, bairro: "Liberdade III" },
  { id: 33, nome: "EM PROF. MARIO DE ASSIS CESAR", setor: "Setor 9", i19: null, i21: 5.85, i23: 6.20, i25: 5.9, mat_21: 214.82, lp_21: 208.05, n_21: 5.85, mat_23: 233.21, lp_23: 219.05, n_23: 6.20, mat_25: 217.11, lp_25: 208.74, n_25: 5.90, ideb_25: 5.9, bairro: "Feital" },
  { id: 34, nome: "EM PROFª REGINA CELIA M. DE SOUZA", setor: "Setor 5", i19: 6.5, i21: 6.19, i23: 5.97, i25: 6.5, mat_21: 226.59, lp_21: 214.37, n_21: 6.19, mat_23: 223.90, lp_23: 205.34, n_23: 5.97, mat_25: 236.04, lp_25: 218.98, n_25: 6.45, ideb_25: 6.5, bairro: "Araretama" },
  { id: 35, nome: "EM PROFª MARIA MADUREIRA (DONA MINICA)", setor: "Setor 4", i19: null, i21: null, i23: 6.44, i25: 6.4, mat_21: null, lp_21: null, n_21: null, mat_23: 240.08, lp_23: 214.25, n_23: 6.44, mat_25: 241.34, lp_25: 214.66, n_25: 6.47, ideb_25: 6.4, bairro: "Cruz Pequena" },
  { id: 36, nome: "EM PROFª ODETE CORREA MADUREIRA", setor: "Setor 10", i19: null, i21: 6.90, i23: 6.50, i25: 6.6, mat_21: 243.69, lp_21: 235.66, n_21: 6.90, mat_23: 240.94, lp_23: 223.79, n_23: 6.50, mat_25: 237.64, lp_25: 223.25, n_25: 6.56, ideb_25: 6.6, bairro: "Jardim Morumbi" }
];

export const METRICS_SUMMARY: MetricSummary = {
  totalEscolas: 36,
  totalSetores: 6,
  mediaRede2025: 6.58,
  indiceMunicipal2025: 6.63,
  maiorNota2025: 8.00,
  maiorNotaEscola: "EM DULCE PEDROSA ROMEIRO GUIMARAES",
  menorNota2025: 5.80,
  menorNotaEscola: "EM ARTHUR DE ANDRADE",
  escolasAcimaMedia: 19,
  escolasAcimaSete: 8
};

// Calculate Sector Summaries dynamically for 100% mathematical precision
const SETOR_NAMES: SetorName[] = ['Setor 1', 'Setor 4', 'Setor 5', 'Setor 7', 'Setor 9', 'Setor 10'];

export const SETORES_DATA: SetorSummary[] = SETOR_NAMES.map(setorName => {
  const escolasDoSetor = ESCOLAS_DATA.filter(e => e.setor === setorName && e.i25 != null);
  const totalEscolas = ESCOLAS_DATA.filter(e => e.setor === setorName).length;
  const soma2025 = escolasDoSetor.reduce((acc, curr) => acc + (curr.i25 ?? 0), 0);
  const mediaSetor2025 = escolasDoSetor.length > 0 ? Number((soma2025 / escolasDoSetor.length).toFixed(2)) : 0;
  
  // Highest & Lowest
  const sorted = [...escolasDoSetor].sort((a, b) => (b.i25 ?? 0) - (a.i25 ?? 0));
  const maior = sorted[0] || { i25: 0, nome: '-' };
  const menor = sorted[sorted.length - 1] || { i25: 0, nome: '-' };

  const escolasAcimaMediaSetor = escolasDoSetor.filter(e => (e.i25 ?? 0) >= mediaSetor2025).length;
  const escolasAcimaMediaRede = escolasDoSetor.filter(e => (e.i25 ?? 0) >= METRICS_SUMMARY.mediaRede2025).length;
  const escolasAcimaSete = escolasDoSetor.filter(e => (e.i25 ?? 0) >= 7.0).length;

  return {
    id: setorName,
    nome: setorName,
    totalEscolas,
    mediaSetor2025,
    deltaVsRede: Number((mediaSetor2025 - METRICS_SUMMARY.mediaRede2025).toFixed(2)),
    maiorNota: maior.i25 ?? 0,
    maiorNotaEscola: maior.nome,
    menorNota: menor.i25 ?? 0,
    menorNotaEscola: menor.nome,
    escolasAcimaMediaSetor,
    escolasAcimaMediaRede,
    escolasAcimaSete
  };
});

export const PERFORMANCE_BANDS: PerformanceBand[] = [
  {
    label: "Abaixo de 6,0 (Alerta)",
    count: 3,
    color: "#f43f5e",
    bgColor: "bg-rose-500/10",
    borderColor: "border-rose-500/30",
    min: 0,
    max: 5.99,
    percentage: Math.round((3 / 36) * 100)
  },
  {
    label: "6,0 a 6,5 (Intermediário)",
    count: 14,
    color: "#fbbf24",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/30",
    min: 6.0,
    max: 6.59,
    percentage: Math.round((14 / 36) * 100)
  },
  {
    label: "6,6 a 7,0 (Consolidado)",
    count: 11,
    color: "#38bdf8",
    bgColor: "bg-sky-500/10",
    borderColor: "border-sky-500/30",
    min: 6.6,
    max: 7.0,
    percentage: Math.round((11 / 36) * 100)
  },
  {
    label: "Acima de 7,0 (Excelência)",
    count: 8,
    color: "#10b981",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/30",
    min: 7.01,
    max: 10.0,
    percentage: Math.round((8 / 36) * 100)
  }
];

export const HISTORICAL_DATA = [
  { ano: '2019', rede: 6.68, municipio: 6.70, meta: 6.50 },
  { ano: '2021', rede: 6.22, municipio: 6.30, meta: 6.60 },
  { ano: '2023', rede: 6.45, municipio: 6.50, meta: 6.80 },
  { ano: '2025', rede: 6.58, municipio: 6.63, meta: 7.00 }
];

export const TOP_IMPROVED_ESCOLAS = [
  { id: 29, nome: "EM DULCE PEDROSA ROMEIRO GUIMARAES", delta: "+1.20", de: 6.8, para: 8.0, setor: "Setor 1" },
  { id: 18, nome: "EM PROFª JULIETA REALE VIEIRA", delta: "+1.30", de: 4.81, para: 6.11, setor: "Setor 10" },
  { id: 27, nome: "EM PROF. LAURO VICENTE DE AZEVEDO", delta: "+0.57", de: 6.25, para: 6.82, setor: "Setor 9" },
  { id: 12, nome: "EM PROF. FELIX ADIB MIGUEL", delta: "+0.68", de: 6.34, para: 7.02, setor: "Setor 4" },
  { id: 15, nome: "EM PROFª MARIA ZARA MINE RENOLDI", delta: "+0.59", de: 6.44, para: 7.03, setor: "Setor 1" }
];

export const MUNICIPIOS_BENCHMARKING: MunicipioBenchmarking[] = [
  { id: 'lagoinha', nome: 'Lagoinha', porteCategory: 'Pequeno', i23: 6.90, i25: 7.40, isMedioGrande: false, eixoDutra: false },
  { id: 'piquete', nome: 'Piquete', porteCategory: 'Pequeno', i23: 6.50, i25: 7.00, isMedioGrande: false, eixoDutra: false },
  { id: 'saobento', nome: 'São Bento do Sapucaí', porteCategory: 'Pequeno', i23: 7.20, i25: 6.90, isMedioGrande: false, eixoDutra: false },
  { id: 'sjc', nome: 'São José dos Campos', porteCategory: 'Grande/Metrópole', i23: 6.80, i25: 6.90, isMedioGrande: true, eixoDutra: true },
  { id: 'guara', nome: 'Guaratinguetá', porteCategory: 'Médio', i23: 6.40, i25: 6.70, isMedioGrande: true, eixoDutra: true },
  { id: 'pinhal', nome: 'Santo Antônio do Pinhal', porteCategory: 'Pequeno', i23: 6.60, i25: 6.70, isMedioGrande: false, eixoDutra: false },
  { id: 'campos', nome: 'Campos do Jordão', porteCategory: 'Pequeno', i23: 6.50, i25: 6.60, isMedioGrande: false, eixoDutra: false },
  { id: 'ilhabela', nome: 'Ilhabela', porteCategory: 'Médio/Litoral', i23: 6.10, i25: 6.60, isMedioGrande: true, eixoDutra: false },
  { id: 'jambeiro', nome: 'Jambeiro', porteCategory: 'Pequeno', i23: 5.70, i25: 6.60, isMedioGrande: false, eixoDutra: false },
  { id: 'sjbarreiro', nome: 'São José do Barreiro', porteCategory: 'Pequeno', i23: 6.10, i25: 6.60, isMedioGrande: false, eixoDutra: false },
  { id: 'pinda', nome: 'Pindamonhangaba', porteCategory: 'Médio-Grande', i23: 6.50, i25: 6.63, isPinda: true, isMedioGrande: true, eixoDutra: true },
  { id: 'jacarei', nome: 'Jacareí', porteCategory: 'Médio-Grande', i23: 6.20, i25: 6.50, isMedioGrande: true, eixoDutra: true },
  { id: 'paraibuna', nome: 'Paraibuna', porteCategory: 'Pequeno', i23: 6.30, i25: 6.50, isMedioGrande: false, eixoDutra: false },
  { id: 'roseira', nome: 'Roseira', porteCategory: 'Pequeno', i23: 6.30, i25: 6.50, isMedioGrande: false, eixoDutra: true },
  { id: 'caragua', nome: 'Caraguatatuba', porteCategory: 'Médio/Litoral', i23: 6.40, i25: 6.40, isMedioGrande: true, eixoDutra: false },
  { id: 'cunha', nome: 'Cunha', porteCategory: 'Pequeno', i23: 6.60, i25: 6.40, isMedioGrande: false, eixoDutra: false },
  { id: 'taubate', nome: 'Taubaté', porteCategory: 'Médio-Grande', i23: 6.10, i25: 6.40, isMedioGrande: true, eixoDutra: true },
  { id: 'arapei', nome: 'Arapeí', porteCategory: 'Pequeno', i23: 5.10, i25: 6.30, isMedioGrande: false, eixoDutra: false },
  { id: 'areias', nome: 'Areias', porteCategory: 'Pequeno', i23: 5.60, i25: 6.30, isMedioGrande: false, eixoDutra: false },
  { id: 'lavrinhas', nome: 'Lavrinhas', porteCategory: 'Pequeno', i23: 6.00, i25: 6.20, isMedioGrande: false, eixoDutra: true },
  { id: 'monteiro', nome: 'Monteiro Lobato', porteCategory: 'Pequeno', i23: 5.80, i25: 6.20, isMedioGrande: false, eixoDutra: false },
  { id: 'queluz', nome: 'Queluz', porteCategory: 'Pequeno', i23: 5.30, i25: 6.20, isMedioGrande: false, eixoDutra: false },
  { id: 'redencao', nome: 'Redenção da Serra', porteCategory: 'Pequeno', i23: 6.90, i25: 6.20, isMedioGrande: false, eixoDutra: false },
  { id: 'silveiras', nome: 'Silveiras', porteCategory: 'Pequeno', i23: 5.50, i25: 6.20, isMedioGrande: false, eixoDutra: false },
  { id: 'cacapava', nome: 'Caçapava', porteCategory: 'Médio', i23: 6.10, i25: 6.10, isMedioGrande: true, eixoDutra: true },
  { id: 'natividade', nome: 'Natividade da Serra', porteCategory: 'Pequeno', i23: 6.70, i25: 6.10, isMedioGrande: false, eixoDutra: false },
  { id: 'saosebastiao', nome: 'São Sebastião', porteCategory: 'Médio/Litoral', i23: 6.10, i25: 6.10, isMedioGrande: true, eixoDutra: false },
  { id: 'tremembe', nome: 'Tremembé', porteCategory: 'Pequeno/Vizinho', i23: 5.90, i25: 6.10, isMedioGrande: false, eixoDutra: true },
  { id: 'ubatuba', nome: 'Ubatuba', porteCategory: 'Médio/Litoral', i23: 6.00, i25: 6.10, isMedioGrande: true, eixoDutra: false },
  { id: 'canas', nome: 'Canas', porteCategory: 'Pequeno', i23: 5.50, i25: 5.90, isMedioGrande: false, eixoDutra: true },
  { id: 'cruzeiro', nome: 'Cruzeiro', porteCategory: 'Médio-Pequeno', i23: 5.80, i25: 5.90, isMedioGrande: true, eixoDutra: true },
  { id: 'igarata', nome: 'Igaratá', porteCategory: 'Pequeno', i23: 6.60, i25: 5.90, isMedioGrande: false, eixoDutra: false },
  { id: 'lorena', nome: 'Lorena', porteCategory: 'Médio-Pequeno', i23: 5.70, i25: 5.90, isMedioGrande: true, eixoDutra: true },
  { id: 'bananal', nome: 'Bananal', porteCategory: 'Pequeno', i23: 5.60, i25: 5.80, isMedioGrande: false, eixoDutra: false },
  { id: 'potim', nome: 'Potim', porteCategory: 'Pequeno', i23: 6.50, i25: 5.80, isMedioGrande: false, eixoDutra: true },
  { id: 'santabranca', nome: 'Santa Branca', porteCategory: 'Pequeno', i23: 5.40, i25: 5.80, isMedioGrande: false, eixoDutra: false }
];
