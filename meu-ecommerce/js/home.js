// Home: protege rota, busca produtos e abre modal de detalhes
document.addEventListener('DOMContentLoaded', function(){
  protectRoute();
  const productsEl = document.getElementById('products');
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  async function fetchProducts(){
    productsEl.innerHTML = '<p>Carregando...</p>';
    const res = await fetch('https://fakestoreapi.com/products');
    const data = await res.json();
    productsEl.innerHTML = '';
    data.forEach(p => {
      const card = document.createElement('div');
      card.className = 'card-product';
      card.innerHTML = `
        <img src="${p.image}" alt="${p.title}" />
        <div><strong>${p.title}</strong></div>
        <div class="price">R$ ${Number(p.price).toFixed(2)}</div>
        <div style="margin-top:auto">
          <button class="btn details" data-id="${p.id}">Ver Detalhes</button>
        </div>
      `;
      productsEl.appendChild(card);
    });
    document.querySelectorAll('.details').forEach(b => b.addEventListener('click', openDetails));
  }

  async function openDetails(e){
    const id = e.currentTarget.dataset.id;
    modalBody.innerHTML = '<p>Carregando...</p>';
    modal.classList.remove('hidden');
    try{
      const res = await fetch('https://fakestoreapi.com/products/' + id);
      const p = await res.json();
      modalBody.innerHTML = `
        <h3>${p.title}</h3>
        <img src="${p.image}" style="max-width:200px" />
        <p>${p.description}</p>
        <p class="price">R$ ${Number(p.price).toFixed(2)}</p>
      `;
    }catch(err){
      modalBody.innerHTML = '<p>Erro ao buscar detalhes.</p>';
    }
  }

  modalClose.addEventListener('click', ()=> modal.classList.add('hidden'));
  modal.addEventListener('click', (ev)=>{ if(ev.target===modal) modal.classList.add('hidden') });

  fetchProducts();
});
