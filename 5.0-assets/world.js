/* Soybean Journey 5.0 — original miniature worlds. Three.js r160 (MIT). */
import * as T from './three.module.min.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const C=c=>new T.Color(c);
const TAU=Math.PI*2;
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
function random(seed=35179){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}}
const rnd=random();
const color=(c,variation=.08)=>{const t=C(c);return t.multiplyScalar(1+(rnd()-.5)*variation*2)};
const unitBox=new T.BoxGeometry(1,1,1),unitSphere=new T.SphereGeometry(1,12,8),unitLowSphere=new T.SphereGeometry(1,7,4),unitDodeca=new T.DodecahedronGeometry(1,1),unitCylinder=new T.CylinderGeometry(1,1,1,14),unitCone=new T.ConeGeometry(1,1,12),unitTorus=new T.TorusGeometry(1,.09,6,28);
const dummy=new T.Object3D();
const mat=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.85,metalness:0,...o});
function grainTexture(base,kind,seed){const r=random(seed);let cv=document.createElement('canvas');cv.width=cv.height=128;let c=cv.getContext('2d');c.fillStyle=base;c.fillRect(0,0,128,128);
 for(let i=0;i<2100;i++){let d=r(),a=.035+r()*.065;c.fillStyle=d<.5?'rgba(35,30,18,'+a+')':'rgba(255,250,223,'+a+')';let x=r()*128,y=r()*128;c.fillRect(x,y,kind==='wood'?5+r()*60:1+r()*4,kind==='wood'?.6+r()*1.8:1+r()*3)}
 if(kind==='wood')for(let i=0;i<24;i++){c.strokeStyle='rgba(60,30,13,.12)';c.beginPath();let y=r()*128;c.moveTo(0,y);c.bezierCurveTo(42,y+2,85,y-2,128,y+1);c.stroke()}
 const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.anisotropy=4;return tx;
}
const M={
 ivory:mat(0xe9d8b5,{map:grainTexture('#f4e7cd','stone',1)}),plaster:mat(0xe9cc96),brick:mat(0xa86e50),
 timber:mat(0x72503c,{map:grainTexture('#c29468','wood',4)}),lightwood:mat(0xb27c46,{map:grainTexture('#dfb881','wood',7)}),darkwood:mat(0x4d392c),plank:mat(0xb99969,{map:grainTexture('#e5bc83','wood',11)}),
 roof:mat(0x40554d),roofAccent:mat(0x6e7e69),roofWarm:mat(0x8a4d39),roofWarmLight:mat(0xb56a49),stone:mat(0x97968b,{map:grainTexture('#d8d1b8','stone',8)}),stoneDark:mat(0x666c62),white:mat(0xf9edcf),bean:mat(0xe6b655),gold:mat(0xd4a748),rust:mat(0x9b4331),jar:mat(0x955846,{roughness:.52}),jarDark:mat(0x633c31,{roughness:.5}),cloth:mat(0xf3e5c4,{side:T.DoubleSide}),olive:mat(0x79834e),leaf:mat(0x587c57),goldleaf:mat(0xbba154),trunk:mat(0x79523b),sack:mat(0xc5a375),soil:mat(0xb78a53),path:mat(0xcbb797),skin:mat(0xd8aa79),black:mat(0x343a33),ceramic:mat(0xded6b9,{roughness:.42}),waterEdge:mat(0x90ad9a),silver:mat(0xb1b8b1),red:mat(0xb95642)
};
const groundMat=mat(0xffffff,{vertexColors:true,roughness:1});
const palette={lawn:0x879f6b,meadow:0xa2b47b,earth:0xb6a17b,stone:0x9a9e8b};
function mesh(parent,geo,material,x=0,y=0,z=0,cast=true,receive=true){let m=new T.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=cast;m.receiveShadow=receive;parent.add(m);return m}
function group(parent,x=0,y=0,z=0,rotation=0){const g=new T.Group();g.position.set(x,y,z);g.rotation.y=rotation;parent.add(g);return g}
function b(parent,x,y,z,w,h,d,material,rotation=0){const m=mesh(parent,unitBox,material,x,y,z);m.scale.set(w,h,d);m.rotation.y=rotation;return m}
function cy(parent,x,y,z,r,h,material,r2=r,seg=16){return mesh(parent,new T.CylinderGeometry(r,r2,h,seg),material,x,y,z)}
function sph(parent,x,y,z,sx,sy,sz,material,geo=unitSphere){const m=mesh(parent,geo,material,x,y,z);m.scale.set(sx,sy,sz);return m}
function beam(parent,a,q,r,material){let v=q.clone().sub(a),m=mesh(parent,unitCylinder,material,0,0,0);m.scale.set(r,v.length(),r);m.position.copy(a).addScaledVector(v,.5);m.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());return m}
function batch(parent,geo,material,items,casts=true){if(!items.length)return;let obj=new T.InstancedMesh(geo,material,items.length);
 items.forEach((d,i)=>{dummy.position.set(...d.p);dummy.rotation.set(...(d.r||[0,0,0]));dummy.scale.set(...d.s);dummy.updateMatrix();obj.setMatrixAt(i,dummy.matrix);if(d.c)obj.setColorAt(i,C(d.c));});obj.castShadow=casts;obj.receiveShadow=true;parent.add(obj);return obj}
function roundedShape(w,d,r){const x=-w/2,z=-d/2,s=new T.Shape();s.moveTo(x+r,z);s.lineTo(x+w-r,z);s.quadraticCurveTo(x+w,z,x+w,z+r);s.lineTo(x+w,z+d-r);s.quadraticCurveTo(x+w,z+d,x+w-r,z+d);s.lineTo(x+r,z+d);s.quadraticCurveTo(x,z+d,x,z+d-r);s.lineTo(x,z+r);s.quadraticCurveTo(x,z,x+r,z);return s}
function slab(parent,w,d,h,top,material,r=.7){
 let geo=new T.ExtrudeGeometry(roundedShape(w,d,r),{depth:h,bevelEnabled:true,bevelThickness:.09,bevelSize:.11,bevelSegments:2,curveSegments:8});
 geo.rotateX(-Math.PI/2);let m=mesh(parent,geo,material,0,top-h,0);return m}
