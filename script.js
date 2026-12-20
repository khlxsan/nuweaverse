const PRODUCT_CATALOG = {
  sasmita: {
    id: 'sasmita',
    type: '3d',
    nama: 'Sasmita Nusantara',
    tagline: '',
    desc: '"Mengukir Makna dalam Setiap Karya. Menghadirkan harmoni tradisi dan estetika modern dalam satu isyarat indah."',
    harga: 1050000
  },
  'dualy-collar': {
    id: 'dualy-collar',
    type: 'gallery',
    nama: 'Dualy Collar',
    tagline: '1 kerah dengan 2 model',
    desc: 'Dualy Collar adalah kerah lepas-pasang yang bisa dipakai bolak-balik dengan dua tampilan berbeda. Cukup pasangkan di atas kaos, sweater, atau dress polos untuk menciptakan tampilan baru.',
    harga: 85000,
    images: [
      { src: 'assets/produk/dualy-collar-1.jpeg', label: 'Model 1 (Batik)' },
      { src: 'assets/produk/dualy-collar-2.jpeg', label: 'Model 2 (Sisi Balik)' }
    ]
  },
  'lippie-loop': {
    id: 'lippie-loop',
    type: 'gallery',
    nama: 'Lip Keychain — Lippie Loop',
    tagline: '"Sentuhan Nusantara yang praktis, bikin lipstik favorit selalu dekat."',
    desc: 'Kenalin Lippie Loop, gantungan kunci praktis khusus buat menyimpan lip balm atau lip gloss favoritmu dengan tetap melestarikan budaya dengan satu langkah mengurangi limbah.',
    harga: 45000,
    images: [
      { src: 'assets/produk/lippie-loop-1.jpeg', label: 'Pilihan Motif' },
      { src: 'assets/produk/lippie-loop-2.jpeg', label: 'Tampilan Terpasang' }
    ]
  },
  'nara-sash': {
    id: 'nara-sash',
    type: 'gallery',
    nama: 'Obi Belt — Nara Sash',
    tagline: '"Satu ikatan manis, dengan sentuhan kain nusantara"',
    desc: 'Nara Sash adalah obi belt dengan potongan yang rapi dan nyaman dipakai seharian. Cocok dipadukan dengan kemeja polos, tunik, atau dress supaya siluet tubuh terlihat lebih terstruktur dan effortless.',
    harga: 135000,
    images: [
      { src: 'assets/produk/nara-sash.jpeg', label: 'Nara Sash' }
    ]
  },
  scrunchie: {
    id: 'scrunchie',
    type: 'variants',
    nama: 'Ruffle & Cloud Scrunchie',
    variants: [
      {
        id: 'scrunchie-cloud',
        nama: 'Cloud Scrunchie',
        tagline: 'Desain puff / mengembang',
        desc: 'Cloud Scrunchie punya desain mengembang seperti awan yang pas untuk mengikat rambut tanpa bikin pusing atau meninggalkan bekas ikatan yang kaku, dengan gabungan perca kain batik.',
        harga: 25000,
        images: [
          { src: 'assets/produk/scrunchie-cloud.jpeg', label: 'Cloud Scrunchie' }
        ]
      },
      {
        id: 'scrunchie-ruffle',
        nama: 'Ruffle Scrunchie',
        tagline: 'Desain bergelombang / bertekstur',
        desc: 'Beda dari versi basic, Ruffle Scrunchie hadir dengan aksen lipatan bergelombang yang memberi volume ekstra. Dipakai mengikat rambut atau sekadar dilingkarkan di pergelangan tangan sama-sama kelihatan stylish.',
        harga: 30000,
        images: [
          { src: 'assets/produk/scrunchie-ruffle.jpeg', label: 'Ruffle Scrunchie' }
        ]
      }
    ]
  }
};

function formatRupiah(val) {
  const num = parseInt(String(val).replace(/\D/g, ''), 10);
  if (isNaN(num)) return String(val || 'Rp0');
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(num);
}

