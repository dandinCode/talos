<template>
  <div class="talos-auth-shell px-5">
    <div class="talos-auth-card !w-[520px] !max-w-full !p-10 text-center">
      <div class="flex items-center justify-center gap-3 !mb-8">
        <img
          src="@/assets/talos_logo.png"
          alt="Talos"
          class="w-12 h-12 drop-shadow-[0_0_16px_rgb(185_157_117/0.35)]"
        />
        <span class="text-2xl font-bold text-talos-gold tracking-tight">Talos</span>
      </div>

      <p class="talos-glow-text !text-[4rem] !font-bold text-talos-gold !leading-none !m-0 !mb-4">404</p>

      <h1 class="!text-[1.75rem] !font-bold !text-white !m-0 !mb-3">
        Página não encontrada
      </h1>

      <p class="!text-[rgb(255_252_239/0.75)] !text-base !leading-relaxed !m-0 !mb-8">
        O endereço
        <strong class="text-talos-gold font-semibold break-all">{{ route.fullPath }}</strong>
        não existe ou foi removido.
      </p>

      <div class="flex justify-center !gap-3 max-sm:flex-col">
        <v-btn
          variant="outlined"
          color="#B99D75"
          class="normal-case !rounded-[48px] !font-semibold"
          @click="goBack"
        >
          <template #prepend>
            <v-icon>mdi-arrow-left</v-icon>
          </template>
          Voltar
        </v-btn>
        <v-btn
          class="!bg-gradient-to-br !from-talos-gold !to-[#9b835f] !text-talos-bg !font-bold normal-case !rounded-[48px]"
          :to="{ name: 'Dashboard' }"
        >
          <template #prepend>
            <v-icon>mdi-view-dashboard-outline</v-icon>
          </template>
          Ir para o Dashboard
        </v-btn>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

function goBack() {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push({ name: 'home' })
  }
}
</script>
