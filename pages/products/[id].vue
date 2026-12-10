<script setup>
definePageMeta({ layout: 'product' })
const route = useRoute()
const config = useRuntimeConfig()
const { data: product, pending, error, refresh } = await useFetch(() => `${config.public.fakeStoreApi}/products/${route.params.id}`, {
  key: `product-${route.params.id}`,
  default: () => null,
})

useSeoMeta({
  title: () => product.value ? `${product.value.title} — Sora` : 'Détail produit — Sora',
  description: () => product.value?.description || 'Découvre les détails du produit dans Sora Shop.',
})
</script>

<template>
  <div>
    <div v-if="pending" class="container-wide detail-state"><span class="loader"></span><p>On prépare la fiche produit…</p></div>
    <div v-else-if="error || !product" class="container-wide detail-state"><h1>Produit introuvable</h1><p>La fiche demandée n’est pas disponible pour le moment.</p><button class="retry-button" @click="refresh()">Réessayer</button><NuxtLink to="/products" class="back-link">← Retour au catalogue</NuxtLink></div>
    <ProductDetails v-else :product="product" />
  </div>
</template>

<style scoped>
.detail-state{display:grid;min-height:55vh;place-content:center;justify-items:center;gap:12px;color:#798477;text-align:center;font-size:11px}.detail-state h1{margin:0;color:#244a3d;font-family:Manrope,Arial,sans-serif;font-size:27px}.loader{width:28px;height:28px;border:2px solid #dfe5da;border-top-color:#70875a;border-radius:50%;animation:spin .8s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}.retry-button{border:1px solid #c8d0c1;border-radius:25px;padding:8px 14px;background:transparent;color:#54704b;font-size:9px}.back-link{margin-top:7px;color:#4d6f4d;font-size:10px}
</style>