const MOTIF_DATA = {
  parang: {
    title: 'Motif Parang Rusak',
    img:   'assets/Motif/motif1.png',
    content: `
      <p>Motif ini diciptakan oleh Panembahan Senopati (pendiri Kerajaan Mataram Islam) saat beliau sedang bertapa di Pantai Selatan. Beliau terinspirasi dari gerakan ombak samudera yang tak henti-hentinya menghantam tebing karang hingga karang tersebut terkikis (rusak).</p>
      <p>Motif ini melambangkan kekuasaan manusia untuk mengendalikan hawa nafsunya. Motif ini mengandung pesan agar manusia memiliki jiwa yang tak pernah menyerah seperti ombak samudera.</p>
    `
  },
  sidomukti: {
    title: 'Motif Sidomukti',
    img:   'assets/Motif/motif2.png',
    content: `
      <p>Motif Sidomukti adalah pengembangan dari motif kuno Sidomulyo yang populer sejak masa Susuhunan Pakubuwana IV (akhir abad ke-18). Motif ini diciptakan dengan filosofi mendalam bagi pasangan yang baru menikah agar hidup dalam kemuliaan (mukti).</p>
      <p>Sidomukti menekankan pada keberlanjutan, kebahagiaan, dan kecukupan rezeki. Berikut adalah ornamen utamanya:</p>
      <ul>
        <li><strong>Kupu Kupu:</strong> Melambangkan proses perjuangan dan kerja keras menuju kesempurnaan.</li>
        <li><strong>Singgasana:</strong> Melambangkan kedudukan yang terhormat di masyarakat.</li>
        <li><strong>Bunga:</strong> Melambangkan keharuman nama dan kecantikan budi pekerti.</li>
      </ul>
    `
  },
  kawung: {
    title: 'Motif Kawung',
    img:   'assets/Motif/motif3.png',
    content: `
      <p>Motif ini Sudah ada sejak abad ke-9, namun mulai berkembang pesat pada masa Kesultanan Mataram. Ada cerita rakyat tentang seorang pemuda santun dan bijak yang terpilih menjadi abdi dalem karena mengenakan motif ini yang dibuatkan oleh ibunya sebagai pengingat agar tetap rendah hati.</p>
      <p>Bentuknya melambangkan sedulur papat lima pancer (empat saudara, lima sebagai pusat), yang merujuk pada keselarasan antara mikrokosmos (manusia) dan makrokosmos (alam semesta). Kawung melambangkan pengendalian diri yang sempurna dan hati yang bersih tanpa ria.</p>
    `
  },
  truntum: {
    title: 'Motif Truntum',
    img:   'assets/Motif/motif4.png',
    content: `
      <p>Motif ini diciptakan oleh Kanjeng Ratu Kencana (Permaisuri Sunan Pakubuwana III). Ceritanya, sang Ratu merasa diabaikan oleh Raja yang sedang jatuh cinta pada selir baru. Dalam kesedihannya, beliau memandangi bintang di langit dan mulai mencanting motif ini.</p>
      <p>Melihat ketekunan dan hasil karya sang Ratu yang indah, cinta sang Raja bersemi kembali (tumbuh kembali). Motif ini melambangkan cinta yang tulus, abadi, dan semakin lama semakin subur.</p>
    `
  },
  sekarjagad: {
    title: 'Motif Sekar Jagad',
    img:   'assets/Motif/motif5.png',
    content: `
      <p>Motif ini muncul sekitar abad ke-18. Nama "Sekar Jagad" berasal dari kata Kar (peta) dalam bahasa Belanda dan Jagad (Dunia) dalam bahasa Jawa. Namun, ada juga yang mengartikannya sebagai Sekar (Bunga) dan Jagad (Dunia).</p>
      <p>Motif ini menggambarkan keindahan keragaman. Motif ini menyatukan berbagai pola batik yang berbeda dalam satu kain, melambangkan keindahan dunia yang penuh dengan perbedaan namun tetap harmonis.</p>
    `
  }
};

