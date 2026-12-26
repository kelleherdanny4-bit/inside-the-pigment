var e=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],t=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],n=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],r=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],i=e=>Math.hypot(...e),a=e=>n(e,1/(i(e)||1)),o=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],s=(e,t,n)=>e+(t-e)*n,c=(e,t,n)=>e.map((e,r)=>s(e,t[r],n)),l=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),u=(e,t,n)=>{let r=l((n-e)/(t-e));return r*r*(3-2*r)},d=(e,t)=>1-Math.exp(-e*t),f={about:`Where the painted street sits in space. uv is measured on the flattened page (0,0 top left). The painter stands at the origin, eye height 1, looking down -z. d is distance from the painter. Every number here was read off the painting.`,aspect:.72,vp:[.475,.425],left:1.02,right:1.05,roofLeft:1.385,roofRight:1.98,cutouts:[{name:`cab`,d:4.95,thick:.5,poly:[[.413,.513],[.432,.503],[.487,.503],[.497,.54],[.509,.585],[.514,.612],[.497,.622],[.463,.634],[.452,.622],[.389,.617],[.391,.585],[.407,.555]]},{name:`parked car`,d:6.05,thick:.5,poly:[[.289,.556],[.308,.54],[.375,.538],[.383,.558],[.374,.586],[.33,.592],[.287,.588]]},{name:`left lamp`,d:3.15,thick:.06,snap:!0,poly:[[0,.248],[.035,.245],[.07,.252],[.09,.268],[.088,.292],[.066,.306],[.03,.308],[0,.302]]},{name:`right lamp`,d:7.2,thick:.05,snap:!0,poly:[[.615,.283],[.64,.276],[.662,.287],[.664,.302],[.648,.314],[.626,.314],[.613,.3]]},{name:`flower lamp`,d:9.2,thick:.05,snap:!0,poly:[[.558,.345],[.585,.334],[.608,.343],[.616,.36],[.606,.378],[.58,.386],[.56,.372]]},{name:`pizza sign`,d:5.15,thick:.07,snap:!0,poly:[[.646,.396],[.67,.392],[.745,.392],[.755,.41],[.744,.438],[.664,.438],[.66,.422],[.648,.416]]},{name:`red sign`,d:4.5,thick:.07,snap:!0,poly:[[.677,.483],[.71,.477],[.79,.478],[.797,.5],[.79,.522],[.715,.518],[.681,.509]]}],lights:[{uv:[.035,.275],d:3.1,r:.075,color:[1,.86,.5],power:.9,hum:98},{uv:[.639,.297],d:7.1,r:.05,color:[1,.8,.42],power:.8,hum:110},{uv:[.585,.358],d:9.1,r:.06,color:[1,.62,.18],power:.8,hum:0},{uv:[.7,.412],d:5.05,r:.06,color:[1,.16,.26],power:.6,hum:147},{uv:[.737,.498],d:4.4,r:.07,color:[1,.14,.18],power:.7,hum:0},{uv:[.424,.59],d:4.85,r:.03,color:[1,.96,.86],power:.8,hum:55},{uv:[.486,.592],d:4.85,r:.03,color:[1,.96,.86],power:.8,hum:0},{uv:[.86,.62],d:2.6,r:.13,color:[1,.84,.45],power:.6,hum:0}],relief:[{what:`left balcony`,h:.75,poly:[[0,.345],[.35,.392],[.355,.425],[0,.437]]},{what:`left awning`,h:.9,poly:[[0,.56],[.19,.528],[.19,.55],[0,.592]]},{what:`left cornice`,h:.6,poly:[[.075,0],[.1,0],[.37,.36],[.35,.36]]},{what:`right pilaster`,h:.7,poly:[[.893,0],[.975,0],[.975,.452],[.893,.455]]},{what:`shop fascia`,h:.85,poly:[[.56,.443],[1,.45],[1,.545],[.68,.51],[.56,.472]]},{what:`right string course`,h:.55,poly:[[.62,.32],[.89,.137],[.89,.155],[.63,.335]]},{what:`corner step`,h:.4,poly:[[.8,.695],[1,.71],[1,.75],[.84,.735]]}]},p=f,m=.9,h=e=>m+Math.abs(-e[2]-m),g=(e,t,n)=>{let r=(e,t)=>(e%=2*t)>t?2*t-e:e;return e<0?r(-e,t):e>1?1-r(e-1,n):e},_=(e,t=h(e))=>[g(f.vp[0]+e[0]/(t*f.aspect),.22,.18),g(f.vp[1]-e[1]/t,.26,.24)],v=[-f.left,f.roofLeft],y=[f.right,f.roofRight],b=Math.hypot(y[0]-v[0],y[1]-v[1]),x=[(y[1]-v[1])/b,-(y[0]-v[0])/b,0],S=[{name:`road`,n:[0,1,0],o:-1},{name:`left`,n:[1,0,0],o:-f.left},{name:`right`,n:[-1,0,0],o:-f.right},{name:`sky`,n:x,o:x[0]*v[0]+x[1]*v[1]}],C=(e,t)=>r(e,t.n)-t.o,w=f.cutouts.map(e=>{let t=e.poly.map(e=>e[0]),n=e.poly.map(e=>e[1]),r=.008;return{...e,box:[Math.max(0,Math.min(...t)-r),Math.min(...n)-r,Math.max(...t)+r,Math.max(...n)+r]}}),T=f.lights.map(e=>({...e,pos:((e,t)=>[(e[0]-f.vp[0])*f.aspect*t,-(e[1]-f.vp[1])*t,-t])(e.uv,e.d)}));function E(i,a){i=e(i,a.n,-C(i,a)),i=[i[0],i[1],l(i[2],-13,-1.35)];for(let o of S)if(o!==a){let s=C(i,o);if(s<.16){let c=t(o.n,n(a.n,r(o.n,a.n)));i=e(i,c,(.16-s)/Math.max(r(c,o.n),.05))}}return i}var D=class{constructor(e,t=360,n=500){let r=document.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`,{willReadFrequently:!0});i.drawImage(e,0,0,t,n),this.w=t,this.h=n,this.d=i.getImageData(0,0,t,n).data}at([e,t]){let n=e=>(e=Math.abs(e)%2)>1?2-e:e,r=n(e)*(this.w-1),i=n(t)*(this.h-1),a=r|0,o=i|0,s=r-a,c=i-o,l=[0,0,0];for(let[e,t,n]of[[a,o,(1-s)*(1-c)],[a+1,o,s*(1-c)],[a,o+1,(1-s)*c],[a+1,o+1,s*c]]){let r=(Math.min(t,this.h-1)*this.w+Math.min(e,this.w-1))*4;for(let e=0;e<3;e++)l[e]+=this.d[r+e]*n/255}return l}},O=.042,k=9.6,ee=class{constructor(e){this.k=e,this.page=1,this.pageT=1,this.s=0,this.sT=0,this.yaw=0,this.yawT=0,this.pitch=0,this.pitchT=0,this.q=0,this.qT=0,this.at=null,this.psi=0,this.psiT=0,this.tilt=0,this.tiltT=0,this.frame={x:0,y:0,w:1,h:1},this.walk=0,this.walkV=0,this.speed=0,this.lift=0,this.time=0,this.sway=1}get inside(){return this.pageT<.5}enter(){this.pageT=0,this.sT<1.2&&(this.sT=1.9)}original(){this.pageT=1,this.walk=0}streetPose(){let e=this.s,t=-e,n=.4*Math.exp(-(((e-4.7)/1.5)**2))+.05*u(.5,2,e),r=-.42*u(.2,3.2,e)+Math.sin(this.time*.5)*.012*this.sway*u(0,1,e),i=this.yaw+Math.sin(this.time*.23)*.018*this.sway,a=this.pitch+u(.3,3,e)*.07,o=[Math.sin(i)*Math.cos(a),Math.sin(a),-Math.cos(i)*Math.cos(a)];return{pos:[n,r,t],fwd:o,up:[0,1,0]}}pose(){let r=this.streetPose();if(this.at&&this.q>1e-4){let{plane:{n:d},f0:f}=this.at,p=e(this.at.point,d,this.lift),m=u(.12,.8,this.q),h=o(d,f),g=e(n(f,Math.cos(this.psi)),h,Math.sin(this.psi)),_=l(.46+this.tilt,.16,1.45),v=t(r.pos,p),y=i(v),b=e(p,a(c(a(v),e(n(d,Math.sin(_)),g,-Math.cos(_)),m)),Math.exp(s(Math.log(y),Math.log(O),this.q))),x=a(t(p,b)),S=u(0,.2,this.q);r={pos:b,fwd:a(c(r.fwd,x,S)),up:a(c(r.up,e(d,g,.02),m))},this.heading=g}if(this.page>0){let e=this.page*this.page*(3-2*this.page);r={pos:n(r.pos,1-e),fwd:a(c(r.fwd,[0,0,-1],e)),up:a(c(r.up,[0,1,0],e))}}let d=a(o(r.fwd,r.up));return{pos:r.pos,fwd:r.fwd,right:d,up:o(d,r.fwd)}}ray(t,n){let r=this.last,i=this.half,o=this.shift;return a(e(e(r.fwd,r.right,t*i[0]+o[0]),r.up,n*i[1]+o[1]))}hit(t=0,n=0){return function(t,n){let i=60,a=S[0];for(let e of S){let o=r(n,e.n);if(o<-1e-4){let n=-C(t,e)/o;n>0&&n<i&&(i=n,a=e)}}return{t:i,plane:a,point:e(t,n,i)}}(this.last.pos,this.ray(t,n))}approach(i,o,s){let c=this.hit(i,o),{n:u}=c.plane,d=this.ray(i,o);if(this.at&&this.q>.05&&c.plane===this.at.plane){this.at.goal=E(c.point,c.plane),this.qT=l(Math.max(this.qT,s));return}if(this.at&&this.q>.05){this.qT=l(s);return}let f=t(d,n(u,r(d,u)));f=e(f,[0,0,-1],.7),f=a(t(f,n(u,r(f,u))));let p=E(c.point,c.plane);this.at={plane:c.plane,point:p,goal:p,f0:f},this.psi=this.psiT=this.tilt=this.tiltT=0,this.qT=l(s),this.lift=this.liftNow()}liftNow(){return function(e,t,n,r){let i=h(e),a=_(e,i);return Math.min(.0062*i,.075)*n.at(a)[0]+(t.name===`sky`?0:.1*r.at(a)[2])}(this.at.point,this.at.plane,this.k.relief,this.k.masks)}zoom(e,t=0,n=0){if(!this.inside){e>0&&this.enter();return}if(this.at&&(this.qT>0||this.q>.02)){this.qT=l(this.qT+e*.32);return}let r=this.hit(t,n);e>0&&(r.t<2.1||Math.abs(this.yaw)>.6)?this.approach(t,n,e*.32):this.sT=l(this.sT+e*1.5*Math.cos(this.yaw),.6,k)}setScale(e){this.inside||this.enter(),!this.at||this.q<.02?this.approach(0,-.05,e):this.qT=l(e)}look(e,t){this.at&&this.qT>.15?(this.psiT+=e*2.4,this.tiltT=l(this.tiltT+t*1.6,-.3,1)):(this.yawT-=e*1.7,this.pitchT=l(this.pitchT+t*1.5,-1.1,1.2))}step(r,a){r=Math.min(r,.05),this.time+=r;let o=(e,t)=>{this[e]+=(this[e+`T`]-this[e])*d(t,r)},u=this.pageT-this.page;if(this.page+=Math.sign(u)*Math.min(Math.abs(u),r/2.6),this.walkV+=(this.walk-this.walkV)*d(5,r),this.at&&this.qT>.12){let a=i(t(this.last.pos,this.at.point)),o=n(this.heading||this.at.f0,this.walkV*r*(.06+a*.55));this.at.goal=E(e(this.at.goal,o),this.at.plane)}else this.sT=l(this.sT+this.walkV*r*.95*Math.cos(this.yaw),this.inside?.6:0,k);if(o(`s`,this.inside&&this.page>.02?1.3:3.2),o(`yaw`,7),o(`pitch`,7),o(`psi`,6),o(`tilt`,6),o(`q`,2.1),this.at){let e=this.at.point;this.at.point=c(e,this.at.goal,d(4,r)),this.speed=s(this.speed,i(t(this.at.point,e))/r,d(8,r)),this.lift+=(this.liftNow()-this.lift)*d(5,r),this.q>.35&&(this.s=this.sT=l(-this.at.point[2]-.9,.6,k)),this.qT<=.001&&this.q<.004&&(this.at=null,this.q=0,this.speed=0)}let f=this.page*this.page*(3-2*this.page),m=p.aspect,h=this.frame,g=.5/Math.min(h.h,h.w*a/m),_=Math.exp(s(Math.log(a<.8?.74:a<1.2?.66:.56),Math.log(g),f));this.half=[_*a,_],this.shift=[((.5-p.vp[0])*m-((h.x+h.w/2)*2-1)*g*a)*f,(p.vp[1]-.5+((h.y+h.h/2)*2-1)*g)*f],this.last=this.pose()}under(){return this.at&&this.q>.1?this.at.point:this.hit(0,0).point}},A=`#version 300 es
// The whole street, one fragment shader.
//
// Four planes (road, two walls, sky) make a canyon. The painting is projected onto
// it from the painter's eye, so uv depends only on where a point sits relative to
// the origin. Seen FROM the origin, every ray lands back on its own spot on the page:
// the picture is exact no matter how rough the geometry is. Step away and it opens up.
//
// Relief is ray-marched, so the same surface is a building at 3 units and a
// landscape of drag marks at 0.03. There is no swap between "scales".
precision highp float;
precision highp sampler2D;

uniform sampler2D tPaint, tPlate, tRelief, tMasks, tDrag;
uniform vec2 uRes, uHalf, uShift;      // half-size of the image plane, lens shift
uniform vec3 uCam, uRight, uUp, uFwd;
uniform float uTime, uReal, uPage, uNear, uMotion, uRain, uFlash;
uniform int uSteps;
uniform vec4 uStage;                   // left, right, roofLeft, roofRight
uniform vec2 uVP; uniform float uAspect;
uniform vec4 uCutBox[7]; uniform vec2 uCut[7];         // uv bounds; distance, thickness
uniform vec4 uLight[8]; uniform vec3 uLightCol[8];     // xyz + flicker
out vec4 frag;

const float D0 = 0.9;                  // behind this the street repeats as its own reflection
const float PXH = 2000.0;              // painting height in texels
const float P1 = 0.17, P2 = 0.031;     // world size of the two drag-mark patches

float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float depthOf(vec3 p){ return D0+abs(-p.z-D0); }
// Past the edge of the page the nearest band of paint folds back and forth, so sky goes
// on being sky and road goes on being road.
float fold(float x, float lo, float hi){
  if(x<0.){ x=mod(-x,2.*lo); return x>lo?2.*lo-x:x; }
  if(x>1.){ x=mod(x-1.,2.*hi); return 1.-(x>hi?2.*hi-x:x); }
  return x;
}
vec2 project(vec3 p, float d){ return vec2(fold(uVP.x+p.x/(d*uAspect),.22,.18), fold(uVP.y-p.y/d,.26,.24)); }

// ---- planes ---------------------------------------------------------------
vec3 skyN; float skyD;
void initSky(){ vec2 a=vec2(-uStage.x,uStage.z), b=vec2(uStage.y,uStage.w), t=normalize(b-a); skyN=vec3(t.y,-t.x,0.); skyD=dot(vec2(skyN.x,skyN.y),a); }
vec3 normalOf(int id){ return id==0?vec3(0,1,0):id==1?vec3(1,0,0):id==2?vec3(-1,0,0):skyN; }
float planes(vec3 p, out int id){
  float m=p.y+1.; id=0;
  float a=p.x+uStage.x; if(a<m){m=a;id=1;}
  a=uStage.y-p.x; if(a<m){m=a;id=2;}
  a=dot(p,skyN)-skyD; if(a<m){m=a;id=3;}
  return m;
}
vec2 planeCoord(vec3 p,int id){ return id==0?vec2(p.x,-p.z):id==3?vec2(p.x,-p.z)*vec2(1.04,1.):vec2(p.y,-p.z); }

// ---- paint ----------------------------------------------------------------
// The way a stroke runs on the page, carried onto the surface it is painted on.
float strokeAngle(vec3 p, float d, int id, vec2 flow){
  float th=.5*atan(flow.y,flow.x);
  vec3 e=vec3(cos(th),-sin(th),0.), n=normalOf(id), P=vec3(p.xy,-d);
  float k=dot(P,n); vec3 T=e*d-P*(d*dot(e,n)/(abs(k)<.02?.02*sign(k+1e-6):k));
  vec2 t=id==1||id==2?vec2(T.y,-T.z):vec2(T.x,-T.z);
  return atan(t.y,t.x);
}
// Drag marks along any angle. Rotating by a varying angle would shear the patch, so
// blend the two nearest of six fixed rotations instead.
struct Bins{ mat2 a,b; float w; };
Bins bins(float ang){
  float k=mod(ang/3.14159265*6.,6.), i=floor(k); Bins B; B.w=smoothstep(.2,.8,k-i);
  float x=i*.5235988, y=mod(i+1.,6.)*.5235988;
  B.a=mat2(cos(x),-sin(x),sin(x),cos(x)); B.b=mat2(cos(y),-sin(y),sin(y),cos(y)); return B;
}
vec3 drag(vec2 q, Bins B, float period, float lod){
  q/=period;
  return mix(textureLod(tDrag,B.a*q,lod).rgb,textureLod(tDrag,B.b*q+.37,lod).rgb,B.w);
}
float ampOf(float d){ return min(.0062*d,.075); }

float heightAt(vec3 p, int id, float pix, bool fine, Bins B){
  float d=depthOf(p); vec2 uv=project(p,d);
  float lod=max(log2(pix*PXH/d),0.);
  float h=ampOf(d)*mix(1.,.72,uNear)*textureLod(tRelief,uv,max(lod,uNear*1.4)).r;
  if(id!=3) h+=.1*textureLod(tMasks,uv,max(lod-1.,0.)).b;
  if(uNear>0.){
    vec2 q=planeCoord(p,id);
    h+=uNear*.0055*drag(q,B,P1,max(log2(pix*1200./P1),0.)).r;
    if(fine) h+=uNear*.0008*drag(q,B,P2,max(log2(pix*1400./P2),0.)).r;
  }
  return h;
}

// ---- light ----------------------------------------------------------------
vec3 relight(vec3 p, vec3 n, vec3 n0, vec3 v, float gloss, out vec3 spec){
  vec3 sum=vec3(0.); spec=vec3(0.);
  for(int i=0;i<8;i++){
    vec3 L=uLight[i].xyz-p; float r2=dot(L,L); L*=inversesqrt(r2);
    float fall=uLight[i].w/(.6+r2);
    sum+=uLightCol[i]*fall*(max(dot(n,L),0.)-max(dot(n0,L),0.)+.10*max(dot(n0,L),0.));
    spec+=uLightCol[i]*fall*pow(max(dot(n,normalize(L+v)),0.),gloss);
  }
  return sum;
}

// Colour of a point on the page, once the paint is allowed to move.
vec3 pigment(vec2 uv, float lod, vec2 flow, float alive, float hole){
  if(alive<.003){
    vec3 c=textureLod(tPaint,uv,lod).rgb;
    return hole>0.?mix(c,textureLod(tPlate,uv,max(lod-1.,0.)).rgb,hole):c;
  }
  // two overlapping drifts along the stroke, each reset while the other is showing
  float th=.5*atan(flow.y,flow.x); vec2 dir=vec2(cos(th)/uAspect,sin(th));
  float t=uTime*.16, a=fract(t), b=fract(t+.5);
  vec2 ua=uv+dir*(a-.5)*alive, ub=uv+dir*(b-.5)*alive;
  vec3 ca=textureLod(tPaint,ua,lod).rgb, cb=textureLod(tPaint,ub,lod).rgb;
  vec3 c=mix(ca,cb,abs(a-.5)*2.);
  return hole>0.?mix(c,textureLod(tPlate,uv,max(lod-1.,0.)).rgb,hole):c;
}

vec3 page(vec2 uv, float px){
  // the sheet itself, lying in the dark: hard edge, soft shadow
  vec2 a=(abs(uv-.5)-.5)*vec2(uAspect,1.);
  float s=max(a.x,a.y);
  float glow=exp(-max(s,0.)*9.);
  vec3 bg=vec3(.043,.037,.05)+vec3(.05,.034,.03)*glow;
  return mix(textureLod(tPaint,uv,max(log2(px*PXH),0.)).rgb,bg,smoothstep(-px,px,s));
}

void main(){
  initSky();
  vec2 s=(gl_FragCoord.xy/uRes*2.-1.)*uHalf+uShift;
  vec3 rd=normalize(uFwd+uRight*s.x+uUp*s.y), ro=uCam;
  float pixAng=2.*uHalf.y/uRes.y;

  if(uReal<.001){                                 // the painting, untouched
    vec3 q=rd/-rd.z; frag=vec4(page(vec2(uVP.x+q.x/uAspect,uVP.y-q.y),pixAng),1.); return;
  }

  // ---- canyon ----
  const float SLAB=.2;
  float t=0., tb=60.;
  {
    vec4 o=vec4(ro.y+1.-SLAB, ro.x+uStage.x-SLAB, uStage.y-ro.x-SLAB, dot(ro,skyN)-skyD-SLAB*.5);
    vec4 v=vec4(rd.y,rd.x,-rd.x,dot(rd,skyN));
    if(min(min(o.x,o.y),min(o.z,o.w))>0.){ float e=60.; for(int i=0;i<4;i++) if(v[i]<0.) e=min(e,-o[i]/v[i]); t=e; }
    o+=vec4(SLAB,SLAB,SLAB,SLAB*.5);
    for(int i=0;i<4;i++) if(v[i]<0.) tb=min(tb,max(-o[i]/v[i],0.));
  }
  int id=0; vec3 p; float dist=1., prev=1., pt=t; Bins B=bins(0.);
  for(int i=0;i<uSteps;i++){
    p=ro+rd*t; float pd=planes(p,id), pix=t*pixAng;
    if(uNear>0.&&pd<.12){ float dd=depthOf(p); vec3 r=textureLod(tRelief,project(p,dd),1.).rgb; B=bins(strokeAngle(p,dd,id,r.gb*2.-1.)); }
    dist=pd-heightAt(p,id,pix,false,B);
    if(dist<.0004+.0006*t||t>=tb) break;
    prev=dist; pt=t; t+=max(dist*.62,.0006+.0008*t);
  }
  if(dist<0.&&prev>0.) t=mix(pt,t,prev/(prev-dist));
  t=min(t,tb); p=ro+rd*t; planes(p,id);

  // ---- things standing in the street ----
  float cut=0., side=0.; vec2 cuv; int cid=-1;
  for(int i=0;i<7;i++){
    float d=uCut[i].x;
    for(int k=0;k<5;k++){
      float back=uCut[i].y*float(k)*.25;
      float tt=(-(d+back)-ro.z)/rd.z; if(tt<=.02||tt>=t) continue;
      vec3 q=ro+rd*tt; vec2 u=project(q,d);
      if(any(lessThan(u,uCutBox[i].xy))||any(greaterThan(u,uCutBox[i].zw))) continue;
      float m=textureLod(tMasks,u,0.).r;
      // it comes apart into flecks as you pass through, rather than popping
      float gone=smoothstep(.75,.12,tt)*uReal;
      float bite=textureLod(tDrag,u*vec2(3.,4.2),2.).r-.5;
      if(m<=.5+bite*.42+.6*gone*step(hash(floor(u*vec2(360.,500.))),gone*1.2)) continue;
      t=tt; cuv=u; cid=i; cut=1.; side=float(k)*.25; break;
    }
  }
  if(cid>=0) p=ro+rd*t;

  float pix=t*pixAng, d=cid>=0?uCut[cid].x:depthOf(p);
  vec2 uv=cid>=0?cuv:project(p,d);
  float lod=max(log2(pix*PXH/d),0.);
  float mag=d/PXH/pix;                             // how many pixels one photo texel covers
  float close=smoothstep(.8,5.,mag);
  vec3 rel=textureLod(tRelief,uv,lod).rgb; vec2 flow=rel.gb*2.-1.;
  vec4 mk=textureLod(tMasks,uv,max(lod-1.,0.));
  float holeSoft=cid<0?smoothstep(.02,.25,textureLod(tMasks,uv,3.5).r)*uReal:0.;

  // ---- surface ----
  vec3 n0=cid>=0?vec3(0,0,1):normalOf(id), n=n0; float cavity=0.; vec3 m1=vec3(.5), m2=vec3(.5);
  if(cid<0){
    float ang=strokeAngle(p,d,id,flow); B=bins(ang);
    vec3 t1=id==1||id==2?vec3(0,1,0):normalize(vec3(-n0.y,n0.x,0.)), t2=vec3(0,0,-1);
    float e=max(pix*1.1,d/PXH*mix(1.2,.35,close));
    e=mix(e,max(pix*2.,.0004),uNear);
    float h0=heightAt(p,id,pix,true,B);
    float hx=heightAt(p+t1*e,id,pix,true,B)-h0, hy=heightAt(p+t2*e,id,pix,true,B)-h0;
    n=normalize(n0-(t1*hx+t2*hy)/e*mix(.75,1.,uNear));
    vec2 q=planeCoord(p,id);
    m1=drag(q,B,P1,max(log2(pix*900./P1),0.)); m2=drag(q,B,P2,max(log2(pix*900./P2),0.));
  } else {
    vec2 e=vec2(1.5/(PXH*uAspect),1.5/PXH);
    float a=textureLod(tRelief,uv+vec2(e.x,0),lod).r-textureLod(tRelief,uv-vec2(e.x,0),lod).r;
    float b=textureLod(tRelief,uv+vec2(0,e.y),lod).r-textureLod(tRelief,uv-vec2(0,e.y),lod).r;
    n=normalize(vec3(-a*1.4,b*1.4,1.));
  }
  cavity=rel.r-textureLod(tRelief,uv,max(lod,0.)+4.).r;

  // Past the photo's resolution, edges between colours are torn along the drag marks
  // instead of going soft: the way wax actually meets wax.
  float th=.5*atan(flow.y,flow.x); vec2 along=vec2(cos(th)/uAspect,sin(th)), across=vec2(-sin(th)/uAspect,cos(th));
  float tear=close*uReal*(cid<0?1.:0.);
  vec2 wuv=uv+tear*(across*((m1.r-.5)*5.+(m2.r-.5)*2.)+along*((m1.g-.5)*9.+(m1.b-.5)*6.))/PXH;
  float fluid=(cid<0?(id==0?.011:id==3?.02:.0015):0.)+mk.g*.004;
  vec3 c=pigment(wuv,lod,flow,fluid*uReal*uMotion*(1.-uNear*.75),holeSoft);
  vec3 c0=c;

  // in the hollows, the layer underneath shows
  vec3 under=textureLod(tPaint,uv+across*.006,5.).rgb*vec3(.42,.36,.46);
  c=mix(c,under,tear*.55*smoothstep(.5,.2,m1.r));
  c*=1.+tear*((m1.r-.5)*.5+(m2.r-.5)*.4+(m2.b-.5)*.3);

  vec3 v=-rd, spec; float wet=(cid<0&&id==0?1.:.25)*(.35+.65*uRain);
  if(id==0&&cid<0&&uRain>0.){                      // rain rings
    vec2 g=p.xz*9.; vec2 ic=floor(g); float r=hash(ic), tt=fract(uTime*.9+r*7.); vec2 f=fract(g)-.5-(vec2(hash(ic+3.),hash(ic+9.))-.5)*.4;
    float dl=length(f), ring=sin((dl-tt*.45)*50.)*exp(-pow((dl-tt*.45)*16.,2.))*(1.-tt)*step(.45,hash(ic+floor(uTime*.9+r*7.)));
    n=normalize(n+vec3(f.x,0,f.y)*ring*2.2*uRain*smoothstep(5.,1.5,t));
  }
  vec3 lit=relight(p,n,n0,v,mix(18.,60.,wet),spec);
  // a low lamp carried with you, raking across the marks once you are down among them
  lit=max(lit,vec3(-.10))*mix(1.,.55,uNear);       // a red lamp can't take red away
  if(cid>=0){ lit*=.12; spec*=.15; }
  vec3 rake=normalize(uRight*.9+uUp*.32-uFwd*.1); float rk=max(dot(n,rake),0.)-max(dot(n0,rake),0.);
  vec3 o=c*(1.+lit*2.1+rk*mix(.35,1.6,uNear)*(1.-.35*dot(c,vec3(.3,.5,.2)))*vec3(1.05,1.,.92))+max(rk,0.)*uNear*vec3(.075,.066,.07)+c*cavity*(cid>=0?.1:mix(.25,.6,uNear));
  o+=spec*wet*mix(.22,.10,uNear)*(.35+rel.r);
  o+=pow(max(dot(n,normalize(rake+v)),0.),42.)*uNear*.16*(.4+c);
  if(cid<0&&id==0){                                // the wet road gives the buildings back
    vec3 r=reflect(rd,normalize(mix(n0,n,.35))); r.y=abs(r.y)+.001; float te=60.;
    if(r.x<0.) te=min(te,(-uStage.x-p.x)/r.x); if(r.x>0.) te=min(te,(uStage.y-p.x)/r.x);
    float ds=dot(r,skyN); if(ds<0.) te=min(te,(skyD-dot(p,skyN))/ds);
    vec3 h=p+r*te; vec3 rc=textureLod(tPaint,project(h,depthOf(h)),3.2).rgb;
    float fr=.05+.8*pow(1.-max(dot(v,n0),0.),4.);
    o+=rc*rc*fr*(.35+.5*uRain)*(1.-uNear)*smoothstep(0.,1.2,t);
  }
  o*=1.-side*.62*cut;
  float pulse=0.; for(int i=0;i<8;i++){ float r=length(uLight[i].xyz-p); pulse+=(uLight[i].w-.75)*exp(-r*r*14.); }
  o+=c0*mk.g*(.16+pulse*1.3);

  // air: light spilling round the lamps, broken up like dust on tooth
  vec3 air=vec3(0.);
  for(int i=0;i<8;i++){
    vec3 L=uLight[i].xyz-ro; float a=clamp(dot(L,rd),0.,t); vec3 q=L-rd*a; float b2=dot(q,q);
    air+=uLightCol[i]*uLight[i].w*(.0032/(b2+.012)+.05*exp(-b2*5.))*smoothstep(.0,1.6,a)*(i==5||i==6?.45:1.);
  }
  float tooth=textureLod(tDrag,gl_FragCoord.xy/uRes.y*vec2(1.7,1.7)+uTime*.004,1.).g;
  o+=air*(.55+.9*tooth)*(1.-uNear*.92)*(.8+.5*uRain);

  // far down the street there is no more picture, only dark paint
  float deep=smoothstep(9.,30.,t); o*=1.-.5*deep;

  o=mix(c0,o,uReal);
  vec3 hi=max(o-.78,0.); o=min(o,.78)+.22*(1.-exp(-hi/.3));      // roll off, so lamps stay paint
  o=mix(o,o*o*(3.-2.*o),.18*uReal);
  // the edge of the page: at 1 the world stops there, at 0 it runs on
  if(uPage>0.){
    vec3 q=rd/min(rd.z,-.001)*-1.; vec2 pu=vec2(uVP.x+q.x/uAspect,uVP.y-q.y);
    vec2 a=(abs(pu-.5)-.5)*vec2(uAspect,1.); float sd=max(a.x,a.y);
    float rag=textureLod(tDrag,pu*vec2(1.4,2.),1.).r*.22+textureLod(tDrag,pu*5.,1.).g*.06;
    float grow=(1.-uPage)*1.5;
    o=mix(o,page(pu,pixAng),smoothstep(-.004,.006,sd-grow*(.75+rag)+.0*rag)*step(.0,sd)*smoothstep(0.,.05,uPage));
  }
  vec2 vg=gl_FragCoord.xy/uRes-.5; o*=1.-dot(vg,vg)*.55*uReal;
  o+=(hash(gl_FragCoord.xy+fract(uTime))-.5)/200.;
  frag=vec4(max(o,0.),1.);
}
`,j=`#version 300 es
precision highp float;
layout(location=0) in vec2 corner; layout(location=1) in vec4 seed;
uniform vec3 uCam,uRight,uUp,uFwd; uniform vec2 uHalf,uShift; uniform float uTime,uDown,uAmount,uAspect; uniform vec2 uVP;
uniform sampler2D tPaint; out vec4 col; out vec2 q;
void main(){
  vec3 box=vec3(2.,2.35,5.);
  float sp=mix(2.6,3.8,seed.w);
  vec3 p=seed.xyz*box; p.y-=uTime*sp; p.x+=uTime*.12;
  vec3 o=vec3(-1.,-1.,uCam.z-4.2); p=o+mod(p-o,box);
  vec3 r=p-uCam; float z=dot(r,uFwd);
  float d=.9+abs(-p.z-.9)+1.4; vec2 uv=vec2(uVP.x+p.x/(d*uAspect),uVP.y-p.y/d);
  vec3 c=textureLod(tPaint,uv,5.).rgb;
  vec3 tail=vec3(-.012,.10+.09*seed.w,0.);
  vec3 a=p+tail*corner.y; r=a-uCam; z=dot(r,uFwd);
  vec2 s=(vec2(dot(r,uRight),dot(r,uUp))/max(z,.01)-uShift)/uHalf;
  s.x+=corner.x*.0011/uHalf.x*(1.+.9/max(z,.3));
  float seen=step(seed.w*.98+.01,uAmount)*smoothstep(.12,.5,z)*smoothstep(4.4,2.4,z);
  gl_Position=vec4(s,0.,1.)*(seen>0.?1.:0.)+(seen>0.?vec4(0):vec4(9,9,9,1));
  q=corner; col=vec4(c*1.25+.10,seen*.42);
}`,M=`#version 300 es
precision mediump float; in vec4 col; in vec2 q; out vec4 o;
void main(){ float a=(1.-abs(q.x))*smoothstep(0.,.25,q.y)*smoothstep(1.,.5,q.y); o=vec4(col.rgb*col.a*a,0.); }`,N=`#version 300 es
void main(){ gl_Position=vec4(vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.),0.,1.); }`;function P(e,t,n){let r=e.createProgram();for(let[i,a]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(i);e.shaderSource(t,a),e.compileShader(t),e.attachShader(r,t),r[i]=t}if(e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(`shader: `+(e.getShaderInfoLog(r[e.FRAGMENT_SHADER])||e.getShaderInfoLog(r[e.VERTEX_SHADER])||e.getProgramInfoLog(r)));let i={},a=e.getProgramParameter(r,e.ACTIVE_UNIFORMS);for(let t=0;t<a;t++){let n=e.getActiveUniform(r,t);i[n.name.replace(`[0]`,``)]=e.getUniformLocation(r,n.name)}return{p:r,u:i}}var te=class{constructor(e,t,{coarse:n}){this.canvas=e,this.images=t,this.coarse=n,this.maxScale=Math.min(devicePixelRatio||1,n?2:1.5),this.scale=n?1.1:1,this.ms=16,this.calm=0,this.init(),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.lost=!0}),e.addEventListener(`webglcontextrestored`,()=>{this.init(),this.lost=!1})}init(){let e=this.gl=this.canvas.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,powerPreference:`high-performance`});if(!e)throw Error(`no webgl2`);this.world=P(e,N,A),this.drops=P(e,j,M),this.empty=e.createVertexArray();let t=(t,n,r)=>{e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,e.createTexture()),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.NONE),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,r)},{painting:n,plate:r,relief:i,masks:a,drag:o}=this.images;[n,r,i,a].forEach((n,r)=>t(n,r,e.MIRRORED_REPEAT)),t(o,4,e.REPEAT),this.n=this.coarse?240:420,this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let s=(t,n,r,i)=>{e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t),e.STATIC_DRAW),e.enableVertexAttribArray(n),e.vertexAttribPointer(n,r,e.FLOAT,!1,0,0),e.vertexAttribDivisor(n,i)};s([-1,0,1,0,-1,1,1,1],0,2,0),s(Array.from({length:this.n*4},Math.random),1,4,1);for(let{p:t,u:n}of[this.world,this.drops])e.useProgram(t),e.uniform1i(n.tPaint,0),e.uniform2f(n.uVP,...p.vp),e.uniform1f(n.uAspect,p.aspect);let c=this.world.u;e.useProgram(this.world.p),e.uniform1i(c.tPlate,1),e.uniform1i(c.tRelief,2),e.uniform1i(c.tMasks,3),e.uniform1i(c.tDrag,4),e.uniform4f(c.uStage,p.left,p.right,p.roofLeft,p.roofRight),e.uniform4fv(c.uCutBox,w.flatMap(e=>e.box)),e.uniform2fv(c.uCut,w.flatMap(e=>[e.d,e.thick])),e.uniform3fv(c.uLightCol,T.flatMap(e=>e.color.map(e=>e*e))),e.uniform1i(c.uSteps,this.coarse?34:48)}size(e,t,n){let r=n?Math.min(devicePixelRatio||1,3):this.scale,i=Math.max(2,Math.round(e*r)),a=Math.max(2,Math.round(t*r));(this.canvas.width!==i||this.canvas.height!==a)&&(this.canvas.width=i,this.canvas.height=a)}pace(e,t){this.fixed||t||e>.25||(this.ms+=(e*1e3-this.ms)*.06,this.calm-=e,this.calm>0||(this.ms>24&&this.scale>.6?(this.scale=Math.max(.6,this.scale*(this.ms>40?.72:.86)),this.calm=1.2,this.ms=18,this.ceiling=this.scale*1.05):this.ms<17.6&&this.scale<Math.min(this.maxScale,this.ceiling||9)&&(this.scale=Math.min(this.maxScale,this.scale*1.1),this.calm=2)))}draw(e,t){if(this.lost)return;let n=this.gl,{width:r,height:i}=this.canvas,a=e.last;n.viewport(0,0,r,i),n.disable(n.BLEND);let o=r=>{n.uniform3fv(r.uCam,a.pos),n.uniform3fv(r.uRight,a.right),n.uniform3fv(r.uUp,a.up),n.uniform3fv(r.uFwd,a.fwd),n.uniform2fv(r.uHalf,e.half),n.uniform2fv(r.uShift,e.shift),n.uniform1f(r.uTime,t.time)};n.useProgram(this.world.p),n.bindVertexArray(this.empty);let s=this.world.u;o(s),n.uniform2f(s.uRes,r,i),n.uniform1f(s.uReal,t.real),n.uniform1f(s.uPage,t.page),n.uniform1f(s.uNear,t.near),n.uniform1f(s.uMotion,t.motion),n.uniform1f(s.uRain,t.rain),n.uniform4fv(s.uLight,T.flatMap((e,n)=>[...e.pos,t.lamps[n]])),n.drawArrays(n.TRIANGLES,0,3);let c=t.rain*t.real*(1-t.near);c>.01&&(n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE),n.useProgram(this.drops.p),n.bindVertexArray(this.vao),o(this.drops.u),n.uniform1f(this.drops.u.uAmount,c),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,this.n))}},F=[0,3,5,7,10,12,15],ne=class{constructor(){this.on=!1}start(){this.ctx||this.build(),this.on=!0,this.ctx.resume?.(),this.master.gain.setTargetAtTime(.9,this.ctx.currentTime,.6)}stop(){this.on=!1,this.ctx&&this.master.gain.setTargetAtTime(0,this.ctx.currentTime,.15)}wake(){this.on&&this.ctx.state!==`running`&&this.ctx.resume?.()}build(){let e=this.ctx=new(window.AudioContext||window.webkitAudioContext),t=(t,n)=>{let r=e.createGain();return r.gain.value=t,r.connect(n),r},n=(t,n,r,i)=>{let a=e.createBiquadFilter();return a.type=t,a.frequency.value=n,a.Q.value=r,a.connect(i),a},r=e.createDynamicsCompressor();r.connect(e.destination),this.master=t(0,r),this.street=n(`lowpass`,9e3,.3,this.master);let i=t=>{let n=e.createBuffer(2,e.sampleRate*5,e.sampleRate);for(let e=0;e<2;e++){let r=n.getChannelData(e),i=0;for(let e=0;e<r.length;e++){let n=Math.random()*2-1;t?(i=(i+n*.02)/1.025,r[e]=i*3):r[e]=n}}let r=e.createBufferSource();return r.buffer=n,r.loop=!0,r.start(),r},a=i(!0),o=i(!1);this.rainLow=t(.26,this.street),a.connect(n(`lowpass`,650,.4,this.rainLow)),this.rainHi=t(.02,this.street),o.connect(n(`bandpass`,5200,.4,this.rainHi)),this.hums=T.filter(e=>e.hum).map(r=>{let i=e.createPanner();i.panningModel=`HRTF`,i.distanceModel=`inverse`,i.refDistance=.45,i.rolloffFactor=1.7,i.connect(this.street);let[a,o,s]=r.pos;i.positionX?(i.positionX.value=a,i.positionY.value=o,i.positionZ.value=s):i.setPosition(a,o,s);let c=t(.05,i),l=n(`lowpass`,900,2,c);for(let[n,i]of[[1,.5],[2.01,.35],[3,.12]]){let a=e.createOscillator();a.type=`sawtooth`,a.frequency.value=r.hum*n,a.connect(t(i,l)),a.start()}return{g:c,light:r}}),this.scrape=t(0,this.master),this.scrapeF=n(`bandpass`,1200,1.1,this.scrape),o.connect(this.scrapeF),this.grit=t(0,this.master),a.connect(n(`highpass`,180,.5,this.grit)),this.pad=n(`lowpass`,1400,.4,t(.5,this.master)),this.voices=[0,1,2].map(n=>{let r=t(0,this.pad),i=e.createOscillator(),a=e.createOscillator();return i.type=`triangle`,a.type=`sine`,a.detune.value=7+n*3,i.connect(r),a.connect(r),i.start(),a.start(),{g:r,o:i,o2:a}})}update({pose:e,near:t,rain:n,color:r,relief:i,speed:a,lamps:o}){if(!this.on)return;let s=this.ctx,c=s.currentTime,d=s.listener,f=(e,t,n=.12)=>e.setTargetAtTime(t,c,n),[p,m,h]=[e.fwd,e.up,e.pos];d.positionX?(f(d.positionX,h[0],.03),f(d.positionY,h[1],.03),f(d.positionZ,h[2],.03),f(d.forwardX,p[0],.03),f(d.forwardY,p[1],.03),f(d.forwardZ,p[2],.03),f(d.upX,m[0],.03),f(d.upY,m[1],.03),f(d.upZ,m[2],.03)):(d.setPosition(...h),d.setOrientation(...p,...m)),f(this.street.frequency,9e3*.035**t,.3),f(this.rainLow.gain,.26*(.25+.75*n)),f(this.rainHi.gain,.022*n);for(let e of this.hums)f(e.g.gain,.06*o[T.indexOf(e.light)],.03);let g=l(a*9);f(this.scrape.gain,.1*g*t*(.35+i),.05),f(this.scrapeF.frequency,380+2600*i*i,.04),f(this.grit.gain,.35*g*t,.08);let[_,v,y]=r,b=Math.max(_,v,y),x=b-Math.min(_,v,y),S=x<.03?.7:(b===_?(v-y)/x+6:b===v?(y-_)/x+2:(_-v)/x+4)%6/6,C=Math.round(S*6)%7,w=u(.1,.8,b);this.voices.forEach((e,n)=>{let r=110*2**((F[(C+n*2)%7]+(n===2?12:0))/12);f(e.o.frequency,r,.5),f(e.o2.frequency,r*1.002,.5),f(e.g.gain,t*(.05+.05*x)*(n?.7:1),.5)}),f(this.pad.frequency,260+2200*w,.4)}},I=e=>document.getElementById(e),L=document.documentElement,R=I(`c`),z=matchMedia(`(pointer:coarse)`).matches,B=matchMedia(`(prefers-reduced-motion:reduce)`);(async function(){let e=Object.fromEntries(await Promise.all(Object.entries({painting:`painting.jpg`,plate:`plate.jpg`,relief:`relief.webp`,masks:`masks.png`,drag:`drag.png`}).map(async([e,t])=>[e,await(e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(`could not load `+e)),r.src=e}))(`./art/`+t)]))),t=new D(e.painting),n={relief:new D(e.relief),masks:new D(e.masks)},r=new te(R,e,{coarse:z}),i=new ee(n),a=new ne;B.matches&&(i.sway=0);let o=1,s=1,f=0,p=!1,m=[.8,.2,.2],g=1,v=1,y=performance.now(),b=0,x=new Set,S=I(`hint`),C=``,w=e=>x.add(e),E=[[`look`,()=>i.page<.05,z?`Drag to look around`:`Drag to look, scroll to move`],[`walk`,()=>x.has(`look`)&&!i.at,`Hold Walk to go down the street`],[`close`,()=>x.has(`walk`)&&!i.at,z?`Tap anything to get closer`:`Click anything to get closer`],[`deep`,()=>i.at&&i.qT>.1&&i.qT<.9&&i.q>.3,z?`Pinch or tap again to go into the paint`:`Scroll or click again to go into the paint`],[`fly`,()=>i.at&&i.q>.8,`Hold Walk to cross the brushstrokes`]];function O(){g=R.clientWidth||innerWidth,v=R.clientHeight||innerHeight,i.frame=function(e){let t=e.getBoundingClientRect(),n=Math.min(g,v)*.045,r=t.left>g*.4,i=n+(parseFloat(getComputedStyle(L).getPropertyValue(`--top`))||0),a=(r?t.left:g)-n*2,o=(r?v-n:t.top-n*.8)-i;return{x:n/g,y:i/v,w:a/g,h:o/v}}(p&&i.page<.5?I(`nav`):I(p?`nav`:`intro`))}addEventListener(`resize`,O),visualViewport?.addEventListener(`resize`,O),O();function k(e){if(requestAnimationFrame(k),document.hidden){y=e;return}let t=(e-y)/1e3;y=e,A(t)}function A(e){let l=Math.min(e,.05);b+=l,i.step(e,g/v);let y=i.page>.999;f=u(.5,.92,i.q)*(1-i.page),o+=(s-o)*d(1.6,l);let w=1-u(.45,1,i.page),D=T.map((e,t)=>{let n=Math.sin(b*(.7+t*.13)+t*2.1)*.07,r=e.hum&&!B.matches&&Math.sin(b*37+t)>.93&&Math.sin(b*1.3+t*4)>.6?-.35:0;return e.power*(1+n+r)});r.pace(e,y),r.size(g,v,y),r.draw(i,{time:b%3600,real:w,page:u(0,1,i.page),near:f,rain:o,lamps:D,motion:+!B.matches});let O=i.under(),k=_(O,h(O));m=c(m,t.at(k),d(5,l)),a.update({pose:i.last,near:f,rain:o,color:m,lamps:D,relief:n.relief.at(k)[0],speed:i.speed/(i.at?Math.max(.05,1-i.q)*1.2:1)}),p&&function(){let e=j.clientHeight-12;M.style.transform=`translateY(${i.q*e}px)`,M.style.background=`rgb(${m.map(e=>Math.round(e*255)).join()})`;let t=Math.round(i.q*3);N.forEach((e,n)=>e.classList.toggle(`here`,n===t)),j.setAttribute(`aria-valuenow`,Math.round(i.q*100)),j.setAttribute(`aria-valuetext`,N[t].textContent),L.classList.toggle(`flat`,!i.inside),function(){let e=i.inside&&E.find(([e,t])=>!x.has(e)&&t()),t=e?e[2]:``;t!==C&&(C=t,t&&(S.textContent=t),S.classList.toggle(`show`,!!t))}()}()}let j=I(`scale`),M=I(`knob`),N=[...j.querySelectorAll(`span`)];function P(e){e?a.start():a.stop(),I(`sound`).setAttribute(`aria-pressed`,e)}function F(e){p=!0;try{P(e)}catch{P(!1)}I(`hud`).hidden=!1,requestAnimationFrame(()=>L.classList.add(`in`)),i.enter(),V(),setTimeout(O,2700)}function V(){p&&i.page<.4&&O(),I(`original`).textContent=i.inside?`Original`:`Go back in`}function H(){i.inside?i.original():i.enter(),V()}I(`enter`).onclick=()=>F(!0),I(`quiet`).onclick=()=>F(!1),I(`original`).onclick=H,I(`sound`).onclick=()=>P(!a.on),I(`rain`).onclick=()=>{s=+!s,I(`rain`).setAttribute(`aria-pressed`,!!s)};let U=I(`walk`),W=0,G=e=>{i.inside&&(i.walk=e,U.classList.toggle(`on`,!!e),e&&w(i.at?`fly`:`walk`))};U.addEventListener(`pointerdown`,e=>{e.preventDefault(),W=performance.now();try{U.setPointerCapture(e.pointerId)}catch{}G(1)});let K=()=>{let e=performance.now()-W;setTimeout(()=>G(0),Math.max(0,420-e))};U.addEventListener(`pointerup`,K),U.addEventListener(`pointercancel`,K),U.addEventListener(`contextmenu`,e=>e.preventDefault()),U.addEventListener(`click`,e=>{e.detail===0&&(W=performance.now(),G(1),K())});let q=e=>{let t=j.getBoundingClientRect();i.setScale(l((e.clientY-t.top-6)/(t.height-12))),w(`close`)};j.addEventListener(`pointerdown`,e=>{try{j.setPointerCapture(e.pointerId)}catch{}j.held=!0,q(e)}),j.addEventListener(`pointermove`,e=>j.held&&q(e));for(let e of[`pointerup`,`pointercancel`])j.addEventListener(e,()=>{j.held=!1});let J=new Map,Y=0,X=0,Z=0,Q=!1,$=(e,t)=>[e/g*2-1,1-t/v*2];R.addEventListener(`pointerdown`,e=>{try{R.setPointerCapture(e.pointerId)}catch{}J.size||(X=0,Q=!1,Z=performance.now()),J.set(e.pointerId,[e.clientX,e.clientY]),Y=0}),R.addEventListener(`pointermove`,e=>{let t=J.get(e.pointerId);if(!t)return;let n=[e.clientX,e.clientY];if(J.set(e.pointerId,n),J.size===2){let[e,t]=[...J.values()],n=Math.hypot(e[0]-t[0],e[1]-t[1]);Q=!0,Y&&p&&(i.zoom(Math.log(n/Y)*1.5,...$((e[0]+t[0])/2,(e[1]+t[1])/2)),w(i.qT>.7?`deep`:`close`)),Y=n}else if(!Q){let e=n[0]-t[0],r=n[1]-t[1];X+=Math.abs(e)+Math.abs(r),i.inside&&X>6&&(i.look(e/v,r/v),X>60&&w(`look`))}});let re=e=>{if(!J.delete(e.pointerId)||(Y=0,e.type!==`pointerup`||J.size||Q||X>10||performance.now()-Z>500)||!p)return;if(!i.inside){H();return}let t=i.at&&i.q>.05?i.qT<.62?.78:1:.5;i.approach(...$(e.clientX,e.clientY),t),w(`look`),w(`walk`),w(t>.5?`deep`:`close`)};R.addEventListener(`pointerup`,re),R.addEventListener(`pointercancel`,re),R.addEventListener(`wheel`,e=>{e.preventDefault(),p&&(i.zoom(l(-e.deltaY*(e.ctrlKey?.012:.0022),-.5,.5),...$(e.clientX,e.clientY)),V(),w(`walk`))},{passive:!1});for(let e of[`gesturestart`,`gesturechange`,`dblclick`])document.addEventListener(e,e=>e.preventDefault(),{passive:!1});document.addEventListener(`visibilitychange`,()=>{y=performance.now(),document.hidden?(G(0),a.ctx?.suspend()):a.wake()}),document.addEventListener(`pointerup`,()=>a.wake()),addEventListener(`keydown`,e=>{if(!p||e.metaKey||e.ctrlKey)return;let t=e.key.toLowerCase();if(t===`w`||t===`arrowup`)G(1);else if(t===`s`||t===`arrowdown`)G(-1);else if(t===`a`||t===`arrowleft`)i.look(.05,0);else if(t===`d`||t===`arrowright`)i.look(-.05,0);else if(t===`=`||t===`+`||t===`e`)i.setScale(l(i.qT+.12));else if(t===`-`||t===`q`)i.setScale(l(i.qT-.12));else if(t===`o`)H();else if(t===`escape`)i.qT=0;else return;e.preventDefault()}),addEventListener(`keyup`,e=>{[`w`,`s`,`arrowup`,`arrowdown`].includes(e.key.toLowerCase())&&G(0)}),i.step(0,g/v),A(0),L.classList.add(`live`),I(`enter`).disabled=I(`quiet`).disabled=!1,requestAnimationFrame(k),window.pigment={cam:i,gfx:r,sound:a,tick:A,get near(){return f}}})().catch(e=>{console.error(e),I(`lead`).textContent=/webgl|shader/i.test(e.message)?`This browser can't draw the street, so here is the painting it's made from. Try a current Safari or Chrome.`:`The street didn't load. Check your connection and refresh.`,I(`enter`).hidden=I(`quiet`).hidden=!0});