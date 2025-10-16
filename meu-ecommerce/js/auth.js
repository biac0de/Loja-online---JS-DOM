// Funções de autenticação e proteção de rota
function saveUser(username){
  localStorage.setItem('username', username);
}
function getUser(){
  return localStorage.getItem('username');
}
function logout(){
  localStorage.removeItem('username');
  window.location.href = 'index.html';
}
function protectRoute(){
  if(!getUser()){
    window.location.href = 'index.html';
  } else {
    // mostra greeting se houver elemento
    const g = document.getElementById('greeting');
    if(g) g.textContent = 'Olá, ' + getUser();
    // liga logout se existir
    const l = document.getElementById('logoutLink');
    if(l) l.addEventListener('click', function(e){ e.preventDefault(); logout(); });
  }
}
