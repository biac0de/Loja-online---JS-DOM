// Admin: rota protegida, listagem em tabela, CRUD via FakeStoreAPI
document.addEventListener('DOMContentLoaded', function(){
  protectRoute();
  const tableBody = document.querySelector('#productsTable tbody');
  const btnAdd = document.getElementById('btnAdd');
  const formModal = document.getElementById('formModal');
  const formClose = document.getElementById('formClose');
  const productForm = document.getElementById('productForm');
  const formTitle = document.getElementById('formTitle');
  const productIdEl = document.getElementById('productId');

  async function loadTable(){
    tableBody.innerHTML = '<tr><td colspan="4">Carregando...</td></tr>';
    const res = await fetch('https://fakestoreapi.com/products');
    const data = await res.json();
    tableBody.innerHTML = '';
    data.forEach(p => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${p.id}</td>
        <td>${p.title}</td>
        <td>R$ ${Number(p.price).toFixed(2)}</td>
        <td>
          <button class="btn edit" data-id="${p.id}">Editar</button>
          <button class="btn delete" data-id="${p.id}">Deletar</button>
        </td>`;
      tableBody.appendChild(tr);
    });
    document.querySelectorAll('.edit').forEach(b=>b.addEventListener('click', onEdit));
    document.querySelectorAll('.delete').forEach(b=>b.addEventListener('click', onDelete));
  }

  btnAdd.addEventListener('click', ()=>{
    openForm();
  });
  formClose.addEventListener('click', ()=> formModal.classList.add('hidden'));

  function openForm(product){
    formModal.classList.remove('hidden');
    if(product){
      formTitle.textContent = 'Editar produto';
      productIdEl.value = product.id;
      document.getElementById('title').value = product.title || '';
      document.getElementById('price').value = product.price || '';
      document.getElementById('description').value = product.description || '';
      document.getElementById('image').value = product.image || '';
      document.getElementById('category').value = product.category || '';
    } else {
      formTitle.textContent = 'Novo produto';
      productIdEl.value = '';
      productForm.reset();
    }
  }

  async function onEdit(e){
    const id = e.currentTarget.dataset.id;
    const res = await fetch('https://fakestoreapi.com/products/' + id);
    const p = await res.json();
    openForm(p);
  }

  async function onDelete(e){
    const username = getUser();
    if(username !== 'johnd'){
      alert('Você não tem permissão para deletar produtos.');
      return;
    }
    if(!confirm('Confirma exclusão do produto?')) return;
    const id = e.currentTarget.dataset.id;
    try{
      const res = await fetch('https://fakestoreapi.com/products/' + id, { method: 'DELETE' });
      if(!res.ok) throw new Error('Erro ao deletar');
      // remover linha da tabela sem recarregar
      e.currentTarget.closest('tr').remove();
    }catch(err){
      alert('Erro ao deletar o produto.');
    }
  }

  productForm.addEventListener('submit', async function(e){
    e.preventDefault();
    const id = productIdEl.value.trim();
    const payload = {
      title: document.getElementById('title').value,
      price: Number(document.getElementById('price').value),
      description: document.getElementById('description').value,
      image: document.getElementById('image').value || 'https://via.placeholder.com/150',
      category: document.getElementById('category').value || 'outros'
    };
    try{
      let res;
      if(id){
        res = await fetch('https://fakestoreapi.com/products/' + id, {
          method: 'PUT',
          headers: {'Content-Type':'application/json'},
          body: JSON.stringify(payload)
        });
      } else {
        res = await fetch('https://fakestoreapi.com/products', {
          method: 'POST',
          headers: {'Content-Type':'application/json'},
          body: JSON.stringify(payload)
        });
      }
      if(!res.ok) throw new Error('Erro no servidor');
      const saved = await res.json();
      // atualizar tabela: recarregar lista
      await loadTable();
      formModal.classList.add('hidden');
    }catch(err){
      alert('Erro ao salvar produto.');
    }
  });

  loadTable();
});
