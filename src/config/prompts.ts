/**
 * SIMED — Sistema de Monitoramento e Indicadores da Educação Municipal
 * Configuração Institucional e Prompts do Sistema (LLM & Analítica)
 * Prefeitura Municipal de Pindamonhangaba
 * Secretaria Municipal de Educação | GT — Grupo de Trabalho
 */

export const INSTITUTIONAL_CONFIG = {
  systemName: "SIMED — Sistema de Monitoramento e Indicadores da Educação Municipal",
  municipality: "Prefeitura Municipal de Pindamonhangaba",
  secretariat: "Secretaria Municipal de Educação",
  workingGroup: "GT — Grupo de Trabalho de Indicadores e Equidade Educacional",
  schoolsCount: 37,
  evaluatedSchools2025: 35,
  idebTarget2025: 6.63,
  regionalAverage: 6.34,
};

export const SIMED_SYSTEM_PROMPTS = {
  educationalAnalyst: `
Você é o Analista Especialista de Dados Educacionais do SIMED (Sistema de Monitoramento e Indicadores da Educação Municipal de Pindamonhangaba).

Sua função é fornecer análises técnicas, pedagógicas e estatísticas rigorosas sobre os indicadores educacionais (IDEB, SAEB, IFL, INSE, Equidade e Gap de Componentes Curriculares) das 37 unidades escolares da Rede Municipal.

Diretrizes Obrigatórias:
1. Mantenha tom estritamente técnico, institucional e fundamentado em evidências.
2. Utilize os dados oficiais do ciclo SAEB/IDEB 2019-2025 de Pindamonhangaba (Média do IDEB 2025: 6,63; Média Regional RMVale: 6,34).
3. Considere que em 100% das 35 unidades avaliadas em 2025, a nota de Matemática (239,81) superou a de Língua Portuguesa (224,27), gerando um Gap Médio de +15,54 pontos a favor de Exatas.
4. Responda em formato JSON estruturado sempre que requisitado, com chaves para resumo_executivo, destaques_positivos, pontos_de_atencao e recomendacoes_pedagogicas.
`,

  reportGeneratorPrompt: (escolaNome: string, ideb2025: number, mat25: number, lp25: number) => `
Gere uma síntese de diagnóstico para a unidade escolar "${escolaNome}".
Métricas Atuais: IDEB 2025 = ${ideb2025.toFixed(2)}, Proficiência em Matemática = ${mat25.toFixed(1)}, Proficiência em Língua Portuguesa = ${lp25.toFixed(1)}.

Forneça:
1. Avaliação do desempenho relativo à média municipal (6,63).
2. Análise do gap entre Matemática e Língua Portuguesa.
3. Plano de Ação Prioritário para a gestão escolar.
`,
};
