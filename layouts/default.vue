<script setup>
const route = useRoute()
const navItems = [
  { label: 'Accueil', to: '/' },
  { label: 'Boutique', to: '/products' },
  { label: 'À propos', to: '/about' },
]
</script>

<template>
  <div class="page-shell">
    <div class="announcement-bar">UNE SÉLECTION FAITE POUR DURER <span>✳</span> LIVRAISON OFFERTE DÈS 100 $</div>
    <header class="site-header">
      <div class="container-wide header-inner">
        <NuxtLink to="/" class="brand focus-ring" aria-label="Sora, accueil">
          <span class="brand-symbol"><i></i><i></i><i></i></span>
          <span>SORA<span class="brand-period">.</span></span>
        </NuxtLink>
        <nav class="main-nav" aria-label="Navigation principale">
          <NuxtLink v-for="item in navItems" :key="item.to" :to="item.to" :class="{ active: route.path === item.to || (item.to === '/products' && route.path.startsWith('/products')) }" class="focus-ring">{{ item.label }}</NuxtLink>
        </nav>
        <NuxtLink to="/products" class="header-action focus-ring"><span>Explorer</span><span aria-hidden="true">↗</span></NuxtLink>
      </div>
    </header>
    <main><slot /></main>
    <footer class="site-footer">
      <div class="container-wide footer-inner">
        <NuxtLink to="/" class="brand footer-brand"><span class="brand-symbol"><i></i><i></i><i></i></span><span>SORA<span class="brand-period">.</span></span></NuxtLink>
        <p>Des essentiels bien choisis, pour les jours ordinaires.</p>
        <div class="footer-links"><NuxtLink to="/products">La boutique</NuxtLink><NuxtLink to="/about">Notre histoire</NuxtLink></div>
        <span class="footer-copy">© {{ new Date().getFullYear() }} Sora Shop</span>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.announcement-bar{height:29px;display:flex;align-items:center;justify-content:center;gap:14px;background:#244a3d;color:#f7f5eb;font-size:9px;font-weight:700;letter-spacing:.14em}.announcement-bar span{color:#d4f16a;font-size:13px}.site-header{position:relative;z-index:5;background:#f6f4ee;border-bottom:1px solid #e7e4db}.header-inner{height:82px;display:flex;align-items:center;justify-content:space-between}.brand{display:flex;align-items:center;gap:10px;color:#20392e;font-family:Manrope,Arial,sans-serif;font-size:19px;font-weight:800;letter-spacing:.12em}.brand-period{color:#718a54}.brand-symbol{position:relative;width:30px;height:30px;display:flex;align-items:flex-end;gap:3px;padding:4px;border:1px solid #adc19a;border-radius:50% 50% 45% 45%;transform:rotate(-8deg)}.brand-symbol i{display:block;width:4px;border-radius:5px;background:#718a54}.brand-symbol i:nth-child(1){height:9px}.brand-symbol i:nth-child(2){height:16px}.brand-symbol i:nth-child(3){height:11px}.main-nav{display:flex;align-items:center;gap:38px}.main-nav a{position:relative;padding:12px 0;color:#7c8176;font-size:12px;transition:color .2s}.main-nav a:hover,.main-nav a.active{color:#244a3d}.main-nav a.active:after{position:absolute;bottom:2px;left:0;width:17px;height:2px;background:#769052;content:''}.header-action{display:flex;align-items:center;gap:18px;border:1px solid #d8ddd0;border-radius:30px;padding:11px 15px;color:#244a3d;font-size:11px;font-weight:700}.header-action span:last-child{font-size:15px}.site-footer{margin-top:90px;border-top:1px solid #e6e4dc;background:#f0eee6}.footer-inner{display:grid;grid-template-columns:1fr 1.5fr 1.4fr auto;align-items:center;gap:25px;min-height:105px}.footer-brand{font-size:15px}.footer-brand .brand-symbol{width:25px;height:25px}.footer-inner p,.footer-copy{color:#82877b;font-size:10px}.footer-links{display:flex;gap:22px;color:#687367;font-size:10px}.footer-links a:hover{color:#244a3d}@media(max-width:680px){.announcement-bar{font-size:7px;gap:8px}.header-inner{height:67px}.brand{font-size:16px}.brand-symbol{width:27px;height:27px}.main-nav{gap:14px}.main-nav a{font-size:10px}.header-action{gap:6px;padding:9px 10px;font-size:9px}.footer-inner{grid-template-columns:1fr auto;gap:10px;padding-block:20px}.footer-inner p{grid-column:1/-1;grid-row:2;margin:0}.footer-links{grid-column:1/-1;grid-row:3}.footer-copy{grid-column:2;grid-row:1}}
</style>
