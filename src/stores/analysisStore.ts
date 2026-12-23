import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { ConstraintConfig, ExclusionConfig, StockSymbol } from '@/types/types';

export const DEFAULT_CONSTRAINTS: ConstraintConfig = {
  useRiskLimit: true,
  useSectorCap: true,
  useFullAllocation: true,
  requireMinSectors: true,
  useMinAssets: false,
};

export const MIN_ASSETS_LOWER_BOUND = 2;
export const MIN_ASSETS_UPPER_BOUND = 50;
export const MIN_ASSET_WEIGHT_PERCENT = 2;
export const DEFAULT_MIN_ASSETS = 8;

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
  const minAssets = ref<number>(DEFAULT_MIN_ASSETS);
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
    minAssets.value = DEFAULT_MIN_ASSETS;
  }

  function setMinAssets(value: number) {
    minAssets.value = Number.isFinite(value) ? Math.trunc(value) : DEFAULT_MIN_ASSETS;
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
    minAssets,
    exclusions,
    toggleSymbol,
    selectAll,
    clearSelection,
    setModelId,
    setConstraint,
    resetConstraints,
    setMinAssets,
    setExclusion,
    isExcluded,
    resetExclusions,
  }
})
