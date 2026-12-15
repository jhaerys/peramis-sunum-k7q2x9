// Calendly tarzı randevu ÖRNEĞİ (gerçek Calendly değildir, hiçbir yere veri göndermez)
(function(){
const root=document.getElementById('cal');if(!root)return;
const SV=[['Cilt Bakımı',60],['Lazer Epilasyon',30],['Pera 4 Leke Bakımı',60],['Bölgesel İncelme',45],['Protez Tırnak',90]];
const AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'],GUN=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'];
const S={sv:null,date:null,time:null,m:new Date(new Date().getFullYear(),new Date().getMonth(),1)};
const pad=n=>String(n).padStart(2,'0'),today=new Date();today.setHours(0,0,0,0);
const dolu=(d,t)=>((d.getDate()*7+t.charCodeAt(0)+t.charCodeAt(4))%5)===0; // sahte "dolu" saatler
function slots(d,dur){const o=[];for(let m=570;m+dur<=1200;m+=30){const t=pad(m/60|0)+':'+pad(m%60);o.push([t,dolu(d,t)])}return o}
function render(){
 const y=S.m.getFullYear(),mo=S.m.getMonth(),first=(new Date(y,mo,1).getDay()+6)%7,days=new Date(y,mo+1,0).getDate();
 let cells='';for(let i=0;i<first;i++)cells+='<i></i>';
 for(let d=1;d<=days;d++){const dt=new Date(y,mo,d),past=dt<today,sel=S.date&&+S.date===+dt;cells+=`<button class="day${sel?' on':''}${+dt===+today?' td':''}" data-d="${+dt}" ${past?'disabled':''}>${d}</button>`}
 const sl=S.date&&S.sv?slots(S.date,S.sv[1]):[];
 root.innerHTML=`
 <div class="cal-side"><small>Peramis Vip</small><h3>${S.sv?S.sv[0]:'Hizmet seçin'}</h3>${S.sv?`<p>⏱ ${S.sv[1]} dakika</p>`:''}
  <div class="svs">${SV.map((s,i)=>`<button class="sv${S.sv&&S.sv[0]===s[0]?' on':''}" data-s="${i}"><b>${s[0]}</b><span>${s[1]} dk</span></button>`).join('')}</div></div>
 <div class="cal-main"><div class="ch"><button data-n="-1" aria-label="Önceki ay">‹</button><b>${AY[mo]} ${y}</b><button data-n="1" aria-label="Sonraki ay">›</button></div>
  <div class="cg">${GUN.map(g=>`<em>${g}</em>`).join('')}${cells}</div><small class="tz">Saat dilimi: Türkiye (GMT+3)</small></div>
 <div class="cal-time">${!S.sv?'<p class="hint">Önce soldan bir hizmet seçin.</p>':!S.date?'<p class="hint">Sonra bir gün seçin.</p>':
  `<h4>${S.date.getDate()} ${AY[S.date.getMonth()]}</h4><div class="ts">${sl.map(([t,d])=>`<button class="t${S.time===t?' on':''}" data-t="${t}" ${d?'disabled':''}>${d?'Dolu':t}</button>`).join('')}</div>`}</div>`;
 root.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{S.sv=SV[b.dataset.s];S.time=null;render()});
 root.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{S.date=new Date(+b.dataset.d);S.time=null;render()});
 root.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{S.m=new Date(y,mo+ +b.dataset.n,1);render()});
 root.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{S.time=b.dataset.t;form()});
}
function form(){
 root.innerHTML=`<form class="cal-form"><button type="button" class="back" id="cb">‹ Geri</button>
 <h3>Bilgilerinizi girin</h3><p class="sum"><b>${S.sv[0]}</b> · ${S.date.getDate()} ${AY[S.date.getMonth()]} ${S.date.getFullYear()} · ${S.time} (${S.sv[1]} dk)</p>
 <label>Ad Soyad<input required></label><label>Telefon<input type="tel" required></label><label>Not (isteğe bağlı)<textarea rows="3"></textarea></label>
 <button class="btn gold" type="submit">Randevuyu Onayla</button></form>`;
 root.querySelector('#cb').onclick=()=>{S.time=null;render()};
 root.querySelector('form').onsubmit=e=>{e.preventDefault();root.innerHTML=`<div class="cal-ok"><span>✓</span><h3>Randevunuz alındı</h3><p>${S.sv[0]} · ${S.date.getDate()} ${AY[S.date.getMonth()]} ${S.date.getFullYear()} · ${S.time}</p><small>Bu bir örnektir, hiçbir yere kayıt gönderilmedi.</small><button class="btn ghost" id="cr">Yeni deneme</button></div>`;root.querySelector('#cr').onclick=()=>{S.sv=S.date=S.time=null;render()}};
}
render();
})();
