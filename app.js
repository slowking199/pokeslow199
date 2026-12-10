const navButtons = document.querySelectorAll('[data-view]');
function showView(name){
  document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id===name));
  navButtons.forEach(b=>b.classList.toggle('active',b.dataset.view===name));
  window.scrollTo({top:0,behavior:'smooth'});
}
navButtons.forEach(b=>b.addEventListener('click',()=>showView(b.dataset.view)));
document.querySelectorAll('[data-jump]').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.jump)));

const form=document.getElementById('submit-form');
form.addEventListener('submit',e=>{
  e.preventDefault();
  const item={
    name:document.getElementById('game-name').value.trim(),
    source:document.getElementById('source-url').value.trim(),
    notes:document.getElementById('game-code').value,
    requestPublic:document.getElementById('publish').checked,
    createdAt:new Date().toISOString(),
    status:'draft — not published'
  };
  const drafts=JSON.parse(localStorage.getItem('pokeslow199-drafts')||'[]');
  drafts.push(item);
  localStorage.setItem('pokeslow199-drafts',JSON.stringify(drafts));
  document.getElementById('form-message').textContent=
    item.requestPublic ? 'Saved on this device. Your request is marked for public review, but nothing has been published.' :
    'Saved privately on this device. Nothing has been published.';
  form.reset();
});
