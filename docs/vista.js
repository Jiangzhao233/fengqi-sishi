const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
const icon=k=>`<svg aria-hidden="true"><use href="#${k}"/></svg>`
const mobile=matchMedia('(max-width:780px)')
let season=1, frozen=reduced, ambient=new Audio(), harvest=new Audio('views/harvest.mp3'),playing=null
function toggleMenu(on){$('nav').classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',on);$('#menu').textContent=on?'×':'☰'}
document.onclick=e=>toggleMenu(e.target.closest('#menu')&&!$('nav').classList.contains('open')?true:false)
document.onkeydown=e=>{if(e.key==='Escape')toggleMenu(false)}
const listen=$('.listen'),audition=$('.audition'),soundName={wind:'风声',rain:'雨声',crickets:'虫鸣',snow:'落雪'}
function silent(){
 ambient.pause();playing=null
 for(let b of [listen,audition]){
 b.setAttribute('aria-pressed',false)
 b.lastElementChild.textContent='听'+soundName[b.dataset.sound]
 b.setAttribute('aria-label',b.lastElementChild.textContent)
 }
}
function listenTo(b){
 if(playing===b)return silent()
 silent();playing=b;ambient.src='views/'+b.dataset.sound+'.mp3';ambient.loop=true;ambient.volume=.45
 b.setAttribute('aria-pressed',true);b.lastElementChild.textContent='关闭声音';b.setAttribute('aria-label','关闭声音')
 ambient.play().catch(e=>{if(e.name!=='AbortError')silent()})
}
for(let b of [listen,audition])b.onclick=()=>listenTo(b)
document.addEventListener('visibilitychange',()=>{if(document.hidden){silent();harvest.pause()}})
function source(v,id){
 v.poster='views/'+id+'.jpg';v.dataset.file=id;v.src='views/'+id+'.mp4';v.muted=true
}
function play(v){if(!v.still&&v.inView)v.play().catch(()=>{})}
const watch=new IntersectionObserver(items=>items.forEach(({target:v,isIntersecting:on})=>{
 v.inView=on
 if(!on)return v.pause()
 if(!v.getAttribute('src'))source(v,v.dataset.file)
 play(v)
}),{threshold:.08})
function state(b,stop){b.innerHTML=icon(stop?'play':'pause');b.setAttribute('aria-label',stop?'播放动态预览':'暂停动态预览')}
function controls(v,b){v.still=reduced;watch.observe(v);state(b,v.still);b.onclick=()=>{v.still=!v.still;state(b,v.still);v.still?v.pause():play(v)}}
const sky=$('.sky'),motion=$('.motion')
function change(n){
 season=n
 all('.switch button').forEach((b,i)=>b.setAttribute('aria-pressed',n===i))
 const id=(mobile.matches?'portrait':'scene')+n
 const v=document.createElement('video');v.autoplay=false;v.loop=true;v.playsInline=true;v.still=frozen
 v.setAttribute('aria-label',['樱花与春草','夏日苹果树','秋日芦苇','落雪的树下'][n])
 const old=sky.lastElementChild
 source(v,id);sky.append(v);watch.observe(v)
 requestAnimationFrame(()=>requestAnimationFrame(()=>v.classList.add('on')))
 if(old){watch.unobserve(old);old.pause();setTimeout(()=>old.remove(),880)}
 const restart=playing===listen;listen.dataset.sound=n===3?'snow':'wind';listen.lastElementChild.textContent='听'+soundName[listen.dataset.sound];listen.setAttribute('aria-label',listen.lastElementChild.textContent)
 if(restart){silent();listenTo(listen)}
 state(motion,frozen);motion.onclick=()=>{v.still=frozen=!frozen;state(motion,frozen);frozen?v.pause():play(v)}
}
$('.switch').innerHTML=[...'春夏秋冬'].map((s,i)=>`<button aria-label="${s}季"><img src="views/scene${i}.jpg" alt="">${s}</button>`).join('')
all('.switch button').forEach((b,i)=>b.onclick=()=>{if(i!==season)change(i)})
change(season);mobile.onchange=()=>change(season)
const stories=[
['blossom','去花丛里坐坐','春日有空，两个人会走进花丛，低头看看刚开的花。'],
['bunny','草里藏着谁？','晴朗的夏日，点一下探头的小兔子。它会竖起耳朵，蹦回草里。'],
['apple','当心头顶的苹果','轻点挂果的树冠，有时会有一颗落在女孩头上。'],
['game','休息，来一局','开始休息计时，赶上好天气，两个人会凑在一起玩掌机。'],
['walk','绕着树散散步','放下手里的书，沿着树荫走一圈，偶尔停下来聊聊天。'],
['angel','在雪地画个天使','冬日放晴，两人躺下来挥动手脚。起身后，雪痕会慢慢淡去。'],
['chat','阴天也有光','看树下的两个人说笑。阴天的树皮、层层叶片和草根也有了柔和的明暗。']]
stories.splice(0,7,...[0,1,4,5,2,3,6].map(i=>stories[i]))
const strip=$('#stories')
strip.innerHTML=stories.map(([id,title,desc])=>`<figure><video aria-label="${title}" muted loop playsinline preload="none" data-file="${id}" poster="views/${id}.jpg"></video><figcaption><h3>${title}</h3><p>${desc}</p></figcaption></figure>`).join('')
all('figure video').forEach(v=>{v.still=reduced;watch.observe(v)})
all('.arrows button').forEach((b,i)=>b.onclick=()=>{
 const step=strip.children[1].offsetLeft-strip.children[0].offsetLeft,last=strip.scrollWidth-strip.clientWidth
 strip.scrollLeft=i?(strip.scrollLeft>=last-3?0:strip.scrollLeft+step):(strip.scrollLeft<=3?last:strip.scrollLeft-step)
})
const clock=$('.clock video'),reward=$('.harvest')
controls(clock,$('.clockPlay'))
function showClock(id){source(clock,id);clock.loop=id==='ring';clock.still=reduced;state($('.clockPlay'),clock.still);play(clock)
 $('.clock .foot span').textContent=id==='ring'?'四季计时环 · 加速演示':'今日收获 · 番茄入篮'
 reward.lastElementChild.textContent=id==='ring'?'听一颗番茄成熟':'返回四季计时环'}
reward.onclick=()=>{
 silent();harvest.pause()
 if(clock.dataset.file==='reward2'){showClock('ring');return}
 if(mobile.matches)clock.scrollIntoView({block:'center'})
 showClock('reward2');harvest.currentTime=0;harvest.volume=.7;harvest.play().catch(()=>{})
}
clock.onended=()=>showClock('ring')
const scenes=[
[7,'风吹过指尖','划过草地，草叶会顺着手指伏下，再慢慢弹起。把风速调大，看草浪追着树梢跑。想歇一会儿，也能让风停下。','wind'],
[4,'雾从草地升起','从细雨、雾霭到暴雪，共有十种天气。单独调节雾气、云量、降雨和降雪，让远处的颜色一点点淡下来。','wind'],
[5,'躲一场雷雨','大雨、雷雨和暴雪时，伙伴们会躲进帐篷，门口亮起火光。冬天可以轻点树枝和帐篷，抖落积雪。','rain'],
[6,'从清晨到虫鸣','拨动时间盘，看影子从树下移开。也可以让场景跟着系统时间，开启自然轮转，或授权匹配当地天气。主时钟仍显示系统时间。','crickets']]
const reel=$('.reel video')
controls(reel,$('.weatherPlay'))
$('#weathers').innerHTML=scenes.map(([i,t,d],j)=>`<details ${j===0?'open':''}><summary>${t}</summary><p>${d}</p></details>`).join('')
audition.dataset.sound='wind'
all('#weathers details').forEach((det,i)=>det.querySelector('summary').onclick=e=>{
 e.preventDefault()
 all('#weathers details').forEach(x=>x.open=x===det)
 let [n,,,audio]=scenes[i],restart=playing===audition
 source(reel,'scene'+n);play(reel)
 audition.dataset.sound=audio;audition.lastElementChild.textContent='听'+soundName[audio];audition.setAttribute('aria-label',audition.lastElementChild.textContent)
 if(restart){silent();listenTo(audition)}
})
const platforms=[
['Windows','M2 5 11 4v8H2z M13 4l9-1v9h-9z M2 14h9v7l-9-1z M13 14h9v8l-9-1z','Windows x64 · 免安装','打开 EXE，选择「设为桌面」。用 Ctrl + Alt + D 或托盘菜单回到主窗口。需要 WebView2，程序未签名。',[['windows-x64.exe','下载 EXE · 4.0 MB']]],
['Android','M4 10a8 8 0 0 1 16 0z M7 5 5 2m12 3 2-3M4 13h16v6H4z M8 19v3m8-3v3','Android 8 及以上','安装 APK 后，在系统动态壁纸预览中选择应用位置。桌面可跟随应用或单独选景，锁屏支持取决于机型。系统 WebView 需支持 WebGL 2。',[['android.apk','下载 APK · 1.8 MB']]],
['macOS','M3 3h18v14H3z M12 17v4m-5 0h10M3 13h18','Mac · 按芯片选择','在「关于本机」确认芯片。解压后从主窗口设为桌面。2.4 调整了壁纸层级，给 Finder 留出图标操作。按 Control + Option + D 返回。尚未签名、公证或通过 Mac 真机验证。',[['macos-apple-silicon.zip','Apple 芯片 · 96 MB'],['macos-intel.zip','Intel 芯片 · 100 MB']]],
['iPhone','M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2z M10 5h4M10 19h4','iPhone · 网页与锁屏图','可以直接用 Safari 在线体验。锁屏包是四张静态图，不支持触摸互动。主屏幕网页版需自行部署，Xcode 工程需在 Mac 上签名构建，暂未提供可直接安装的 IPA。',[['iphone-lockscreens.zip','四季锁屏图 · 3.6 MB'],['iphone-pwa.zip','主屏幕网页版 · 1.8 MB'],['iphone-xcode.zip','Xcode 工程 · 11.4 MB']]],
['网页','M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M2 12h20M12 2q-9 10 0 20 9-10 0-20','单文件网页版','用支持 WebGL 2 的浏览器打开。轻点画面后开启声音。下载 HTML 后，无需安装即可离线体验，设置保存在当前浏览器里。',[['web.html','下载 HTML · 2.9 MB']]]]
$('.devices').innerHTML=platforms.map(([name,d])=>`<button><svg viewBox="0 0 24 24"><path d="${d}"/></svg>${name}</button>`).join('')
function choose(k){
 const [name,,,p,files]=platforms[k]
 all('.devices button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k))
 const base='fengqi-sishi-v2.4-'
 $('#install').innerHTML=`<div><h3>${platforms[k][2]}</h3><p>${p}</p></div><div class="files">${files.map(([f,label])=>`<a class="primary pill" download href="${/^macos|xcode/.test(f)?'https://github.com/Jiangzhao233/fengqi-sishi/releases/download/v2.4/':'downloads/'}${base+f}">${icon('down')}${label}</a>`).join('')}${k>=3?'<a href="downloads/fengqi-sishi-v2.4-web.html" target="_blank" rel="noopener">在线体验 ↗</a>':''}</div>`
}
const ua=navigator.userAgent
choose(/Android/.test(ua)?1:/iPhone|iPad/.test(ua)||(/Mac/.test(ua)&&navigator.maxTouchPoints>1)?3:/Mac/.test(ua)?2:/Windows/.test(ua)?0:4)
all('.devices button').forEach((b,i)=>b.onclick=()=>choose(i))
$('.early').innerHTML=['1.4','1.8','2.0','2.1'].map(v=>`<figure><img src="assets/images/early-v${v}.jpg" alt="早期版本画面" loading="lazy"><figcaption>v${v}</figcaption></figure>`).join('')
if(location.hash==='#story')$('#story').open=true


