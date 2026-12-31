import {SoyWorld} from './world.js?v=1';
/* Only attaches the original station handlers to the 3D map; the quiz, data,
   reward pages, and journey mechanics remain the original 4.0 code. */
const $world=()=>document.querySelector('#view-journey .world');
let engine,canvas,host,observer;
let ready=false,failed=false,previewHost=null;
const labels=()=>host?.querySelectorAll('#hotspots [data-node]')||[];
function project(){if(!engine||!host?.classList.contains('world-3d-ready'))return;for(const el of labels()){let p=engine.project(el.dataset.node);if(!p)continue;el.style.left=p.x+'px';el.style.top=p.y+'px';el.style.visibility=p.visible?'visible':'hidden';}}
function refreshProgress(){let order=JSTATE.map==='trade'?TRADE_ORDER:MAIN_ORDER;let next=order.find(id=>!JSTATE.seen.includes(id)&&unlocked(id));engine.setProgress(Object.fromEntries(order.map(id=>[id,JSTATE.seen.includes(id)?'seen':id===next?'next':unlocked(id)?'available':'locked'])))}
function explainFailure(h){h.classList.remove('world-3d-ready');if(!h.querySelector('.world-3d-fail')){let message=document.createElement('div');message.className='world-3d-fail';message.textContent='当前设备无法运行三维地图，已切换为原有手绘地图。';h.append(message)}}
function clickNode(id){if(CURRENT_VIEW==='journey')visitNode(id)}
function makeEngine(){
 if(!canvas){canvas=document.createElement('canvas');canvas.className='world-3d-canvas';canvas.setAttribute('aria-label','三维黄豆世界地图；使用方向操作按钮或鼠标拖动观看场景');canvas.tabIndex=0}
 if(!engine){engine=new SoyWorld({canvas,onSelect:clickNode,onView:project});canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();failed=true;engine.enabled=false;if(host)explainFailure(host);previewHost?.classList.remove('v5-preview-ready')})}
}
function mountPreview(){
 let h=document.querySelector('#view-home .hero-art.v5-preview');if(!h||failed)return;
 if(observer)observer.disconnect();try{makeEngine();host=null;previewHost=h;h.prepend(canvas);h.classList.add('v5-preview-ready');engine.enabled=false;engine.motion=false;engine.setMap('main');engine.reset();
 const draw=()=>{if(CURRENT_VIEW==='home'){engine.resize(h.clientWidth,h.clientHeight);engine.draw()}};observer=new ResizeObserver(draw);observer.observe(h);draw();
 }catch(err){console.warn('3D preview unavailable',err);h.classList.remove('v5-preview-ready');failed=true}
}
function mount(){let h=$world();if(!h||CURRENT_VIEW!=='journey')return;
 if(failed){explainFailure(h);return}
 host=h;
 try{
   if(previewHost)previewHost.classList.remove('v5-preview-ready');makeEngine();
   engine.enabled=true;h.prepend(canvas);h.classList.add('world-3d-ready');
   let oldLegend=h.querySelector('.v5-legend');if(oldLegend)oldLegend.remove();
   let ctrl=document.createElement('div');ctrl.className='v5-legend';ctrl.innerHTML='<div class="v5-legend-text"><b>三维微缩世界</b><span>拖动旋转 · 滚轮缩放 · 点击站点</span></div><div class="v5-controls" aria-label="三维地图操作"><button type="button" data-orbit="left" aria-label="向左旋转" title="向左旋转">↶</button><button type="button" data-orbit="right" aria-label="向右旋转" title="向右旋转">↷</button><button type="button" data-orbit="zoom-in" aria-label="放大地图" title="放大地图">+</button><button type="button" data-orbit="zoom-out" aria-label="缩小地图" title="缩小地图">−</button><button type="button" data-orbit="reset" aria-label="恢复初始视角" title="恢复初始视角">复位</button><button type="button" data-orbit="motion" aria-label="开启或关闭动态景物" aria-pressed="false" title="开启或关闭动态景物">动景</button></div>';h.append(ctrl);
   let action=a=>{if(a==='left')engine.turn(.30);if(a==='right')engine.turn(-.30);if(a==='zoom-in')engine.setZoom(engine.zoom*1.20);if(a==='zoom-out')engine.setZoom(engine.zoom/1.20);if(a==='reset')engine.reset();if(a==='motion'){engine.motion=!engine.motion;engine.dirty=true;ctrl.querySelector('[data-orbit=motion]').setAttribute('aria-pressed',String(engine.motion));}project()};
   ctrl.querySelector('[data-orbit=motion]').setAttribute('aria-pressed',String(engine.motion));ctrl.querySelectorAll('[data-orbit]').forEach(b=>b.addEventListener('click',()=>action(b.dataset.orbit)));
   canvas.onkeydown=e=>{let a={ArrowLeft:'left',ArrowRight:'right','+':'zoom-in','=':'zoom-in','-':'zoom-out',Home:'reset'}[e.key];if(a){e.preventDefault();action(a)}};
   engine.setMap(JSTATE.map);refreshProgress();
   for(const el of labels()){let id=el.dataset.node;let name=SCENES[id].name;el.title=name+(JSTATE.seen.includes(id)?' · 已发现':unlocked(id)?' · 可前往':' · 未解锁');}
   if(observer)observer.disconnect();observer=new ResizeObserver(()=>{if(host!==h)return;engine.resize(h.clientWidth,h.clientHeight);project()});observer.observe(h);
   engine.resize(h.clientWidth,h.clientHeight);project();ready=true;h.dataset.three='ready';
 }catch(err){console.warn('3D rendering unavailable; original map is retained',err);failed=true;if(engine)engine.enabled=false;explainFailure(h)}
}
function suspend(){if(engine){engine.enabled=false;engine.motion=false;}if(observer)observer.disconnect()}
const originalJourney=renderJourney;
renderJourney=function(){originalJourney();if(CURRENT_VIEW==='journey')mount();else suspend()};
const originalSwitch=switchView;
switchView=function(view){originalSwitch(view);if(view==='home')mountPreview();else if(view!=='journey')suspend();else if(!ready&&!failed)mount()};
if(CURRENT_VIEW==='journey')mount();else if(CURRENT_VIEW==='home')mountPreview();
