<script setup>
const config = useRuntimeConfig()
const search = ref('')
const category = ref('all')
const sort = ref('featured')
const { data: products, pending, error, refresh } = await useFetch(`${config.public.fakeStoreApi}/products`, {
  key: 'products-catalogue',
  default: () => [],
})
const { data: categories } = await useFetch(`${config.public.fakeStoreApi}/products/categories`, {
  key: 'products-categories',
  default: () => [],
})

const visibleProducts = computed(() => {
  const keyword = search.value.trim().toLowerCase()
  let result = (products.value || []).filter((product) => {
    const matchesCategory = category.value === 'all' || product.category === category.value
    const matchesSearch = !keyword || `${product.title} ${product.description} ${product.category}`.toLowerCase().includes(keyword)
    return matchesCategory && matchesSearch
  })
  if (sort.value === 'price-asc') result = [...result].sort((a, b) => a.price - b.price)
  if (sort.value === 'price-desc') result = [...result].sort((a, b) => b.price - a.price)
  if (sort.value === 'rating') result = [...result].sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
  return result
})

useSeoMeta({ title: 'La boutique — Sora', description: 'Explore les vêtements, bijoux et accessoires de notre catalogue.' })
</script>

<template>
  <div class="container-wide catalog-page">
    <div class="catalog-topline"><NuxtLink to="/">Accueil</NuxtLink><span>/</span><span>Boutique</span></div>
    <section class="catalog-heading"><div><p class="eyebrow">SORA OBJECTS · LA SÉLECTION</p><h1 class="display-title">La boutique<span>.</span></h1><p>Des objets du quotidien, choisis avec un regard curieux.</p></div><div class="catalog-count"><b>{{ visibleProducts.length.toString().padStart(2, '0') }}</b><span>PIÈCES</span></div></section>
    <div class="catalog-tools">
      <label class="search-field"><span aria-hidden="true">⌕</span><input v-model="search" type="search" placeholder="Rechercher une pièce…" aria-label="Rechercher un produit" /></label>
      <label class="select-field"><span>Catégorie</span><select v-model="category"><option value="all">Toutes les catégories</option><option v-for="item in categories" :key="item" :value="item">{{ item }}</option></select></label>
      <label class="select-field sort-field"><span>Trier par</span><select v-model="sort"><option value="featured">Sélection</option><option value="price-asc">Prix : croissant</option><option value="price-desc">Prix : décroissant</option><option value="rating">Meilleures notes</option></select></label>
    </div>
    <div v-if="pending" class="catalog-state"><span class="loader"></span><p>La sélection arrive…</p></div>
    <div v-else-if="error" class="catalog-state"><p>Le catalogue n’est pas disponible pour l’instant.</p><button class="retry-button" @click="refresh()">Réessayer</button></div>
    <div v-else-if="visibleProducts.length" class="product-grid catalog-grid"><ProductCard v-for="product in visibleProducts" :key="product.id" :product="product" /></div>
    <div v-else class="catalog-state"><p>Aucun produit ne correspond à cette recherche.</p><button class="retry-button" @click="search = ''; category = 'all'">Effacer les filtres</button></div>
    <div class="catalog-end"><span></span><p>VOUS ÊTES À JOUR · {{ visibleProducts.length }} PRODUITS</p><span></span></div>
  </div>
</template>

<style scoped>
.catalog-page{padding-top:35px;padding-bottom:35px}.catalog-topline{display:flex;gap:10px;color:#a0a398;font-size:9px}.catalog-topline a{color:#61765a}.catalog-heading{display:flex;align-items:end;justify-content:space-between;margin:50px 0 31px}.catalog-heading .eyebrow{margin-bottom:12px;color:#81916e}.catalog-heading h1{margin:0;color:#203c32;font-size:clamp(45px,6vw,70px);font-weight:600}.catalog-heading h1 span{color:#819368}.catalog-heading p{margin:10px 0 0;color:#7f877a;font-size:11px}.catalog-count{display:grid;justify-items:end;color:#8c9588}.catalog-count b{color:#4c6646;font-family:Manrope,Arial,sans-serif;font-size:29px;line-height:1}.catalog-count span{margin-top:6px;font-size:8px;letter-spacing:.15em}.catalog-tools{display:flex;align-items:end;gap:13px;border-top:1px solid #e2e1d7;border-bottom:1px solid #e2e1d7;padding:15px 0;margin-bottom:24px}.search-field{display:flex;align-items:center;gap:8px;flex:1;min-width:150px;height:41px;border:1px solid #dfdfd4;border-radius:7px;padding:0 12px;background:#fff;color:#8e978b}.search-field span{font-size:20px}.search-field input{width:100%;border:0;outline:none;color:#374c3e;font-size:10px}.select-field{display:grid;gap:5px;color:#92988c;font-size:8px}.select-field select{min-width:176px;height:41px;border:1px solid #dfdfd4;border-radius:7px;padding:0 11px;background:#fff;color:#52654f;font-size:9px}.sort-field select{min-width:155px}.catalog-grid{grid-template-columns:repeat(4,minmax(0,1fr));row-gap:17px}.catalog-state{display:grid;min-height:300px;place-content:center;justify-items:center;gap:12px;color:#7b867a;font-size:11px}.loader{width:26px;height:26px;border:2px solid #dfe5da;border-top-color:#70875a;border-radius:50%;animation:spin .8s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}.retry-button{border:1px solid #c8d0c1;border-radius:25px;padding:8px 14px;background:transparent;color:#54704b;font-size:9px}.catalog-end{display:flex;align-items:center;gap:18px;justify-content:center;margin-top:45px;color:#a0a398}.catalog-end span{width:30px;height:1px;background:#d7dbd0}.catalog-end p{font-size:8px;letter-spacing:.13em}@media(max-width:900px){.catalog-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.catalog-tools{flex-wrap:wrap}.search-field{flex-basis:100%}}@media(max-width:640px){.catalog-page{padding-top:25px}.catalog-heading{margin:36px 0 24px}.catalog-heading h1{font-size:48px}.catalog-heading p{max-width:230px;line-height:1.5}.catalog-tools{gap:9px}.select-field{flex:1;min-width:0}.select-field select,.sort-field select{width:100%;min-width:0}.catalog-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.catalog-count b{font-size:24px}}
</style>
