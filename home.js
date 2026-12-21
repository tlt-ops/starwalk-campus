const $=s=>document.querySelector(s), config=globalThis.CGS_RELEASE||{}
const dusk=$('#dusk')
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)dusk.play().catch(()=>{})
for(let n=0;n<74;n++){
 const dot=document.createElement('i')
 dot.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*98+'%;width:'+(1+Math.random()*2)+'px;aspect-ratio:1;animation-delay:-'+Math.random()*18+'s'
 $('.dust').append(dot)
}
const dialog=$('dialog')
function showMedia(el){
 $('#media').replaceChildren(el)
 dialog.showModal()
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onclose=()=>$('#media').replaceChildren()
function playVideo(url,label){
 const v=document.createElement('video')
 v.src=url
 v.setAttribute('aria-label',label)
 v.playsInline=v.controls=true
 showMedia(v)
 v.play().catch(()=>{})
}
function player(target,label,url){
 const btn=document.createElement('button')
 btn.textContent=label
 btn.onclick=()=>playVideo(url,label)
 $(target).replaceChildren(btn)
}
$('.reel').onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!dialog.showModal)return
 e.preventDefault()
 playVideo(e.currentTarget.href,'102 版建筑沙盒实录')
}
player('#trailer','观看《放学之后》 · 30 秒',config.trailer)
player('#live','生存模式连续实录 · 21 秒',config.gameplay)
const repo=location.hostname.endsWith('.github.io')?'https://github.com/'+location.hostname.split('.')[0]+'/starwalk-campus':''
if(repo)$('#repo').href=repo
else $('#repo').textContent='本地预览'
function render(){
 $('#list').replaceChildren()
 for(const part of ['001','002']){
 const row=document.createElement('div')
 row.className='row'
 row.textContent='StarWalk88.zip.'+part
  const ready=repo && config.windowsReady && $('#agree').checked
 const el=document.createElement(ready?'a':'span')
 if(ready){
 el.href=repo+'/releases/download/v88.0/'+row.textContent
 el.textContent='下载 '+(part==='001'?'1.40':'1.33')+' GB ↓'
 }else el.textContent=!repo?'待发布':config.windowsReady?'请先同意协议':'上传中，稍后开放'
 row.append(el)
 $('#list').append(row)
}
}
$('#agree').onchange=render
render()
const frames=[['plaza','广场'],['book','门廊书窗'],['rain','林间小路'],['car','驾驶视角'],[1,'门廊'],[43,'内院'],[90,'放学路上'],[18,'楼间小径'],[28,'靠窗的座位'],[55,'阅览室'],[60,'泳池'],[96,'路灯亮了'],[102,'明日之星'],[3,'晨光下的广场']]
let idx=0
function shift(step){
 idx=(idx+step+frames.length)%frames.length
 const [src,name]=frames[idx]
 $('#photo').src=src+'.webp'
 $('#photo').alt=name; $('#scene').textContent=(idx<4?'Life88':idx<6?'网页版':'早期 UE5')+' · '+name
 $('#count').textContent=String(idx+1).padStart(2,'0')+' / '+frames.length
}
shift(0)
$('#prev').onclick=()=>shift(-1)
$('#next').onclick=()=>shift(1)
$('#zoom').onclick=()=>{const img=$('#photo').cloneNode();img.removeAttribute('id');img.loading='eager';showMedia(img)}



