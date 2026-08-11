import { Escola, SetorName } from '../types';

export function calcDeltaPct(current: number | null | undefined, previous: number | null | undefined): number | null {
  if (current == null || previous == null || previous === 0) return null;
  return Number((((current - previous) / previous) * 100).toFixed(2));
}

export function calcDeltaPoints(current: number | null | undefined, previous: number | null | undefined): number | null {
  if (current == null || previous == null) return null;
  return Number((current - previous).toFixed(2));
}

export function getMovementStatus(deltaPct: number | null): 'Aumento' | 'Estagnação' | 'Redução' | 'Sem dado' {
  if (deltaPct == null) return 'Sem dado';
  if (deltaPct > 1.5) return 'Aumento';
  if (deltaPct >= -1.5) return 'Estagnação';
  return 'Redução';
}

export type AlertLevel = 'VERMELHO' | 'AMARELO' | 'NORMAL';

export function getAlertInfo(escola: Escola): {
  level: AlertLevel;
  reasons: string[];
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
} {
  const reasons: string[] = [];
  const ideb25 = escola.ideb_25 ?? escola.i25 ?? null;
  const n25 = escola.n_25 ?? escola.i25 ?? null;
  const n23 = escola.n_23 ?? escola.i23 ?? null;

  const dropPoints = (n25 != null && n23 != null) ? (n25 - n23) : null;

  let isRed = false;
  let isYellow = false;

  // Queda brusca de Nota Padronizada (N2025 - N2023 <= -0.7)
  if (dropPoints != null && dropPoints <= -0.7) {
    isRed = true;
    reasons.push(`Queda brusca de nota padronizada (-${Math.abs(dropPoints).toFixed(2)} pts de 2023 a 2025)`);
  }

  // IDEB 2025 < 5.8
  if (ideb25 != null && ideb25 < 5.8) {
    isRed = true;
    reasons.push(`IDEB 2025 crítico (${ideb25.toFixed(1).replace('.', ',')} < 5,8)`);
  }

  // IDEB 2025 entre 5.8 e 6.0
  if (!isRed && ideb25 != null && ideb25 >= 5.8 && ideb25 <= 6.0) {
    isYellow = true;
    reasons.push(`IDEB 2025 em faixa de atenção (${ideb25.toFixed(1).replace('.', ',')})`);
  }

  if (isRed) {
    return {
      level: 'VERMELHO',
      reasons,
      badgeBg: 'bg-rose-100 text-rose-800 border-rose-300',
      badgeText: 'ALERTA CRÍTICO',
      badgeBorder: 'border-rose-500'
    };
  }

  if (isYellow) {
    return {
      level: 'AMARELO',
      reasons,
      badgeBg: 'bg-amber-100 text-amber-800 border-amber-300',
      badgeText: 'ATENÇÃO',
      badgeBorder: 'border-amber-500'
    };
  }

  return {
    level: 'NORMAL',
    reasons: ['Desempenho regular / satisfatório'],
    badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    badgeText: 'REGULAR',
    badgeBorder: 'border-emerald-400'
  };
}

export function calcGap(mat: number | null | undefined, lp: number | null | undefined): number | null {
  if (mat == null || lp == null) return null;
  return Number((mat - lp).toFixed(2));
}

export function calcNetworkYearAverages(escolas: Escola[], year: '21' | '23' | '25') {
  const matKey = `mat_${year}` as keyof Escola;
  const lpKey = `lp_${year}` as keyof Escola;
  const nKey = `n_${year}` as keyof Escola;

  const validMat = escolas.map(e => e[matKey] as number | null).filter((v): v is number => v != null);
  const validLp = escolas.map(e => e[lpKey] as number | null).filter((v): v is number => v != null);
  const validN = escolas.map(e => e[nKey] as number | null).filter((v): v is number => v != null);

  const avgMat = validMat.length > 0 ? validMat.reduce((a, b) => a + b, 0) / validMat.length : null;
  const avgLp = validLp.length > 0 ? validLp.reduce((a, b) => a + b, 0) / validLp.length : null;
  const avgN = validN.length > 0 ? validN.reduce((a, b) => a + b, 0) / validN.length : null;

  return {
    avgMat: avgMat ? Number(avgMat.toFixed(2)) : null,
    avgLp: avgLp ? Number(avgLp.toFixed(2)) : null,
    avgN: avgN ? Number(avgN.toFixed(2)) : null,
    gap: (avgMat && avgLp) ? Number((avgMat - avgLp).toFixed(2)) : null
  };
}

export function calcSectorYearAverages(escolas: Escola[], setor: SetorName, year: '21' | '23' | '25') {
  const sectorEscolas = escolas.filter(e => e.setor === setor);
  return calcNetworkYearAverages(sectorEscolas, year);
}
