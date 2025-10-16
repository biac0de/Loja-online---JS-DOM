// Lógica de login
document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('loginForm');
  const msg = document.getElementById('message');
  form.addEventListener('submit', async function(e){
    e.preventDefault();
    msg.textContent = '';
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    try{
      const res = await fetch('https://fakestoreapi.com/auth/login', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({username, password})
      });
      if(!res.ok) throw new Error('Credenciais inválidas');
      const data = await res.json();
      // API retorna token; guardamos apenas o username no localStorage
      localStorage.setItem('username', username);
      window.location.href = 'home.html';
    }catch(err){
      msg.textContent = 'Usuário ou senha inválidos.';
    }
  });
});