const rockMat=mat(0x9d9c88);
function shadow(parent,x,z,rx,rz,y=.035){/* soft contact shadow, not an image */
 const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),grad=g.createRadialGradient(32,32,3,32,32,31);grad.addColorStop(0,'rgba(43,42,25,.31)');grad.addColorStop(.48,'rgba(43,42,25,.13)');grad.addColorStop(1,'rgba(43,42,25,0)');g.fillStyle=grad;g.fillRect(0,0,64,64);let m=mesh(parent,new T.PlaneGeometry(rx*2,rz*2),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}),x,y,z,false,false);m.rotation.x=-Math.PI/2;return m;
}
function mainH(x,z){let river=8+.68*Math.sin(z*.27)+.32*Math.cos(z*.49),dist=Math.abs(x-river), edge=clamp((dist-1.72)/1.15,0,1);return -0.20+edge*(.34+.075*Math.sin(x*.46)*Math.cos(z*.52))};
function terrain(parent){let geo=new T.PlaneGeometry(27.65,17.3,96,66);geo.rotateX(-Math.PI/2);const pos=geo.attributes.position,cols=new Float32Array(pos.count*3);let r=random(22);for(let i=0;i<pos.count;i++){let x=pos.getX(i),z=pos.getZ(i);pos.setY(i,mainH(x,z));let bank=Math.abs(x-(8+.68*Math.sin(z*.27)+.32*Math.cos(z*.49)))<2.7;let h=C(bank?0xc3bba0:palette.meadow).lerp(C(bank?0x95a98e:palette.lawn),(.5+.5*Math.sin(x*.32+z*.61))*.67);h.multiplyScalar(.94+r()*.12);cols.set([h.r,h.g,h.b],i*3)}
 geo.setAttribute('color',new T.BufferAttribute(cols,3));geo.computeVertexNormals();mesh(parent,geo,groundMat,0,0,0,false,true);}
