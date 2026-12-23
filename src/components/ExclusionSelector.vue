<template>
    <div
        v-if="analysis.modelId === 'custom'"
        class="bg-black/20 border border-[rgb(185_157_117/0.1)] rounded-[20px] !p-5"
    >
        <button
            type="button"
            class="w-full flex items-center justify-between !gap-2.5 text-left"
            :aria-expanded="expanded"
            @click="expanded = !expanded"
        >
            <div class="flex items-center !gap-2.5">
                <v-icon color="#B99D75" size="20">mdi-cancel</v-icon>
                <h3 class="text-talos-cream text-base max-sm:!text-sm font-semibold !m-0">Critérios de Exclusão</h3>
                <v-chip v-if="totalExclusions > 0" size="x-small" variant="tonal" color="#ef4444">
                    {{ totalExclusions }} {{ totalExclusions === 1 ? 'veto' : 'vetos' }}
                </v-chip>
            </div>
            <v-icon color="#B99D75" size="20">{{ expanded ? 'mdi-chevron-up' : 'mdi-chevron-down' }}</v-icon>
        </button>

        <v-expand-transition>
            <div v-show="expanded">
                <p class="text-[rgb(255_252_239/0.6)] !text-xs !m-0 !mt-4 !mb-4">
                    Defina setores, ações ou empresas que devem ser vetados da otimização, mesmo que estejam selecionados.
                </p>

                <div class="flex flex-col !gap-3">
                    <div
                        v-for="item in exclusionOptions"
                        :key="item.key"
                        class="flex flex-col !gap-3 !p-3 rounded-xl border border-[rgb(185_157_117/0.12)] bg-black/25"
                    >
                        <div class="flex items-start !gap-3">
                            <v-icon color="#B99D75" size="18" class="!mt-0.5">{{ item.icon }}</v-icon>
                            <div>
                                <p class="text-talos-cream !text-sm font-medium !m-0">{{ item.label }}</p>
                                <p class="text-[rgb(255_252_239/0.55)] !text-xs !m-0 !mt-1">{{ item.description }}</p>
                            </div>
                        </div>

                        <v-autocomplete
                            :model-value="analysis.exclusions[item.key]"
                            :items="item.items"
                            :placeholder="item.placeholder"
                            :loading="stocks.loading"
                            :menu-props="{ contentClass: 'talos-action-menu' }"
                            variant="outlined"
                            density="compact"
                            color="#B99D75"
                            class="talos-v-custom-input"
                            multiple
                            chips
                            closable-chips
                            clearable
                            hide-details
                            no-data-text="Nenhuma opção disponível"
                            @update:model-value="analysis.setExclusion(item.key, $event ?? [])"
                        >
                            <template #chip="{ props, item: chip }">
                                <v-chip
                                    v-bind="props"
                                    size="small"
                                    variant="tonal"
                                    color="#B99D75"
                                    class="!text-[11px]"
                                >
                                    {{ chip.title }}
                                </v-chip>
                            </template>
                        </v-autocomplete>
                    </div>
                </div>
            </div>
        </v-expand-transition>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useAnalysisStore } from '@/stores/analysisStore';
import { useStocksStore } from '@/stores/stocksStore';
import type { ExclusionConfig } from '@/types/types';

const analysis = useAnalysisStore();
const stocks = useStocksStore();
const expanded = ref(true);

const totalExclusions = computed(
    () =>
        analysis.exclusions.sectors.length +
        analysis.exclusions.symbols.length +
        analysis.exclusions.companies.length,
);

onMounted(() => {
    if (stocks.symbols.length === 0) {
        stocks.loadStocks();
    }
});

function uniqueSorted(values: (string | undefined)[]): string[] {
    return Array.from(new Set(values.filter((v): v is string => !!v && v.trim() !== ''))).sort();
}

const sectorItems = computed(() => uniqueSorted(stocks.symbols.map(s => s.sector)));
const symbolItems = computed(() => uniqueSorted(stocks.symbols.map(s => s.symbol)));
const companyItems = computed(() => uniqueSorted(stocks.symbols.map(s => s.company)));

const exclusionOptions = computed<{
    key: keyof ExclusionConfig;
    label: string;
    description: string;
    icon: string;
    placeholder: string;
    items: string[];
}[]>(() => [
    {
        key: 'sectors',
        label: 'Vetar setores',
        description: 'Nenhuma ação dos setores vetados será considerada na carteira.',
        icon: 'mdi-domain-off',
        placeholder: 'Selecione os setores',
        items: sectorItems.value,
    },
    {
        key: 'symbols',
        label: 'Vetar ações',
        description: 'Os tickers vetados são removidos da otimização.',
        icon: 'mdi-chart-line-variant',
        placeholder: 'Selecione as ações',
        items: symbolItems.value,
    },
    {
        key: 'companies',
        label: 'Vetar empresas',
        description: 'Todas as ações da empresa vetada são removidas (ex.: PETR3 e PETR4).',
        icon: 'mdi-office-building-remove-outline',
        placeholder: 'Selecione as empresas',
        items: companyItems.value,
    },
]);
</script>
