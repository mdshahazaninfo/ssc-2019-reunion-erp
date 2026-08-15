function nowIso(){return Utilities.formatDate(new Date(),APP.TZ,"yyyy-MM-dd'T'HH:mm:ssXXX");}
function newId(prefix){return prefix+'-'+Utilities.getUuid().replace(/-/g,'').slice(0,16).toUpperCase();}
function cleanText(v,max){const s=String(v==null?'':v).replace(/[<>]/g,'').trim();return max?s.slice(0,max):s;}
function normalizePhone(v){let d=String(v||'').replace(/\D/g,'');if(!d)return'';if(d.startsWith('880'))return'+'+d;if(d.startsWith('0'))return'+88'+d;if(d.startsWith('1')&&d.length===10)return'+880'+d;return'+'+d;}
function validEmail(v){return !v||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim());}
function requireFields(o,fields){const m=fields.filter(k=>!String(o[k]||'').trim());if(m.length)throw new Error('Required field missing: '+m.join(', '));}
function parseBody(e){if(!e||!e.postData||!e.postData.contents)return{};try{return JSON.parse(e.postData.contents);}catch(x){throw new Error('Invalid JSON request.');}}
function jsonResponse(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);}
function getHeaders(name){const sh=getSheet(name);return sh.getLastColumn()?sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(String):[];}
function getObjects(name){const sh=getSheet(name),lr=sh.getLastRow(),lc=sh.getLastColumn();if(lr<2||lc<1)return[];const v=sh.getRange(1,1,lr,lc).getValues(),h=v.shift().map(String);return v.map((r,i)=>{const o={_row:i+2};h.forEach((x,j)=>o[x]=r[j]);return o;});}
function appendObject(name,o){const sh=getSheet(name),h=getHeaders(name);sh.appendRow(h.map(x=>o[x]!==undefined?o[x]:''));return sh.getLastRow();}
function updateObject(name,row,patch){const sh=getSheet(name),h=getHeaders(name),v=sh.getRange(row,1,1,h.length).getValues()[0];h.forEach((x,i)=>{if(Object.prototype.hasOwnProperty.call(patch,x))v[i]=patch[x];});sh.getRange(row,1,1,h.length).setValues([v]);}
function findOne(name,field,value){const t=String(value||'').trim().toLowerCase();return getObjects(name).find(r=>String(r[field]||'').trim().toLowerCase()===t)||null;}
function findAll(name,field,value){const t=String(value||'').trim().toLowerCase();return getObjects(name).filter(r=>String(r[field]||'').trim().toLowerCase()===t);}
function stripInternal(o){const x=Object.assign({},o);delete x._row;return x;}
function safeJson(v){try{return JSON.stringify(v);}catch(e){return'{}';}}
function asBoolean(v){return v===true||String(v).toUpperCase()==='TRUE';}
function parseScannedToken(v){const s=String(v||'').trim(),m=s.match(/[?&]t=([^&]+)/);return m?decodeURIComponent(m[1]):s;}
function nextRegistrationId(){const lock=LockService.getScriptLock();lock.waitLock(20000);try{const p=PropertiesService.getScriptProperties();let n=Number(p.getProperty('REG_COUNTER')||0);if(!n)n=getObjects(APP.SHEETS.REG).length;n++;p.setProperty('REG_COUNTER',String(n));return'SSC2019-'+String(n).padStart(4,'0');}finally{lock.releaseLock();}}
