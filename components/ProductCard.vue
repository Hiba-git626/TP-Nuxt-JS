<script setup>
const props = defineProps({ product: { type: Object, required: true } })
const formatPrice = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Number(value || 0))
const rating = computed(() => Number(props.product.rating?.rate || 0))
</script>

<template>
  <article class="product-card group">
    <NuxtLink :to="`/products/${product.id}`" class="product-image-link focus-ring" :aria-label="`Voir ${product.title}`">
      <div class="product-image-wrap">
        <span class="product-tag">{{ product.category }}</span>
        <img :src="product.image" :alt="product.title" loading="lazy" class="product-image transition duration-500 group-hover:scale-105" />
      </div>
    </NuxtLink>
    <div class="product-card-copy">
      <div class="product-rating"><span aria-hidden="true">★</span> {{ rating.toFixed(1) }} <small>({{ product.rating?.count || 0 }})</small></div>
      <NuxtLink :to="`/products/${product.id}`" class="product-title-link"><h3>{{ product.title }}</h3></NuxtLink>
      <div class="product-card-bottom"><span class="product-price">{{ formatPrice(product.price) }}</span><NuxtLink :to="`/products/${product.id}`" class="product-details-link focus-ring">Voir le produit <span>↗</span></NuxtLink></div>
    </div>
  </article>
</template>

<style scoped>
.product-card{overflow:hidden;border:1px solid #e9e6dc;border-radius:15px;background:#fff;transition:transform .25s ease,box-shadow .25s ease}.product-card:hover{transform:translateY(-4px);box-shadow:0 18px 45px #19342b12}.product-image-link{display:block}.product-image-wrap{position:relative;display:grid;place-items:center;height:245px;overflow:hidden;background:#f3f2ed}.product-tag{position:absolute;z-index:1;top:13px;left:13px;max-width:75%;overflow:hidden;border:1px solid #e0e3d8;border-radius:20px;padding:5px 9px;background:#fff9;color:#67725f;font-size:8px;text-overflow:ellipsis;text-transform:capitalize;white-space:nowrap;backdrop-filter:blur(4px)}.product-image{width:73%;height:73%;object-fit:contain;mix-blend-mode:multiply}.product-card-copy{padding:15px 16px 16px}.product-rating{color:#647c50;font-size:10px}.product-rating span{color:#c49b3d}.product-rating small{color:#a0a39a}.product-title-link h3{height:40px;overflow:hidden;margin:8px 0 14px;color:#213a32;font-family:Manrope,Arial,sans-serif;font-size:13px;font-weight:700;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.product-card-bottom{display:flex;align-items:center;justify-content:space-between;gap:8px;border-top:1px solid #efeee8;padding-top:12px}.product-price{color:#244a3d;font-family:Manrope,Arial,sans-serif;font-size:15px;font-weight:800}.product-details-link{display:flex;align-items:center;gap:7px;color:#6e815f;font-size:9px;font-weight:700}.product-details-link span{font-size:13px}@media(max-width:640px){.product-image-wrap{height:185px}.product-card-copy{padding:12px}.product-title-link h3{font-size:12px}}
</style>
