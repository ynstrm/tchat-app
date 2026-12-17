let q=new URLSearchParams(location.search),nm=q.get('name')||'Dunyam',rm=q.get('room')||('ozel-'+nm),me=(localStorage.getItem('tchat_user')||'').toLowerCase();
n.textContent=nm;
firebase.initializeApp({apiKey:'AIzaSyCqjIr_H_-RxSrNbUzQqyGAqGkCeQ4QJRA',authDomain:'tchat-c4b97.firebaseapp.com',projectId:'tchat-c4b97'});
let db=firebase.firestore(),col=db.collection('chat_'+rm);
async function delC(){if(!confirm('Sohbet silinsin mi?'))return;let s=await col.get(),b=db.batch();s.forEach(d=>b.delete(d.ref));await b.commit();history.back()}
async function delM(id){if(confirm('Mesaj silinsin mi?'))await col.doc(id).delete()}
col.orderBy('T').onSnapshot(s=>{G.innerHTML='';s.forEach(x=>{let d=x.data(),who=(d['DS\u00d6']||d.sender||d.from||''),mine=who.toLowerCase()==me&&me,v=document.createElement('div');v.className='b '+(mine?'y':'l');v.textContent=(d.metin||d.text||'');if(mine){let b=document.createElement('button');b.textContent=' \uD83D\uDDD1';b.onclick=()=>delM(x.id);v.appendChild(b)}G.appendChild(v)});G.scrollTop=G.scrollHeight},e=>{G.textContent='Hata: '+e.message});
async function sm(){let v=t.value.trim();if(!v)return;t.value='';await col.add({metin:v,['DS\u00d6']:me,T:Date.now()})}
