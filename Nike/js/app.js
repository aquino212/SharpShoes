document.addEventListener('DOMContentLoaded', () => {
  const category = document.body.dataset.category || 'All';
  const grids = document.querySelectorAll('.product-grid');

  function cardFromProduct(p) {
    const img = p.image || '/images/placeholder.png';
    return `
      <article class="product-card">
        <img class="product-image" src="${img}" alt="${escapeHtml(p.name)}" />
        <div class="product-info">
          <h3>${escapeHtml(p.name)}</h3>
          <p>${escapeHtml(p.description || '')}</p>
          <span class="product-price">R$ ${formatPrice(p.price)}</span>
        </div>
      </article>
    `;
  }

  function formatPrice(v) {
    if (typeof v !== 'number') return v || '0,00';
    return v.toFixed(2).replace('.', ',');
  }

  function escapeHtml(s){
    return String(s).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"})[c]);
  }

  fetch('/api/products')
    .then(r => {
      if (!r.ok) throw new Error('Erro na resposta do servidor');
      return r.json();
    })
    .then(products => {
    let list = products;
    if (category && category !== 'All') {
      list = products.filter(p => (p.category || '').toLowerCase() === category.toLowerCase());
    }
    grids.forEach(g => {
      g.innerHTML = list.map(cardFromProduct).join('\n') || '<p>Nenhum produto encontrado.</p>';
    });
  }).catch(err => {
    console.warn('Não foi possível carregar produtos:', err);
  });
});
