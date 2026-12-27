const state={method:'',space:'',services:[]};
const steps=[...document.querySelectorAll('.quote-step')];
function showStep(n){steps.forEach(s=>s.classList.toggle('active',s.dataset.step===String(n)))}
document.querySelectorAll('[data-type]').forEach(btn=>btn.addEventListener('click',()=>{state.method=btn.dataset.type;showStep(2)}));
document.querySelectorAll('[data-step="2"] .option-row button').forEach(btn=>btn.addEventListener('click',()=>{state.space=btn.textContent;showStep(3)}));
document.querySelectorAll('.services-options button').forEach(btn=>btn.addEventListener('click',()=>{btn.classList.toggle('selected');state.services=[...document.querySelectorAll('.services-options .selected')].map(b=>b.textContent)}));
document.querySelectorAll('.back').forEach(btn=>btn.addEventListener('click',()=>showStep(Number(btn.closest('.quote-step').dataset.step)-1)));
document.querySelector('.send').addEventListener('click',()=>{const size=document.querySelector('select').value;const service=state.services.length?state.services.join(', '):'Ainda não sei';let text=`Olá, vim pelo site da Green Intensity.%0A%0AQuero: ${state.method}.%0ATipo de espaço: ${state.space}.%0AServiço: ${service}.%0ATamanho aproximado: ${size}.`;text+=state.method==='Visita técnica'?'%0A%0AGostaria de confirmar o valor e a disponibilidade para a visita.':'%0A%0AVou enviar fotos do espaço para receber a cotação.';window.open(`https://wa.me/258876908902?text=${text}`,'_blank')});
