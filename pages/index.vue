<script setup>
const config = useRuntimeConfig()
const { data: products, pending, error, refresh } = await useFetch(`${config.public.fakeStoreApi}/products?limit=4`, {
  key: 'home-featured-products',
  default: () => [],
})

useSeoMeta({
  title: 'Sora — Des essentiels bien choisis',
  description: 'Découvre une sélection de vêtements, accessoires et objets du quotidien.',
})
</script>

<template>
  <div>
    <section class="container-wide home-hero">
      <div class="hero-copy">
        <p class="eyebrow text-forest">LE QUOTIDIEN, EN MIEUX</p>
        <h1 class="display-title">Des pièces simples.<br /><em>De belles histoires.</em></h1>
        <p class="hero-intro">Un vestiaire choisi avec soin, des objets qui trouvent leur place, et juste ce qu’il faut pour commencer.</p>
        <NuxtLink to="/products" class="hero-button focus-ring">Explorer la boutique <span>↗</span></NuxtLink>
        <div class="hero-note"><span class="note-line"></span><span>DES TROUVAILLES POUR TOUS LES JOURS</span></div>
      </div>
      <div class="hero-composition" aria-label="Illustration d’une sélection de produits">
        <div class="hero-photo-back"></div>
        <div class="hero-photo-front"><div class="hero-sun"></div><div class="hero-plant plant-one"></div><div class="hero-plant plant-two"></div><div class="hero-vase"></div><div class="hero-book"></div></div>
        <div class="hero-stamp"><span>OBJETS</span><b>BIEN<br />CHOISIS</b><span>DEPUIS TOUJOURS</span></div>
        <div class="hero-floating-note">Nº 01 <span>✳</span> LA SÉLECTION</div>
      </div>
      <div class="hero-bottom"><span>01 — 04</span><span>UNE SÉLECTION QUI CHANGE AVEC VOUS</span><span>↓</span></div>
    </section>

    <section class="container-wide intro-strip">
      <p>Moins, mais <em>mieux.</em></p>
      <p>Des produits choisis pour leur forme, leur fonction et ce petit quelque chose en plus.</p>
      <NuxtLink to="/about">Découvrir Sora <span>↗</span></NuxtLink>
    </section>

    <section class="container-wide featured-section">
      <div class="section-heading">
        <div><p class="eyebrow text-forest">LE BON DÉPART</p><h2 class="display-title">Nos pièces <em>du moment.</em></h2></div>
        <NuxtLink to="/products" class="text-link">Tout le catalogue <span>↗</span></NuxtLink>
      </div>
      <div v-if="pending" class="state-message"><span class="loader"></span><p>La sélection arrive…</p></div>
      <div v-else-if="error" class="state-message error-state"><p>Impossible de charger le catalogue pour le moment.</p><button class="retry-button" @click="refresh()">Réessayer</button></div>
      <div v-else class="product-grid">
        <ProductCard v-for="product in products" :key="product.id" :product="product" />
      </div>
    </section>

    <section class="container-wide promise-section">
      <div class="promise-mark">S.</div>
      <div><p class="eyebrow">L’ART DU CHOIX</p><h2 class="display-title">On croit aux choses<br />qui <em>durent.</em></h2></div>
      <p class="promise-copy">Un bon basique, un détail inattendu, une pièce qu’on garde. Sora rassemble les essentiels d’aujourd’hui, avec un regard simple et curieux.</p>
      <NuxtLink to="/about" class="promise-link focus-ring">Notre approche <span>↗</span></NuxtLink>
    </section>
  </div>
</template>

