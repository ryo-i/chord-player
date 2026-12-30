// コードの構成音を、ルートからの半音差で組み立てる

export const voicingNames = ['基本形', '第1転回', '第2転回', '第3転回'];

const toOffsets = (chordKeys: number[]): number[] => chordKeys.map((key) => key - 1);

const isTension = (offset: number): boolean => offset >= 12;

// そのコードで使える最大の転回
export const maxInversion = (chordKeys: number[]): number => {
  const coreCount = toOffsets(chordKeys).filter((offset) => !isTension(offset)).length;
  return Math.min(coreCount - 1, 3);
};

export const hasTension = (chordKeys: number[]): boolean => toOffsets(chordKeys).some(isTension);

// ルートを固定したまま、バスになる音以降を1オクターブ下げる
export const voiceChord = (chordKeys: number[], inversion: number, compactTension = false): number[] => {
  const offsets = toOffsets(chordKeys);
  const applied = Math.min(inversion, maxInversion(chordKeys));
  const core = offsets
    .filter((offset) => !isTension(offset))
    .map((offset, i) => (applied > 0 && i >= applied ? offset - 12 : offset));
  const bass = Math.min(...core);
  const tensions = offsets
    .filter(isTension)
    .map((offset) => (compactTension ? bass + ((offset - bass) % 12) : offset));
  return [...core, ...tensions].sort((a, b) => a - b);
};

// 2つの和音のあいだの移動量
export const movement = (from: number[], to: number[]): number => {
  if (from.length === to.length) {
    return from.reduce((sum, note, i) => sum + Math.abs(note - to[i]), 0);
  }
  const nearest = (notes: number[], others: number[]) =>
    notes.reduce((sum, note) => sum + Math.min(...others.map((other) => Math.abs(note - other))), 0);
  return nearest(from, to) + nearest(to, from);
};

// 半音で隣り合う音の組の数
export const clashes = (notes: number[]): number =>
  notes.filter((note, i) => i > 0 && note - notes[i - 1] === 1).length;

const clashPenalty = 3;

export interface RecommendedStep {
  root: number;
  notes: number[];
  inversion: number;
  compactTension: boolean;
}

// 進行の各ステップについて、移動量が小さい転回とテンションの配置を選ぶ。値はキーからの半音差
export const recommendVoicings = (
  steps: { offset: number; chordKeys: number[] }[],
  minOffset: number,
  maxOffset: number,
): RecommendedStep[] => {
  const result: RecommendedStep[] = [];
  const useTension = steps.some((step) => hasTension(step.chordKeys));
  steps.forEach((step, index) => {
    if (index === 0) {
      const voiced = voiceChord(step.chordKeys, 0);
      const compactTension = hasTension(step.chordKeys) && voiced[voiced.length - 1] + step.offset > maxOffset;
      const notes = voiceChord(step.chordKeys, 0, compactTension).map((n) => n + step.offset);
      result.push({ root: step.offset, notes, inversion: 0, compactTension });
      return;
    }
    const prev = result[index - 1].notes;
    const layouts = hasTension(step.chordKeys) ? [false, true] : [false];
    let best: RecommendedStep | null = null;
    let bestScore = Infinity;
    let bestCommon = -1;
    for (let inversion = 0; inversion <= maxInversion(step.chordKeys); inversion++) {
      for (const compactTension of layouts) {
        const voiced = voiceChord(step.chordKeys, inversion, compactTension);
        const penalty = useTension ? clashes(voiced) * clashPenalty : 0;
        for (const octave of [0, -12, 12, -24, 24]) {
          const root = step.offset + octave;
          const notes = voiced.map((n) => n + root);
          if (notes[0] < minOffset || notes[notes.length - 1] > maxOffset) continue;
          const score = movement(prev, notes) + penalty;
          const common = notes.filter((n) => prev.includes(n)).length;
          if (score < bestScore || (score === bestScore && common > bestCommon)) {
            best = { root, notes, inversion, compactTension };
            bestScore = score;
            bestCommon = common;
          }
        }
      }
    }
    result.push(best);
  });
  return result;
};