document.addEventListener('DOMContentLoaded', () => {

  const aboutCard = document.getElementById('aboutCard');
  if (aboutCard) {
    aboutCard.addEventListener('mousemove', (e) => {
      const rect = aboutCard.getBoundingClientRect();
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width  / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      aboutCard.style.transform = `perspective(800px) rotateX(${dy * -12}deg) rotateY(${dx * 12}deg) scale(1.02)`;
    });
    aboutCard.addEventListener('mouseleave', () => {
      aboutCard.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
    });
  }

  const mTrack  = document.getElementById('motifTrack');
  const mClip   = document.getElementById('motifClip');
  const mSlides = mTrack ? Array.from(mTrack.querySelectorAll('.motif-slide')) : [];
  const mLeft   = document.getElementById('motifLeft');
  const mRight  = document.getElementById('motifRight');

  let mPage = 0;

  function getVisibleItems() {
    return window.innerWidth <= 768 ? 1 : 4;
  }

  function getCardWidth() {
    if (!mClip || !mSlides[0]) return 260;
    const vItems = getVisibleItems();
    const GAP = 1.2 * parseFloat(getComputedStyle(document.documentElement).fontSize);
    if (vItems === 1) return mClip.clientWidth;
    return (mClip.clientWidth - (vItems - 1) * GAP) / vItems;
  }

  function setSlideWidths() {
    const w = getCardWidth();
    mSlides.forEach(s => { s.style.width = w + 'px'; });
  }

  function goMotifPage(page) {
    const maxPage = mSlides.length - getVisibleItems();
    if (page < 0) page = 0;
    if (page > maxPage) page = maxPage;
    mPage = page;

    const GAP = 1.2 * parseFloat(getComputedStyle(document.documentElement).fontSize);
    const offset = -(page * (getCardWidth() + GAP));
    if (mTrack) mTrack.style.transform = 'translateX(' + offset + 'px)';

    if (mLeft)  mLeft.classList.toggle('motif-hidden',  mPage === 0);
    if (mRight) mRight.classList.toggle('motif-hidden', mPage === maxPage);
  }

  if (mLeft)  mLeft.addEventListener('click',  () => goMotifPage(mPage - 1));
  if (mRight) mRight.addEventListener('click', () => goMotifPage(mPage + 1));

  if (mSlides.length) {
    setSlideWidths();
    goMotifPage(0);
    window.addEventListener('resize', () => {
      setSlideWidths();

      const maxP = mSlides.length - getVisibleItems();
      if (mPage > maxP) mPage = maxP;
      goMotifPage(mPage);
    }, { passive: true });
  }

  const modal      = document.getElementById('motifModal');
  const modalImg   = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalCont  = document.getElementById('modalContent');
  const modalClose = document.getElementById('modalClose');
  const backdrop   = document.getElementById('modalBackdrop');

  function openModal(key) {
    const data = MOTIF_DATA[key];
    if (!data || !modal) return;
    modalImg.src           = data.img;
    modalImg.alt           = data.title;
    modalTitle.textContent = data.title;
    modalCont.innerHTML    = data.content;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    if (modal) modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  mSlides.forEach(slide => {
    slide.addEventListener('click', () => {
      const key = slide.dataset.key;
      if (key) openModal(key);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (backdrop)   backdrop.addEventListener('click',   closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  const prodModal         = document.getElementById('prodModal');
  const prodModalClose    = document.getElementById('prodModalClose');
  const prodBackdrop      = document.getElementById('prodModalBackdrop');
  const prod3dWrap        = document.getElementById('prod3dWrap');
  const prodGalleryWrap   = document.getElementById('prodGalleryWrap');
  const prodMainImg       = document.getElementById('prodMainImg');
  const prodGalleryThumbs = document.getElementById('prodGalleryThumbs');
  const prodModalTitle    = document.getElementById('prodModalTitle');
  const prodModalTagline  = document.getElementById('prodModalTagline');
  const prodModalDesc     = document.getElementById('prodModalDesc');
  const prodModalPrice    = document.getElementById('prodModalPrice');
  const prodVariantsWrap  = document.getElementById('prodVariants');
  const variantPills      = document.getElementById('variantPills');
  const prodCheckoutBtn   = document.getElementById('prodCheckoutBtn');

  let activeProductKey = null;
  let activeVariantId  = null;

  function renderGallery(images, altText) {
    if (!prodMainImg || !prodGalleryThumbs) return;
    prodMainImg.src = images[0].src;
    prodMainImg.alt = altText;

    if (images.length > 1) {
      prodGalleryThumbs.innerHTML = images.map((img, idx) => `
        <button type="button" class="prod-thumb-btn ${idx === 0 ? 'active' : ''}" data-src="${img.src}" aria-label="${img.label || 'Foto ' + (idx + 1)}">
          <img src="${img.src}" alt="${img.label || altText}" />
          <span>${img.label || 'Foto ' + (idx + 1)}</span>
        </button>
      `).join('');
      prodGalleryThumbs.classList.remove('hide');

      prodGalleryThumbs.querySelectorAll('.prod-thumb-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          prodMainImg.src = btn.dataset.src;
          prodGalleryThumbs.querySelectorAll('.prod-thumb-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
        });
      });
    } else {
      prodGalleryThumbs.innerHTML = '';
      prodGalleryThumbs.classList.add('hide');
    }
  }

  function renderVariantDetails(variant) {
    activeVariantId = variant.id;
    renderGallery(variant.images, variant.nama);
    if (prodModalTitle) prodModalTitle.textContent = variant.nama;
    if (prodModalTagline) {
      if (variant.tagline) {
        prodModalTagline.textContent = variant.tagline;
        prodModalTagline.classList.remove('hide');
      } else {
        prodModalTagline.classList.add('hide');
      }
    }
    if (prodModalDesc) prodModalDesc.textContent = variant.desc;
    if (prodModalPrice) prodModalPrice.textContent = formatRupiah(variant.harga);
    if (prodCheckoutBtn) prodCheckoutBtn.href = `checkout/?product=${encodeURIComponent(variant.id)}`;
  }

  function openProdModal(productKey) {
    const product = PRODUCT_CATALOG[productKey];
    if (!product || !prodModal) return;
    activeProductKey = productKey;

    if (product.type === '3d') {
      activeVariantId = product.id;
      if (prod3dWrap) prod3dWrap.classList.remove('hide');
      if (prodGalleryWrap) prodGalleryWrap.classList.add('hide');
      if (prodVariantsWrap) prodVariantsWrap.classList.add('hide');
      if (prodModalTitle) prodModalTitle.textContent = product.nama;
      if (prodModalTagline) prodModalTagline.classList.add('hide');
      if (prodModalDesc) prodModalDesc.textContent = product.desc;
      if (prodModalPrice) prodModalPrice.textContent = formatRupiah(product.harga);
      if (prodCheckoutBtn) prodCheckoutBtn.href = `checkout/?product=${encodeURIComponent(product.id)}`;
    } else if (product.type === 'variants') {
      if (prod3dWrap) prod3dWrap.classList.add('hide');
      if (prodGalleryWrap) prodGalleryWrap.classList.remove('hide');
      if (prodVariantsWrap) prodVariantsWrap.classList.remove('hide');

      if (variantPills) {
        variantPills.innerHTML = product.variants.map((v, idx) => `
          <button type="button" class="variant-pill ${idx === 0 ? 'active' : ''}" data-variant-id="${v.id}">
            ${v.nama}
          </button>
        `).join('');

        variantPills.querySelectorAll('.variant-pill').forEach(pill => {
          pill.addEventListener('click', () => {
            const chosen = product.variants.find(v => v.id === pill.dataset.variantId);
            if (!chosen) return;
            variantPills.querySelectorAll('.variant-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            renderVariantDetails(chosen);
          });
        });
      }
      renderVariantDetails(product.variants[0]);
    } else {
      activeVariantId = product.id;
      if (prod3dWrap) prod3dWrap.classList.add('hide');
      if (prodGalleryWrap) prodGalleryWrap.classList.remove('hide');
      if (prodVariantsWrap) prodVariantsWrap.classList.add('hide');
      renderGallery(product.images, product.nama);
      if (prodModalTitle) prodModalTitle.textContent = product.nama;
      if (prodModalTagline) {
        if (product.tagline) {
          prodModalTagline.textContent = product.tagline;
          prodModalTagline.classList.remove('hide');
        } else {
          prodModalTagline.classList.add('hide');
        }
      }
      if (prodModalDesc) prodModalDesc.textContent = product.desc;
      if (prodModalPrice) prodModalPrice.textContent = formatRupiah(product.harga);
      if (prodCheckoutBtn) prodCheckoutBtn.href = `checkout/?product=${encodeURIComponent(product.id)}`;
    }

    prodModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeProdModal() {
    if (prodModal) prodModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  const cClip  = document.getElementById('catalogClip');
  const cTrack = document.getElementById('catalogTrack');

  if (cClip && cTrack) {
    const origItems = Array.from(cTrack.querySelectorAll('.catalog-item'));
    const origCount = origItems.length;

    origItems.forEach(item => {
      const clone = item.cloneNode(true);
      clone.removeAttribute('id');
      clone.setAttribute('aria-hidden', 'true');
      cTrack.appendChild(clone);
    });

    const allCatalogItems = Array.from(cTrack.querySelectorAll('.catalog-item'));
    let cIndex = 0;
    let cTimer = null;
    let isHovered = false;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartOffset = 0;
    let dragCurrentX = 0;
    let dragDeltaX = 0;
    let didDrag = false;
    let activePointerId = null;

    function getCatalogVisibleCount() {
      if (window.innerWidth <= 540) return 1;
      if (window.innerWidth <= 768) return 2;
      return 4;
    }

    function getCatalogGapPx() {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      return (window.innerWidth <= 768 ? 1.25 : 1.5) * rem;
    }

    function getCatalogStep() {
      const gap = getCatalogGapPx();
      const firstWidth = allCatalogItems[0] ? allCatalogItems[0].offsetWidth : 0;
      return firstWidth + gap;
    }

    function normalizeOffset(offset) {
      const loopWidth = origCount * getCatalogStep();
      if (loopWidth <= 0) return offset;
      let val = offset;
      while (val > 0) val -= loopWidth;
      while (val <= -loopWidth) val += loopWidth;
      return val;
    }

    function updateCatalogWidths() {
      const visible = getCatalogVisibleCount();
      const gap = getCatalogGapPx();
      const clipWidth = cClip.clientWidth;
      const cardWidth = visible === 1 ? clipWidth : (clipWidth - (visible - 1) * gap) / visible;
      allCatalogItems.forEach(el => {
        el.style.width = cardWidth + 'px';
      });
      applyCatalogTransform(false);
    }

    function applyCatalogTransform(animated = true) {
      const step = getCatalogStep();
      cTrack.style.transition = animated ? 'transform 0.65s cubic-bezier(0.4, 0, 0.2, 1)' : 'none';
      cTrack.style.transform = `translateX(${-(cIndex * step)}px)`;
    }

    function nextCatalogSlide() {
      if (isHovered || isDragging) return;
      const modalEl = document.getElementById('prodModal');
      if (modalEl && modalEl.classList.contains('open')) return;
      cIndex += 1;
      applyCatalogTransform(true);
    }

    cTrack.addEventListener('transitionend', () => {
      if (cIndex >= origCount) {
        cIndex = cIndex % origCount;
        applyCatalogTransform(false);
      } else if (cIndex < 0) {
        cIndex = ((cIndex % origCount) + origCount) % origCount;
        applyCatalogTransform(false);
      }
    });

    function startCatalogAutoSlide() {
      if (cTimer) clearInterval(cTimer);
      cTimer = setInterval(nextCatalogSlide, 3500);
    }

    // ── Drag / Swipe (Pointer Events: Mouse + Touch) ──
    cClip.addEventListener('pointerdown', (e) => {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
      isDragging = true;
      didDrag = false;
      dragDeltaX = 0;
      activePointerId = e.pointerId;
      dragStartX = e.clientX;
      // Normalize starting position so dragging works seamlessly both ways
      const step = getCatalogStep();
      dragStartOffset = normalizeOffset(-(cIndex * step));
      cIndex = Math.round(-dragStartOffset / step) % origCount;
      dragCurrentX = dragStartOffset;
      cTrack.style.transition = 'none';
      cTrack.style.transform = `translateX(${dragCurrentX}px)`;
      cClip.classList.add('is-dragging');
      if (cTimer) clearInterval(cTimer);
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDragging || e.pointerId !== activePointerId) return;
      dragDeltaX = e.clientX - dragStartX;
      if (Math.abs(dragDeltaX) > 6) didDrag = true;
      dragCurrentX = normalizeOffset(dragStartOffset + dragDeltaX);
      cTrack.style.transform = `translateX(${dragCurrentX}px)`;
    });

    function endCatalogDrag(e) {
      if (!isDragging || (e && e.pointerId !== activePointerId)) return;
      isDragging = false;
      activePointerId = null;
      cClip.classList.remove('is-dragging');

      const step = getCatalogStep();
      if (step > 0) {
        const rawIndex = -dragCurrentX / step;
        const threshold = step * 0.18;
        let targetIndex;
        if (Math.abs(dragDeltaX) > threshold) {
          targetIndex = dragDeltaX < 0 ? Math.ceil(rawIndex) : Math.floor(rawIndex);
        } else {
          targetIndex = Math.round(rawIndex);
        }
        cIndex = Math.max(0, Math.min(origCount, targetIndex));
        applyCatalogTransform(true);
      }

      if (didDrag) {
        // Clear flag after click event tick so dragging never opens modal
        setTimeout(() => { didDrag = false; }, 0);
      }
      startCatalogAutoSlide();
    }

    window.addEventListener('pointerup', endCatalogDrag);
    window.addEventListener('pointercancel', endCatalogDrag);

    cClip.addEventListener('mouseenter', () => { isHovered = true; });
    cClip.addEventListener('mouseleave', () => { isHovered = false; });

    // Prevent accidental click-to-open-modal when user dragged
    cTrack.addEventListener('click', (e) => {
      if (didDrag) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      const card = e.target.closest('.catalog-item[data-product]');
      if (card) openProdModal(card.dataset.product);
    });

    updateCatalogWidths();
    startCatalogAutoSlide();
    window.addEventListener('resize', updateCatalogWidths, { passive: true });
  }

  if (prodModalClose) prodModalClose.addEventListener('click', closeProdModal);
  if (prodBackdrop) prodBackdrop.addEventListener('click', closeProdModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeProdModal(); });

  function syncCatalogDisplay() {
    ['sasmita', 'dualy-collar', 'lippie-loop', 'nara-sash'].forEach(key => {
      const p = PRODUCT_CATALOG[key];
      if (!p) return;
      document.querySelectorAll(`.catalog-item[data-product="${key}"] .item-title`).forEach(titleEl => {
        titleEl.textContent = p.nama;
      });
    });

    if (prodModal && prodModal.classList.contains('open') && activeProductKey) {
      const prod = PRODUCT_CATALOG[activeProductKey];
      if (prod && prod.type === 'variants') {
        const activeVar = prod.variants.find(v => v.id === activeVariantId) || prod.variants[0];
        if (activeVar) renderVariantDetails(activeVar);
      } else if (prod) {
        if (prodModalTitle) prodModalTitle.textContent = prod.nama;
        if (prodModalDesc) prodModalDesc.textContent = prod.desc;
        if (prodModalPrice) prodModalPrice.textContent = formatRupiah(prod.harga);
      }
    }
  }

  window.applyFirestoreProducts = (overrides) => {
    if (!overrides || typeof overrides !== 'object') return;
    Object.keys(overrides).forEach(docId => {
      const data = overrides[docId];
      if (!data) return;

      const deskripsi = data.deskripsi || data.desc;

      if (PRODUCT_CATALOG[docId]) {
        if (data.nama) PRODUCT_CATALOG[docId].nama = data.nama;
        if (data.harga !== undefined && data.harga !== '') PRODUCT_CATALOG[docId].harga = data.harga;
        if (deskripsi) PRODUCT_CATALOG[docId].desc = deskripsi;
      } else if (PRODUCT_CATALOG.scrunchie && PRODUCT_CATALOG.scrunchie.variants) {
        const variant = PRODUCT_CATALOG.scrunchie.variants.find(v => v.id === docId);
        if (variant) {
          if (data.nama) variant.nama = data.nama;
          if (data.harga !== undefined && data.harga !== '') variant.harga = data.harga;
          if (deskripsi) variant.desc = deskripsi;
        }
      }
    });
    syncCatalogDisplay();
  };

  syncCatalogDisplay();

  const modelViewer = document.querySelector('model-viewer');
  if (modelViewer) {
    const progress = modelViewer.querySelector('.progress-bar');
    const updateBar = modelViewer.querySelector('.update-bar');
    const progressText = document.getElementById('modelProgressText');

    modelViewer.addEventListener('progress', (event) => {
      const p = event.detail.totalProgress;
      const percentage = Math.round(p * 100);

      if (updateBar) updateBar.style.width = `${percentage}%`;
      if (progressText) progressText.textContent = `Memuat 3D... ${percentage}%`;

      if (progress) {
        if (p === 1) {
          progress.classList.add('hide');
        } else {
          progress.classList.remove('hide');
        }
      }
    });
  }

  const revealEls = document.querySelectorAll(
    '.about-grid, .catalog-clip, .pillar-card, .stat-item, .section-header, .motif-header'
  );
  revealEls.forEach(el => {
    el.classList.add('reveal');
    if (el.classList.contains('pillar-card')) {
      const idx = [...el.parentElement.children].indexOf(el);
      if (idx > 0) el.classList.add('reveal-delay-' + Math.min(idx, 4));
    }
  });
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(el => revealObserver.observe(el));

  const fills = document.querySelectorAll('.stat-fill');
  const fillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        fillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  fills.forEach(f => fillObserver.observe(f));

  const counters = document.querySelectorAll('.stat-number[data-target]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.target);
      let start = 0;
      const inc = target / (1800 / 16);
      const timer = setInterval(() => {
        start += inc;
        if (start >= target) { start = target; clearInterval(timer); }
        el.textContent = Number.isInteger(target) ? Math.floor(start) : start.toFixed(0);
      }, 16);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  const nav = document.getElementById('navbar');
  const logo = document.querySelector('.nav-logo');

  if (nav) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    }, { passive: true });
  }

  if (logo) {
    logo.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const menuBtn = document.getElementById('hamburger');
  const menuList = document.getElementById('navLinks');

  if (menuBtn && menuList) {
    menuBtn.onclick = (e) => {
      e.preventDefault();
      menuBtn.classList.toggle('active');
      menuList.classList.toggle('open');
      document.body.style.overflow = menuList.classList.contains('open') ? 'hidden' : '';
    };

    const links = menuList.querySelectorAll('.nav-link');
    links.forEach(link => {
      link.onclick = (e) => {
        e.preventDefault();

        const targetId = link.getAttribute('href');
        if (targetId && targetId.startsWith('#')) {
          const targetSection = document.querySelector(targetId);
          if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
          }
        }

        menuBtn.classList.remove('active');
        menuList.classList.remove('open');
        document.body.style.overflow = '';
      };
    });
  }

  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');
  window.addEventListener('scroll', () => {
    let curr = '';
    sections.forEach(sec => { if (window.scrollY >= sec.offsetTop - 120) curr = sec.id; });
    navLinkEls.forEach(l => {
      l.classList.remove('active');
      if (l.getAttribute('href') === '#' + curr) l.classList.add('active');
    });
  }, { passive: true });

  const accordionBtns = document.querySelectorAll('.sustain-btn');
  accordionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      item.classList.toggle('open');
    });
  });

  const navAuth = document.getElementById('navAuth');

  function renderNavAuth() {
    if (!navAuth) return;
    const raw = localStorage.getItem('nuweav_session');

    if (raw) {

      const user = JSON.parse(raw);
      const firstName = (user.nama || 'Pengguna').split(' ')[0];
      navAuth.innerHTML = `
        <div class="nav-user-wrap" id="navUserWrap">
          <button class="nav-user-btn" id="navUserBtn" aria-haspopup="true" aria-expanded="false">
            <span class="nav-user-avatar">${firstName.charAt(0).toUpperCase()}</span>
            <span class="nav-user-name">${firstName}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="12" height="12"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <div class="nav-user-dropdown" id="navUserDropdown">
            <div class="nav-dd-info">
              <span class="nav-dd-nama">${user.nama}</span>
              <span class="nav-dd-email">${user.email}</span>
            </div>
            <div class="nav-dd-divider"></div>
            <button class="nav-dd-logout" id="navLogout">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              Keluar
            </button>
          </div>
        </div>
      `;

      const userBtn = document.getElementById('navUserBtn');
      const dropdown = document.getElementById('navUserDropdown');
      userBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = dropdown.classList.toggle('open');
        userBtn.setAttribute('aria-expanded', isOpen);
      });
      document.addEventListener('click', () => {
        dropdown.classList.remove('open');
        userBtn.setAttribute('aria-expanded', 'false');
      });

      document.getElementById('navLogout').addEventListener('click', () => {
        localStorage.removeItem('nuweav_session');
        window.location.href = 'login/?action=logout';
      });

    } else {

      navAuth.innerHTML = `
        <a href="login/" class="nav-login-btn" id="navLoginBtn" aria-label="Masuk">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
          <span>Masuk</span>
        </a>
      `;
    }
  }

  renderNavAuth();

  const btnBeli = document.querySelector('.btn-beli-elegant');
  if (btnBeli) {
    btnBeli.addEventListener('click', (e) => {
      const isLoggedIn = !!localStorage.getItem('nuweav_session');
      if (!isLoggedIn) {
        e.preventDefault();
        const productParam = activeVariantId ? `&product=${encodeURIComponent(activeVariantId)}` : '';
        window.location.href = `login/?tab=masuk&redirect=checkout${productParam}`;
      }

    });
  }

});
