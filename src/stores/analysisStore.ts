import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { ConstraintConfig, ExclusionConfig, StockSymbol } from '@/types/types';

export const DEFAULT_CONSTRAINTS: ConstraintConfig = {
  useRiskLimit: true,
  useSectorCap: true,
  useFullAllocation: true,
  requireMinSectors: true,
};

export const DEFAULT_EXCLUSIONS: ExclusionConfig = {
  sectors: [],
  symbols: [],
  companies: [],
};

export const useAnalysisStore = defineStore('analysisStore', () => {
  const selectedSymbols = ref<string[]>([]);
  const start = ref<string>('');
  const end = ref<string>('');
  const acceptableRisk = ref<number | null>(null);
  const modelId = ref<string>('1.0');
  const constraints = ref<ConstraintConfig>({ ...DEFAULT_CONSTRAINTS });
  const exclusions = ref<ExclusionConfig>({
    sectors: [...DEFAULT_EXCLUSIONS.sectors],
    symbols: [...DEFAULT_EXCLUSIONS.symbols],
    companies: [...DEFAULT_EXCLUSIONS.companies],
  });

  function toggleSymbol(symbol: string) {
    const i = selectedSymbols.value.indexOf(symbol);
    if (i >= 0) {
      selectedSymbols.value.splice(i, 1);
    } else {
      selectedSymbols.value.push(symbol);
    }
  }

  function selectAll(symbols: string[]) {
    selectedSymbols.value = [...symbols];
  }

  function clearSelection() {
    selectedSymbols.value = [];
  }

  function setModelId(id: string) {
    modelId.value = id;
  }

  function setConstraint<K extends keyof ConstraintConfig>(key: K, value: ConstraintConfig[K]) {
    constraints.value[key] = value;
  }

  function resetConstraints() {
    constraints.value = { ...DEFAULT_CONSTRAINTS };
  }

  function setExclusion<K extends keyof ExclusionConfig>(key: K, values: ExclusionConfig[K]) {
    exclusions.value[key] = [...values];
  }

  function isExcluded(stock: Pick<StockSymbol, 'symbol' | 'sector' | 'company'>): boolean {
    const { sectors, symbols, companies } = exclusions.value;
    return (
      symbols.includes(stock.symbol) ||
      (!!stock.sector && sectors.includes(stock.sector)) ||
      (!!stock.company && companies.includes(stock.company))
    );
  }

  function resetExclusions() {
    exclusions.value = {
      sectors: [...DEFAULT_EXCLUSIONS.sectors],
      symbols: [...DEFAULT_EXCLUSIONS.symbols],
      companies: [...DEFAULT_EXCLUSIONS.companies],
    };
  }

  return {
    selectedSymbols,
    start,
    end,
    acceptableRisk,
    modelId,
    constraints,
    exclusions,
    toggleSymbol,
    selectAll,
    clearSelection,
    setModelId,
    setConstraint,
    resetConstraints,
    setExclusion,
    isExcluded,
    resetExclusions,
  }
})
