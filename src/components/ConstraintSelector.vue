<template>
    <div
        v-if="analysis.modelId === 'custom'"
        class="bg-black/20 border border-[rgb(185_157_117/0.1)] rounded-[20px] !p-5 !mt-4"
    >
        <button
            type="button"
            class="w-full flex items-center justify-between !gap-2.5 text-left"
            :aria-expanded="expanded"
            @click="expanded = !expanded"
        >
            <div class="flex items-center !gap-2.5">
                <v-icon color="#B99D75" size="20">mdi-shield-lock-outline</v-icon>
                <h3 class="text-talos-cream text-base max-sm:!text-sm font-semibold !m-0">Restrições do Modelo</h3>
            </div>
            <v-icon color="#B99D75" size="20">{{ expanded ? 'mdi-chevron-up' : 'mdi-chevron-down' }}</v-icon>
        </button>

        <v-expand-transition>
            <div v-show="expanded">
                <p class="text-[rgb(255_252_239/0.6)] !text-xs !m-0 !mt-4 !mb-4">
                    Escolha quais restrições de programação linear serão aplicadas na otimização.
                </p>

                <div class="flex flex-col !gap-3">
                    <div
                        v-for="item in constraintOptions"
                        :key="item.key"
                        class="flex flex-col !gap-3 !p-3 rounded-xl border border-[rgb(185_157_117/0.12)] bg-black/25"
                    >
                        <div class="flex items-start !gap-3">
                            <v-switch
                                :model-value="analysis.constraints[item.key]"
                                color="#B99D75"
                                density="compact"
                                hide-details
                                @update:model-value="analysis.setConstraint(item.key, Boolean($event))"
                            />
                            <div>
                                <p class="text-talos-cream !text-sm font-medium !m-0">{{ item.label }}</p>
                                <p class="text-[rgb(255_252_239/0.55)] !text-xs !m-0 !mt-1">{{ item.description }}</p>
                            </div>
                        </div>

                        <v-text-field
                            v-if="item.key === 'useMinAssets' && analysis.constraints.useMinAssets"
                            :model-value="analysis.minAssets"
                            type="number"
                            label="Quantidade mínima de ativos"
                            variant="outlined"
                            density="compact"
                            color="#B99D75"
                            class="talos-v-custom-input"
                            :min="MIN_ASSETS_LOWER_BOUND"
                            :max="MIN_ASSETS_UPPER_BOUND"
                            :hint="`Cada ativo escolhido recebe no mínimo ${MIN_ASSET_WEIGHT_PERCENT}% da carteira.`"
                            persistent-hint
                            @update:model-value="analysis.setMinAssets(Number($event))"
                        />
                    </div>
                </div>
            </div>
        </v-expand-transition>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {
    useAnalysisStore,
    MIN_ASSETS_LOWER_BOUND,
    MIN_ASSETS_UPPER_BOUND,
    MIN_ASSET_WEIGHT_PERCENT,
} from '@/stores/analysisStore';
import type { ConstraintConfig } from '@/types/types';

const analysis = useAnalysisStore();
const expanded = ref(true);

const constraintOptions: {
    key: keyof ConstraintConfig;
    label: string;
    description: string;
}[] = [
    {
        key: 'useRiskLimit',
        label: 'Limite de risco',
        description: 'A carteira não pode ultrapassar o risco aceitável (volatilidade ponderada).',
    },
    {
        key: 'useSectorCap',
        label: 'Limite por setor',
        description: 'Nenhum setor pode concentrar mais do que o percentual máximo definido.',
    },
    {
        key: 'useFullAllocation',
        label: 'Alocação total',
        description: 'Todo o capital deve ser distribuído entre os ativos (100%).',
    },
    {
        key: 'requireMinSectors',
        label: 'Diversificação mínima',
        description: 'Exige pelo menos 5 setores diferentes na seleção de ações.',
    },
    {
        key: 'useMinAssets',
        label: 'Quantidade mínima de ativos',
        description: 'A carteira otimizada deve conter pelo menos a quantidade de ativos definida.',
    },
];
</script>