<style scoped>
.home-hero{position:relative;display:grid;grid-template-columns:1fr .92fr;align-items:center;min-height:560px;padding-top:30px;padding-bottom:70px}.hero-copy{position:relative;z-index:2;padding:20px 0 35px 6.5%}.hero-copy .eyebrow{margin-bottom:24px}.hero-copy h1{margin:0;color:#19382e;font-size:clamp(47px,6vw,78px);font-weight:600;line-height:1.02}.hero-copy h1 em,.section-heading h2 em,.promise-section h2 em{font-family:Georgia,serif;font-weight:400;color:#788d5c}.hero-intro{max-width:390px;margin:22px 0 26px;color:#758075;font-size:13px;line-height:1.85}.hero-button{display:inline-flex;align-items:center;gap:39px;border-radius:30px;padding:14px 19px;background:#244a3d;color:#fff;font-size:10px;font-weight:700;transition:background .2s,transform .2s}.hero-button:hover{transform:translateY(-2px);background:#365e4b}.hero-button span{color:#d4f16a;font-size:16px}.hero-note{display:flex;align-items:center;gap:10px;margin-top:53px;color:#8c9485;font-size:8px;font-weight:700;letter-spacing:.14em}.note-line{width:30px;height:1px;background:#91a180}.hero-composition{position:relative;height:435px;margin:2px 2% 0 0}.hero-photo-back{position:absolute;inset:34px 29px 29px 60px;transform:rotate(4deg);background:#e1e5d8}.hero-photo-front{position:absolute;inset:11px 52px 47px 30px;overflow:hidden;background:linear-gradient(145deg,#d8dfcd,#c3ceba 65%,#e9e5d8)}.hero-sun{position:absolute;top:39px;right:53px;width:102px;height:102px;border-radius:50%;background:#e4cc84}.hero-vase{position:absolute;right:23%;bottom:28px;width:125px;height:220px;border-radius:47% 47% 19% 19% / 23% 23% 12% 12%;background:linear-gradient(90deg,#b9aa84,#d7c9a3 45%,#a69470);box-shadow:inset -17px 0 24px #837a5d35}.hero-vase:before{position:absolute;top:0;left:34px;width:56px;height:46px;border-radius:0 0 18px 18px;background:#aa9e7f;content:''}.hero-book{position:absolute;bottom:31px;left:18%;width:155px;height:23px;transform:rotate(-4deg);background:#72836c;box-shadow:0 8px 0 #dfd4b5,0 16px 0 #f1eee2}.hero-plant{position:absolute;bottom:207px;width:4px;height:176px;transform-origin:bottom;background:#71856c}.hero-plant:before,.hero-plant:after{position:absolute;width:31px;height:13px;border-radius:100% 0 100% 0;background:#70866e;content:''}.plant-one{left:40%;transform:rotate(9deg)}.plant-one:before{top:37px;left:-27px;transform:rotate(-24deg)}.plant-one:after{top:66px;left:3px;transform:rotate(38deg)}.plant-two{left:59%;height:211px;transform:rotate(-9deg)}.plant-two:before{top:47px;left:-25px;transform:rotate(-18deg)}.plant-two:after{top:90px;left:0;transform:rotate(38deg)}.hero-stamp{position:absolute;z-index:2;top:60px;left:-8px;display:flex;width:111px;height:111px;flex-direction:column;align-items:center;justify-content:center;transform:rotate(-9deg);border:1px solid #d3e0c9;border-radius:50%;background:#f6f4ee;color:#697f58;text-align:center}.hero-stamp span{font-size:7px;letter-spacing:.15em}.hero-stamp b{margin:5px 0;font-family:Manrope,Arial,sans-serif;font-size:15px;line-height:1.05}.hero-floating-note{position:absolute;right:10px;bottom:20px;display:flex;gap:9px;align-items:center;transform:rotate(-4deg);color:#697761;font-size:8px;font-weight:700;letter-spacing:.1em}.hero-floating-note span{color:#c6a64b;font-size:15px}.hero-bottom{position:absolute;right:0;bottom:23px;left:0;display:flex;justify-content:space-between;border-top:1px solid #dfdfd4;padding-top:12px;color:#929789;font-size:8px;font-weight:700;letter-spacing:.13em}.intro-strip{display:grid;grid-template-columns:1fr 2fr auto;align-items:center;gap:32px;border-top:1px solid #dfdfd4;border-bottom:1px solid #dfdfd4;padding:27px 3%}.intro-strip p:first-child{margin:0;color:#264a3c;font-family:Georgia,serif;font-size:20px}.intro-strip p:first-child em{color:#879767}.intro-strip p:nth-child(2){max-width:410px;margin:0;color:#7b8478;font-size:10px;line-height:1.7}.intro-strip>a,.text-link,.promise-link{color:#4f694c;font-size:9px;font-weight:700}.intro-strip>a span,.text-link span,.promise-link span{margin-left:9px;font-size:14px}.featured-section{padding-top:76px;padding-bottom:76px}.section-heading{display:flex;align-items:end;justify-content:space-between;margin-bottom:25px}.section-heading .eyebrow{margin-bottom:11px}.section-heading h2,.promise-section h2{margin:0;color:#1b382f;font-size:36px;font-weight:600}.text-link{margin-bottom:5px}.product-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}.state-message{display:grid;min-height:180px;place-content:center;justify-items:center;color:#78847a;font-size:12px}.loader{width:25px;height:25px;border:2px solid #d9e3d5;border-top-color:#668251;border-radius:50%;animation:spin .8s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}.retry-button{border:1px solid #bdc8b6;border-radius:30px;padding:8px 14px;background:transparent;color:#426244;font-size:10px}.promise-section{display:grid;grid-template-columns:.4fr 1fr 1.1fr auto;align-items:center;gap:35px;margin-bottom:60px;border-radius:4px;padding:37px 5%;background:#e9ecdf}.promise-mark{display:grid;place-items:center;width:60px;height:60px;border:1px solid #aab89d;border-radius:50%;color:#6b8058;font-family:Georgia,serif;font-size:25px;font-style:italic}.promise-section .eyebrow{margin-bottom:10px;color:#839170}.promise-section h2{font-size:28px;line-height:1.12}.promise-copy{max-width:330px;margin:0;color:#727d71;font-size:10px;line-height:1.8}.promise-link{white-space:nowrap}@media(max-width:900px){.home-hero{min-height:470px}.hero-copy{padding-left:0}.hero-copy h1{font-size:57px}.hero-composition{height:365px}.hero-vase{height:180px;width:100px}.hero-plant{bottom:170px;height:145px}.plant-two{height:180px}.product-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.promise-section{grid-template-columns:auto 1fr 1.2fr;gap:22px}.promise-link{grid-column:2/-1}}@media(max-width:640px){.home-hero{grid-template-columns:1fr;min-height:auto;padding-top:37px;padding-bottom:56px}.hero-copy{padding:0}.hero-copy .eyebrow{margin-bottom:17px}.hero-copy h1{font-size:49px}.hero-intro{max-width:330px;margin:16px 0 20px;font-size:12px}.hero-note{margin-top:25px}.hero-composition{height:310px;margin:22px 0 0 5%}.hero-photo-back{inset:17px 12px 22px 24px}.hero-photo-front{inset:0 29px 30px 10px}.hero-sun{top:25px;right:27px;width:76px;height:76px}.hero-vase{right:22%;bottom:18px;width:90px;height:153px}.hero-vase:before{left:25px;width:40px;height:33px}.hero-book{bottom:20px;left:10%;width:112px;height:16px}.hero-plant{bottom:148px;height:115px}.plant-two{height:145px}.hero-stamp{top:35px;left:-9px;width:88px;height:88px}.hero-stamp b{font-size:12px}.hero-bottom{bottom:15px;font-size:7px}.intro-strip{grid-template-columns:1fr auto;gap:9px 16px;padding:19px 2%}.intro-strip p:first-child{font-size:18px}.intro-strip p:nth-child(2){grid-row:2;grid-column:1/-1;font-size:9px}.intro-strip>a{grid-column:2;grid-row:1;font-size:8px}.featured-section{padding-block:49px}.section-heading h2{font-size:27px}.section-heading .eyebrow{font-size:8px}.text-link{font-size:8px}.product-grid{gap:10px}.promise-section{grid-template-columns:auto 1fr;gap:15px;margin-bottom:35px;padding:24px}.promise-mark{width:46px;height:46px}.promise-section h2{font-size:24px}.promise-copy{grid-column:1/-1}.promise-link{grid-column:1/-1}}
</style>
