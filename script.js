const R=`Ты мой человек. Да, мы разные, но ты так мне подходишь. Ты моя вторая половинка.
Твоя внешность взрывает мою фантазию. Для меня ты идеал.
Я люблю твой голос. Он такой тёплый и родной.
Ты часть моей повседневной жизни. Не проходит и дня, чтобы я не думал о тебе.
Ты знаешь меня лучше всех, и это немного пугает, но в хорошем смысле.
Ты умеешь радоваться мелочам, и это прекрасно.
Можешь быть врединкой, но в этом вся ты. И я это тоже люблю.
У тебя есть собственное мнение, за которое ты стоишь горой.
Иногда ты такая забавная, что невозможно не улыбаться.
С тобой никогда не бывает двух совершенно одинаковых дней.
Мне всегда важно, как прошёл твой день, потому что я за тебя переживаю.
Твои успехи для меня ценнее собственных.
Ты подарила мне свой мир и частичку себя.
За три с лишним года общения ты всё ещё очень часто меня удивляешь.
Ты тот человек, к которому мне хочется первым бежать и рассказывать о своих победах.
Я хочу узнавать тебя ещё лучше, со всех сторон.
Я ценю не только наши счастливые моменты, но и силы, которые мы вкладывали в преодоление ссор, чтобы становиться лучше друг для друга.
Ты умеешь делать обычные моменты особенными.
Расстояние для тебя не повод опускать руки.
Мне нравится наблюдать за твоей жизнью и видеть, какую роль я в ней играю.
Мне хочется исполнить все твои желания и быть рядом с тобой как можно скорее.
У нас есть свои маленькие миры, шутки и воспоминания, которые никто другой не поймёт.
Ты можешь быть одновременно милой, серьёзной и совершенно невыносимой.
Я хочу быть частью твоих будущих воспоминаний.
Мне хочется открывать с тобой новые места, пробовать новое и просто жить рядом.
Я хочу построить семью с тобой, милая. Ты просто не представляешь, насколько сильно я этого хочу.`.split('\n');
const $=id=>document.getElementById(id),src=n=>window.IMG?IMG[n]:`stickers/${n}.webp`,KEY='advent-love';
let open=new Set();try{open=new Set(JSON.parse(localStorage.getItem(KEY))||[])}catch(e){}
document.querySelectorAll('.garland').forEach(g=>{for(let i=0;i<18;i++){const b=document.createElement('i');b.style.cssText=`--c:${['#ff5263','#ffd36b','#57d99a','#fff'][i%4]};--d:${i%4*.4}s`;g.append(b)}});
function paint(d,n){d.classList.add('open');d.innerHTML=`<img src="${src(n)}" alt=""><span>${n}</span><b>🎀</b><u></u>`}
function status(){$('count').textContent=open.size;$('fill').style.width=open.size/26*100+'%';$('finalBtn').hidden=open.size<26}
let last,wasFinal;
function show(title,text,img,isFinal){last=document.activeElement;wasFinal=isFinal;$('title').textContent=title;$('text').textContent=text+(isFinal?'':' ❤️');$('pic').src=src(img);$('veil').hidden=false;$('close').focus()}
const finale=()=>show('С Новым годом, милая!','Ты открыла все 26 окошек. Спасибо, что ты есть. Пусть в новом году мы станем ещё ближе, а воспоминаний вдвоём станет намного больше. Я люблю тебя ❤',27,true);
function close(){$('veil').hidden=true;if(last)last.focus();if(!wasFinal&&open.size===26&&fresh){fresh=false;finale()}}
let fresh=false;const ORN=new Set([2,4,7,17,21,24,27]);
for(let n=1;n<=27;n++){
 const d=document.createElement(n<27?'button':'div');d.className='door';d.innerHTML=`<img src="${src(n)}" alt=""><span>${n}</span><b>🎀</b><u></u>`;
 if(n===27){d.classList.add('locked');d.innerHTML='<b>🎀</b><i>🔒</i><small>№27 • Наша вечная любовь</small>';d.setAttribute('aria-label','Окошко 27 всегда закрыто')}
 else{d.setAttribute('aria-label','Окошко '+n);if(open.has(n))paint(d,n);
  d.onclick=()=>{d.classList.add('opening');setTimeout(()=>{d.classList.remove('opening');if(!open.has(n)){open.add(n);fresh=open.size===26;try{localStorage.setItem(KEY,JSON.stringify([...open]))}catch(e){}paint(d,n);status()}show('Причина №'+n,R[n-1],n)},450)}}
 $('grid').append(d);
 while(ORN.has($('grid').children.length)){const o=document.createElement('div');o.className='orn';o.textContent='❄';o.style.setProperty('--c',$('grid').children.length%2?'#b3202f':'#d9a441');$('grid').append(o)}}
status();$('close').onclick=close;$('finalBtn').onclick=finale;
$('veil').onclick=e=>{if(e.target===$('veil'))close()};addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('veil').hidden)close()});
const c=$('snow'),x=c.getContext('2d');let F=[];
function size(){c.width=innerWidth;c.height=innerHeight;F=Array.from({length:innerWidth<600?60:130},()=>({x:Math.random()*c.width,y:Math.random()*c.height,r:1+Math.random()*2.5,v:.3+Math.random()}))}
size();addEventListener('resize',size);
(function snow(t=0){x.clearRect(0,0,c.width,c.height);x.fillStyle='#ffffffbb';for(const f of F){f.y=(f.y+f.v)%c.height;x.beginPath();x.arc(f.x+Math.sin(t/900+f.r*9)*12,f.y,f.r,0,7);x.fill()}requestAnimationFrame(snow)})();