function strip(parent,pts,width,material,heightFn){const curve=new T.CatmullRomCurve3(pts.map(p=>V(p[0],0,p[1])));const N=60,verts=[],index=[];for(let i=0;i<=N;i++){let p=curve.getPointAt(i/N),v=curve.getTangentAt(i/N),n=V(-v.z,0,v.x);for(let sign of [-1,1]){let x=p.x+n.x*width*.5*sign,z=p.z+n.z*width*.5*sign;verts.push(x,heightFn(x,z),z)}if(i<N){let k=2*i;index.push(k,k+1,k+2,k+1,k+3,k+2)}}let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(index);geo.computeVertexNormals();mesh(parent,geo,material,0,0,0,false,true);return curve;}
const waterMat=new T.ShaderMaterial({uniforms:{time:{value:0},deep:{value:C(0x368b9e)},light:{value:C(0x8cc3bb)}},vertexShader:`
varying vec3 vPosition;
void main(){vPosition=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,fragmentShader:`
uniform float time;uniform vec3 deep;uniform vec3 light;varying vec3 vPosition;
void main(){vec2 x=vPosition.xz;float a=sin(x.x*4.1+x.y*7.0+time*.71)*.5+.5;float b=sin(x.y*4.1-x.x*.99+time*.53)*.5+.5;float ribbon=smoothstep(.965,1.,a)*(.25+b*.28);vec3 c=mix(deep,light,.22+.12*a+.19*b+ribbon);gl_FragColor=vec4(c,1.);#include <tonemapping_fragment>
#include <colorspace_fragment>
}`.replace(');#include',');\n#include')});
function shore(parent){let pts=[];for(let z=-8.67;z<=8.8;z+=.36)pts.push([8+.68*Math.sin(z*.27)+.32*Math.cos(z*.49),z]);strip(parent,pts,4.60,waterMat,()=>.035);
 const r=random(57);let glints=[];for(let i=0;i<74;i++){const z=-8.2+r()*16.4,x=8+.68*Math.sin(z*.27)+.32*Math.cos(z*.49)+(r()-.5)*3.9;glints.push({p:[x,.048,z],s:[.045+r()*.035,.006,.16+r()*.38],r:[0,(r()-.5)*.95,0],c:i%4===0?0xe5efdf:0xaad3ce})}batch(parent,unitBox,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false}),glints,false);for(let i=0;i<105;i++){const z=-8.2+r()*16.4,x=8+.68*Math.sin(z*.27)+.32*Math.cos(z*.49)+(r()>.5?2.1:-2.1)+(.1+r()*.25)*(r()>.5?1:-1);if(Math.abs(z)<2.5&&x<8)continue;const y=mainH(x,z);if(y>.01)sph(parent,x,y+.08,z,.17+r()*.2,.10+r()*.13,.15+r()*.19,rockMat,unitDodeca)}
}
function disc(parent,x,z,r,color,y=.14){let c=cy(parent,x,y,z,r,.035,color,r,48);return c}
function roof(parent,w,d,y,roofMat=M.roof,roofAcc=M.roofAccent){const over=.48,W=w/2+over,D=d/2+over,rise=.83+Math.min(.4,w*.07),N=16,K=10;
 function ry(x,z){let v=Math.abs(z)/D;return y+rise*Math.pow(1-v,.82)+.10*Math.pow(Math.abs(x)/W,5)+.12*Math.pow(v,5);}
 let vertices=[],idx=[];for(let j=0;j<=K;j++)for(let i=0;i<=N;i++){let x=-W+2*W*i/N,z=-D+2*D*j/K;vertices.push(x,ry(x,z),z)}
 for(let j=0;j<K;j++)for(let i=0;i<N;i++){let q=j*(N+1)+i;idx.push(q,q+N+1,q+1,q+1,q+N+1,q+N+2)}
 let ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(vertices,3));ge.setIndex(idx);ge.computeVertexNormals();let m=mesh(parent,ge,roofMat);m.material.side=T.DoubleSide;
 // closely spaced roof ribs, eve fascia, ornamental ridge
 let ribs=[];for(let x=-W+.05;x<W;x+=.22){for(let side of [-1,1])for(let j=0;j<6;j++){let z0=side*D*j/6,z1=side*D*(j+1)/6,aa=V(x,ry(x,z0)+.025,z0),bb=V(x,ry(x,z1)+.025,z1);let v=bb.clone().sub(aa);dummy.quaternion.setFromUnitVectors(V(0,1,0),v.clone().normalize());let p=aa.clone().addScaledVector(v,.5);ribs.push({p:[p.x,p.y,p.z],s:[.035,v.length()+.03,.035],r:[dummy.rotation.x,dummy.rotation.y,dummy.rotation.z]})}}
 batch(parent,unitCylinder,roofAcc,ribs,false);
 for(let side of [-1,1]){for(let i=0;i<10;i++){let x0=-W+2*W*i/10,x1=-W+2*W*(i+1)/10;beam(parent,V(x0,ry(x0,side*D)-.035,side*D),V(x1,ry(x1,side*D)-.035,side*D),.075,roofAcc)}}
 for(let i=0;i<8;i++){let x0=-W+2*W*i/8,x1=-W+2*W*(i+1)/8;beam(parent,V(x0,ry(x0,0)+.075,0),V(x1,ry(x1,0)+.075,0),.10,roofAcc)}
 for(let sign of [-1,1]){sph(parent,sign*(W-.04),ry(W,0)+.12,0,.14,.2,.12,roofAcc)}
 // gable triangular wood wall
 for(let side of [-1,1]){let v=[side*w/2,y-.02,-d/2,side*w/2,y+rise,0,side*w/2,y-.02,d/2];let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();mesh(parent,g,new T.MeshStandardMaterial({color:0x9b7954,side:T.DoubleSide,roughness:1}))}
}
function windowLattice(parent,x,y,z,w=.6,h=.75){b(parent,x,y,z,w+.12,h+.12,.08,M.darkwood);b(parent,x,y,z+.052,w,h,.06,M.olive);for(let i of [-1,0,1])b(parent,x+i*w/3,y,z+.09,.038,h,.032,M.timber);for(let i of [-1,0,1])b(parent,x,y+i*h/3,z+.1,w,.038,.033,M.timber)}
function house(parent,x,z,w,d,h,rot=0,tiles='green',door=true,height){let base=height??mainH(x,z);let g=group(parent,x,base,z,rot);b(g,0,.1,0,w+.34,.22,d+.34,M.stone);b(g,0,.23+h/2,0,w,h,d,M.ivory);
 for(let sx of [-1,1])for(let sz of [-1,1])b(g,sx*(w/2-.035),.23+h/2,sz*(d/2-.02),.13,h+.08,.13,M.timber);
 b(g,0,h+.23,0,w+.18,.15,d+.12,M.darkwood);b(g,0,.35,0,w+.1,.13,d+.12,M.timber);
 if(door){b(g,0,.23+.54, d/2+.035,.72,1.08,.1,M.timber);b(g,0,.77,d/2+.096,.055,1.05,.04,M.darkwood);
  for(let zz of [-1,1])b(g,zz*.15,.79,d/2+.117,.052,.06,.035,M.gold)}
 let ww=w>.8? Math.min(.63,w*.2):.2;for(let sx of [-1,1])windowLattice(g,sx*w*.30,.23+h*.59,d/2+.028,ww,h*.47);
 // side frame and window
 const side=group(g,w/2,.23+h*.57,0,Math.PI/2);windowLattice(side,0,0,.04,Math.min(.65,d*.36),h*.48);
 roof(g,w,d,h+.28,tiles==='red'?M.roofWarm:M.roof,tiles==='red'?M.roofWarmLight:M.roofAccent);
 b(g,0,.12,d/2+.28,1.0,.18,.46,M.stone);
 return g;}
function fence(parent,x,z,len,rotation=0,base=.15){let g=group(parent,x,base,z,rotation);for(let i=0;i<=len/.65;i++){let xx=-len/2+i*.65;b(g,xx,.32,0,.10,.64,.10,M.timber)}for(let y of [.22,.44])b(g,0,y,0,len,.07,.08,M.lightwood);return g}
function tree(parent,x,z,scale=1,height=mainH(x,z),autumn=false){let g=group(parent,x,height,z);g.scale.setScalar(scale);const rr=random(Math.round((x+30)*978+(z+20)*346));beam(g,V(0,0,0),V(.035,.94,0),.105,M.trunk);let leaves=[],leafMat=autumn?M.goldleaf:M.leaf;for(let i=0;i<9;i++){let a=i*2.4,r=i?(.22+rr()*.45):0,xx=Math.cos(a)*r,zz=Math.sin(a)*r,yy=1.00+rr()*.45+(i===0?.32:0),ss=.45+rr()*.25;
 if(i<4)beam(g,V(.03,.6,0),V(xx,yy,zz),.055,M.trunk);
 leaves.push({p:[xx,yy,zz],s:[ss,ss*.82,ss],c:autumn?color(0xf1c778,.2).getHex():color(0x9fc18c,.2).getHex(),r:[rr(),rr()*6,rr()]})}
 batch(g,unitDodeca,leafMat,leaves,true);return g}
function bush(parent,x,z,s=.35,height=mainH(x,z)){sph(parent,x,height+s*.45,z,s,s*.62,s*.85,M.leaf,unitDodeca)}
function rocks(parent,x,z,s=.26,height=mainH(x,z)){for(let i=0;i<3;i++){let m=sph(parent,x+(rnd()-.5)*s*1.7,height+s*.25,z+(rnd()-.5)*s,s*(.5+rnd()*.9),s*(.25+rnd()*.55),s*(.5+rnd()*.6),M.stone,unitDodeca);m.rotation.y=rnd()*TAU}}
function sack(parent,x,y,z,s=.48){let g=group(parent,x,y,z,rnd()*TAU);sph(g,0,s*.45,0,s*.48,s*.59,s*.4,M.sack);sph(g,0,s*.89,0,s*.22,s*.14,s*.22,M.sack);cy(g,0,s*.8,0,s*.2,s*.04,M.darkwood);return g}
function crate(parent,x,y,z,w=.75,h=.46,d=.6){let g=group(parent,x,y,z);b(g,0,h/2,0,w,h,d,M.lightwood);for(let i of [-1,1]){b(g,i*(w/2-.06),h/2,0,.12,h+.025,d+.035,M.timber);b(g,0,h/2,i*(d/2-.05),w+.025,.10,.09,M.timber)}b(g,0,h-.035,0,w+.02,.075,d+.025,M.plank);return g}
function basket(parent,x,y,z,r=.35,filled=true){let g=group(parent,x,y,z);cy(g,0,.16,0,r,.33,M.lightwood,r*.7,18);let ring=mesh(g,new T.TorusGeometry(r*.98,.036,6,22),M.darkwood,0,.34,0);ring.rotation.x=Math.PI/2;cy(g,0,.34,0,r*.86,.02,filled?M.bean:M.darkwood);if(filled){let list=[];for(let i=0;i<28;i++){let a=i*2.4,R=Math.sqrt(i/28)*r*.74;list.push({p:[R*Math.cos(a),.36+.03*rnd(),R*Math.sin(a)],s:[.06,.04,.042],r:[0,a,0],c:color(0xe4b65d,.2).getHex()})}batch(g,unitLowSphere,M.bean,list,true)}return g}
function jar(parent,x,y,z,s=.55){let g=group(parent,x,y,z);g.scale.setScalar(s);let profile=[[0,0],[.32,0],[.46,.17],[.53,.48],[.47,.78],[.28,.94],[.29,1.04],[.0,1.04]].map(([x,y])=>new T.Vector2(x,y));mesh(g,new T.LatheGeometry(profile,20),M.jar);cy(g,0,1.05,0,.35,.055,M.darkwood);cy(g,0,1.10,0,.33,.045,M.rust);return g}
function cakes(parent,x,y,z,r=.32,n=3){for(let i=0;i<n;i++){let m=cy(parent,x+(rnd()-.5)*.045,y+r*.18+i*.105,z+(rnd()-.5)*.055,r,.10,M.soil,r,28);m.rotation.y=rnd()*TAU}}
function person(parent,x,z,y,coat=M.olive,s=.78,rot=0){let g=group(parent,x,y,z,rot);g.scale.setScalar(s);for(let sx of [-1,1]){b(g,sx*.095,.18,0,.14,.36,.17,M.darkwood);sph(g,sx*.09,.048,.04,.11,.07,.19,M.black)}cy(g,0,.51,0,.23,.45,coat,.28,10);b(g,0,.47,.023,.42,.055,.37,M.timber);
 sph(g,0,.91,0,.145,.17,.135,M.skin);sph(g,0,1.02,-.025,.15,.09,.15,M.black);let hat=mesh(g,new T.ConeGeometry(.28,.12,18),M.sack,0,1.12,0);
 for(let sx of [-1,1]){beam(g,V(sx*.20,.64,0),V(sx*.29,.44,.13),.075,coat);sph(g,sx*.30,.43,.14,.068,.075,.068,M.skin)}
 return g}
function footpath(parent,points,progress=false){let fn=(x,z)=>mainH(x,z)+.019;strip(parent,points,.86,M.path,fn);let curve=new T.CatmullRomCurve3(points.map(([x,z])=>V(x,0,z)));let items=[];let n=Math.ceil(curve.getLength()*2.2);for(let i=0;i<n;i++){let a=curve.getPointAt(i/n),d=curve.getTangentAt(i/n);items.push({p:[a.x,fn(a.x,a.z)+.022,a.z],s:[.13+rnd()*.2,.035,.16+rnd()*.16],r:[0,Math.atan2(d.x,d.z)+(rnd()-.5)*.4,0],c:color(0xe5cfa6,.12).getHex()})}batch(parent,unitBox,M.stone,items,false)}
function cropField(parent,x,z,w,d,gold=true,heightFn=mainH){let g=group(parent,x,0,z);let r=random(Math.floor((x+20)*67+(z+20)*29));const ground=heightFn(x,z);b(g,0,ground-.005,0,w,.12,d,M.soil);let rows=[],stems=[],pods=[],leaves=[],soilMaterial=mat(0x9c754d),stemMaterial=mat(0xb19b58),podMaterial=mat(0xe4bd63),fol=mat(gold?0xc0aa63:0x82a160);
 const nx=Math.floor(w/.44),nz=Math.floor(d/.47);for(let j=0;j<nz;j++){let zz=-d/2+.25+j*.47;rows.push({p:[0,ground+.08,zz],s:[w-.16,.13,.25]});for(let i=0;i<nx;i++){let xx=-w/2+.23+i*.44+(r()-.5)*.10,zz2=zz+(r()-.5)*.12,h=.30+r()*.32;stems.push({p:[xx,ground+.11+h/2,zz2],s:[.021,h,.021],r:[.09*(r()-.5),0,.12*(r()-.5)]});for(let side of [-1,1]){leaves.push({p:[xx+.095*side,ground+.15+h*.59,zz2-.024],s:[.145,.045,.061],r:[0,side*.22,-side*.57],c:color(gold?0xdac47f:0xa0bf85,.16).getHex()});pods.push({p:[xx+.04*side,ground+.16+h*.89,zz2+.018],s:[.045,.09,.032],r:[.14,0,.34*side],c:color(0xffdc86,.2).getHex()})}}}
 batch(g,unitBox,soilMaterial,rows,false);batch(g,unitCylinder,stemMaterial,stems,false);batch(g,unitLowSphere,fol,leaves,true);batch(g,unitLowSphere,podMaterial,pods,true);return g}
function clothCanopy(parent,x,y,z,w,d,material){let g=group(parent,x,y,z);let pos=[],ind=[],N=16,K=10;for(let j=0;j<=K;j++)for(let i=0;i<=N;i++){let xx=-w/2+w*i/N,zz=-d/2+d*j/K;let yy=.22*(1-Math.abs(zz)/(d/2))-.06*Math.cos(xx*9)*Math.pow(Math.abs(zz)/(d/2),4);pos.push(xx,yy,zz)}
 for(let j=0;j<K;j++)for(let i=0;i<N;i++){let a=j*(N+1)+i;ind.push(a,a+N+1,a+1,a+1,a+N+1,a+N+2)}let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(ind);geo.computeVertexNormals();mesh(g,geo,material);return g}
function table(parent,x,y,z,w=1.1,d=.64){let g=group(parent,x,y,z);for(let a of [-1,1])for(let q of [-1,1])b(g,a*(w/2-.1),.3,q*(d/2-.1),.095,.6,.095,M.timber);b(g,0,.65,0,w,.11,d,M.plank);return g}
function stall(parent,x,z,rot,clr,y=mainH(x,z)){let g=group(parent,x,y,z,rot);let w=1.38,d=.96;table(g,0,0,0,w,d);for(let a of [-1,1])for(let q of [-1,1])b(g,a*(w/2-.06),.82,q*(d/2-.055),.065,1.68,.07,M.timber);clothCanopy(g,0,1.62,0,w+.27,d+.26,mat(clr,{side:T.DoubleSide}));b(g,0,.85,d/2-.02,w,.1,.08,M.timber);for(let i=0;i<3;i++){let xx=(i-1)*.40;let bowl=cy(g,xx,.75,.055,.16,.085,M.ceramic,.09);cy(g,xx,.805,.055,.125,.025,i===1?M.rust:M.white,.125)}
 return g}
function lantern(parent,x,y,z){let g=group(parent,x,y,z);beam(g,V(0,0,0),V(0,.09,0),.013,M.darkwood);sph(g,0,-.125,0,.125,.155,.125,M.red);cy(g,0,.005,0,.07,.035,M.gold);cy(g,0,-.269,0,.06,.035,M.gold);beam(g,V(0,-.279,0),V(0,-.36,0),.016,M.gold);}
function millstone(parent,x,z,y){let g=group(parent,x,y,z);cy(g,0,.17,0,.54,.34,M.stoneDark,.61,22);cy(g,0,.39,0,.53,.13,M.stone,.56,30);let spin=group(g,0,.52,0);cy(spin,0,.095,0,.5,.18,M.stone,.48,32);cy(spin,0,.194,0,.12,.025,M.darkwood);b(spin,.36,.23,0,.09,.12,.075,M.timber);beam(spin,V(.36,.22,0),V(.36,.52,0),.048,M.timber);beam(spin,V(.35,.46,0),V(.78,.46,0),.06,M.lightwood);return spin}
function wheel(parent,x,y,z,rot=0){let g=group(parent,x,y,z,rot);let ring=mesh(g,new T.TorusGeometry(.70,.08,7,32),M.timber);for(let i=0;i<12;i++){let a=i*TAU/12;beam(g,V(0,0,0),V(Math.cos(a)*.69,Math.sin(a)*.69,0),.031,M.lightwood);let paddle=b(g,Math.cos(a)*.75,Math.sin(a)*.75,0,.20,.08,.29,M.timber);paddle.rotation.z=a}let center=mesh(g,new T.CylinderGeometry(.13,.13,.27,12),M.stone);center.rotation.x=Math.PI/2;return g}
function bridge(parent,x,z,y=.18){let g=group(parent,x,y,z);const W=4.9,D=.99,N=24;for(let i=0;i<N;i++){let xx=-W/2+(i+.5)*W/N,hh=.55*(1-Math.pow(xx/(W/2),2));let a=b(g,xx,hh,0,W/N+.02,.11,D,M.plank);a.rotation.z=-xx*.1;}for(let edge of [-1,1]){let prev=null;for(let i=0;i<9;i++){let xx=-W/2+i*W/8,hh=.55*(1-Math.pow(xx/(W/2),2));b(g,xx,hh+.27,edge*D*.48,.09,.54,.09,M.timber);let pt=V(xx,hh+.53,edge*D*.48);if(prev)beam(g,prev,pt,.045,M.timber);prev=pt;}}return g}
function boat(parent,x,z,y=-.04,s=1,rotation=0,cargo=true){let g=group(parent,x,y,z,rotation);g.scale.setScalar(s);const hullGeo=new T.BufferGeometry();const verts=[],face=[],N=20;for(let i=0;i<=N;i++){let z=-1.45+2.9*i/N,w=.53*Math.pow(Math.max(.001,Math.sin(i*Math.PI/N)),.64);for(let j=0;j<4;j++){let l=[-w,-w*.67,w*.67,w][j],yy=[.27,-.02,-.02,.27][j];verts.push(l,yy+.12*Math.pow(Math.abs(z)/1.45,3),z)}if(i<N)for(let j=0;j<3;j++){let a=i*4+j;face.push(a,a+4,a+1,a+1,a+4,a+5)}}hullGeo.setAttribute('position',new T.Float32BufferAttribute(verts,3));hullGeo.setIndex(face);hullGeo.computeVertexNormals();let hullmat=mat(0x744c33,{side:T.DoubleSide});mesh(g,hullGeo,hullmat);
 // Deck hugs tapered hull, with cross-planks and rails.
 let v=[],idx=[];for(let i=0;i<=N;i++){let z=-1.43+2.86*i/N,w=.49*Math.pow(Math.max(.001,Math.sin(i*Math.PI/N)),.64);v.push(-w,.27,z,w,.27,z);if(i<N){let k=i*2;idx.push(k,k+2,k+1,k+1,k+2,k+3)}}let dGeo=new T.BufferGeometry();dGeo.setAttribute('position',new T.Float32BufferAttribute(v,3));dGeo.setIndex(idx);dGeo.computeVertexNormals();let deckMat=mat(0xb38959,{side:T.DoubleSide});mesh(g,dGeo,deckMat);
 for(let i=1;i<N;i++){let z=-1.43+2.86*i/N,w=.48*Math.pow(Math.sin(i*Math.PI/N),.64);b(g,0,.282,z,2*w,.025,.024,M.timber);}
 for(let side of [-1,1]){let prev=null;for(let i=0;i<=N;i++){let z=-1.45+2.9*i/N,w=.53*Math.pow(Math.max(.001,Math.sin(i*Math.PI/N)),.64),p=V(side*w,.32+.12*Math.pow(Math.abs(z)/1.45,3),z);if(prev)beam(g,prev,p,.053,M.darkwood);prev=p}}
 beam(g,V(0,.28,-.10),V(0,2.32,-.10),.045,M.timber);
 let sailGroup=group(g,0,0,0,Math.PI*.33),sailGeo=new T.BufferGeometry(),sverts=[],sidx=[],R=12,U=8;for(let a=0;a<=R;a++)for(let b0=0;b0<=U;b0++){let t=a/R,u=b0/U,w=.95*(1-t)*.94+.13;let zz=-.11+u*w*2-.25;let yy=.65+t*1.6;sverts.push(.19*Math.sin(u*Math.PI)*Math.sin(t*Math.PI),yy,zz)}for(let a=0;a<R;a++)for(let b0=0;b0<U;b0++){let i=a*(U+1)+b0;sidx.push(i,i+1,i+U+1,i+1,i+U+2,i+U+1)}sailGeo.setAttribute('position',new T.Float32BufferAttribute(sverts,3));sailGeo.setIndex(sidx);sailGeo.computeVertexNormals();mesh(sailGroup,sailGeo,M.cloth);for(let k=0;k<4;k++){let t=k*.25,w=.95*(1-t)*.94+.13;beam(sailGroup,V(0,.65+t*1.6,-.36),V(0,.65+t*1.6,-.36+2*w),.018,M.lightwood)}
 beam(g,V(0,2.32,-.1),V(0,.28,1.37),.011,M.darkwood);beam(g,V(0,2.15,-.1),V(0,.30,-1.35),.011,M.timber);
 if(cargo){for(let i=0;i<3;i++)sack(g,(-1+i)*.23,.3,.50,.37);cakes(g,.14,.3,-.75,.21,2);}return g;}
function pier(parent,x,z,len=2.4,w=1.75,height=.17){let g=group(parent,x,height,z);for(let i=0;i<len/.18;i++){let xx=-len/2+(i+.5)*.18;b(g,xx,0,0,.16,.13,w,M.plank)}for(let a of [-1,1])for(let q of [-1,1]){b(g,a*(len/2-.15),-.18,q*(w/2-.13),.16,.59,.17,M.darkwood);b(g,a*(len/2-.15),.15,q*(w/2-.13),.15,.34,.15,M.timber)}return g}
function marker(world,id,x,z,y,radius=.78,anchor=2.6){let hit=mesh(world.scene,new T.SphereGeometry(radius,10,8),new T.MeshBasicMaterial({visible:false}),x,y+radius*.75,z,false,false);hit.userData.station=id;world.hit.push(hit);
 let ring=mesh(world.scene,new T.TorusGeometry(.37,.042,8,40),new T.MeshBasicMaterial({color:0xf5d287}),x,y+.025,z,false,false);ring.rotation.x=-Math.PI/2;let inner=mesh(world.scene,new T.CircleGeometry(.31,32),new T.MeshBasicMaterial({color:0xffe3a0,transparent:true,opacity:.23,depthWrite:false,side:T.DoubleSide}),x,y+.026,z,false,false);inner.rotation.x=-Math.PI/2;
 world.anchors[id]={pos:V(x,y+anchor,z),ring,inner,hit,ground:V(x,y+.07,z)}}
function sceneBase(w=28,d=17.6){let sc=new T.Scene();sc.background=C(0xe9e7db);let ground=mesh(sc,new T.PlaneGeometry(160,160),mat(0xece8dc),0,-1.24,0,false,true);ground.rotation.x=-Math.PI/2;
 let ambient=new T.HemisphereLight(0xfff7e6,0x809a83,2.1);sc.add(ambient);let sun=new T.DirectionalLight(0xffe6c3,3.0);sun.position.set(-11,22,12);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-20,right:20,top:17,bottom:-18,near:.2,far:57});sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0006;sun.shadow.normalBias=.022;sc.add(sun);let fill=new T.DirectionalLight(0xb4d0e6,.66);fill.position.set(7,9,-12);sc.add(fill);
 slab(sc,w+.1,d+.1,.23,-.88,mat(0x77654c),.68);slab(sc,w,d,.73,-.17,mat(0xb39d78),.66);
 return {scene:sc,anchors:{},hit:[],moves:[],sun}}
function createMain(){let W=sceneBase(),sc=W.scene;terrain(sc);shore(sc);
 // sunken dirt lanes and worn footpaths
 footpath(sc,[[-11,1],[-8.5,1.1],[-6.2,2.2],[-5.2,3.5],[-3.7,1.8],[-1.5,-1.2],[.4,-2.0]]);
 footpath(sc,[[.4,-2],[-.3,.5],[1.1,2.6],[2.6,3.6],[5.4,2.0],[6.1,.05]]);
 footpath(sc,[[5.8,-.3],[5.8,-4.7],[7.7,-5.1],[11.0,-5.1]]);
 bridge(sc,7.85,-5.1); 
 // golden soybean field and barn; actual 3D crop geometry, rows and harvest props
 cropField(sc,-9.6,-3.05,5.55,5.6,true);shadow(sc,-9.6,-3.1,3.1,3.0,mainH(-9.6,-3)+.035);
 fence(sc,-9.5,-6.02,5.9,0,mainH(-9.5,-6));fence(sc,-12.55,-3.2,5.6,Math.PI/2,mainH(-12.55,-3.2));
 house(sc,-10.8,-6.75,2.05,1.42,1.05,0,'red');let y=mainH(-9.5,.12);basket(sc,-9.6,y,.12,.44);sack(sc,-10.3,y,.03,.65);person(sc,-8.0,-.2,mainH(-8,-.2),M.olive,.89,.1);marker(W,'field',-9.4,-2.35,mainH(-9.4,-2.35),2.0,1.9);
 // stone mill: a tiled courtyard, wood-framed shop, grinding stone & waterwheel
 let mi=house(sc,-5.0,2.3,3.25,2.45,1.7,0,'green');lantern(mi,-1.22,1.92,1.55);lantern(mi,1.22,1.92,1.55);
 let yardY=mainH(-5.1,4.4);b(sc,-5.1,yardY+.04,4.45,3.9,.08,2.25,M.path);let spin=millstone(sc,-5.1,4.25,yardY+.08);spin.userData.moving=true;W.moves.push(t=>spin.rotation.y=t*.45);
 basket(sc,-6.25,yardY+.08,4.2,.41);cy(sc,-3.9,yardY+.26,4.55,.38,.28,M.lightwood,.29);cy(sc,-3.9,yardY+.415,4.55,.33,.028,M.white);person(sc,-4.15,5.25,yardY+.05,M.stoneDark,.86,Math.PI*.7);marker(W,'soymill',-5.0,2.6,mainH(-5,2.6),2.1,3.3);
 // fermentation yard, jars and drying racks
 let fu=house(sc,-.65,-4.5,3,2.2,1.6,.05,'red');lantern(fu,.95,1.82,1.4);let fY=mainH(-.8,-2.5);b(sc,-.3,fY+.04,-2.45,3.6,.08,1.7,M.path);for(let i=0;i<5;i++)for(let j=0;j<2;j++)jar(sc,-1.72+i*.61,fY+.08,-2.86+j*.67,.55+rnd()*.12);let rack=table(sc,1.40,fY,-3.18,.95,.7);for(let i=0;i<6;i++)b(rack,(i%3-1)*.22,.75,Math.floor(i/3)*.24-.13,.21,.12,.20,M.white);marker(W,'market',-.55,-4.1,mainH(-.55,-4.1),1.95,3.25);
 // town market: stalls, hanging lanterns, jars, people and covered wares
 let mh=house(sc,1.7,4.16,2.7,1.7,1.4,0,'green');lantern(mh,-.75,1.58,1.1);lantern(mh,.75,1.58,1.1);let marketY=mainH(1.7,1.9);b(sc,1.75,marketY+.02,2.18,4.8,.08,2.2,M.path);stall(sc,.1,2.15,Math.PI,0xc0c79b,marketY+.1);stall(sc,1.75,2.15,Math.PI,0xcf8b62,marketY+.1);stall(sc,3.4,2.15,Math.PI,0xe5d2a1,marketY+.1);for(let i=0;i<4;i++){let xx=.1+i*.95;person(sc,xx,.90,mainH(xx,.90),i%2?M.rust:M.olive,.72+i*.025,i%2?1.3:-.8)}
 marker(W,'imperial',1.8,2.9,mainH(1.8,2.9),2.0,3.15);
 // harbor: loaded bean cakes, merchant warehouses, water, boat
 let pY=mainH(5.1,-.35);b(sc,5.15,pY+.03,-.6,2.25,.11,2.7,M.path);house(sc,4.47,-2.02,2.0,1.45,1.15,0,'green');let px=6.25,pz=.05;pier(sc,px,pz,2.75,1.7);for(let i=0;i<5;i++)sack(sc,5.05+(i%2)*.56,pY+.12,-.75+Math.floor(i/2)*.55,.58);for(let j=0;j<3;j++)cakes(sc,6.0,pY+.12,-.61+j*.47,.26,3);crate(sc,4.58,pY+.1,.6,.7,.45,.57);
 let vessel=boat(sc,8.35,.7,-.055,1.23,.13,true);let boat2=boat(sc,7.75,-3.2,-.08,.74,Math.PI-.14,true);vessel.userData.moving=boat2.userData.moving=true;W.moves.push(t=>{vessel.position.y=-.055+Math.sin(t*1.18)*.035;vessel.rotation.z=Math.sin(t*.8)*.016;boat2.position.y=-.08+Math.sin(t*1.42+.6)*.026});
 person(sc,5.9,1.14,pY+.08,M.rust,.82,1.4);marker(W,'dock',5.9,.20,mainH(5.9,.2),1.75,2.7);
 // planting belt and background landscape, visually layered with trees and stones
 let positions=[[-12.7,-6.7,1.08],[-12.5,5.4,.93],[-11.1,6.5,1.1],[-7.8,6.65,.8],[-2.5,6.75,.85],[4.5,6.5,1.02],[5.8,6.6,.76],[11.5,6.6,1.13],[12.3,4.1,.85],[11.7,-6.0,.98],[12.5,-3.5,.82],[3.8,-6.6,1.15],[2.35,-6.8,.82],[-3.6,-7.0,1.2],[-6.6,-6.65,.98],[11.6,-1.1,.75],[-2.25,-.1,.6],[-7.2,-.35,.67]];
 positions.forEach(([x,z,s],i)=>tree(sc,x,z,s,mainH(x,z),i%4===1));
 for(let i=0;i<50;i++){let x=-13+rnd()*26,z=(rnd()>.5?1:-1)*(6.4+rnd()*1.65);if(x>6&&x<10)continue;bush(sc,x,z,.14+rnd()*.22);if(i%5===0)rocks(sc,x,z,.21);}
 // rocks and low hillocks on the far bank
 for(let i=0;i<7;i++)sph(sc,-12.1+i*.4,.02,-7.5+.15*Math.sin(i),.48,.34,.55,M.stone,unitDodeca);
 // terrace outlines / bean symbol visible on the base
 return W;
}
function island(parent,x,z,w,d,color=0x9bab75){let g=group(parent,x,-.09,z);slab(g,w,d,.21,.19,M.stone,.75);slab(g,w-.10,d-.10,.12,.30,mat(color),.67);return g}
function tradeRoute(parent,points){let cv=new T.CatmullRomCurve3(points.map(([x,z])=>V(x,.055,z)));let items=[],num=Math.ceil(cv.getLength()*2.0);for(let i=0;i<num;i++){if(i%2)continue;let v=cv.getPointAt(i/num),t=cv.getTangentAt(i/num);items.push({p:[v.x,.055,v.z],s:[.06,.055,.21],r:[0,Math.atan2(t.x,t.z),0],c:0xf2d69b})}batch(parent,unitBox,mat(0xe7c787),items,false)}
function factory(parent,x,z,y){let g=group(parent,x,y,z);b(g,0,.62,0,2.05,1.20,1.31,M.brick);b(g,0,1.27,0,2.14,.11,1.4,M.stoneDark);for(let i=0;i<4;i++){b(g,-.73+i*.49,.69,.69,.28,.43,.055,M.darkwood);b(g,-.73+i*.49,.69,.73,.22,.34,.03,M.silver)}for(let i=0;i<2;i++){let xx=.45+i*.49;cy(g,xx,1.74,-.27,.16,1.1,M.brick,.21);cy(g,xx,2.31,-.27,.21,.11,M.stoneDark)}b(g,0,.25,.72,.53,.53,.08,M.darkwood);return g}
function cargoShip(parent,x,z,y,rotation){let g=group(parent,x,y,z,rotation);b(g,0,.03,0,.87,.36,3.0,M.stoneDark);b(g,0,.24,0,.79,.08,2.86,M.white);for(let i=0;i<5;i++)for(let j=0;j<2;j++){b(g,(j-.5)*.37,.39,-.77+i*.43,.34,.25,.39,i%3===0?M.red:i%3===1?M.olive:M.lightwood)}b(g,0,.45,1.10,.74,.53,.45,M.ivory);b(g,0,.66,.847,.63,.13,.035,M.black);cy(g,.18,.89,1.15,.075,.29,M.red);return g}
function createTrade(){let W=sceneBase(),sc=W.scene;
 let sea=mesh(sc,new T.PlaneGeometry(27.8,17.4,1,1).rotateX(-Math.PI/2),waterMat,0,-.05,0,false,true);
 // Schematic sea network, not a geographical map. Five individually modeled trade landscapes.
 const pos={yingkou:[-5.3,-1.3],changchun:[-8.6,-5.45],shanghai:[-6.2,4.66],london:[5.7,-4.25],global:[8.0,4.4]};
 tradeRoute(sc,[[-8,-4.7],[-6.9,-3.1],[-5.0,-1.1],[-6.0,1.3],[-6.2,4.5]]);
 tradeRoute(sc,[[-3.4,-1.2],[-.6,-1.2],[2.6,-2.0],[5.7,-4.25]]);
 tradeRoute(sc,[[-2.5,3.5],[1.0,4.1],[5.8,4.3],[8.0,4.4]]);
 let n=island(sc,...pos.changchun,6.1,3.65,0xb6ac75);house(n,-.90,-.5,2.15,1.30,1.15,0,'green',true,.30);house(n,1.02,-.5,1.4,1.42,1.0,0,'red',true,.30);for(let i=0;i<7;i++)sack(n,-1.7+i*.51,.34,.72,.49);b(n,0,.32,.75,3.8,.055,.72,M.path);tree(n,-2.1,-.84,.67,.30,true);marker(W,'changchun',pos.changchun[0],pos.changchun[1],.23,2.2,2.65);
 n=island(sc,...pos.yingkou,5.5,3.5,0xaab581);house(n,-.8,-.4,2.1,1.32,1.2,0,'green',true,.30);pier(n,2.05,.24,1.8,1.24,.12);for(let i=0;i<4;i++)cakes(n,.5+i*.43,.31,.55,.25,3);sack(n,-.5,.31,1.03,.58);sack(n,-1,.31,1,.56);let ship=boat(sc,-1.7,-.36,-.06,.88,.51,true);ship.userData.moving=true;W.moves.push(t=>ship.position.y=-.06+Math.sin(t)*.035);marker(W,'yingkou',pos.yingkou[0],pos.yingkou[1],.22,2,2.65);
 n=island(sc,...pos.shanghai,6.4,3.4,0x91ad72);cropField(n,-.7,.1,3.4,2.2,false,()=>.32);house(n,2.04,-.34,1.3,1.38,.95,0,'green',true,.30);basket(n,1.42,.32,.77,.32,true);person(n,1.46,.05,.30,M.olive,.68,1.2);tree(n,-2.55,-.85,.65,.30);marker(W,'shanghai',pos.shanghai[0],pos.shanghai[1],.25,2.2,2.3);
 n=island(sc,...pos.london,6.8,4.5,0xb1b6a2);factory(n,-.65,-.44,.3);house(n,1.25,-.55,1.55,1.25,1.15,0,'red',true,.30);for(let i=0;i<5;i++)sack(n,-1.6+i*.45,.33,1.22,.43);pier(n,2.65,.90,1.40,1.16,.12);tree(n,-2.7,-1.35,.64,.3,true);marker(W,'london',pos.london[0],pos.london[1],.22,2.4,3.15);
 let s2=boat(sc,1.3,-2.75,-.05,1.0,Math.PI/2-.36,true);s2.userData.moving=true;W.moves.push(t=>s2.position.y=-.05+Math.sin(t*.9+.8)*.035);
 n=island(sc,...pos.global,6.7,3.95,0xa7b3a6);b(n,-.4,.34,.02,4.7,.06,2.25,M.stone);for(let i=0;i<4;i++)for(let j=0;j<3;j++)b(n,-1.7+i*.65,.52,.38+j*.45-.72,.60,.35,.39,i%3===1?M.rust:i%3===2?M.gold:M.olive);b(n,1.83,.77,-.74,1.1,.87,1.0,M.ivory);for(let i=0;i<3;i++)b(n,1.83+(i-1)*.28,.95,-.22,.19,.22,.03,M.stoneDark);let s3=cargoShip(sc,11.4,3.9,-.06,.12);s3.userData.moving=true;W.moves.push(t=>s3.position.y=-.06+Math.sin(t*.75+.3)*.023);marker(W,'global',pos.global[0],pos.global[1],.22,2.4,2.35);
 return W;
}

// Merge non-instanced, stationary meshes with identical materials and attributes.
// This leaves animated props, marker collision volumes, and instanced foliage intact.
function compact(root){
 root.updateMatrixWorld(true);const batches=new Map(),moving=[],inverse=root.matrixWorld.clone().invert(),matrix=new T.Matrix4();
 function walk(o){if(o!==root&&o.userData.moving){moving.push(o);return}if(o.isMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)&&o.material.isMeshStandardMaterial&&!o.material.transparent&&o.geometry.attributes.normal){
  const names=Object.keys(o.geometry.attributes).sort();if(names.every(v=>['position','normal','uv','color'].includes(v))&&o.geometry.attributes.position.count){
   const key=[o.material.uuid,names.join(','),o.castShadow,o.receiveShadow].join('|');if(!batches.has(key))batches.set(key,[]);batches.get(key).push(o)
  }
 }for(const child of o.children)walk(child)}
 walk(root);
 for(const entries of batches.values()){if(entries.length<2)continue;let copies=[],items=Object.keys(entries[0].geometry.attributes),lengths={};for(const o of entries){let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();matrix.multiplyMatrices(inverse,o.matrixWorld);a.applyMatrix4(matrix);copies.push(a);for(let k of items)lengths[k]=(lengths[k]||0)+a.attributes[k].array.length}
  let g=new T.BufferGeometry();for(const k of items){let arr=new Float32Array(lengths[k]),offset=0;for(let a of copies){let v=a.attributes[k].array;arr.set(v,offset);offset+=v.length}g.setAttribute(k,new T.BufferAttribute(arr,copies[0].attributes[k].itemSize));}g.computeBoundingSphere();
  const m=new T.Mesh(g,entries[0].material);m.castShadow=entries[0].castShadow;m.receiveShadow=entries[0].receiveShadow;root.add(m);
  for(let o of entries)o.removeFromParent();for(let a of copies)a.dispose();
 }for(const g of moving)compact(g);
}

// renderer and camera. Orthographic miniature, freely orbitable like a physical model.
export class SoyWorld {
 constructor({canvas,onSelect,onView}){
  this.renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
  this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.25));
  this.renderer.outputColorSpace=T.SRGBColorSpace;this.renderer.toneMapping=T.ACESFilmicToneMapping;this.renderer.toneMappingExposure=1.08;this.renderer.shadowMap.enabled=true;this.renderer.shadowMap.type=T.PCFSoftShadowMap;this.renderer.shadowMap.autoUpdate=false;
  this.camera=new T.OrthographicCamera(-14,14,9,-9,.1,160);this.canvas=canvas;this.onSelect=onSelect;
  this.maps={};this.world=null;this.mode='main';this.w=1;this.h=1;this.yaw=.24;this.pitch=.80;this.zoom=1;this.target=V(0,.4,0);this.baseSize=18.9;this.ray=new T.Raycaster();this.pointer=new T.Vector2();this.pointers=new Map();this.dragged=false;this.enabled=true;this.dirty=true;this.motion=false;
  canvas.addEventListener('pointerdown',e=>{if(e.button!==0&&e.pointerType!=='touch')return;e.preventDefault();canvas.setPointerCapture(e.pointerId);this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,ox:e.clientX,oy:e.clientY});if(this.pointers.size===1)this.dragged=false;else this.dragged=true;canvas.classList.add('dragging')});
  canvas.addEventListener('pointermove',e=>{let p=this.pointers.get(e.pointerId);if(!p)return;let dx=e.clientX-p.x,dy=e.clientY-p.y;if(Math.hypot(e.clientX-p.ox,e.clientY-p.oy)>4)this.dragged=true;
   if(this.pointers.size>1){let other=[...this.pointers.entries()].find(([id])=>id!==e.pointerId)[1];let before=Math.hypot(p.x-other.x,p.y-other.y),after=Math.hypot(e.clientX-other.x,e.clientY-other.y);if(before>5)this.setZoom(this.zoom*after/before)}
   else if(this.dragged){this.yaw-=dx*.006;this.pitch=clamp(this.pitch+dy*.006,.30,1.43);}
   p.x=e.clientX;p.y=e.clientY;this.updateCamera();onView?.()});
  const finish=e=>{let had=this.pointers.has(e.pointerId);this.pointers.delete(e.pointerId);if(this.pointers.size===0)canvas.classList.remove('dragging');if(had&&!this.dragged&&e.type==='pointerup')this.pick(e.clientX,e.clientY);};
  canvas.addEventListener('pointerup',finish);canvas.addEventListener('pointercancel',finish);canvas.addEventListener('wheel',e=>{e.preventDefault();this.setZoom(this.zoom*Math.exp(-e.deltaY*.0013));onView?.()},{passive:false});
  this.looper=()=>{requestAnimationFrame(this.looper);if(!this.enabled||!this.world||!this.canvas.isConnected||!this.canvas.clientWidth)return;let now=performance.now();if(document.hidden||document.querySelector('#sceneOverlay.show')||(!this.dirty&&!this.motion)||now-(this.last||0)<(this.motion&&!this.dirty?220:30))return;this.last=now;waterMat.uniforms.time.value=now*.001;if(this.motion)for(const f of this.world.moves)f(now*.001);this.draw();onView?.()};this.looper();
 }
 draw(){if(this.world)this.renderer.render(this.world.scene,this.camera);this.dirty=false}
 setMap(mode){if(!this.maps[mode]){this.maps[mode]=mode==='trade'?createTrade():createMain();compact(this.maps[mode].scene);}if(mode!==this.mode){this.mode=mode;this.reset();}this.world=this.maps[mode];this.renderer.shadowMap.needsUpdate=true;this.updateCamera();}
 resize(w,h){if(w<2||h<2)return;this.w=w;this.h=h;this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.25,Math.sqrt(900000/(w*h))));this.renderer.setSize(w,h,false);this.updateCamera();}
 updateCamera(){this.dirty=true;let ratio=this.w/this.h,base=Math.max(this.baseSize,32/ratio)/2/this.zoom;this.camera.left=-base*ratio;this.camera.right=base*ratio;this.camera.top=base;this.camera.bottom=-base;this.camera.updateProjectionMatrix();const rad=50;this.camera.position.set(this.target.x+Math.sin(this.yaw)*Math.cos(this.pitch)*rad,this.target.y+Math.sin(this.pitch)*rad,this.target.z+Math.cos(this.yaw)*Math.cos(this.pitch)*rad);this.camera.lookAt(this.target);this.camera.updateMatrixWorld();}
 reset(){this.yaw=.24;this.pitch=.80;this.zoom=1;this.target.set(0,.45,0);this.updateCamera();}
 setZoom(z){this.zoom=clamp(z,.75,2.30);this.updateCamera();}
 turn(d){this.yaw+=d;this.updateCamera();}
 setProgress(state){this.dirty=true;if(!this.world)return;for(const [id,a] of Object.entries(this.world.anchors)){let s=state[id]||'locked';let c=s==='seen'?0x88bd91:s==='next'?0xf4cf6d:s==='available'?0xd0bb84:0x98a394;a.ring.material.color.setHex(c);a.inner.material.color.setHex(c);a.inner.material.opacity=s==='next'?.5:.2;a.ring.scale.setScalar(s==='next'?1.19:1)}}
 project(id){let anchor=this.world?.anchors[id];if(!anchor)return null;const p=anchor.pos.clone().project(this.camera);return {x:(p.x*.5+.5)*this.w,y:(-.5*p.y+.5)*this.h,visible:p.z<1&&p.z>-1&&Math.abs(p.x)<1.10&&Math.abs(p.y)<1.12}}
 pick(clientX,clientY){if(!this.world)return;let r=this.canvas.getBoundingClientRect();this.pointer.set((clientX-r.left)/r.width*2-1,-(clientY-r.top)/r.height*2+1);this.ray.setFromCamera(this.pointer,this.camera);let hits=this.ray.intersectObjects(this.world.hit,false);if(hits.length)this.onSelect(hits[0].object.userData.station);}
}
