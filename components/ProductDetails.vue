<script setup>
const props = defineProps({ product: { type: Object, required: true } })
const formatPrice = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Number(value || 0))
const rating = computed(() => Number(props.product.rating?.rate || 0))
</script>

<template>
  <section class="product-details container-wide">
    <div class="details-image-panel">
      <span class="image-index">SORA OBJECTS · Nº {{ String(product.id).padStart(2, '0') }}</span>
      <img :src="product.image" :alt="product.title" class="details-image" />
      <span class="image-caption">A closer look at the details.</span>
    </div>
    <div class="details-copy">
      <div class="details-breadcrumb"><NuxtLink to="/products">Boutique</NuxtLink><span>/</span><span class="capitalize">{{ product.category }}</span></div>
      <p class="eyebrow details-eyebrow">A SIMPLE, WELL-CHOSEN THING</p>
      <h1 class="display-title">{{ product.title }}</h1>
      <div class="details-rating"><span aria-hidden="true">★★★★★</span><b>{{ rating.toFixed(1) }}</b><small>· {{ product.rating?.count || 0 }} avis</small></div>
      <p class="details-price">{{ formatPrice(product.price) }}</p>
      <div class="details-divider"></div>
      <p class="details-description">{{ product.description }}</p>
      <div class="details-meta"><span>CATÉGORIE</span><b class="capitalize">{{ product.category }}</b></div>
      <div class="details-meta"><span>RÉFÉRENCE</span><b>#{{ product.id }}</b></div>
      <NuxtLink to="/products" class="back-to-shop focus-ring"><span>←</span> Retour à tous les produits</NuxtLink>
      <p class="details-footnote">Une fiche détaillée, directement depuis notre catalogue de démonstration Fake Store API.</p>
    </div>
  </section>
</template>

<style scoped>
.product-details{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(36px,8vw,110px);padding-top:48px;padding-bottom:35px}.details-image-panel{position:relative;display:grid;place-items:center;min-height:550px;overflow:hidden;border-radius:4px;background:#f0eee7}.details-image{width:66%;height:65%;object-fit:contain;mix-blend-mode:multiply}.image-index,.image-caption{position:absolute;left:23px;color:#7d8779;font-size:8px;letter-spacing:.14em}.image-index{top:22px}.image-caption{bottom:22px;font-family:Georgia,serif;font-size:12px;font-style:italic;letter-spacing:0}.details-copy{align-self:center;max-width:490px;padding:25px 0}.details-breadcrumb{display:flex;gap:11px;color:#8e968b;font-size:10px}.details-breadcrumb a{color:#597052}.details-eyebrow{margin:48px 0 13px;color:#7c9165}.details-copy h1{margin:0;color:#213a32;font-size:clamp(30px,4vw,48px);font-weight:600;line-height:1.1}.details-rating{display:flex;align-items:center;gap:8px;margin-top:19px;color:#a0a399;font-size:10px}.details-rating span{color:#bd9843;letter-spacing:.12em}.details-rating b{color:#445b42}.details-rating small{font-size:10px}.details-price{margin:27px 0;color:#244a3d;font-family:Manrope,Arial,sans-serif;font-size:25px;font-weight:700}.details-divider{height:1px;background:#e2e1d8}.details-description{margin:23px 0 30px;color:#667168;font-size:13px;line-height:1.9}.details-meta{display:flex;justify-content:space-between;border-top:1px solid #e7e5dc;padding:12px 0;color:#81897d;font-size:8px;letter-spacing:.1em}.details-meta b{color:#354b3c;font-size:10px;letter-spacing:0}.capitalize{text-transform:capitalize}.back-to-shop{display:inline-flex;align-items:center;gap:12px;margin-top:32px;border:1px solid #cfd6c9;border-radius:30px;padding:13px 18px;color:#385b48;font-size:10px;font-weight:700}.back-to-shop span{font-size:16px}.details-footnote{max-width:320px;margin-top:22px;color:#9ba095;font-size:9px;line-height:1.6}@media(max-width:800px){.product-details{grid-template-columns:1fr;gap:20px;padding-top:25px}.details-image-panel{min-height:390px}.details-copy{padding-top:10px}.details-eyebrow{margin-top:28px}}@media(max-width:500px){.details-image-panel{min-height:320px}.details-image{width:60%;height:60%}.details-copy h1{font-size:32px}}
</style>
