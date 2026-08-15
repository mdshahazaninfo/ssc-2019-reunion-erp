(function(){
  async function parse(r){const t=await r.text();let d;try{d=JSON.parse(t);}catch(e){throw new Error('Invalid backend response. Check API_URL and deployment access.');}if(!d.ok)throw new Error(d.error||'Request failed.');return d;}
  async function get(action,params={}){if(!APP_CONFIG.API_URL||APP_CONFIG.API_URL.includes('PASTE_'))throw new Error('API_URL is not configured.');const u=new URL(APP_CONFIG.API_URL);u.searchParams.set('action',action);Object.entries(params).forEach(([k,v])=>u.searchParams.set(k,v));return parse(await fetch(u));}
  async function post(action,body={}){if(!APP_CONFIG.API_URL||APP_CONFIG.API_URL.includes('PASTE_'))throw new Error('API_URL is not configured.');return parse(await fetch(APP_CONFIG.API_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action,...body})}));}
  window.Api={get,post};
})();
