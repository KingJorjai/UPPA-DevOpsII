const form=document.querySelector('#booking'), status=document.querySelector('#status');
const field=name=>form.elements.namedItem(name);
const iso=ms=>new Date(ms).toISOString().slice(0,16);
const tomorrow=new Date(); tomorrow.setUTCDate(tomorrow.getUTCDate()+1); tomorrow.setUTCHours(10,0,0,0);
field('start').value=iso(tomorrow); field('end').value=iso(+tomorrow+3600000);
let rooms=[];
async function api(url,options){const r=await fetch(url,options);if(!r.ok){const body=await r.json();throw new Error(body.error||'Erreur');}return r.status===204?null:r.json();}
function showError(e){status.textContent=e.message;}
function renderRooms(){const list=document.querySelector('#rooms'), select=field('roomId'), old=select.value; list.replaceChildren();select.replaceChildren(); for(const room of rooms.filter(r=>r.capacity>=Number(field('participants').value))){const card=document.createElement('article');card.textContent=`${room.name} — ${room.capacity} places`;list.append(card);select.add(new Option(room.name,room.id));}if([...select.options].some(o=>o.value===old))select.value=old;}
async function refresh(){const user=field('user').value;const bookings=await api('/api/bookings?user='+encodeURIComponent(user));const list=document.querySelector('#bookings');list.replaceChildren();for(const b of bookings){const li=document.createElement('li');li.textContent=`${rooms.find(r=>r.id===b.roomId)?.name} : ${iso(b.start)} → ${iso(b.end)} (${b.cancelled?'annulée':'active'})`;if(!b.cancelled){const btn=document.createElement('button');btn.textContent='Annuler';btn.onclick=async()=>{try{await api(`/api/bookings/${b.id}?user=${encodeURIComponent(user)}`,{method:'DELETE'});status.textContent='Réservation annulée';await refresh();}catch(e){showError(e);}};li.append(btn);}list.append(li);}}
field('participants').addEventListener('input',renderRooms);document.querySelector('#refresh').onclick=()=>refresh().catch(showError);
form.addEventListener('submit',async e=>{e.preventDefault();const payload=Object.fromEntries(new FormData(form));payload.roomId=Number(payload.roomId);payload.participants=Number(payload.participants);try{await api('/api/bookings',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});status.textContent='Réservation confirmée';await refresh();}catch(err){showError(err);}});
try{rooms=await api('/api/rooms');renderRooms();await refresh();}catch(e){showError(e);}
