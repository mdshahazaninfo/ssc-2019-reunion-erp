(function(){
  function toast(m,t='success'){const e=document.createElement('div');e.className='app-toast '+(t==='error'?'error':'');e.textContent=m;document.body.appendChild(e);requestAnimationFrame(()=>e.classList.add('show'));setTimeout(()=>{e.classList.remove('show');setTimeout(()=>e.remove(),300)},3500);}
  function loading(b,on,label='Please wait...'){if(!b)return;if(on){b.dataset.old=b.innerHTML;b.disabled=true;b.innerHTML='<span class="spinner-border spinner-border-sm me-2"></span>'+label;}else{b.disabled=false;b.innerHTML=b.dataset.old||b.innerHTML;}}
  function fileData(file,max=5){if(!file)return Promise.resolve('');if(file.size>max*1024*1024)return Promise.reject(new Error('File must be 5 MB or smaller.'));return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=()=>rej(new Error('Could not read file.'));r.readAsDataURL(file);});}
  function esc(v){return String(v==null?'':v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#039;');}
  function money(v){return new Intl.NumberFormat('en-BD',{style:'currency',currency:'BDT',maximumFractionDigits:0}).format(Number(v||0));}
  window.AppUI={toast,loading,fileData,esc,money};
})();
