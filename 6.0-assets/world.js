/* Soybean Journey 6.0 — original miniature worlds. Three.js r160 (MIT). */
import * as T from '../5.0-assets/three.module.min.js';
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
function grainTexture(base,kind,seed,repeatX=1,repeatY=1){
 const r=random(seed),S=256,cv=document.createElement('canvas');cv.width=cv.height=S;let c=cv.getContext('2d');c.fillStyle=base;c.fillRect(0,0,S,S);
 for(let i=0;i<5400;i++){let a=.035+r()*.10,x=r()*S,y=r()*S; c.fillStyle=r()<.48?'rgba(43,32,23,'+a+')':'rgba(255,246,209,'+a+')';c.fillRect(x,y,kind==='wood'?4+r()*65:1+r()*3,kind==='wood'?.55+r()*1.6:.6+r()*2.35)}
 if(kind==='wood'){for(let i=0;i<48;i++){let y=r()*S;c.strokeStyle='rgba(69,39,20,.19)';c.beginPath();c.moveTo(0,y);c.bezierCurveTo(70,y-5,180,y+5,S,y);c.stroke()}}
 if(kind==='ground'){for(let i=0;i<1600;i++){let x=r()*S,y=r()*S;c.fillStyle=r()<.5?'rgba(44,65,36,.09)':'rgba(244,224,155,.15)';c.fillRect(x,y,.7+r()*1.8,1.2+r()*3.8)}}
 if(kind==='stone'){for(let i=0;i<40;i++){let x=r()*S,y=r()*S;c.fillStyle='rgba(125,115,99,.065)';c.fillRect(x,y,6+r()*18,3+r()*11)}}
 const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(repeatX,repeatY);tx.anisotropy=8;return tx;
}
const M={
 ivory:mat(0xf6e3c6,{map:grainTexture('#fff3de','stone',1)}),plaster:mat(0xeacba1,{map:grainTexture('#f2dfbd','stone',2)}),brick:mat(0xa96c4f,{map:grainTexture('#e8c6a6','stone',3)}),
 timber:mat(0x835038,{map:grainTexture('#d4b48f','wood',4)}),lightwood:mat(0xb58452,{map:grainTexture('#e8c69b','wood',7)}),darkwood:mat(0x47362d,{map:grainTexture('#c3ad91','wood',12)}),plank:mat(0xc0a078,{map:grainTexture('#ebceac','wood',11)}),
 roof:mat(0x485a58,{roughness:.91}),roofAccent:mat(0x80928a),roofWarm:mat(0x9e5740),roofWarmLight:mat(0xcd9067),stone:mat(0xa4a297,{map:grainTexture('#e1dcd0','stone',8)}),stoneDark:mat(0x686b62),white:mat(0xf7ecd7),bean:mat(0xf0ce80),gold:mat(0xd4a748),rust:mat(0x9c4936),jar:mat(0xa5694b,{roughness:.52}),jarDark:mat(0x603b30,{roughness:.48}),cloth:mat(0xf4e3bd,{side:T.DoubleSide,map:grainTexture('#f9efd8','stone',15)}),olive:mat(0x7e8d5c),leaf:mat(0xffffff,{roughness:1}),goldleaf:mat(0xffffff),trunk:mat(0x80563c,{map:grainTexture('#d6b58d','wood',18)}),sack:mat(0xcdb087,{map:grainTexture('#ebd9b3','stone',13)}),soil:mat(0x977044,{map:grainTexture('#c5a283','ground',23)}),path:mat(0xd1b991,{map:grainTexture('#e7dcc2','stone',18)}),skin:mat(0xe1b88c),black:mat(0x353b33),ceramic:mat(0xe4ded0,{roughness:.36}),waterEdge:mat(0x90ad9a),silver:mat(0xb1b8b1),red:mat(0xa94131)
};
const groundMat=mat(0xffffff,{vertexColors:true,roughness:1,map:grainTexture('#e4e4cd','ground',21,18,12)});
const palette={lawn:0x8fa46c,meadow:0xb6c58a,earth:0xb7a07c,stone:0x9a9e8b};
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
const contactTexture=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const ctx=c.getContext('2d'),g=ctx.createRadialGradient(32,32,1,32,32,31);g.addColorStop(0,'rgba(38,37,23,.40)');g.addColorStop(.45,'rgba(48,42,29,.19)');g.addColorStop(1,'rgba(48,42,29,0)');ctx.fillStyle=g;ctx.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
const contactMat=new T.MeshBasicMaterial({map:contactTexture,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
function shadow(parent,x,z,rx,rz,y=.035){let m=mesh(parent,new T.PlaneGeometry(rx*2,rz*2),contactMat,x,y,z,false,false);m.rotation.x=-Math.PI/2;return m;}
function mainH(x,z){let river=8+.68*Math.sin(z*.27)+.32*Math.cos(z*.49),dist=Math.abs(x-river), edge=clamp((dist-1.72)/1.15,0,1);return -0.20+edge*(.34+.075*Math.sin(x*.46)*Math.cos(z*.52))};
function terrain(parent){
 let geo=new T.PlaneGeometry(27.65,17.3,120,84);geo.rotateX(-Math.PI/2);const pos=geo.attributes.position,cols=new Float32Array(pos.count*3);let r=random(22);
 for(let i=0;i<pos.count;i++){let x=pos.getX(i),z=pos.getZ(i);pos.setY(i,mainH(x,z));let dx=Math.abs(x-(8+.68*Math.sin(z*.27)+.32*Math.cos(z*.49))),bank=1-clamp((dx-2.2)/.8,0,1);let drift=.5+.23*Math.sin(x*.52+z*.27)+.15*Math.cos(z*.67-x*.36)+.10*Math.sin(x*1.3+z*.94);let h=C(palette.meadow).lerp(C(palette.lawn),clamp(drift,0,1));h.lerp(C(0xc5aa7c),bank*.90);h.multiplyScalar(.94+r()*.13);cols.set([h.r,h.g,h.b],i*3)}
 geo.setAttribute('color',new T.BufferAttribute(cols,3));geo.computeVertexNormals();mesh(parent,geo,groundMat,0,0,0,false,true);
}
function strip(parent,pts,width,material,heightFn){const curve=new T.CatmullRomCurve3(pts.map(p=>V(p[0],0,p[1])));const N=60,verts=[],index=[];for(let i=0;i<=N;i++){let p=curve.getPointAt(i/N),v=curve.getTangentAt(i/N),n=V(-v.z,0,v.x);for(let sign of [-1,1]){let x=p.x+n.x*width*.5*sign,z=p.z+n.z*width*.5*sign;verts.push(x,heightFn(x,z),z)}if(i<N){let k=2*i;index.push(k,k+1,k+2,k+1,k+3,k+2)}}let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(index);geo.computeVertexNormals();mesh(parent,geo,material,0,0,0,false,true);return curve;}
const waterMat=new T.ShaderMaterial({uniforms:{time:{value:0},river:{value:1},deep:{value:C(0x316f85)},light:{value:C(0x9bc9b4)}},vertexShader:`
varying vec3 vPosition;
void main(){vPosition=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,fragmentShader:`
uniform float time;uniform float river;uniform vec3 deep;uniform vec3 light;varying vec3 vPosition;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);}
void main(){vec2 p=vPosition.xz;float t=time*.19;
 float n=noise(p*vec2(.82,1.15)+vec2(t*.3,t));float n2=noise(p*vec2(3.,3.7)+vec2(t*.5,-t*.6));
 float rip=sin(p.y*9.3+p.x*1.8+n*5.6+t*2.8)*.5+.5;
 float sheen=smoothstep(.89,1.,rip)*smoothstep(.44,.83,n2)*.20;
 float bank=river*smoothstep(1.4,2.23,abs(p.x-(8.+.68*sin(p.y*.27)+.32*cos(p.y*.49))));
 vec3 col=mix(deep,light,.25+n*.21+n2*.12+bank*.40+sheen);
 col=mix(col,vec3(.80,.89,.76),river*smoothstep(2.10,2.24,abs(p.x-(8.+.68*sin(p.y*.27)+.32*cos(p.y*.49))))*.20);
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`});
function shore(parent){let pts=[];for(let z=-8.67;z<=8.8;z+=.36)pts.push([8+.68*Math.sin(z*.27)+.32*Math.cos(z*.49),z]);strip(parent,pts,4.60,waterMat,()=>.035);
 const r=random(57);let glints=[];for(let i=0;i<118;i++){const z=-8.2+r()*16.4,x=8+.68*Math.sin(z*.27)+.32*Math.cos(z*.49)+(r()-.5)*3.9;glints.push({p:[x,.048,z],s:[.018+r()*.025,.004,.07+r()*.27],r:[0,(r()-.5)*.95,0],c:i%4===0?0xe5efdf:0xaad3ce})}batch(parent,unitBox,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.24,depthWrite:false}),glints,false);for(let i=0;i<105;i++){const z=-8.2+r()*16.4,x=8+.68*Math.sin(z*.27)+.32*Math.cos(z*.49)+(r()>.5?2.1:-2.1)+(.1+r()*.25)*(r()>.5?1:-1);if(Math.abs(z)<2.5&&x<8)continue;const y=mainH(x,z);if(y>.01)sph(parent,x,y+.08,z,.17+r()*.2,.10+r()*.13,.15+r()*.19,rockMat,unitDodeca)}
}
function disc(parent,x,z,r,color,y=.14){let c=cy(parent,x,y,z,r,.035,color,r,48);return c}
function roof(parent,w,d,y,roofMat=M.roof,roofAcc=M.roofAccent){const over=.44,W=w/2+over,D=d/2+over,rise=.85+Math.min(.4,w*.07),N=24,K=16;
 function ry(x,z){let v=Math.abs(z)/D,edge=Math.pow(Math.abs(x)/W,5);return y+rise*Math.pow(1-v,1.17)+.16*edge*(.55+v*1.1)+.10*Math.pow(v,5);}
 let vertices=[],idx=[];for(let j=0;j<=K;j++)for(let i=0;i<=N;i++){let x=-W+2*W*i/N,z=-D+2*D*j/K;vertices.push(x,ry(x,z),z)}
 for(let j=0;j<K;j++)for(let i=0;i<N;i++){let q=j*(N+1)+i;idx.push(q,q+N+1,q+1,q+1,q+N+1,q+N+2)}
 let ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(vertices,3));ge.setIndex(idx);ge.computeVertexNormals();let m=mesh(parent,ge,roofMat);m.material.side=T.DoubleSide;
 // closely spaced roof ribs, eve fascia, ornamental ridge
 let ribs=[];for(let x=-W+.045;x<W;x+=.17){for(let side of [-1,1])for(let j=0;j<6;j++){let z0=side*D*j/6,z1=side*D*(j+1)/6,aa=V(x,ry(x,z0)+.025,z0),bb=V(x,ry(x,z1)+.025,z1);let v=bb.clone().sub(aa);dummy.quaternion.setFromUnitVectors(V(0,1,0),v.clone().normalize());let p=aa.clone().addScaledVector(v,.5);ribs.push({p:[p.x,p.y,p.z],s:[.039,v.length()+.03,.039],r:[dummy.rotation.x,dummy.rotation.y,dummy.rotation.z]})}}
 batch(parent,unitCylinder,roofAcc,ribs,false);
 // Individual overlap edges across the molded rows, with small shifts in tile tone.
 let seams=[];for(let side of [-1,1])for(let j=1;j<8;j++)for(let x=-W+.09;x<W-.06;x+=.17){let zz=side*D*j/8;seams.push({p:[x,ry(x,zz)+.024,zz],s:[.147,.029,.027],r:[0,0,.015*Math.sign(x)],c:j%2?0xffffff:0xd9d5c8})}
 batch(parent,unitBox,roofMat,seams,false);
 for(let side of [-1,1])for(let i=0;i<Math.floor(w/.27);i++){let xx=-w/2+.14+i*.27;b(parent,xx,y-.058,side*(d/2+.24),.115,.115,.31,M.timber)}
 for(let sign of [-1,1]){let pt=V(sign*W,ry(W,0),0),end=V(sign*(W+.16),ry(W,0)+.23,0);beam(parent,pt,end,.085,roofAcc);sph(parent,end.x,end.y+.015,0,.095,.10,.09,roofAcc);}

 for(let side of [-1,1]){for(let i=0;i<10;i++){let x0=-W+2*W*i/10,x1=-W+2*W*(i+1)/10;beam(parent,V(x0,ry(x0,side*D)-.035,side*D),V(x1,ry(x1,side*D)-.035,side*D),.075,roofAcc)}}
 for(let i=0;i<8;i++){let x0=-W+2*W*i/8,x1=-W+2*W*(i+1)/8;beam(parent,V(x0,ry(x0,0)+.075,0),V(x1,ry(x1,0)+.075,0),.10,roofAcc)}
 for(let sign of [-1,1]){sph(parent,sign*(W-.04),ry(W,0)+.12,0,.14,.2,.12,roofAcc)}
 // gable triangular wood wall
 for(let side of [-1,1]){let v=[side*w/2,y-.02,-d/2,side*w/2,y+rise,0,side*w/2,y-.02,d/2];let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();mesh(parent,g,new T.MeshStandardMaterial({color:0x9b7954,side:T.DoubleSide,roughness:1}))}
}
function windowLattice(parent,x,y,z,w=.6,h=.75){b(parent,x,y,z,w+.12,h+.12,.08,M.darkwood);b(parent,x,y,z+.052,w,h,.06,M.olive);for(let i of [-1,0,1])b(parent,x+i*w/3,y,z+.09,.038,h,.032,M.timber);for(let i of [-1,0,1])b(parent,x,y+i*h/3,z+.1,w,.038,.033,M.timber)}
function house(parent,x,z,w,d,h,rot=0,tiles='green',door=true,height){let base=height??mainH(x,z);let g=group(parent,x,base,z,rot);shadow(parent,x,z,w*.66,d*.75,base+.027);
 b(g,0,.10,0,w+.34,.22,d+.34,M.stone);b(g,0,.23+h/2,0,w,h,d,M.ivory);
 // Raised stone plinth with individual masonry blocks and a cap course.
 for(let j of [-1,1])for(let i=0;i<Math.round(w/.32);i++){let n=Math.round(w/.32),xx=-w/2+(i+.5)*w/n;b(g,xx,.16,j*(d/2+.18),w/n-.026,.15,.10,i%3?M.stone:M.stoneDark)}
 for(let j of [-1,1])for(let i=0;i<Math.round(d/.32);i++){let n=Math.round(d/.32),zz=-d/2+(i+.5)*d/n;b(g,j*(w/2+.17),.16,zz,.10,.15,d/n-.026,i%4?M.stone:M.stoneDark)}
 b(g,0,.25,0,w+.28,.07,d+.28,M.stone);

 for(let sx of [-1,1])for(let sz of [-1,1])b(g,sx*(w/2-.035),.23+h/2,sz*(d/2-.02),.13,h+.08,.13,M.timber);
 b(g,0,h+.23,0,w+.18,.15,d+.12,M.darkwood);b(g,0,.35,0,w+.1,.13,d+.12,M.timber);
 if(door){b(g,0,.23+.54, d/2+.035,.72,1.08,.1,M.timber);b(g,0,.77,d/2+.096,.055,1.05,.04,M.darkwood);for(let i of [-3,-2,-1,1,2,3])b(g,i*.092,.77,d/2+.095,.022,1.0,.027,M.darkwood);b(g,0,1.32,d/2+.11,.89,.12,.18,M.darkwood);b(g,0,.24,d/2+.12,.86,.09,.21,M.stone);
  for(let zz of [-1,1])b(g,zz*.15,.79,d/2+.117,.052,.06,.035,M.gold)}
 let ww=w>.8? Math.min(.63,w*.2):.2;for(let sx of [-1,1])windowLattice(g,sx*w*.30,.23+h*.59,d/2+.028,ww,h*.47);
 // side frame and window
 const side=group(g,w/2,.23+h*.57,0,Math.PI/2);windowLattice(side,0,0,.04,Math.min(.65,d*.36),h*.48);
 roof(g,w,d,h+.28,tiles==='red'?M.roofWarm:M.roof,tiles==='red'?M.roofWarmLight:M.roofAccent);
 b(g,0,.12,d/2+.28,1.0,.18,.46,M.stone);b(g,0,.045,d/2+.54,1.14,.09,.28,M.stone);
 for(let i of [-1,1]){b(g,i*w*.43,h+.12,d/2+.05,.11,.20,.13,M.timber);b(g,i*w*.42,.23+h*.56,d/2+.06,.085,h*.60,.09,M.timber)}

 return g;}
function fence(parent,x,z,len,rotation=0,base=.15){let g=group(parent,x,base,z,rotation);for(let i=0;i<=len/.65;i++){let xx=-len/2+i*.65;b(g,xx,.32,0,.10,.64,.10,M.timber)}for(let y of [.22,.44])b(g,0,y,0,len,.07,.08,M.lightwood);return g}
const crownGeo=new T.IcosahedronGeometry(1,1), crownMat=mat(0xffffff,{roughness:1});
function tree(parent,x,z,scale=1,height=mainH(x,z),autumn=false){
 let g=group(parent,x,height,z);g.scale.setScalar(scale);const rr=random(Math.round((x+30)*978+(z+20)*346));shadow(parent,x,z,scale*1.05,scale*.83,height+.027);
 const trunk=V(.07,1.00,.02);beam(g,V(0,0,0),V(-.035,.57,.015),.125,M.trunk);beam(g,V(-.035,.53,.015),trunk,.092,M.trunk);for(let i=0;i<5;i++){let a=i*TAU/5;beam(g,V(.0,.14,.0),V(.26*Math.cos(a),.015,.26*Math.sin(a)),.049,M.trunk)}
 let leaves=[],baseColors=autumn?[0xa87030,0xc69546,0xe5b451,0xf0ce78]:[0x4b6f40,0x638c50,0x86a15b,0x9fb66d];
 for(let i=0;i<11;i++){let a=i*2.39996+rr()*.4,rad=i===0?.04:(.27+rr()*.47),xx=Math.cos(a)*rad,zz=Math.sin(a)*rad,yy=1.03+rr()*.48+(i===0?.56:0),ss=.32+rr()*.22;
 if(i<7)beam(g,V(.03,.60+rr()*.18,0),V(xx,yy,zz),.041+rr()*.023,M.trunk);
 let c=baseColors[yy>1.47?2:yy>1.22?1:0];
 leaves.push({p:[xx,yy,zz],s:[ss*(1.03+rr()*.14),ss*.88,ss*.95],r:[rr(),rr()*TAU,rr()],c:color(c,.14).getHex()});
 for(let j=0;j<3;j++){let aj=a+j*2.1,radj=ss*.59,sj=ss*(.31+rr()*.29);leaves.push({p:[xx+Math.cos(aj)*radj,yy+.10+rr()*.16,zz+Math.sin(aj)*radj],s:[sj,sj*.80,sj*.92],r:[rr(),rr()*TAU,rr()],c:color(baseColors[2+(rr()>.58?1:0)],.12).getHex()});}
 }
 batch(g,crownGeo,crownMat,leaves,true);return g
}
function bush(parent,x,z,s=.35,height=mainH(x,z)){let g=group(parent,x,height,z);const rr=random(Math.floor((x+30)*443+(z+30)*169));let leaves=[];for(let i=0;i<5;i++){let a=i*2.4,sz=s*(.42+rr()*.28);leaves.push({p:[Math.cos(a)*s*.38,s*.32+rr()*s*.21,Math.sin(a)*s*.38],s:[sz,sz*.74,sz],r:[rr(),rr()*6,rr()],c:color([0x779651,0x8ca863,0x65864a][i%3],.12).getHex()})}batch(g,crownGeo,crownMat,leaves,false)}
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
const leafletGeo=(()=>{let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,0,0,.22,.07,.34,.34,.06,.70,0,.1,1,-.34,.06,.70,-.22,.07,.34,0,.17,.52],3));g.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]);g.computeVertexNormals();return g})();
const cropLeafMat=mat(0xffffff,{side:T.DoubleSide}),podGeo=new T.SphereGeometry(1,7,4),furrowGeo=new T.CylinderGeometry(1,1,1,10);
function cropField(parent,x,z,w,d,gold=true,heightFn=mainH){
 let g=group(parent,x,0,z),r=random(Math.floor((x+20)*67+(z+20)*29));const ground=heightFn(x,z);let soilMaterial=mat(0x9e774f,{map:grainTexture('#d1b594','ground',66,4,2)}),fol= cropLeafMat,stemMaterial=mat(0x8c8650),podMaterial=mat(0xffffff);
 b(g,0,ground+.018,0,w,.16,d,M.soil);let rows=[],stems=[],pods=[],leaves=[],soilBits=[];
 const nx=Math.floor(w/.39),nz=Math.floor(d/.49);
 for(let j=0;j<nz;j++){let zz=-d/2+.29+j*.49;
 let ridge=sph(g,0,ground+.088,zz,w*.486,.12,.176,soilMaterial,unitSphere);
 for(let i=0;i<nx;i++){let xx=-w/2+.25+i*.39+(r()-.5)*.10,zz2=zz+(r()-.5)*.10,h=.48+r()*.35,y=ground+.15,a=r()*TAU,lean=(r()-.5)*.25;
 stems.push({p:[xx,y+h/2,zz2],s:[.018,h,.018],r:[lean,0,lean*.6]});
 for(let level=0;level<3;level++){let yy=y+h*(.36+level*.235),angle=a+level*2.28,leafL=.23+(.85-level*.16)*.13;
  for(let l=-1;l<=1;l++){let yaw=angle+l*.92,xx2=xx+Math.sin(angle)*.054,zz3=zz2+Math.cos(angle)*.054;leaves.push({p:[xx2,yy,zz3],s:[leafL*(l===0?1:.83),.10,leafL],r:[-.27+level*.12,yaw,(l===0?0:l*.17)],c:color(gold?[0xcbb15a,0xd8b76a,0xe6c879,0xa99d53][Math.floor(r()*4)]:[0x648b46,0x7fa251,0x95ac5d][Math.floor(r()*3)],.14).getHex()})}
  if(level>0)for(let side of [-1,1]){let yaw=angle+side*.6;pods.push({p:[xx+Math.sin(yaw)*.071,yy-.045,zz2+Math.cos(yaw)*.071],s:[.030,.095,.031],r:[.21,yaw,side*.24],c:color(gold?0xe2ba64:0x99b66b,.22).getHex()});}
 }
 if(i%3===0)soilBits.push({p:[xx,ground+.065,zz-.22],s:[.045+r()*.05,.03,.05+r()*.04],r:[0,r()*6,0],c:0x8e6948});
 }}
 batch(g,unitCylinder,stemMaterial,stems,false);batch(g,leafletGeo,fol,leaves,false);batch(g,podGeo,podMaterial,pods,false);batch(g,unitLowSphere,mat(0xc2a37c),soilBits,false);return g
}
function clothCanopy(parent,x,y,z,w,d,material){let g=group(parent,x,y,z);let pos=[],ind=[],N=16,K=10;for(let j=0;j<=K;j++)for(let i=0;i<=N;i++){let xx=-w/2+w*i/N,zz=-d/2+d*j/K;let yy=.22*(1-Math.abs(zz)/(d/2))-.06*Math.cos(xx*9)*Math.pow(Math.abs(zz)/(d/2),4);pos.push(xx,yy,zz)}
 for(let j=0;j<K;j++)for(let i=0;i<N;i++){let a=j*(N+1)+i;ind.push(a,a+N+1,a+1,a+1,a+N+1,a+N+2)}let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(ind);geo.computeVertexNormals();mesh(g,geo,material);return g}
function table(parent,x,y,z,w=1.1,d=.64){let g=group(parent,x,y,z);for(let a of [-1,1])for(let q of [-1,1])b(g,a*(w/2-.1),.3,q*(d/2-.1),.095,.6,.095,M.timber);b(g,0,.65,0,w,.11,d,M.plank);return g}
function stall(parent,x,z,rot,clr,y=mainH(x,z)){let g=group(parent,x,y,z,rot);let w=1.38,d=.96;table(g,0,0,0,w,d);for(let a of [-1,1])for(let q of [-1,1])b(g,a*(w/2-.06),.82,q*(d/2-.055),.065,1.68,.07,M.timber);clothCanopy(g,0,1.62,0,w+.27,d+.26,mat(clr,{side:T.DoubleSide}));b(g,0,.85,d/2-.02,w,.1,.08,M.timber);for(let i=0;i<3;i++){let xx=(i-1)*.40;let bowl=cy(g,xx,.75,.055,.16,.085,M.ceramic,.09);cy(g,xx,.805,.055,.125,.025,i===1?M.rust:M.white,.125)}
 return g}
function lantern(parent,x,y,z){let g=group(parent,x,y,z);beam(g,V(0,0,0),V(0,.09,0),.013,M.darkwood);sph(g,0,-.125,0,.125,.155,.125,M.red);cy(g,0,.005,0,.07,.035,M.gold);cy(g,0,-.269,0,.06,.035,M.gold);beam(g,V(0,-.279,0),V(0,-.36,0),.016,M.gold);}
function millstone(parent,x,z,y){let g=group(parent,x,y,z);cy(g,0,.17,0,.54,.34,M.stoneDark,.61,22);cy(g,0,.39,0,.53,.13,M.stone,.56,30);let spin=group(g,0,.52,0);cy(spin,0,.095,0,.5,.18,M.stone,.48,32);cy(spin,0,.194,0,.12,.025,M.darkwood);b(spin,.36,.23,0,.09,.12,.075,M.timber);beam(spin,V(.36,.22,0),V(.36,.52,0),.048,M.timber);beam(spin,V(.35,.46,0),V(.78,.46,0),.06,M.lightwood);return spin}
function wheel(parent,x,y,z,rot=0){let g=group(parent,x,y,z,rot);let ring=mesh(g,new T.TorusGeometry(.70,.08,7,32),M.timber);for(let i=0;i<12;i++){let a=i*TAU/12;beam(g,V(0,0,0),V(Math.cos(a)*.69,Math.sin(a)*.69,0),.031,M.lightwood);let paddle=b(g,Math.cos(a)*.75,Math.sin(a)*.75,0,.20,.08,.29,M.timber);paddle.rotation.z=a}let center=mesh(g,new T.CylinderGeometry(.13,.13,.27,12),M.stone);center.rotation.x=Math.PI/2;return g}
function bridge(parent,x,z,y=.18){let g=group(parent,x,y,z);const W=4.9,D=.99,N=24;for(let i=0;i<N;i++){let xx=-W/2+(i+.5)*W/N,hh=.55*(1-Math.pow(xx/(W/2),2));let a=b(g,xx,hh,0,W/N+.02,.11,D,M.plank);a.rotation.z=-xx*.1;}for(let edge of [-1,1]){let prev=null;for(let i=0;i<9;i++){let xx=-W/2+i*W/8,hh=.55*(1-Math.pow(xx/(W/2),2));b(g,xx,hh+.27,edge*D*.48,.09,.54,.09,M.timber);let pt=V(xx,hh+.53,edge*D*.48);if(prev)beam(g,prev,pt,.045,M.timber);prev=pt;}}return g}
function boat(parent,x,z,y=-.04,s=1,rotation=0,cargo=true){let g=group(parent,x,y,z,rotation);g.scale.setScalar(s);const hullGeo=new T.BufferGeometry();const verts=[],face=[],N=20;for(let i=0;i<=N;i++){let z=-1.45+2.9*i/N,w=.53*Math.pow(Math.max(.001,Math.sin(i*Math.PI/N)),.64);for(let j=0;j<4;j++){let l=[-w,-w*.67,w*.67,w][j],yy=[.27,-.02,-.02,.27][j];verts.push(l,yy+.12*Math.pow(Math.abs(z)/1.45,3),z)}if(i<N)for(let j=0;j<3;j++){let a=i*4+j;face.push(a,a+4,a+1,a+1,a+4,a+5)}}hullGeo.setAttribute('position',new T.Float32BufferAttribute(verts,3));hullGeo.setIndex(face);hullGeo.computeVertexNormals();let hullmat=mat(0x795237,{side:T.DoubleSide});mesh(g,hullGeo,hullmat);
 // Deck hugs tapered hull, with cross-planks and rails.
 let v=[],idx=[];for(let i=0;i<=N;i++){let z=-1.43+2.86*i/N,w=.49*Math.pow(Math.max(.001,Math.sin(i*Math.PI/N)),.64);v.push(-w,.27,z,w,.27,z);if(i<N){let k=i*2;idx.push(k,k+2,k+1,k+1,k+2,k+3)}}let dGeo=new T.BufferGeometry();dGeo.setAttribute('position',new T.Float32BufferAttribute(v,3));dGeo.setIndex(idx);dGeo.computeVertexNormals();let deckMat=mat(0xc09b6c,{side:T.DoubleSide});mesh(g,dGeo,deckMat);
 for(let i=1;i<N;i++){let z=-1.43+2.86*i/N,w=.48*Math.pow(Math.sin(i*Math.PI/N),.64);b(g,0,.282,z,2*w,.025,.024,M.timber);}
 for(let side of [-1,1]){let prev=null;for(let i=0;i<=N;i++){let z=-1.45+2.9*i/N,w=.53*Math.pow(Math.max(.001,Math.sin(i*Math.PI/N)),.64),p=V(side*w,.32+.12*Math.pow(Math.abs(z)/1.45,3),z);if(prev)beam(g,prev,p,.053,M.darkwood);prev=p}}
 beam(g,V(0,.28,-.10),V(0,2.32,-.10),.045,M.timber);
 let sailGroup=group(g,0,0,0,Math.PI*.33),sailGeo=new T.BufferGeometry(),sverts=[],sidx=[],R=12,U=8;for(let a=0;a<=R;a++)for(let b0=0;b0<=U;b0++){let t=a/R,u=b0/U,w=.95*(1-t)*.94+.13;let zz=-.11+u*w*2-.25;let yy=.65+t*1.6;sverts.push(.19*Math.sin(u*Math.PI)*Math.sin(t*Math.PI),yy,zz)}for(let a=0;a<R;a++)for(let b0=0;b0<U;b0++){let i=a*(U+1)+b0;sidx.push(i,i+1,i+U+1,i+1,i+U+2,i+U+1)}sailGeo.setAttribute('position',new T.Float32BufferAttribute(sverts,3));sailGeo.setIndex(sidx);sailGeo.computeVertexNormals();mesh(sailGroup,sailGeo,M.cloth);for(let k=0;k<4;k++){let t=k*.25,w=.95*(1-t)*.94+.13;beam(sailGroup,V(0,.65+t*1.6,-.36),V(0,.65+t*1.6,-.36+2*w),.018,M.lightwood)}
 beam(g,V(0,2.32,-.1),V(0,.28,1.37),.011,M.darkwood);beam(g,V(0,2.15,-.1),V(0,.30,-1.35),.011,M.timber);
 if(cargo){for(let i=0;i<3;i++)sack(g,(-1+i)*.23,.3,.50,.37);cakes(g,.14,.3,-.75,.21,2);}
 let wakeMat=new T.MeshBasicMaterial({color:0xd4e7db,transparent:true,opacity:.45,depthWrite:false});for(let sign of [-1,1])for(let i=0;i<4;i++){let ww=mesh(g,unitBox,wakeMat,sign*(.58+i*.08),.115,1.4+i*.22,false,false);ww.scale.set(.025,.006,.28+i*.05);ww.rotation.y=sign*.34}
 return g;}
function pier(parent,x,z,len=2.4,w=1.75,height=.17){let g=group(parent,x,height,z);for(let i=0;i<len/.18;i++){let xx=-len/2+(i+.5)*.18;b(g,xx,0,0,.16,.13,w,M.plank)}for(let a of [-1,1])for(let q of [-1,1]){b(g,a*(len/2-.15),-.18,q*(w/2-.13),.16,.59,.17,M.darkwood);b(g,a*(len/2-.15),.15,q*(w/2-.13),.15,.34,.15,M.timber)}return g}
function marker(world,id,x,z,y,radius=.78,anchor=2.6){let hit=mesh(world.scene,new T.SphereGeometry(radius,10,8),new T.MeshBasicMaterial({visible:false}),x,y+radius*.75,z,false,false);hit.userData.station=id;world.hit.push(hit);
 let ring=mesh(world.scene,new T.TorusGeometry(.37,.042,8,40),new T.MeshBasicMaterial({color:0xf5d287}),x,y+.025,z,false,false);ring.rotation.x=-Math.PI/2;let inner=mesh(world.scene,new T.CircleGeometry(.31,32),new T.MeshBasicMaterial({color:0xffe3a0,transparent:true,opacity:.23,depthWrite:false,side:T.DoubleSide}),x,y+.026,z,false,false);inner.rotation.x=-Math.PI/2;
 world.anchors[id]={pos:V(x,y+anchor,z),ring,inner,hit,ground:V(x,y+.07,z)}}
function sceneBase(w=28,d=17.6){let sc=new T.Scene();sc.background=C(0xe6dfcf);let ground=mesh(sc,new T.PlaneGeometry(160,160),mat(0xe6dfd0),0,-1.24,0,false,true);ground.rotation.x=-Math.PI/2;
 let ambient=new T.HemisphereLight(0xfff4e1,0x788e9d,1.85);sc.add(ambient);let sun=new T.DirectionalLight(0xffe3b5,2.75);sun.position.set(-12,20,10);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-20,right:20,top:17,bottom:-18,near:.2,far:57});sun.shadow.mapSize.set(1536,1536);sun.shadow.bias=-.00025;sun.shadow.normalBias=.015;sc.add(sun);let fill=new T.DirectionalLight(0xc0d9ed,.80);fill.position.set(7,9,-12);sc.add(fill);
 slab(sc,w+.18,d+.18,.20,-.94,mat(0x66523e,{map:grainTexture("#b49875","wood",64)}),.68);slab(sc,w+.05,d+.05,.16,-.78,mat(0xb2986f),.66);slab(sc,w,d,.62,-.17,mat(0xa78c61,{map:grainTexture("#d4b894","ground",18)}),.66);
 return {scene:sc,anchors:{},hit:[],moves:[],sun}}

const grassGeo=(()=>{let g=new T.BufferGeometry(),vs=[],ind=[];for(let i=0;i<5;i++){let a=i*2.4,dx=Math.sin(a),dz=Math.cos(a),k=vs.length/3,h=.7+.13*(i%3);vs.push(-dz*.055,0,dx*.055,dz*.055,0,-dx*.055,dx*.21,h*.58,dz*.21,dx*.43,h,dz*.43);ind.push(k,k+1,k+2,k+1,k+3,k+2)}g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setIndex(ind);g.computeVertexNormals();return g})();
const grassMat=mat(0xffffff,{side:T.DoubleSide});
function landscapeDetails(sc){
 const r=random(5731),gr=[],flowers=[],centres=[],rocks2=[],reeds=[];
 const clumps=[[-12.2,3.3,1.0],[-9.9,4.8,1.25],[-10.1,7.25,1.1],[-7.3,6.8,.9],[-4.1,6.8,.9],[-1.8,6.9,.8],[4.4,6.5,.9],[11.2,7.1,1.1],[12.1,2.7,1.05],[11.9,-2.6,1.1],[11.4,-6.8,.8],[4.0,-6.7,.75],[-5.25,-7.2,.8],[-12.3,-7.1,.8],[-3.0,-1.3,.55],[-8.3,3.3,.45],[-11.3,1.8,.5]];
 for(let [cx,cz,rad] of clumps)for(let i=0;i<32;i++){let a=r()*TAU,q=Math.sqrt(r())*rad,x=cx+Math.cos(a)*q,z=cz+Math.sin(a)*q;if(Math.abs(x)>13.3||Math.abs(z)>8.05)continue;let y=mainH(x,z),h=.20+r()*.35,clr=[0x698d49,0x91aa58,0xb0bc6e,0x718b4c][Math.floor(r()*4)];if(y<.08)continue;gr.push({p:[x,y+.016,z],s:[h*.88,h,h*.88],r:[0,r()*TAU,0],c:clr});
 if(i%8===0){flowers.push({p:[x+.02,y+h*.69,z],s:[.047,.035,.047],c:i%16===0?0xf9e1a0:0xf2e7c7});centres.push({p:[x+.02,y+h*.72,z],s:[.019,.018,.019],c:0xd6a43b});}
 if(i%15===0)rocks2.push({p:[x,y+.04,z],s:[.08+r()*.08,.045+r()*.05,.085+r()*.05],r:[r(),r()*TAU,r()],c:0xb3ab91});
 }
 // Water's edge: reed clusters and patches of tan gravel along both banks.
 for(let i=0;i<70;i++){let z=-8+r()*16,center=8+.68*Math.sin(z*.27)+.32*Math.cos(z*.49),sign=r()>.5?1:-1,x=center+sign*(2.30+r()*.5);if(sign<0&&(Math.abs(z)<1.6||Math.abs(z+5.1)<.8))continue;let y=mainH(x,z),h=.3+r()*.52;reeds.push({p:[x,Math.max(y,.04),z],s:[h*.65,h,h*.65],r:[0,r()*TAU,0],c:[0x777f42,0x92a164,0xbaa66b][i%3]});}
 batch(sc,grassGeo,grassMat,gr,false);batch(sc,grassGeo,grassMat,reeds,false);batch(sc,unitLowSphere,mat(0xffffff),flowers,false);batch(sc,unitLowSphere,mat(0xffffff),centres,false);batch(sc,crownGeo,mat(0xffffff),rocks2,false);
}
function cart(parent,x,z,y,rot=0){
 let g=group(parent,x,y,z,rot);b(g,0,.37,0,.88,.12,1.18,M.plank);for(let side of [-1,1]){b(g,side*.45,.56,0,.085,.32,1.18,M.timber);for(let i=0;i<4;i++)b(g,side*.47,.56,-.49+i*.32,.08,.34,.065,M.lightwood);let w=group(g,side*.53,.30,-.03);let ring=mesh(w,new T.TorusGeometry(.30,.044,6,22),M.darkwood);ring.rotation.y=Math.PI/2;for(let i=0;i<8;i++){let a=i*TAU/8;beam(w,V(0,0,0),V(0,.30*Math.cos(a),.30*Math.sin(a)),.024,M.lightwood)}beam(w,V(-.10,0,0),V(.10,0,0),.068,M.timber)}
 b(g,0,.56,-.59,.85,.32,.08,M.timber);for(let sx of [-1,1])beam(g,V(sx*.30,.38,.54),V(sx*.30,.22,1.3),.045,M.timber);for(let i=0;i<2;i++)sack(g,(-.5+i)*.39,.45,-.15,.39);return g
}
function stoneCourt(parent,x,z,w,d,y){
 let g=group(parent,x,y,z),items=[];let r=random(Math.round((x+10)*47+(z+10)*111));for(let i=0;i<Math.floor(w/.37);i++)for(let j=0;j<Math.floor(d/.31);j++){let xx=-w/2+.19+i*.37+(j%2)*.04,zz=-d/2+.155+j*.31;items.push({p:[xx,.037,zz],s:[.34,.042,.28],r:[0,(r()-.5)*.04,0],c:[0xd7ccab,0xc6bfa8,0xb8b5a1,0xd4c2a0][Math.floor(r()*4)]});}batch(g,unitBox,mat(0xffffff),items,false);return g
}
function shoreWillow(parent,x,z,scale=1){
 let g=group(parent,x,mainH(x,z),z);g.scale.setScalar(scale);let r=random(8283+Math.floor(x*43+z*47)),leaf=[];shadow(parent,x,z,scale*.8,scale*.75,mainH(x,z)+.025);
 beam(g,V(0,0,0),V(.18,.82,0),.11,M.trunk);beam(g,V(.18,.80,0),V(.13,1.48,0),.074,M.trunk);
 for(let i=0;i<9;i++){let a=i*TAU/9,xx=Math.cos(a)*(.4+r()*.26),zz=Math.sin(a)*(.4+r()*.26),y=1.26+r()*.32;beam(g,V(.15,1.05,0),V(xx,y,zz),.035,M.trunk);for(let j=0;j<5;j++){let h=.28+r()*.27;leaf.push({p:[xx+Math.cos(a+j)*.10,y-j*.13,zz+Math.sin(a+j)*.11],s:[.16+r()*.085,h,.15+r()*.08],r:[.08,a,.17],c:color([0x789c55,0x9eb46b,0x5e864a][j%3],.17).getHex()})}}
 batch(g,crownGeo,crownMat,leaf,true);
}
function createMain(){let W=sceneBase(),sc=W.scene;terrain(sc);shore(sc);
 // sunken dirt lanes and worn footpaths
 footpath(sc,[[-11,1],[-8.5,1.1],[-6.2,2.2],[-5.2,3.5],[-3.7,1.8],[-1.5,-1.2],[.4,-2.0]]);
 footpath(sc,[[.4,-2],[-.3,.5],[1.1,2.6],[2.6,3.6],[5.4,2.0],[6.1,.05]]);
 footpath(sc,[[5.8,-.3],[5.8,-4.7],[7.7,-5.1],[11.0,-5.1]]);
 bridge(sc,7.85,-5.1); 
 // golden soybean field and barn; actual 3D crop geometry, rows and harvest props
 cropField(sc,-9.6,-3.05,5.55,5.6,true);
 fence(sc,-9.5,-6.02,5.9,0,mainH(-9.5,-6));fence(sc,-12.55,-3.2,5.6,Math.PI/2,mainH(-12.55,-3.2));
 house(sc,-10.8,-6.75,2.05,1.42,1.05,0,'red');cart(sc,-11.2,.75,mainH(-11.2,.75),-.36);let y=mainH(-9.5,.12);basket(sc,-9.6,y,.12,.44);sack(sc,-10.3,y,.03,.65);person(sc,-8.0,-.2,mainH(-8,-.2),M.olive,.89,.1);marker(W,'field',-9.4,-2.35,mainH(-9.4,-2.35),2.0,1.9);
 // stone mill: a tiled courtyard, wood-framed shop, grinding stone & waterwheel
 let mi=house(sc,-5.0,2.3,3.25,2.45,1.7,0,'green');lantern(mi,-1.22,1.92,1.55);lantern(mi,1.22,1.92,1.55);
 let yardY=mainH(-5.1,4.4);b(sc,-5.1,yardY+.015,4.45,3.9,.06,2.25,M.path);stoneCourt(sc,-5.1,4.45,3.8,2.1,yardY+.055);let spin=millstone(sc,-5.1,4.25,yardY+.08);spin.userData.moving=true;W.moves.push(t=>spin.rotation.y=t*.45);
 basket(sc,-6.25,yardY+.08,4.2,.41);cy(sc,-3.9,yardY+.26,4.55,.38,.28,M.lightwood,.29);cy(sc,-3.9,yardY+.415,4.55,.33,.028,M.white);person(sc,-4.15,5.25,yardY+.05,M.stoneDark,.86,Math.PI*.7);marker(W,'soymill',-5.0,2.6,mainH(-5,2.6),2.1,3.3);
 // fermentation yard, jars and drying racks
 let fu=house(sc,-.65,-4.5,3,2.2,1.6,.05,'red');lantern(fu,.95,1.82,1.4);let fY=mainH(-.8,-2.5);b(sc,-.3,fY+.015,-2.45,3.6,.06,1.7,M.path);stoneCourt(sc,-.3,-2.45,3.5,1.6,fY+.055);for(let i=0;i<5;i++)for(let j=0;j<2;j++)jar(sc,-1.72+i*.61,fY+.08,-2.86+j*.67,.55+rnd()*.12);let rack=table(sc,1.40,fY,-3.18,.95,.7);for(let i=0;i<6;i++)b(rack,(i%3-1)*.22,.75,Math.floor(i/3)*.24-.13,.21,.12,.20,M.white);marker(W,'market',-.55,-4.1,mainH(-.55,-4.1),1.95,3.25);
 // town market: stalls, hanging lanterns, jars, people and covered wares
 let mh=house(sc,1.7,4.16,2.7,1.7,1.4,0,'green');lantern(mh,-.75,1.58,1.1);lantern(mh,.75,1.58,1.1);let marketY=mainH(1.7,1.9);b(sc,1.75,marketY+.015,2.18,4.8,.06,2.2,M.path);stoneCourt(sc,1.75,2.18,4.7,2.1,marketY+.055);stall(sc,.1,2.15,Math.PI,0xc0c79b,marketY+.1);stall(sc,1.75,2.15,Math.PI,0xcf8b62,marketY+.1);stall(sc,3.4,2.15,Math.PI,0xe5d2a1,marketY+.1);for(let i=0;i<4;i++){let xx=.1+i*.95;person(sc,xx,.90,mainH(xx,.90),i%2?M.rust:M.olive,.72+i*.025,i%2?1.3:-.8)}
 marker(W,'imperial',1.8,2.9,mainH(1.8,2.9),2.0,3.15);
 // harbor: loaded bean cakes, merchant warehouses, water, boat
 let pY=mainH(5.1,-.35);b(sc,5.15,pY+.03,-.6,2.25,.11,2.7,M.path);house(sc,4.47,-2.02,2.0,1.45,1.15,0,'green');let px=6.25,pz=.05;pier(sc,px,pz,2.75,1.7);for(let i=0;i<5;i++)sack(sc,5.05+(i%2)*.56,pY+.12,-.75+Math.floor(i/2)*.55,.58);for(let j=0;j<3;j++)cakes(sc,6.0,pY+.12,-.61+j*.47,.26,3);crate(sc,4.58,pY+.1,.6,.7,.45,.57);
 let vessel=boat(sc,8.35,.7,-.055,1.23,.13,true);let boat2=boat(sc,7.75,-3.2,-.08,.74,Math.PI-.14,true);vessel.userData.moving=boat2.userData.moving=true;W.moves.push(t=>{vessel.position.y=-.055+Math.sin(t*1.18)*.035;vessel.rotation.z=Math.sin(t*.8)*.016;boat2.position.y=-.08+Math.sin(t*1.42+.6)*.026});
 person(sc,5.9,1.14,pY+.08,M.rust,.82,1.4);marker(W,'dock',5.9,.20,mainH(5.9,.2),1.75,2.7);
 // planting belt and background landscape, visually layered with trees and stones
 let positions=[[-12.7,-6.7,1.08],[-12.5,5.4,.93],[-11.1,6.5,1.1],[-7.8,6.65,.8],[-2.5,6.75,.85],[4.5,6.5,1.02],[5.8,6.6,.76],[11.5,6.6,1.13],[12.3,4.1,.85],[11.7,-6.0,.98],[12.5,-3.5,.82],[3.8,-6.6,1.15],[2.35,-6.8,.82],[-3.6,-7.0,1.2],[-6.6,-6.65,.98],[11.6,-1.1,.75],[-2.25,-.1,.6],[-7.2,-.35,.67]];
 positions.forEach(([x,z,s],i)=>tree(sc,x,z,s,mainH(x,z),i%5===1));
 shoreWillow(sc,10.95,-4.05,.95);shoreWillow(sc,10.68,4.96,1.04);landscapeDetails(sc);
 // A few harvested beans on the farm side and extra dock freight.
 basket(sc,-10.45,.19,.72,.29);crate(sc,5.15,pY+.09,.73,.55,.37,.46);
 for(let i=0;i<50;i++){let x=-13+rnd()*26,z=(rnd()>.5?1:-1)*(6.4+rnd()*1.65);if(x>6&&x<10)continue;bush(sc,x,z,.14+rnd()*.22);if(i%5===0)rocks(sc,x,z,.21);}
 // rocks and low hillocks on the far bank
 for(let i=0;i<7;i++)sph(sc,-12.1+i*.4,.02,-7.5+.15*Math.sin(i),.48,.34,.55,M.stone,unitDodeca);
 // terrace outlines / bean symbol visible on the base
 return W;
}
function island(parent,x,z,w,d,color=0x9bab75){let g=group(parent,x,-.09,z);slab(g,w,d,.21,.19,M.stone,.75);slab(g,w-.10,d-.10,.12,.30,mat(color,{map:grainTexture("#efead6","ground",31,4,3)}),.67);return g}
function tradeRoute(parent,points){let cv=new T.CatmullRomCurve3(points.map(([x,z])=>V(x,.055,z)));let items=[],num=Math.ceil(cv.getLength()*2.0);for(let i=0;i<num;i++){if(i%2)continue;let v=cv.getPointAt(i/num),t=cv.getTangentAt(i/num);items.push({p:[v.x,.055,v.z],s:[.06,.055,.21],r:[0,Math.atan2(t.x,t.z),0],c:0xf2d69b})}batch(parent,unitBox,mat(0xe7c787),items,false)}
function factory(parent,x,z,y){let g=group(parent,x,y,z);b(g,0,.62,0,2.05,1.20,1.31,M.brick);
 let brickLines=[];for(let j=0;j<8;j++)for(let i=0;i<9;i++){let xx=-.94+i*.22+(j%2)*.065;if(xx>1)continue;brickLines.push({p:[xx,.12+j*.145,.672],s:[.195,.119,.028],c:color(0xb87960,.17).getHex()})}batch(g,unitBox,mat(0xffffff),brickLines,false);b(g,0,1.27,0,2.14,.11,1.4,M.stoneDark);for(let i=0;i<4;i++){b(g,-.73+i*.49,.69,.69,.28,.43,.055,M.darkwood);b(g,-.73+i*.49,.69,.73,.22,.34,.03,M.silver)}for(let i=0;i<2;i++){let xx=.45+i*.49;cy(g,xx,1.74,-.27,.16,1.1,M.brick,.21);cy(g,xx,2.31,-.27,.21,.11,M.stoneDark)}b(g,0,.25,.72,.53,.53,.08,M.darkwood);return g}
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
 }
 // Pool immutable instances across the scene into world-space draw batches.
 // Individual foliage and crop transforms/colors remain unchanged.
 root.updateMatrixWorld(true);const pools=new Map();
 function pool(o){if(o!==root&&o.userData.moving)return;
   if(o.isInstancedMesh&&!Array.isArray(o.material)&&!o.material.transparent){let key=[o.geometry.uuid,o.material.uuid,o.castShadow,o.receiveShadow,!!o.instanceColor].join('|');if(!pools.has(key))pools.set(key,[]);pools.get(key).push(o);}
   for(let child of o.children)pool(child);
 }pool(root);
 for(const entries of pools.values()){if(entries.length<2)continue;let first=entries[0],total=entries.reduce((a,o)=>a+o.count,0),merged=new T.InstancedMesh(first.geometry,first.material,total),local=new T.Matrix4(),transform=new T.Matrix4(),tint=new T.Color();let k=0;
  for(let o of entries){transform.multiplyMatrices(inverse,o.matrixWorld);for(let i=0;i<o.count;i++){o.getMatrixAt(i,local);local.premultiply(transform);merged.setMatrixAt(k,local);if(o.instanceColor){o.getColorAt(i,tint);merged.setColorAt(k,tint)}k++}o.removeFromParent()}
  merged.castShadow=first.castShadow;merged.receiveShadow=first.receiveShadow;merged.computeBoundingSphere();root.add(merged);
 }for(const g of moving)compact(g);
}

// renderer and camera. Orthographic miniature, freely orbitable like a physical model.
export class SoyWorld {
 constructor({canvas,onSelect,onView}){
  this.renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
  this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.25));
  this.renderer.outputColorSpace=T.SRGBColorSpace;this.renderer.toneMapping=T.ACESFilmicToneMapping;this.renderer.toneMappingExposure=1.02;this.renderer.shadowMap.enabled=true;this.renderer.shadowMap.type=T.PCFSoftShadowMap;this.renderer.shadowMap.autoUpdate=false;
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
 draw(){waterMat.uniforms.river.value=this.mode==='trade'?0:1;if(this.world)this.renderer.render(this.world.scene,this.camera);this.dirty=false}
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
