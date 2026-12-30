export interface ChainStep {
  index: number;
  value: number;
  leftIndex: number;
  rightIndex: number;
  leftValue: number;
  rightValue: number;
  operation: "dublare" | "adunare";
}

export interface AdditionChainResult {
  target: number;
  values: number[];
  steps: ChainStep[];
  length: number;
}

export function buildStepsFromValues(values: number[]): ChainStep[] {
  const steps: ChainStep[] = [];
  for (let i = 1; i < values.length; i++) {
    const val = values[i];
    let leftIndex = 0;
    let rightIndex = 0;
    let found = false;

    // Prefer exact doubling when available (a[j] + a[j] === val)
    for (let j = i - 1; j >= 0; j--) {
      if (values[j] * 2 === val) {
        leftIndex = j;
        rightIndex = j;
        found = true;
        break;
      }
    }

    if (!found) {
      for (let j = i - 1; j >= 0 && !found; j--) {
        for (let k = j; k >= 0; k--) {
          if (values[j] + values[k] === val) {
            leftIndex = j;
            rightIndex = k;
            found = true;
            break;
          }
        }
      }
    }

    steps.push({
      index: i,
      value: val,
      leftIndex,
      rightIndex,
      leftValue: values[leftIndex],
      rightValue: values[rightIndex],
      operation: leftIndex === rightIndex ? "dublare" : "adunare",
    });
  }
  return steps;
}

export function computeBinaryChain(target: number): AdditionChainResult {
  if (target <= 1) {
    return { target: 1, values: [1], steps: [], length: 0 };
  }

  const bits = target.toString(2);
  const values: number[] = [1];
  let current = 1;

  for (let i = 1; i < bits.length; i++) {
    current = current * 2;
    values.push(current);
    if (bits[i] === "1") {
      current = current + 1;
      values.push(current);
    }
  }

  const steps = buildStepsFromValues(values);
  return {
    target,
    values,
    steps,
    length: values.length - 1,
  };
}

export function hammingWeight(n: number): number {
  let count = 0;
  let x = n;
  while (x > 0) {
    count += x & 1;
    x >>= 1;
  }
  return count;
}

/**
 * Computes an exact shortest addition chain via Iterative Deepening DFS
 * with standard upper-bound pruning (a_last * 2^(remaining) >= target).
 * Fast and exact for targets up to 255.
 */
export function computeOptimalChain(target: number): AdditionChainResult {
  if (target <= 1) {
    return { target: 1, values: [1], steps: [], length: 0 };
  }
  if (target === 2) {
    const values = [1, 2];
    return { target, values, steps: buildStepsFromValues(values), length: 1 };
  }

  const binaryResult = computeBinaryChain(target);
  const minLen = Math.ceil(Math.log2(target));
  const maxLen = binaryResult.length;

  let best: number[] | null = null;

  function dfs(chain: number[], depth: number, limit: number): boolean {
    const last = chain[depth];
    const remaining = limit - depth;

    if (last === target) {
      best = chain.slice(0, depth + 1);
      return true;
    }

    if (remaining === 0) return false;
    if (last * (1 << remaining) < target) return false;

    // Try distinct sums strictly greater than last, largest first for faster convergence
    const candidates: number[] = [];
    const seen = new Set<number>();

    for (let i = depth; i >= 0; i--) {
      const ai = chain[i];
      if (ai * 2 <= last) break;
      for (let j = i; j >= 0; j--) {
        const sum = ai + chain[j];
        if (sum <= last) break;
        if (sum > target) continue;
        if (sum * (1 << (remaining - 1)) < target) continue;
        if (!seen.has(sum)) {
          seen.add(sum);
          candidates.push(sum);
        }
      }
    }

    candidates.sort((a, b) => b - a);

    for (let idx = 0; idx < candidates.length; idx++) {
      chain[depth + 1] = candidates[idx];
      if (dfs(chain, depth + 1, limit)) {
        return true;
      }
    }

    return false;
  }

  const working = new Array<number>(maxLen + 1).fill(0);
  working[0] = 1;
  working[1] = 2;

  for (let limit = minLen; limit < maxLen; limit++) {
    if (dfs(working, 1, limit)) {
      break;
    }
  }

  const chosen = best ?? binaryResult.values;
  return {
    target,
    values: chosen,
    steps: buildStepsFromValues(chosen),
    length: chosen.length - 1,
  };
}
