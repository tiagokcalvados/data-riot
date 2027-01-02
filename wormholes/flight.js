(()=>{var hp=Object.defineProperty;var zn=(i,e)=>()=>(i&&(e=i(i=0)),e);var Al=(i,e)=>{for(var t in e)hp(i,t,{get:e[t],enumerable:!0})};function fp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function dp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function of(){let i=Ws("canvas");return i.style.display="block",i}function Er(...i){let e="THREE."+i.shift();Xs?Xs("log",e,...i):console.log(e,...i)}function lf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ee(...i){i=lf(i);let e="THREE."+i.shift();if(Xs)Xs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Be(...i){i=lf(i);let e="THREE."+i.shift();if(Xs)Xs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Cr(...i){let e=i.join(" ");e in Xu||(Xu[e]=!0,Ee(...i))}function cf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ln(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function Lc(i,e){return(i%e+e)%e}function pp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function mp(i,e,t){return i!==e?(t-i)/(e-i):0}function Tr(i,e,t){return(1-t)*i+t*e}function gp(i,e,t,n){return Tr(i,e,1-Math.exp(-t*n))}function xp(i,e=1){return e-Math.abs(Lc(i,e*2)-e)}function vp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function _p(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function yp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function bp(i,e){return i+Math.random()*(e-i)}function Mp(i){return i*(.5-Math.random())}function Sp(i){i!==void 0&&(qu=i);let e=qu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wp(i){return i*wr}function Tp(i){return i*ns}function Ap(i){return(i&i-1)===0&&i!==0}function Ep(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),f=r((e-n)/2),h=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*u,o*c);break;default:Ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function In(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Ip(){let i={enabled:!0,workingColorSpace:Xt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?Ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Cr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Cr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xt]:{primaries:e,whitePoint:n,transfer:Ar,toXYZ:Zu,fromXYZ:$u,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Zu,fromXYZ:$u,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),i}function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Rl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ee("Texture: Unable to serialize Texture."),{})}function Ll(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function zl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zi.fromArray(i,r);let o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=e.dot(Zi),c=t.dot(Zi),u=n.dot(Zi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function Wp(i,e,t,n,s,r,a,o){let l;if(e.side===Lt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Dn,o),l===null)return null;Ta.copy(o),Ta.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ta);return c<t.near||c>t.far?null:{distance:c,point:Ta.clone(),object:i}}function Aa(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ba),i.getVertexPosition(l,Ma),i.getVertexPosition(c,Sa);let u=Wp(i,e,t,n,ba,Ma,Sa,ah);if(u){let f=new P;Ii.getBarycoord(ah,ba,Ma,Sa,f),s&&(u.uv=Ii.getInterpolatedAttribute(s,o,l,c,f,new ze)),r&&(u.uv1=Ii.getInterpolatedAttribute(r,o,l,c,f,new ze)),a&&(u.normal=Ii.getInterpolatedAttribute(a,o,l,c,f,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new P,materialIndex:0};Ii.getNormal(ba,Ma,Sa,h.normal),u.face=h,u.barycoord=f}return u}function Pa(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ja.fromBufferAttribute(o,s),ja.fromBufferAttribute(o,r),t.distanceSqToSegment(Ja,ja,Kl,gh)>n)return;Kl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Kl);if(!(c<e.near||c>e.far))return{distance:c,point:gh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function yh(i,e,t,n,s,r,a){let o=rc.distanceSqToPoint(i);if(o<t){let l=new P;rc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Jt(i){let e={};for(let t=0;t<i.length;t++){let n=ds(i[t]);for(let s in n)e[s]=n[s]}return e}function Jp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Dc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}function Na(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function em(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function bh(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function df(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}function tm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $n;case"vector":case"vector2":case"vector3":case"vector4":return Jn;case"color":return Vr;case"quaternion":return Kn;case"bool":case"boolean":return xi;case"string":return vi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function nm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=tm(i.type);if(i.times===void 0){let t=[],n=[];df(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}function Mh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function Fc(i,e,t,n){let s=hm(n);switch(t){case Ec:return i*e;case _o:return i*e/s.components*s.byteLength;case yo:return i*e/s.components*s.byteLength;case fs:return i*e*2/s.components*s.byteLength;case bo:return i*e*2/s.components*s.byteLength;case Cc:return i*e*3/s.components*s.byteLength;case mn:return i*e*4/s.components*s.byteLength;case Mo:return i*e*4/s.components*s.byteLength;case Jr:case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qr:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wo:case Ao:return Math.max(i,16)*Math.max(e,8)/4;case So:case To:return Math.max(i,8)*Math.max(e,8)/2;case Eo:case Co:case Io:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ro:case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case qo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zo:case $o:case Ko:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jo:case jo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qo:case el:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hm(i){switch(i){case Kt:case Sc:return{byteLength:1,components:1};case nr:case wc:case bn:return{byteLength:2,components:1};case xo:case vo:return{byteLength:2,components:4};case Bn:case go:case pn:return{byteLength:4,components:1};case Tc:case Ac:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var Eh,hc,Ch,$r,Rh,er,Dn,Lt,dt,ei,ji,rn,fc,dc,Ih,Pi,Ph,Lh,Dh,Nh,Uh,Fh,Oh,Bh,Ba,ka,kh,zh,Vh,Gh,Hh,Wh,Xh,qh,Yh,za,Va,Ga,Qi,Ha,Wa,Xa,qa,pc,Zh,$h,Fn,mc,gc,xc,vc,_c,yc,bc,Ql,Kh,Mc,Oi,us,fo,po,Kr,Li,_n,Gs,It,mo,hs,Pt,tr,On,Kt,Sc,wc,nr,go,Bn,pn,bn,xo,vo,ir,Tc,Ac,Ec,Cc,mn,Wn,Bi,_o,yo,fs,bo,Mo,Jr,jr,Qr,ea,So,wo,To,Ao,Eo,Co,Ro,Io,Po,Lo,Do,No,Uo,Fo,Oo,Bo,ko,zo,Vo,Go,Ho,Wo,Xo,qo,Yo,Zo,$o,Ko,Jo,jo,Qo,el,es,ts,Oa,ec,tc,nc,ic,Jh,Rc,ta,sr,jh,Ic,Qh,yi,ft,Xt,Ar,pt,Ji,sc,ef,tf,nf,tl,sf,rf,nl,af,Ya,Pc,Pn,Hs,Xu,Xs,uf,pi,Yt,qu,wr,ns,Ft,ze,xt,P,El,Yu,We,Cl,Zu,$u,je,Es,Za,Pp,qs,Lp,Il,Ot,Ce,$a,$t,Rr,Ka,De,Cs,En,Dp,Np,wi,ha,hn,Ku,Ju,Nn,Ir,Up,ju,Rs,oi,fa,xr,Fp,Op,Qu,eh,th,nh,Bp,Is,Pl,tt,Tt,kp,Ys,hf,Ti,da,Q,Zt,mi,Cn,li,Dl,ci,Ps,Ls,ih,Nl,Ul,Fl,Ol,Bl,kl,Ii,dn,ui,Rn,pa,Ds,Ns,Us,Ai,Ei,Yi,vr,ma,ga,Zi,Nt,xa,zp,et,Pr,Lr,Ke,Vp,_r,Vl,en,Gp,vn,Gl,Fs,fn,yr,Gt,nt,Zs,jt,$s,Hp,tn,hi,Hl,va,Ci,Wl,_a,Xl,is,vt,sh,$i,ya,rh,ba,Ma,Sa,ql,wa,ah,Ta,Xe,oh,lh,ch,Xp,uh,Ea,Yl,hh,Zl,Dr,Ks,Js,fh,qp,Nr,Di,Os,dh,Ca,ph,Yp,br,Mr,Ht,$l,Zp,$p,Gn,Ki,Kp,Ra,js,Xn,Ja,ja,mh,Sr,Ia,Kl,gh,qn,xh,vh,ss,rs,Ni,_h,rc,La,Da,yn,Ur,Fr,Ui,Qa,Or,Fi,as,Br,kr,os,zr,Bt,Un,gi,ff,jp,Qp,qe,eo,Yn,nn,to,no,Zn,io,so,ro,ao,sn,xi,Vr,$n,oo,Kn,vi,Jn,Gr,Hn,lo,pf,jn,fi,ac,Qs,Bs,co,Qt,ls,Hr,Jl,Sh,wh,Wr,Ua,Fa,Vn,Xr,Ri,Th,Ah,Ut,oc,qr,lc,Yr,Qn,cc,cs,_i,jl,Zr,ks,zs,uo,ho,Nc,im,Uc,sm,rm,am,om,lm,cm,um,uc,St,sy,Oc=zn(()=>{Eh=0,hc=1,Ch=2,$r=1,Rh=2,er=3,Dn=0,Lt=1,dt=2,ei=0,ji=1,rn=2,fc=3,dc=4,Ih=5,Pi=100,Ph=101,Lh=102,Dh=103,Nh=104,Uh=200,Fh=201,Oh=202,Bh=203,Ba=204,ka=205,kh=206,zh=207,Vh=208,Gh=209,Hh=210,Wh=211,Xh=212,qh=213,Yh=214,za=0,Va=1,Ga=2,Qi=3,Ha=4,Wa=5,Xa=6,qa=7,pc=0,Zh=1,$h=2,Fn=0,mc=1,gc=2,xc=3,vc=4,_c=5,yc=6,bc=7,Ql="attached",Kh="detached",Mc=300,Oi=301,us=302,fo=303,po=304,Kr=306,Li=1e3,_n=1001,Gs=1002,It=1003,mo=1004,hs=1005,Pt=1006,tr=1007,On=1008,Kt=1009,Sc=1010,wc=1011,nr=1012,go=1013,Bn=1014,pn=1015,bn=1016,xo=1017,vo=1018,ir=1020,Tc=35902,Ac=35899,Ec=1021,Cc=1022,mn=1023,Wn=1026,Bi=1027,_o=1028,yo=1029,fs=1030,bo=1031,Mo=1033,Jr=33776,jr=33777,Qr=33778,ea=33779,So=35840,wo=35841,To=35842,Ao=35843,Eo=36196,Co=37492,Ro=37496,Io=37488,Po=37489,Lo=37490,Do=37491,No=37808,Uo=37809,Fo=37810,Oo=37811,Bo=37812,ko=37813,zo=37814,Vo=37815,Go=37816,Ho=37817,Wo=37818,Xo=37819,qo=37820,Yo=37821,Zo=36492,$o=36494,Ko=36495,Jo=36283,jo=36284,Qo=36285,el=36286,es=2300,ts=2301,Oa=2302,ec=2303,tc=2400,nc=2401,ic=2402,Jh=2500,Rc=0,ta=1,sr=2,jh=3200,Ic=0,Qh=1,yi="",ft="srgb",Xt="srgb-linear",Ar="linear",pt="srgb",Ji=7680,sc=519,ef=512,tf=513,nf=514,tl=515,sf=516,rf=517,nl=518,af=519,Ya=35044,Pc="300 es",Pn=2e3,Hs=2001;Xu={},Xs=null;uf={[za]:Va,[Ga]:Xa,[Ha]:qa,[Qi]:Wa,[Va]:za,[Xa]:Ga,[qa]:Ha,[Wa]:Qi},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qu=1234567,wr=Math.PI/180,ns=180/Math.PI;Ft={DEG2RAD:wr,RAD2DEG:ns,generateUUID:Ln,clamp:Qe,euclideanModulo:Lc,mapLinear:pp,inverseLerp:mp,lerp:Tr,damp:gp,pingpong:xp,smoothstep:vp,smootherstep:_p,randInt:yp,randFloat:bp,randFloatSpread:Mp,seededRandom:Sp,degToRad:wp,radToDeg:Tp,isPowerOfTwo:Ap,ceilPowerOfTwo:Ep,floorPowerOfTwo:Cp,setQuaternionFromProperEuler:Rp,normalize:gt,denormalize:In},ze=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(f!==x||l!==h||c!==d||u!==g){let m=l*h+c*d+u*g+f*x;m<0&&(h=-h,d=-d,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),y=Math.sin(v);p=Math.sin(p*v)/y,o=Math.sin(o*v)/y,l=l*p+h*o,c=c*p+d*o,u=u*p+g*o,f=f*p+x*o}else{l=l*p+h*o,c=c*p+d*o,u=u*p+g*o,f=f*p+x*o;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+u*f+l*d-c*h,e[t+1]=l*g+u*h+c*f-o*d,e[t+2]=c*g+u*d+o*h-l*f,e[t+3]=u*g-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"YZX":this._x=h*u*f+c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f-h*d*g;break;case"XZY":this._x=h*u*f-c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f+h*d*g;break;default:Ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return El.copy(this).projectOnVector(e),this.sub(El)}reflect(e){return this.sub(El.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},El=new P,Yu=new xt,We=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],y=s[4],b=s[7],A=s[2],w=s[5],C=s[8];return r[0]=a*x+o*v+l*A,r[3]=a*m+o*y+l*w,r[6]=a*p+o*b+l*C,r[1]=c*x+u*v+f*A,r[4]=c*m+u*y+f*w,r[7]=c*p+u*b+f*C,r[2]=h*x+d*v+g*A,r[5]=h*m+d*y+g*w,r[8]=h*p+d*b+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,g=t*f+n*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(s*c-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=h*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Cl.makeScale(e,t)),this}rotate(e){return this.premultiply(Cl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cl=new We,Zu=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);je=Ip();Za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Es===void 0&&(Es=Ws("canvas")),Es.width=e.width,Es.height=e.height;let s=Es.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(di(t[n]/255)*255):t[n]=di(t[n]);return{data:t,width:e.width,height:e.height}}else return Ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pp=0,qs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rl(s[a].image)):r.push(Rl(s[a]))}else r=Rl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};Lp=0,Il=new P,Ot=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=_n,s=_n,r=Pt,a=On,o=mn,l=Kt,c=i.DEFAULT_ANISOTROPY,u=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Ln(),this.name="",this.source=new qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Il).x}get height(){return this.source.getSize(Il).y}get depth(){return this.source.getSize(Il).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ee(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ee(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Li:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case Gs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Li:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case Gs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Mc;Ot.DEFAULT_ANISOTROPY=1;Ce=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,b=(d+1)/2,A=(p+1)/2,w=(u+h)/4,C=(f+x)/4,_=(g+m)/4;return y>b&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=C/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=_/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=C/r,s=_/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$a=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ce(0,0,e,t),this.scissorTest=!1,this.viewport=new Ce(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Ot(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends $a{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Rr=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ka=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},De=class i{constructor(e,t,n,s,r,a,o,l,c,u,f,h,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,f,h,d,g,x,m)}set(e,t,n,s,r,a,o,l,c,u,f,h,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Cs.setFromMatrixColumn(e,0).length(),r=1/Cs.setFromMatrixColumn(e,1).length(),a=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,d=a*f,g=o*u,x=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,g=c*u,x=c*f;t[0]=h+x*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-g,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,g=c*u,x=c*f;t[0]=h-x*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,d=a*f,g=o*u,x=o*f;t[0]=l*u,t[4]=g*c-d,t[8]=h*c+x,t[1]=l*f,t[5]=x*c+h,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-h*f,t[8]=g*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+g,t[10]=h-x*f}else if(e.order==="XZY"){let h=a*l,d=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+x,t[5]=a*u,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dp,e,Np)}lookAt(e,t,n){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),wi.crossVectors(n,hn),wi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),wi.crossVectors(n,hn)),wi.normalize(),ha.crossVectors(hn,wi),s[0]=wi.x,s[4]=ha.x,s[8]=hn.x,s[1]=wi.y,s[5]=ha.y,s[9]=hn.y,s[2]=wi.z,s[6]=ha.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],y=n[7],b=n[11],A=n[15],w=s[0],C=s[4],_=s[8],S=s[12],D=s[1],E=s[5],L=s[9],N=s[13],k=s[2],O=s[6],V=s[10],B=s[14],j=s[3],$=s[7],le=s[11],ce=s[15];return r[0]=a*w+o*D+l*k+c*j,r[4]=a*C+o*E+l*O+c*$,r[8]=a*_+o*L+l*V+c*le,r[12]=a*S+o*N+l*B+c*ce,r[1]=u*w+f*D+h*k+d*j,r[5]=u*C+f*E+h*O+d*$,r[9]=u*_+f*L+h*V+d*le,r[13]=u*S+f*N+h*B+d*ce,r[2]=g*w+x*D+m*k+p*j,r[6]=g*C+x*E+m*O+p*$,r[10]=g*_+x*L+m*V+p*le,r[14]=g*S+x*N+m*B+p*ce,r[3]=v*w+y*D+b*k+A*j,r[7]=v*C+y*E+b*O+A*$,r[11]=v*_+y*L+b*V+A*le,r[15]=v*S+y*N+b*B+A*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15],v=l*d-c*h,y=o*d-c*f,b=o*h-l*f,A=a*d-c*u,w=a*h-l*u,C=a*f-o*u;return t*(x*v-m*y+p*b)-n*(g*v-m*A+p*w)+s*(g*y-x*A+p*C)-r*(g*b-x*w+m*C)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=t*o-n*a,y=t*l-s*a,b=t*c-r*a,A=n*l-s*o,w=n*c-r*o,C=s*c-r*l,_=u*x-f*g,S=u*m-h*g,D=u*p-d*g,E=f*m-h*x,L=f*p-d*x,N=h*p-d*m,k=v*N-y*L+b*E+A*D-w*S+C*_;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/k;return e[0]=(o*N-l*L+c*E)*O,e[1]=(s*L-n*N-r*E)*O,e[2]=(x*C-m*w+p*A)*O,e[3]=(h*w-f*C-d*A)*O,e[4]=(l*D-a*N-c*S)*O,e[5]=(t*N-s*D+r*S)*O,e[6]=(m*b-g*C-p*y)*O,e[7]=(u*C-h*b+d*y)*O,e[8]=(a*L-o*D+c*_)*O,e[9]=(n*D-t*L-r*_)*O,e[10]=(g*w-x*b+p*v)*O,e[11]=(f*b-u*w-d*v)*O,e[12]=(o*S-a*E-l*_)*O,e[13]=(t*E-n*S+s*_)*O,e[14]=(x*y-g*A-m*v)*O,e[15]=(u*A-f*y+h*v)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,g=r*f,x=a*u,m=a*f,p=o*f,v=l*c,y=l*u,b=l*f,A=n.x,w=n.y,C=n.z;return s[0]=(1-(x+p))*A,s[1]=(d+b)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(d-b)*w,s[5]=(1-(h+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+y)*C,s[9]=(m-v)*C,s[10]=(1-(h+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Cs.set(s[0],s[1],s[2]).length(),o=Cs.set(s[4],s[5],s[6]).length(),l=Cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),En.copy(this);let c=1/a,u=1/o,f=1/l;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=u,En.elements[5]*=u,En.elements[6]*=u,En.elements[8]*=f,En.elements[9]*=f,En.elements[10]*=f,t.setFromRotationMatrix(En),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Pn,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Pn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Hs)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Pn,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Pn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Hs)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Cs=new P,En=new De,Dp=new P(0,0,0),Np=new P(1,1,1),wi=new P,ha=new P,hn=new P,Ku=new De,Ju=new xt,Nn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ku,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";Ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Up=0,ju=new P,Rs=new xt,oi=new De,fa=new P,xr=new P,Fp=new P,Op=new xt,Qu=new P(1,0,0),eh=new P(0,1,0),th=new P(0,0,1),nh={type:"added"},Bp={type:"removed"},Is={type:"childadded",child:null},Pl={type:"childremoved",child:null},tt=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Nn,n=new xt,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new We}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(Qu,e)}rotateY(e){return this.rotateOnAxis(eh,e)}rotateZ(e){return this.rotateOnAxis(th,e)}translateOnAxis(e,t){return ju.copy(e).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qu,e)}translateY(e){return this.translateOnAxis(eh,e)}translateZ(e){return this.translateOnAxis(th,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fa.copy(e):fa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(xr,fa,this.up):oi.lookAt(fa,xr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(oi),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nh),Is.child=e,this.dispatchEvent(Is),Is.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bp),Pl.child=e,this.dispatchEvent(Pl),Pl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nh),Is.child=e,this.dispatchEvent(Is),Is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,Fp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Op,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};tt.DEFAULT_UP=new P(0,1,0);tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Tt=class extends tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},kp={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},da={h:0,s:0,l:0};Q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=Lc(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ll(a,r,e+1/3),this.g=Ll(a,r,e),this.b=Ll(a,r,e-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(e,t=ft){function n(r){r!==void 0&&parseFloat(r)<1&&Ee("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ee("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ee("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=hf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ee("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return je.workingToColorSpace(Zt.copy(this),e),Math.round(Qe(Zt.r*255,0,255))*65536+Math.round(Qe(Zt.g*255,0,255))*256+Math.round(Qe(Zt.b*255,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(Zt.copy(this),t);let n=Zt.r,s=Zt.g,r=Zt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=ft){je.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,s=Zt.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(da);let n=Tr(Ti.h,da.h,t),s=Tr(Ti.s,da.s,t),r=Tr(Ti.l,da.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new Q;Q.NAMES=hf;mi=class extends tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cn=new P,li=new P,Dl=new P,ci=new P,Ps=new P,Ls=new P,ih=new P,Nl=new P,Ul=new P,Fl=new P,Ol=new Ce,Bl=new Ce,kl=new Ce,Ii=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Cn.subVectors(e,t),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Cn.subVectors(s,t),li.subVectors(n,t),Dl.subVectors(e,t);let a=Cn.dot(Cn),o=Cn.dot(li),l=Cn.dot(Dl),c=li.dot(li),u=li.dot(Dl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ol.setScalar(0),Bl.setScalar(0),kl.setScalar(0),Ol.fromBufferAttribute(e,t),Bl.fromBufferAttribute(e,n),kl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ol,r.x),a.addScaledVector(Bl,r.y),a.addScaledVector(kl,r.z),a}static isFrontFacing(e,t,n,s){return Cn.subVectors(n,t),li.subVectors(e,t),Cn.cross(li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Cn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ps.subVectors(s,n),Ls.subVectors(r,n),Nl.subVectors(e,n);let l=Ps.dot(Nl),c=Ls.dot(Nl);if(l<=0&&c<=0)return t.copy(n);Ul.subVectors(e,s);let u=Ps.dot(Ul),f=Ls.dot(Ul);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Ps,a);Fl.subVectors(e,r);let d=Ps.dot(Fl),g=Ls.dot(Fl);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ls,o);let m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return ih.subVectors(r,s),o=(f-u)/(f-u+(d-g)),t.copy(s).addScaledVector(ih,o);let p=1/(m+x+h);return a=x*p,o=h*p,t.copy(n).addScaledVector(Ps,a).addScaledVector(Ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vr),ma.subVectors(this.max,vr),Ds.subVectors(e.a,vr),Ns.subVectors(e.b,vr),Us.subVectors(e.c,vr),Ai.subVectors(Ns,Ds),Ei.subVectors(Us,Ns),Yi.subVectors(Ds,Us);let t=[0,-Ai.z,Ai.y,0,-Ei.z,Ei.y,0,-Yi.z,Yi.y,Ai.z,0,-Ai.x,Ei.z,0,-Ei.x,Yi.z,0,-Yi.x,-Ai.y,Ai.x,0,-Ei.y,Ei.x,0,-Yi.y,Yi.x,0];return!zl(t,Ds,Ns,Us,ma)||(t=[1,0,0,0,1,0,0,0,1],!zl(t,Ds,Ns,Us,ma))?!1:(ga.crossVectors(Ai,Ei),t=[ga.x,ga.y,ga.z],zl(t,Ds,Ns,Us,ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ui=[new P,new P,new P,new P,new P,new P,new P,new P],Rn=new P,pa=new dn,Ds=new P,Ns=new P,Us=new P,Ai=new P,Ei=new P,Yi=new P,vr=new P,ma=new P,ga=new P,Zi=new P;Nt=new P,xa=new ze,zp=0,et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ya,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=In(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=In(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=In(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=In(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ya&&(e.usage=this.usage),e}},Pr=class extends et{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Lr=class extends et{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ke=class extends et{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vp=new dn,_r=new P,Vl=new P,en=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_r.subVectors(e,this.center);let t=_r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_r,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_r.copy(e.center).add(Vl)),this.expandByPoint(_r.copy(e.center).sub(Vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gp=0,vn=new De,Gl=new tt,Fs=new P,fn=new dn,yr=new dn,Gt=new P,nt=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fp(e)?Lr:Pr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return Gl.lookAt(e),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(fn.min,yr.min),fn.expandByPoint(Gt),Gt.addVectors(fn.max,yr.max),fn.expandByPoint(Gt)):(fn.expandByPoint(yr.min),fn.expandByPoint(yr.max))}fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Gt.fromBufferAttribute(o,c),l&&(Fs.fromBufferAttribute(e,c),Gt.add(Fs)),s=Math.max(s,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new et(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new P,l[_]=new P;let c=new P,u=new P,f=new P,h=new ze,d=new ze,g=new ze,x=new P,m=new P;function p(_,S,D){c.fromBufferAttribute(n,_),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,D),h.fromBufferAttribute(r,_),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,D),u.sub(c),f.sub(c),d.sub(h),g.sub(h);let E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(E),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(E),o[_].add(x),o[S].add(x),o[D].add(x),l[_].add(m),l[S].add(m),l[D].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let _=0,S=v.length;_<S;++_){let D=v[_],E=D.start,L=D.count;for(let N=E,k=E+L;N<k;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let y=new P,b=new P,A=new P,w=new P;function C(_){A.fromBufferAttribute(s,_),w.copy(A);let S=o[_];y.copy(S),y.sub(A.multiplyScalar(A.dot(S))).normalize(),b.crossVectors(w,S);let E=b.dot(l[_])<0?-1:1;a.setXYZW(_,y.x,y.y,y.z,E)}for(let _=0,S=v.length;_<S;++_){let D=v[_],E=D.start,L=D.count;for(let N=E,k=E+L;N<k;N+=3)C(e.getX(N+0)),C(e.getX(N+1)),C(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,u=new P,f=new P;if(e)for(let h=0,d=e.count;h<d;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let p=0;p<u;p++)h[g++]=c[d++]}return new et(h,u,f)}if(this.index===null)return Ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ya,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},jt=new P,$s=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=In(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=In(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=In(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=In(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Er("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Er("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Hp=0,tn=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Ln(),this.name="",this.type="Material",this.blending=ji,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=ka,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ee(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ee(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(n.blending=this.blending),this.side!==Dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ba&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hi=new P,Hl=new P,va=new P,Ci=new P,Wl=new P,_a=new P,Xl=new P,is=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hl.copy(e).add(t).multiplyScalar(.5),va.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(Hl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(va),o=Ci.dot(this.direction),l=-Ci.dot(va),c=Ci.lengthSq(),u=Math.abs(1-a*a),f,h,d,g;if(u>0)if(f=a*l-o,h=a*o-l,g=r*u,f>=0)if(h>=-g)if(h<=g){let x=1/u;f*=x,h*=x,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Hl).addScaledVector(va,h),d}intersectSphere(e,t){hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,s,r){Wl.subVectors(t,e),_a.subVectors(n,e),Xl.crossVectors(Wl,_a);let a=this.direction.dot(Xl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ci.subVectors(this.origin,e);let l=o*this.direction.dot(_a.crossVectors(Ci,_a));if(l<0)return null;let c=o*this.direction.dot(Wl.cross(Ci));if(c<0||l+c>a)return null;let u=-o*Ci.dot(Xl);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vt=class extends tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sh=new De,$i=new is,ya=new en,rh=new P,ba=new P,Ma=new P,Sa=new P,ql=new P,wa=new P,ah=new P,Ta=new P,Xe=class extends tt{constructor(e=new nt,t=new vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){wa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(ql.fromBufferAttribute(f,e),a?wa.addScaledVector(ql,u):wa.addScaledVector(ql.sub(t),u))}t.add(wa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(r),$i.copy(e.ray).recast(e.near),!(ya.containsPoint($i.origin)===!1&&($i.intersectSphere(ya,rh)===null||$i.origin.distanceToSquared(rh)>(e.far-e.near)**2))&&(sh.copy(r).invert(),$i.copy(e.ray).applyMatrix4(sh),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=v,A=y;b<A;b+=3){let w=o.getX(b),C=o.getX(b+1),_=o.getX(b+2);s=Aa(this,p,e,n,c,u,f,w,C,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=o.getX(m),y=o.getX(m+1),b=o.getX(m+2);s=Aa(this,a,e,n,c,u,f,v,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=v,A=y;b<A;b+=3){let w=b,C=b+1,_=b+2;s=Aa(this,p,e,n,c,u,f,w,C,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,y=m+1,b=m+2;s=Aa(this,a,e,n,c,u,f,v,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};oh=new P,lh=new Ce,ch=new Ce,Xp=new P,uh=new De,Ea=new P,Yl=new en,hh=new De,Zl=new is,Dr=class extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ql,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new dn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ea),this.boundingBox.expandByPoint(Ea)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new en),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ea),this.boundingSphere.expandByPoint(Ea)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yl.copy(this.boundingSphere),Yl.applyMatrix4(s),e.ray.intersectsSphere(Yl)!==!1&&(hh.copy(s).invert(),Zl.copy(e.ray).applyMatrix4(hh),!(this.boundingBox!==null&&Zl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Zl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ce,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ql?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Kh?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ee("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;lh.fromBufferAttribute(s.attributes.skinIndex,e),ch.fromBufferAttribute(s.attributes.skinWeight,e),oh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=ch.getComponent(r);if(a!==0){let o=lh.getComponent(r);uh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Xp.copy(oh).applyMatrix4(uh),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ks=class extends tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Js=class extends Ot{constructor(e=null,t=1,n=1,s,r,a,o,l,c=It,u=It,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fh=new De,qp=new De,Nr=class i{constructor(e=[],t=[]){this.uuid=Ln(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ee("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:qp;fh.multiplyMatrices(o,t[r]),fh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Js(t,e,e,mn,pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ee("Skeleton: No bone found with UUID:",r),a=new Ks),this.bones.push(a),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Di=class extends et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Os=new De,dh=new De,Ca=[],ph=new dn,Yp=new De,br=new Xe,Mr=new en,Ht=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Di(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),ph.copy(e.boundingBox).applyMatrix4(Os),this.boundingBox.union(ph)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new en),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Mr.copy(e.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(Mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),e.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),dh.multiplyMatrices(n,Os),br.matrixWorld=dh,br.raycast(e,Ca);for(let a=0,o=Ca.length;a<o;a++){let l=Ca[a];l.instanceId=r,l.object=this,t.push(l)}Ca.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Js(new Float32Array(s*this.count),s,this.count,_o,pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$l=new P,Zp=new P,$p=new We,Gn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$l.subVectors(n,t).cross(Zp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta($l),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$p.getNormalMatrix(e),s=this.coplanarPoint($l).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new en,Kp=new ze(.5,.5),Ra=new P,js=class{constructor(e=new Gn,t=new Gn,n=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],y=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-a,d-u,p-g,A-v).normalize(),s[1].setComponents(c+a,d+u,p+g,A+v).normalize(),s[2].setComponents(c+o,d+f,p+x,A+y).normalize(),s[3].setComponents(c-o,d-f,p-x,A-y).normalize(),n)s[4].setComponents(l,h,m,b).normalize(),s[5].setComponents(c-l,d-h,p-m,A-b).normalize();else if(s[4].setComponents(c-l,d-h,p-m,A-b).normalize(),t===Pn)s[5].setComponents(c+l,d+h,p+m,A+b).normalize();else if(t===Hs)s[5].setComponents(l,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);let t=Kp.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ra.x=s.normal.x>0?e.max.x:e.min.x,Ra.y=s.normal.y>0?e.max.y:e.min.y,Ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xn=class extends tn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Q(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ja=new P,ja=new P,mh=new De,Sr=new is,Ia=new en,Kl=new P,gh=new P,qn=class extends tt{constructor(e=new nt,t=new Xn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ja.fromBufferAttribute(t,s-1),ja.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ja.distanceTo(ja);e.setAttribute("lineDistance",new Ke(n,1))}else Ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=r,e.ray.intersectsSphere(Ia)===!1)return;mh.copy(s).invert(),Sr.copy(e.ray).applyMatrix4(mh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){let p=u.getX(x),v=u.getX(x+1),y=Pa(this,e,Sr,l,p,v,x);y&&t.push(y)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(d),p=Pa(this,e,Sr,l,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){let p=Pa(this,e,Sr,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Pa(this,e,Sr,l,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};xh=new P,vh=new P,ss=class extends qn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)xh.fromBufferAttribute(t,s),vh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+xh.distanceTo(vh);e.setAttribute("lineDistance",new Ke(n,1))}else Ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},rs=class extends qn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ni=class extends tn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_h=new De,rc=new is,La=new en,Da=new P,yn=class extends tt{constructor(e=new nt,t=new Ni){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),La.radius+=r,e.ray.intersectsSphere(La)===!1)return;_h.copy(s).invert(),rc.copy(e.ray).applyMatrix4(_h);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=h,x=d;g<x;g++){let m=c.getX(g);Da.fromBufferAttribute(f,m),yh(Da,m,l,s,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=h,x=d;g<x;g++)Da.fromBufferAttribute(f,g),yh(Da,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Ur=class extends Ot{constructor(e=[],t=Oi,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fr=class extends Ot{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ui=class extends Ot{constructor(e,t,n=Bn,s,r,a,o=It,l=It,c,u=Wn,f=1){if(u!==Wn&&u!==Bi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Qa=class extends Ui{constructor(e,t=Bn,n=Oi,s,r,a=It,o=It,l,c=Wn){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Or=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fi=class i extends nt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(f,2));function g(x,m,p,v,y,b,A,w,C,_,S){let D=b/C,E=A/_,L=b/2,N=A/2,k=w/2,O=C+1,V=_+1,B=0,j=0,$=new P;for(let le=0;le<V;le++){let ce=le*E-N;for(let ue=0;ue<O;ue++){let Fe=ue*D-L;$[x]=Fe*v,$[m]=ce*y,$[p]=k,c.push($.x,$.y,$.z),$[x]=0,$[m]=0,$[p]=w>0?1:-1,u.push($.x,$.y,$.z),f.push(ue/C),f.push(1-le/_),B+=1}}for(let le=0;le<_;le++)for(let ce=0;ce<C;ce++){let ue=h+ce+O*le,Fe=h+ce+O*(le+1),at=h+(ce+1)+O*(le+1),Ve=h+(ce+1)+O*le;l.push(ue,Fe,Ve),l.push(Fe,at,Ve),j+=6}o.addGroup(d,j,S),d+=j,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},as=class i extends nt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,u=new ze;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Br=class i extends nt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],g=0,x=[],m=n/2,p=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(d,2));function v(){let b=new P,A=new P,w=0,C=(t-e)/n;for(let _=0;_<=r;_++){let S=[],D=_/r,E=D*(t-e)+e;for(let L=0;L<=s;L++){let N=L/s,k=N*l+o,O=Math.sin(k),V=Math.cos(k);A.x=E*O,A.y=-D*n+m,A.z=E*V,f.push(A.x,A.y,A.z),b.set(O,C,V).normalize(),h.push(b.x,b.y,b.z),d.push(N,1-D),S.push(g++)}x.push(S)}for(let _=0;_<s;_++)for(let S=0;S<r;S++){let D=x[S][_],E=x[S+1][_],L=x[S+1][_+1],N=x[S][_+1];(e>0||S!==0)&&(u.push(D,E,N),w+=3),(t>0||S!==r-1)&&(u.push(E,L,N),w+=3)}c.addGroup(p,w,0),p+=w}function y(b){let A=g,w=new ze,C=new P,_=0,S=b===!0?e:t,D=b===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,m*D,0),h.push(0,D,0),d.push(.5,.5),g++;let E=g;for(let L=0;L<=s;L++){let k=L/s*l+o,O=Math.cos(k),V=Math.sin(k);C.x=S*V,C.y=m*D,C.z=S*O,f.push(C.x,C.y,C.z),h.push(0,D,0),w.x=O*.5+.5,w.y=V*.5*D+.5,d.push(w.x,w.y),g++}for(let L=0;L<s;L++){let N=A+L,k=E+L;b===!0?u.push(k,k+1,N):u.push(k+1,k,N),_+=3}c.addGroup(p,_,b===!0?1:2),p+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},kr=class i extends nt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new P,b=new P,A=new P;for(let w=0;w<t.length;w+=3)d(t[w+0],y),d(t[w+1],b),d(t[w+2],A),l(y,b,A,v)}function l(v,y,b,A){let w=A+1,C=[];for(let _=0;_<=w;_++){C[_]=[];let S=v.clone().lerp(b,_/w),D=y.clone().lerp(b,_/w),E=w-_;for(let L=0;L<=E;L++)L===0&&_===w?C[_][L]=S:C[_][L]=S.clone().lerp(D,L/E)}for(let _=0;_<w;_++)for(let S=0;S<2*(w-_)-1;S++){let D=Math.floor(S/2);S%2===0?(h(C[_][D+1]),h(C[_+1][D]),h(C[_][D])):(h(C[_][D+1]),h(C[_+1][D+1]),h(C[_+1][D]))}}function c(v){let y=new P;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(v),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function u(){let v=new P;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let b=m(v)/2/Math.PI+.5,A=p(v)/Math.PI+.5;a.push(b,1-A)}g(),f()}function f(){for(let v=0;v<a.length;v+=6){let y=a[v+0],b=a[v+2],A=a[v+4],w=Math.max(y,b,A),C=Math.min(y,b,A);w>.9&&C<.1&&(y<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function d(v,y){let b=v*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function g(){let v=new P,y=new P,b=new P,A=new P,w=new ze,C=new ze,_=new ze;for(let S=0,D=0;S<r.length;S+=9,D+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),b.set(r[S+6],r[S+7],r[S+8]),w.set(a[D+0],a[D+1]),C.set(a[D+2],a[D+3]),_.set(a[D+4],a[D+5]),A.copy(v).add(y).add(b).divideScalar(3);let E=m(A);x(w,D+0,v,E),x(C,D+2,y,E),x(_,D+4,b,E)}}function x(v,y,b,A){A<0&&v.x===1&&(a[y]=v.x-1),b.x===0&&b.z===0&&(a[y]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},os=class i extends kr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},zr=class i extends kr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Bt=class i extends nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=e/o,h=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let v=p*h-a;for(let y=0;y<c;y++){let b=y*f-r;g.push(b,-v,0),x.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let y=v+c*p,b=v+c*(p+1),A=v+1+c*(p+1),w=v+1+c*p;d.push(y,b,w),d.push(b,A,w)}this.setIndex(d),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Un=class i extends nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new P,h=new P,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],y=p/n,b=0;p===0&&a===0?b=.5/t:p===n&&l===Math.PI&&(b=-.5/t);for(let A=0;A<=t;A++){let w=A/t;f.x=-e*Math.cos(s+w*r)*Math.sin(a+y*o),f.y=e*Math.cos(a+y*o),f.z=e*Math.sin(s+w*r)*Math.sin(a+y*o),g.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),m.push(w+b,1-y),v.push(c++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let y=u[p][v+1],b=u[p][v],A=u[p+1][v],w=u[p+1][v+1];(p!==0||a>0)&&d.push(y,b,w),(p!==n-1||l<Math.PI)&&d.push(b,A,w)}this.setIndex(d),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},gi=class i extends nt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new P,d=new P,g=new P;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let p=0;p<=s;p++){let v=p/s*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),g.subVectors(d,h).normalize(),u.push(g.x,g.y,g.z),f.push(p/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let p=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,y=(s+1)*(x-1)+m,b=(s+1)*x+m;l.push(p,v,b),l.push(v,y,b)}this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};ff={clone:ds,merge:Jt},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends tn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=Jp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},eo=class extends qe{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yn=class extends tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nn=class extends Yn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},to=class extends tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},no=class extends tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Zn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},io=class extends Zn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tc,endingEnd:tc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nc:r=e,o=2*t-n;break;case ic:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nc:a=e,l=2*n-t;break;case ic:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-h*m+2*h*x-h*g,v=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,b=d*m-d*x;for(let A=0;A!==o;++A)r[A]=p*a[u+A]+v*a[c+A]+y*a[l+A]+b*a[f+A];return r}},so=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},ro=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ao=class extends Zn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.settings||this.DefaultSettings_,f=u.inTangents,h=u.outTangents;if(!f||!h){let x=(n-t)/(s-t),m=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*m+a[l+p]*x;return r}let d=o*2,g=e-1;for(let x=0;x!==o;++x){let m=a[c+x],p=a[l+x],v=g*d+x*2,y=h[v],b=h[v+1],A=e*d+x*2,w=f[A],C=f[A+1],_=(n-t)/(s-t),S,D,E,L,N;for(let k=0;k<8;k++){S=_*_,D=S*_,E=1-_,L=E*E,N=L*E;let V=N*t+3*L*_*y+3*E*S*w+D*s-n;if(Math.abs(V)<1e-10)break;let B=3*L*(y-t)+6*E*_*(w-y)+3*S*(s-w);if(Math.abs(B)<1e-10)break;_=_-V/B,_=Math.max(0,Math.min(1,_))}r[x]=N*m+3*L*_*b+3*E*S*C+D*p}return r}},sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Na(t,this.TimeBufferType),this.values=Na(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Na(e.times,Array),values:Na(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new so(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ao(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case es:t=this.InterpolantFactoryMethodDiscrete;break;case ts:t=this.InterpolantFactoryMethodLinear;break;case Oa:t=this.InterpolantFactoryMethodSmooth;break;case ec:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ee("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return es;case this.InterpolantFactoryMethodLinear:return ts;case this.InterpolantFactoryMethodSmooth:return Oa;case this.InterpolantFactoryMethodBezier:return ec}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Be("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Be("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&dp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Be("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let g=0;g!==n;++g){let x=t[f+g];if(x!==t[h+g]||x!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=ts;xi=class extends sn{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="bool";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=es;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;Vr=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};Vr.prototype.ValueTypeName="color";$n=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};$n.prototype.ValueTypeName="number";oo=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)xt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Kn=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new oo(this.times,this.values,this.getValueSize(),e)}};Kn.prototype.ValueTypeName="quaternion";Kn.prototype.InterpolantFactoryMethodSmooth=void 0;vi=class extends sn{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=es;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;Jn=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};Jn.prototype.ValueTypeName="vector";Gr=class{constructor(e="",t=-1,n=[],s=Jh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ln(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(nm(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(sn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=em(l);l=bh(l,1,u),c=bh(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new $n(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(Ee("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Be("AnimationClip: No animation in JSONLoader data."),null;let n=function(f,h,d,g,x){if(d.length!==0){let m=[],p=[];df(d,m,p,g),m.length!==0&&x.push(new f(h,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let f=0;f<c.length;f++){let h=c[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let d={},g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let x=0;x<h[g].morphTargets.length;x++)d[h[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let v=0;v!==h[g].morphTargets.length;++v){let y=h[g];m.push(y.time),p.push(y.morphTarget===x?1:0)}s.push(new $n(".morphTargetInfluence["+x+"]",m,p))}l=d.length*a}else{let d=".bones["+t[f].name+"]";n(Jn,d+".position",h,"pos",s),n(Kn,d+".quaternion",h,"rot",s),n(Jn,d+".scale",h,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Hn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Mh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Mh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};lo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pf=new lo,jn=class{constructor(e){this.manager=e!==void 0?e:pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};jn.DEFAULT_MATERIAL_NAME="__DEFAULT";fi={},ac=class extends Error{constructor(e,t){super(e),this.response=t}},Qs=class extends jn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Hn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(fi[e]!==void 0){fi[e].push({onLoad:t,onProgress:n,onError:s});return}fi[e]=[],fi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ee("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=fi[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,g=d!==0,x=0,m=new ReadableStream({start(p){v();function v(){f.read().then(({done:y,value:b})=>{if(y)p.close();else{x+=b.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let w=0,C=u.length;w<C;w++){let _=u[w];_.onProgress&&_.onProgress(A)}p.enqueue(b),v()}},y=>{p.error(y)})}}});return new Response(m)}else throw new ac(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Hn.add(`file:${e}`,c);let u=fi[e];delete fi[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=fi[e];if(u===void 0)throw this.manager.itemError(e),c;delete fi[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Bs=new WeakMap,co=class extends jn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Hn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Bs.get(a);f===void 0&&(f=[],Bs.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Ws("img");function l(){u(),t&&t(this);let f=Bs.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}Bs.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),Hn.remove(`image:${e}`);let h=Bs.get(this)||[];for(let d=0;d<h.length;d++){let g=h[d];g.onError&&g.onError(f)}Bs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Hn.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}},Qt=class extends jn{constructor(e){super(e)}load(e,t,n,s){let r=new Ot,a=new co(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ls=class extends tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Q(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Hr=class extends ls{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Jl=new De,Sh=new P,wh=new P,Wr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=Kt,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Sh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sh),wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wh),t.updateMatrixWorld(),Jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Hs||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ua=new P,Fa=new xt,Vn=new P,Xr=class extends tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ua,Fa,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,Fa,Vn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Ua,Fa,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,Fa,Vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ri=new P,Th=new ze,Ah=new ze,Ut=class extends Xr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ns*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,Th,Ah),t.subVectors(Ah,Th)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},oc=class extends Wr{constructor(){super(new Ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ns*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},qr=class extends ls{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(tt.DEFAULT_UP),this.updateMatrix(),this.target=new tt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new oc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},lc=class extends Wr{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0}},Yr=class extends ls{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new lc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Qn=class extends Xr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cc=class extends Wr{constructor(){super(new Qn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cs=class extends ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tt.DEFAULT_UP),this.updateMatrix(),this.target=new tt,this.shadow=new cc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},_i=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},jl=new WeakMap,Zr=class extends jn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ee("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ee("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Hn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(jl.has(a)===!0)s&&s(jl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Hn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),jl.set(l,c),Hn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Hn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ks=-90,zs=1,uo=class extends tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ut(ks,zs,e,t);s.layers=this.layers,this.add(s);let r=new Ut(ks,zs,e,t);r.layers=this.layers,this.add(r);let a=new Ut(ks,zs,e,t);a.layers=this.layers,this.add(a);let o=new Ut(ks,zs,e,t);o.layers=this.layers,this.add(o);let l=new Ut(ks,zs,e,t);l.layers=this.layers,this.add(l);let c=new Ut(ks,zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ho=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Nc="\\[\\]\\.:\\/",im=new RegExp("["+Nc+"]","g"),Uc="[^"+Nc+"]",sm="[^"+Nc.replace("\\.","")+"]",rm=/((?:WC+[\/:])*)/.source.replace("WC",Uc),am=/(WCOD+)?/.source.replace("WCOD",sm),om=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uc),lm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uc),cm=new RegExp("^"+rm+am+om+lm+"$"),um=["material","materials","bones","map"],uc=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(im,"")}static parseTrackName(e){let t=cm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);um.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=uc;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];sy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183")});function Of(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function dm(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){let g=f[h],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function Z0(i,e,t,n,s,r){let a=new Q(0),o=s===!0?0:1,l,c,u=null,f=0,h=null;function d(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let b=v.backgroundBlurriness>0;y=e.get(y,b)}return y}function g(v){let y=!1,b=d(v);b===null?m(a,o):b&&b.isColor&&(m(b,1),y=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,y){let b=d(y);b&&(b.isCubeTexture||b.mapping===Kr)?(c===void 0&&(c=new Xe(new Fi(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:ds(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),ps.copy(y.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Y0.makeRotationFromEuler(ps)),c.material.toneMapped=je.getTransfer(b.colorSpace)!==pt,(u!==b||f!==b.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,h=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Xe(new Bt(2,2),new qe({name:"BackgroundMaterial",uniforms:ds(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=je.getTransfer(b.colorSpace)!==pt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,y){v.getRGB(il,Dc(i)),t.buffers.color.setClear(il.r,il.g,il.b,y,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:g,addToRenderList:x,dispose:p}}function $0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(E,L,N,k,O){let V=!1,B=f(E,k,N,L);r!==B&&(r=B,c(r.object)),V=d(E,k,N,O),V&&g(E,k,N,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,b(E,L,N,k),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function f(E,L,N,k){let O=k.wireframe===!0,V=n[L.id];V===void 0&&(V={},n[L.id]=V);let B=E.isInstancedMesh===!0?E.id:0,j=V[B];j===void 0&&(j={},V[B]=j);let $=j[N.id];$===void 0&&($={},j[N.id]=$);let le=$[O];return le===void 0&&(le=h(l()),$[O]=le),le}function h(E){let L=[],N=[],k=[];for(let O=0;O<t;O++)L[O]=0,N[O]=0,k[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:k,object:E,attributes:{},index:null}}function d(E,L,N,k){let O=r.attributes,V=L.attributes,B=0,j=N.getAttributes();for(let $ in j)if(j[$].location>=0){let ce=O[$],ue=V[$];if(ue===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(ue=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(ue=E.instanceColor)),ce===void 0||ce.attribute!==ue||ue&&ce.data!==ue.data)return!0;B++}return r.attributesNum!==B||r.index!==k}function g(E,L,N,k){let O={},V=L.attributes,B=0,j=N.getAttributes();for(let $ in j)if(j[$].location>=0){let ce=V[$];ce===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(ce=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(ce=E.instanceColor));let ue={};ue.attribute=ce,ce&&ce.data&&(ue.data=ce.data),O[$]=ue,B++}r.attributes=O,r.attributesNum=B,r.index=k}function x(){let E=r.newAttributes;for(let L=0,N=E.length;L<N;L++)E[L]=0}function m(E){p(E,0)}function p(E,L){let N=r.newAttributes,k=r.enabledAttributes,O=r.attributeDivisors;N[E]=1,k[E]===0&&(i.enableVertexAttribArray(E),k[E]=1),O[E]!==L&&(i.vertexAttribDivisor(E,L),O[E]=L)}function v(){let E=r.newAttributes,L=r.enabledAttributes;for(let N=0,k=L.length;N<k;N++)L[N]!==E[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function y(E,L,N,k,O,V,B){B===!0?i.vertexAttribIPointer(E,L,N,O,V):i.vertexAttribPointer(E,L,N,k,O,V)}function b(E,L,N,k){x();let O=k.attributes,V=N.getAttributes(),B=L.defaultAttributeValues;for(let j in V){let $=V[j];if($.location>=0){let le=O[j];if(le===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(le=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(le=E.instanceColor)),le!==void 0){let ce=le.normalized,ue=le.itemSize,Fe=e.get(le);if(Fe===void 0)continue;let at=Fe.buffer,Ve=Fe.type,K=Fe.bytesPerElement,ie=Ve===i.INT||Ve===i.UNSIGNED_INT||le.gpuType===go;if(le.isInterleavedBufferAttribute){let se=le.data,Pe=se.stride,Te=le.offset;if(se.isInstancedInterleavedBuffer){for(let Le=0;Le<$.locationSize;Le++)p($.location+Le,se.meshPerAttribute);E.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Le=0;Le<$.locationSize;Le++)m($.location+Le);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Le=0;Le<$.locationSize;Le++)y($.location+Le,ue/$.locationSize,Ve,ce,Pe*K,(Te+ue/$.locationSize*Le)*K,ie)}else{if(le.isInstancedBufferAttribute){for(let se=0;se<$.locationSize;se++)p($.location+se,le.meshPerAttribute);E.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let se=0;se<$.locationSize;se++)m($.location+se);i.bindBuffer(i.ARRAY_BUFFER,at);for(let se=0;se<$.locationSize;se++)y($.location+se,ue/$.locationSize,Ve,ce,ue*K,ue/$.locationSize*se*K,ie)}}else if(B!==void 0){let ce=B[j];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv($.location,ce);break;case 3:i.vertexAttrib3fv($.location,ce);break;case 4:i.vertexAttrib4fv($.location,ce);break;default:i.vertexAttrib1fv($.location,ce)}}}}v()}function A(){S();for(let E in n){let L=n[E];for(let N in L){let k=L[N];for(let O in k){let V=k[O];for(let B in V)u(V[B].object),delete V[B];delete k[O]}}delete n[E]}}function w(E){if(n[E.id]===void 0)return;let L=n[E.id];for(let N in L){let k=L[N];for(let O in k){let V=k[O];for(let B in V)u(V[B].object),delete V[B];delete k[O]}}delete n[E.id]}function C(E){for(let L in n){let N=n[L];for(let k in N){let O=N[k];if(O[E.id]===void 0)continue;let V=O[E.id];for(let B in V)u(V[B].object),delete V[B];delete O[E.id]}}}function _(E){for(let L in n){let N=n[L],k=E.isInstancedMesh===!0?E.id:0,O=N[k];if(O!==void 0){for(let V in O){let B=O[V];for(let j in B)u(B[j].object),delete B[j];delete O[V]}delete N[k],Object.keys(N).length===0&&delete n[L]}}}function S(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:D,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function K0(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function o(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];t.update(d,n,1)}function l(c,u,f,h){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],u[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*h[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function J0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==mn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let _=C===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Kt&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==pn&&!_)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ee("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:A,samples:w}}function j0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Gn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,y=v*4,b=p.clippingState||null;l.value=b,b=u(g,h,y,d);for(let A=0;A!==y;++A)b[A]=t[A];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,b=d;y!==x;++y,b+=4)a.copy(f[y]).applyMatrix4(v,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function tx(i){let e=[],t=[],n=[],s=i,r=i-ki+1+mf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ki?l=mf[a-i+ki-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),y=new Float32Array(m*g*d),b=new Float32Array(p*g*d);for(let w=0;w<d;w++){let C=w%3*2/3-1,_=w>2?0:-1,S=[C,_,0,C+2/3,_,0,C+2/3,_+1,0,C,_,0,C+2/3,_+1,0,C,_+1,0];v.set(S,x*g*w),y.set(h,m*g*w);let D=[w,w,w,w,w,w];b.set(D,p*g*w)}let A=new nt;A.setAttribute("position",new et(v,x)),A.setAttribute("uv",new et(y,m)),A.setAttribute("faceIndex",new et(b,p)),n.push(new Xe(A,null)),s>ki&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function xf(i,e,t){let n=new $t(i,e,t);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function nx(i,e,t){return new qe({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Q0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ll(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function ix(i,e,t){let n=new Float32Array(gs),s=new P(0,1,0);return new qe({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function vf(){return new qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function _f(){return new qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function ll(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function sx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===fo||d===po)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new al(g.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let d=h.mapping,g=d===fo||d===po,x=d===Oi||d===us;if(g||x){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new rl(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return g&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new rl(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===fo?h.mapping=Oi:d===po&&(h.mapping=us),h}function l(h){let d=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&d++;return d===g}function c(h){let d=h.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function rx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Cr("WebGLRenderer: "+n+" extension not supported."),s}}}function ax(i,e,t,n){let s={},r=new WeakMap;function a(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];let d=r.get(h);d&&(e.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(f){let h=f.attributes;for(let d in h)e.update(h[d],i.ARRAY_BUFFER)}function c(f){let h=[],d=f.index,g=f.attributes.position,x=0;if(g===void 0)return;if(d!==null){let v=d.array;x=d.version;for(let y=0,b=v.length;y<b;y+=3){let A=v[y+0],w=v[y+1],C=v[y+2];h.push(A,w,w,C,C,A)}}else{let v=g.array;x=g.version;for(let y=0,b=v.length/3-1;y<b;y+=3){let A=y+0,w=y+1,C=y+2;h.push(A,w,w,C,C,A)}}let m=new(g.count>=65535?Lr:Pr)(h,1);m.version=x;let p=r.get(f);p&&e.remove(p),r.set(f,m)}function u(f){let h=r.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function ox(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,h*a,g),t.update(d,n,g))}function u(h,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function f(h,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function lx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cx(i,e,t){let n=new WeakMap,s=new Ce;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let b=o.attributes.position.count*y,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*A*4*f),C=new Rr(w,b,A,f);C.type=pn,C.needsUpdate=!0;let _=y*4;for(let D=0;D<f;D++){let E=m[D],L=p[D],N=v[D],k=b*A*4*D;for(let O=0;O<E.count;O++){let V=O*_;d===!0&&(s.fromBufferAttribute(E,O),w[k+V+0]=s.x,w[k+V+1]=s.y,w[k+V+2]=s.z,w[k+V+3]=0),g===!0&&(s.fromBufferAttribute(L,O),w[k+V+4]=s.x,w[k+V+5]=s.y,w[k+V+6]=s.z,w[k+V+7]=0),x===!0&&(s.fromBufferAttribute(N,O),w[k+V+8]=s.x,w[k+V+9]=s.y,w[k+V+10]=s.z,w[k+V+11]=N.itemSize===4?s.w:1)}}h={count:f,texture:C,size:new ze(b,A)},n.set(o,h),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function ux(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}function fx(i,e,t,n,s){let r=new $t(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),a=new $t(e,t,{type:bn,depthBuffer:!1,stencilBuffer:!1}),o=new nt;o.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let l=new eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new Xe(o,l),u=new Qn(-1,1,1,-1,0,1),f=null,h=null,d=!1,g,x=null,m=[],p=!1;this.setSize=function(v,y){r.setSize(v,y),a.setSize(v,y);for(let b=0;b<m.length;b++){let A=m[b];A.setSize&&A.setSize(v,y)}},this.setEffects=function(v){m=v,p=m.length>0&&m[0].isRenderPass===!0;let y=r.width,b=r.height;for(let A=0;A<m.length;A++){let w=m[A];w.setSize&&w.setSize(y,b)}},this.begin=function(v,y){if(d||v.toneMapping===Fn&&m.length===0)return!1;if(x=y,y!==null){let b=y.width,A=y.height;(r.width!==b||r.height!==A)&&this.setSize(b,A)}return p===!1&&v.setRenderTarget(r),g=v.toneMapping,v.toneMapping=Fn,!0},this.hasRenderPass=function(){return p},this.end=function(v,y){v.toneMapping=g,d=!0;let b=r,A=a;for(let w=0;w<m.length;w++){let C=m[w];if(C.enabled!==!1&&(C.render(v,A,b,y),C.needsSwap!==!1)){let _=b;b=A,A=_}}if(f!==v.outputColorSpace||h!==v.toneMapping){f=v.outputColorSpace,h=v.toneMapping,l.defines={},je.getTransfer(f)===pt&&(l.defines.SRGB_TRANSFER="");let w=hx[h];w&&(l.defines[w]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=b.texture,v.setRenderTarget(x),v.render(c,u),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}function or(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=yf[s];if(r===void 0&&(r=new Float32Array(s),yf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function cl(i,e){let t=bf[e];t===void 0&&(t=new Int32Array(e),bf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;wf.set(n),i.uniformMatrix2fv(this.addr,!1,wf),zt(t,n)}}function vx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;Sf.set(n),i.uniformMatrix3fv(this.addr,!1,Sf),zt(t,n)}}function _x(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;Mf.set(n),i.uniformMatrix4fv(this.addr,!1,Mf),zt(t,n)}}function yx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function wx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function Cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wc.compareFunction=t.isReversedDepthBuffer()?nl:tl,r=Wc):r=Bf,t.setTexture2D(e||r,s)}function Rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zf,s)}function Ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Vf,s)}function Px(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||kf,s)}function Lx(i){switch(i){case 5126:return dx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return vx;case 35676:return _x;case 5124:case 35670:return yx;case 35667:case 35671:return bx;case 35668:case 35672:return Mx;case 35669:case 35673:return Sx;case 5125:return wx;case 36294:return Tx;case 36295:return Ax;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Px}}function Dx(i,e){i.uniform1fv(this.addr,e)}function Nx(i,e){let t=or(e,this.size,2);i.uniform2fv(this.addr,t)}function Ux(i,e){let t=or(e,this.size,3);i.uniform3fv(this.addr,t)}function Fx(i,e){let t=or(e,this.size,4);i.uniform4fv(this.addr,t)}function Ox(i,e){let t=or(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bx(i,e){let t=or(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function kx(i,e){let t=or(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zx(i,e){i.uniform1iv(this.addr,e)}function Vx(i,e){i.uniform2iv(this.addr,e)}function Gx(i,e){i.uniform3iv(this.addr,e)}function Hx(i,e){i.uniform4iv(this.addr,e)}function Wx(i,e){i.uniform1uiv(this.addr,e)}function Xx(i,e){i.uniform2uiv(this.addr,e)}function qx(i,e){i.uniform3uiv(this.addr,e)}function Yx(i,e){i.uniform4uiv(this.addr,e)}function Zx(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wc:a=Bf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function $x(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zf,r[a])}function Kx(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Vf,r[a])}function Jx(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||kf,r[a])}function jx(i){switch(i){case 5126:return Dx;case 35664:return Nx;case 35665:return Ux;case 35666:return Fx;case 35674:return Ox;case 35675:return Bx;case 35676:return kx;case 5124:case 35670:return zx;case 35667:case 35671:return Vx;case 35668:case 35672:return Gx;case 35669:case 35673:return Hx;case 5125:return Wx;case 36294:return Xx;case 36295:return qx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return Jx}}function Tf(i,e){i.seq.push(e),i.map[e.id]=e}function Qx(i,e,t){let n=i.name,s=n.length;for(Gc.lastIndex=0;;){let r=Gc.exec(n),a=Gc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Tf(t,c===void 0?new Xc(o,i,e):new qc(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Yc(o),Tf(t,f)),t=f}}}function Af(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function nv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function iv(i){je._getMatrix(Ef,je.workingColorSpace,i);let e=`mat3( ${Ef.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case Ar:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Ee("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Cf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+nv(i.getShaderSource(e),o)}else return r}function sv(i,e){let t=iv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function av(i,e){let t=rv[e];return t===void 0?(Ee("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ov(){je.getLuminanceCoefficients(sl);let i=sl.x.toFixed(4),e=sl.y.toFixed(4),t=sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function cv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function uv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function sa(i){return i!==""}function Rf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function If(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Zc(i){return i.replace(hv,dv)}function dv(i,e){let t=Ze[e];if(t===void 0){let n=fv.get(e);if(n!==void 0)t=Ze[n],Ee('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Zc(t)}function Pf(i){return i.replace(pv,mv)}function mv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function xv(i){return gv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function _v(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":vv[i.envMapMode]||"ENVMAP_TYPE_CUBE"}function bv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":yv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Sv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Mv[i.combine]||"ENVMAP_BLENDING_NONE"}function wv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Tv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=xv(t),c=_v(t),u=bv(t),f=Sv(t),h=wv(t),d=lv(t),g=cv(r),x=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(sa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(sa).join(`
`),p.length>0&&(p+=`
`)):(m=[Lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),p=[Lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Fn?av("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,sv("linearToOutputTexel",t.outputColorSpace),ov(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sa).join(`
`)),a=Zc(a),a=Rf(a,t),a=If(a,t),o=Zc(o),o=Rf(o,t),o=If(o,t),a=Pf(a),o=Pf(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+a,b=v+p+o,A=Af(s,s.VERTEX_SHADER,y),w=Af(s,s.FRAGMENT_SHADER,b);s.attachShader(x,A),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(E){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(A)||"",k=s.getShaderInfoLog(w)||"",O=L.trim(),V=N.trim(),B=k.trim(),j=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,w);else{let le=Cf(s,A,"vertex"),ce=Cf(s,w,"fragment");Be("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+le+`
`+ce)}else O!==""?Ee("WebGLProgram: Program Info Log:",O):(V===""||B==="")&&($=!1);$&&(E.diagnostics={runnable:j,programLog:O,vertexShader:{log:V,prefix:m},fragmentShader:{log:B,prefix:p}})}s.deleteShader(A),s.deleteShader(w),_=new ar(s,x),S=uv(s,x)}let _;this.getUniforms=function(){return _===void 0&&C(this),_};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(x,ev)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=w,this}function Ev(i,e,t,n,s,r){let a=new Ir,o=new $c,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,S,D,E,L){let N=E.fog,k=L.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||O,V),j=B&&B.mapping===Kr?B.image.height:null,$=d[_.type];_.precision!==null&&(h=n.getMaxPrecision(_.precision),h!==_.precision&&Ee("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));let le=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ce=le!==void 0?le.length:0,ue=0;k.morphAttributes.position!==void 0&&(ue=1),k.morphAttributes.normal!==void 0&&(ue=2),k.morphAttributes.color!==void 0&&(ue=3);let Fe,at,Ve,K;if($){let lt=ni[$];Fe=lt.vertexShader,at=lt.fragmentShader}else Fe=_.vertexShader,at=_.fragmentShader,o.update(_),Ve=o.getVertexShaderID(_),K=o.getFragmentShaderID(_);let ie=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),Pe=L.isInstancedMesh===!0,Te=L.isBatchedMesh===!0,Le=!!_.map,mt=!!_.matcap,Ye=!!B,ot=!!_.aoMap,ht=!!_.lightMap,Oe=!!_.bumpMap,bt=!!_.normalMap,I=!!_.displacementMap,ke=!!_.emissiveMap,J=!!_.metalnessMap,ee=!!_.roughnessMap,re=_.anisotropy>0,R=_.clearcoat>0,M=_.dispersion>0,F=_.iridescence>0,Z=_.sheen>0,q=_.transmission>0,Y=re&&!!_.anisotropyMap,_e=R&&!!_.clearcoatMap,he=R&&!!_.clearcoatNormalMap,Re=R&&!!_.clearcoatRoughnessMap,Ne=F&&!!_.iridescenceMap,te=F&&!!_.iridescenceThicknessMap,ae=Z&&!!_.sheenColorMap,ye=Z&&!!_.sheenRoughnessMap,Me=!!_.specularMap,xe=!!_.specularColorMap,Ge=!!_.specularIntensityMap,U=q&&!!_.transmissionMap,fe=q&&!!_.thicknessMap,oe=!!_.gradientMap,ve=!!_.alphaMap,ne=_.alphaTest>0,W=!!_.alphaHash,pe=!!_.extensions,Ue=Fn;_.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ue=i.toneMapping);let ct={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:Fe,fragmentShader:at,defines:_.defines,customVertexShaderID:Ve,customFragmentShaderID:K,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:Te,batchingColor:Te&&L._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&L.instanceColor!==null,instancingMorph:Pe&&L.morphTexture!==null,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Xt,alphaToCoverage:!!_.alphaToCoverage,map:Le,matcap:mt,envMap:Ye,envMapMode:Ye&&B.mapping,envMapCubeUVHeight:j,aoMap:ot,lightMap:ht,bumpMap:Oe,normalMap:bt,displacementMap:I,emissiveMap:ke,normalMapObjectSpace:bt&&_.normalMapType===Qh,normalMapTangentSpace:bt&&_.normalMapType===Ic,metalnessMap:J,roughnessMap:ee,anisotropy:re,anisotropyMap:Y,clearcoat:R,clearcoatMap:_e,clearcoatNormalMap:he,clearcoatRoughnessMap:Re,dispersion:M,iridescence:F,iridescenceMap:Ne,iridescenceThicknessMap:te,sheen:Z,sheenColorMap:ae,sheenRoughnessMap:ye,specularMap:Me,specularColorMap:xe,specularIntensityMap:Ge,transmission:q,transmissionMap:U,thicknessMap:fe,gradientMap:oe,opaque:_.transparent===!1&&_.blending===ji&&_.alphaToCoverage===!1,alphaMap:ve,alphaTest:ne,alphaHash:W,combine:_.combine,mapUv:Le&&g(_.map.channel),aoMapUv:ot&&g(_.aoMap.channel),lightMapUv:ht&&g(_.lightMap.channel),bumpMapUv:Oe&&g(_.bumpMap.channel),normalMapUv:bt&&g(_.normalMap.channel),displacementMapUv:I&&g(_.displacementMap.channel),emissiveMapUv:ke&&g(_.emissiveMap.channel),metalnessMapUv:J&&g(_.metalnessMap.channel),roughnessMapUv:ee&&g(_.roughnessMap.channel),anisotropyMapUv:Y&&g(_.anisotropyMap.channel),clearcoatMapUv:_e&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:he&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:te&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:ye&&g(_.sheenRoughnessMap.channel),specularMapUv:Me&&g(_.specularMap.channel),specularColorMapUv:xe&&g(_.specularColorMap.channel),specularIntensityMapUv:Ge&&g(_.specularIntensityMap.channel),transmissionMapUv:U&&g(_.transmissionMap.channel),thicknessMapUv:fe&&g(_.thicknessMap.channel),alphaMapUv:ve&&g(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(bt||re),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(Le||ve),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&bt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:L.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:ue,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Le&&_.map.isVideoTexture===!0&&je.getTransfer(_.map.colorSpace)===pt,decodeVideoTextureEmissive:ke&&_.emissiveMap.isVideoTexture===!0&&je.getTransfer(_.emissiveMap.colorSpace)===pt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===dt,flipSided:_.side===Lt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:pe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&_.extensions.multiDraw===!0||Te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function m(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)S.push(D),S.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(p(S,_),v(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function v(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let S=d[_.type],D;if(S){let E=ni[S];D=ff.clone(E.uniforms)}else D=_.uniforms;return D}function b(_,S){let D=u.get(S);return D!==void 0?++D.usedTimes:(D=new Tv(i,S,_,s),c.push(D),u.set(S,D)),D}function A(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function C(){o.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:y,acquireProgram:b,releaseProgram:A,releaseShaderCache:w,programs:c,dispose:C}}function Cv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Rv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Df(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Nf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,g,x,m,p){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:d,material:g,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:p},i[e]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=g,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=m,v.group=p),e++,v}function l(h,d,g,x,m,p){let v=o(h,d,g,x,m,p);g.transmission>0?n.push(v):g.transparent===!0?s.push(v):t.push(v)}function c(h,d,g,x,m,p){let v=o(h,d,g,x,m,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,d){t.length>1&&t.sort(h||Rv),n.length>1&&n.sort(d||Df),s.length>1&&s.sort(d||Df)}function f(){for(let h=e,d=i.length;h<d;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Iv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Nf,i.set(n,[a])):s>=r.length?(a=new Nf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Pv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Q};break;case"SpotLight":t={position:new P,direction:new P,color:new Q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Q,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Q,groundColor:new Q};break;case"RectAreaLight":t={color:new Q,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function Lv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function Nv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Uv(i){let e=new Pv,t=Lv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new De,a=new De;function o(c){let u=0,f=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,y=0,b=0,A=0,w=0,C=0;c.sort(Nv);for(let S=0,D=c.length;S<D;S++){let E=c[S],L=E.color,N=E.intensity,k=E.distance,O=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===fs?O=E.shadow.map.texture:O=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=L.r*N,f+=L.g*N,h+=L.b*N;else if(E.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(E.sh.coefficients[V],N);C++}else if(E.isDirectionalLight){let V=e.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let B=E.shadow,j=t.get(E);j.shadowIntensity=B.intensity,j.shadowBias=B.bias,j.shadowNormalBias=B.normalBias,j.shadowRadius=B.radius,j.shadowMapSize=B.mapSize,n.directionalShadow[d]=j,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=E.shadow.matrix,v++}n.directional[d]=V,d++}else if(E.isSpotLight){let V=e.get(E);V.position.setFromMatrixPosition(E.matrixWorld),V.color.copy(L).multiplyScalar(N),V.distance=k,V.coneCos=Math.cos(E.angle),V.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),V.decay=E.decay,n.spot[x]=V;let B=E.shadow;if(E.map&&(n.spotLightMap[A]=E.map,A++,B.updateMatrices(E),E.castShadow&&w++),n.spotLightMatrix[x]=B.matrix,E.castShadow){let j=t.get(E);j.shadowIntensity=B.intensity,j.shadowBias=B.bias,j.shadowNormalBias=B.normalBias,j.shadowRadius=B.radius,j.shadowMapSize=B.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=O,b++}x++}else if(E.isRectAreaLight){let V=e.get(E);V.color.copy(L).multiplyScalar(N),V.halfWidth.set(E.width*.5,0,0),V.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=V,m++}else if(E.isPointLight){let V=e.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),V.distance=E.distance,V.decay=E.decay,E.castShadow){let B=E.shadow,j=t.get(E);j.shadowIntensity=B.intensity,j.shadowBias=B.bias,j.shadowNormalBias=B.normalBias,j.shadowRadius=B.radius,j.shadowMapSize=B.mapSize,j.shadowCameraNear=B.camera.near,j.shadowCameraFar=B.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=E.shadow.matrix,y++}n.point[g]=V,g++}else if(E.isHemisphereLight){let V=e.get(E);V.skyColor.copy(E.color).multiplyScalar(N),V.groundColor.copy(E.groundColor).multiplyScalar(N),n.hemi[p]=V,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let _=n.hash;(_.directionalLength!==d||_.pointLength!==g||_.spotLength!==x||_.rectAreaLength!==m||_.hemiLength!==p||_.numDirectionalShadows!==v||_.numPointShadows!==y||_.numSpotShadows!==b||_.numSpotMaps!==A||_.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=b+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,_.directionalLength=d,_.pointLength=g,_.spotLength=x,_.rectAreaLength=m,_.hemiLength=p,_.numDirectionalShadows=v,_.numPointShadows=y,_.numSpotShadows=b,_.numSpotMaps=A,_.numLightProbes=C,n.version=Dv++)}function l(c,u){let f=0,h=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let y=c[p];if(y.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(y.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let b=n.point[h];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),h++}else if(y.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Uf(i){let e=new Uv(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Fv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Uf(i),e.set(s,[o])):r>=a.length?(o=new Uf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Vv(i,e,t){let n=new js,s=new ze,r=new ze,a=new Ce,o=new to,l=new no,c={},u=t.maxTextureSize,f={[Dn]:Lt,[Lt]:Dn,[dt]:dt},h=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:Ov,fragmentShader:Bv}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new nt;g.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$r;let p=this.type;this.render=function(w,C,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Rh&&(Ee("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=$r);let S=i.getRenderTarget(),D=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ei),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=p!==this.type;N&&C.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(O=>O.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,O=w.length;k<O;k++){let V=w[k],B=V.shadow;if(B===void 0){Ee("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let j=B.getFrameExtents();s.multiply(j),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,B.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=$,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===er){if(V.isPointLight){Ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new $t(s.x,s.y,{format:fs,type:bn,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new Ui(s.x,s.y,pn),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=Wn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=It,B.map.depthTexture.magFilter=It}else V.isPointLight?(B.map=new al(s.x),B.map.depthTexture=new Qa(s.x,Bn)):(B.map=new $t(s.x,s.y),B.map.depthTexture=new Ui(s.x,s.y,Bn)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=Wn,this.type===$r?(B.map.depthTexture.compareFunction=$?nl:tl,B.map.depthTexture.minFilter=Pt,B.map.depthTexture.magFilter=Pt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=It,B.map.depthTexture.magFilter=It);B.camera.updateProjectionMatrix()}let le=B.map.isWebGLCubeRenderTarget?6:1;for(let ce=0;ce<le;ce++){if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ce),i.clear();else{ce===0&&(i.setRenderTarget(B.map),i.clear());let ue=B.getViewport(ce);a.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),L.viewport(a)}if(V.isPointLight){let ue=B.camera,Fe=B.matrix,at=V.distance||ue.far;at!==ue.far&&(ue.far=at,ue.updateProjectionMatrix()),ia.setFromMatrixPosition(V.matrixWorld),ue.position.copy(ia),Hc.copy(ue.position),Hc.add(kv[ce]),ue.up.copy(zv[ce]),ue.lookAt(Hc),ue.updateMatrixWorld(),Fe.makeTranslation(-ia.x,-ia.y,-ia.z),Ff.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ff,ue.coordinateSystem,ue.reversedDepth)}else B.updateMatrices(V);n=B.getFrustum(),b(C,_,B.camera,V,this.type)}B.isPointLightShadow!==!0&&this.type===er&&v(B,_),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,D,E)};function v(w,C){let _=e.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new $t(s.x,s.y,{format:fs,type:bn})),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,_,h,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,_,d,x,null)}function y(w,C,_,S){let D=null,E=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)D=E;else if(D=_.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let L=D.uuid,N=C.uuid,k=c[L];k===void 0&&(k={},c[L]=k);let O=k[N];O===void 0&&(O=D.clone(),k[N]=O,C.addEventListener("dispose",A)),D=O}if(D.visible=C.visible,D.wireframe=C.wireframe,S===er?D.side=C.shadowSide!==null?C.shadowSide:C.side:D.side=C.shadowSide!==null?C.shadowSide:f[C.side],D.alphaMap=C.alphaMap,D.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,D.map=C.map,D.clipShadows=C.clipShadows,D.clippingPlanes=C.clippingPlanes,D.clipIntersection=C.clipIntersection,D.displacementMap=C.displacementMap,D.displacementScale=C.displacementScale,D.displacementBias=C.displacementBias,D.wireframeLinewidth=C.wireframeLinewidth,D.linewidth=C.linewidth,_.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let L=i.properties.get(D);L.light=_}return D}function b(w,C,_,S,D){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===er)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);let N=e.update(w),k=w.material;if(Array.isArray(k)){let O=N.groups;for(let V=0,B=O.length;V<B;V++){let j=O[V],$=k[j.materialIndex];if($&&$.visible){let le=y(w,$,S,D);w.onBeforeShadow(i,w,C,_,N,le,j),i.renderBufferDirect(_,null,N,le,w,j),w.onAfterShadow(i,w,C,_,N,le,j)}}}else if(k.visible){let O=y(w,k,S,D);w.onBeforeShadow(i,w,C,_,N,O,null),i.renderBufferDirect(_,null,N,O,w,null),w.onAfterShadow(i,w,C,_,N,O,null)}}let L=w.children;for(let N=0,k=L.length;N<k;N++)b(L[N],C,_,S,D)}function A(w){w.target.removeEventListener("dispose",A);for(let _ in c){let S=c[_],D=w.target.uuid;D in S&&(S[D].dispose(),delete S[D])}}}function Gv(i,e){function t(){let U=!1,fe=new Ce,oe=null,ve=new Ce(0,0,0,0);return{setMask:function(ne){oe!==ne&&!U&&(i.colorMask(ne,ne,ne,ne),oe=ne)},setLocked:function(ne){U=ne},setClear:function(ne,W,pe,Ue,ct){ct===!0&&(ne*=Ue,W*=Ue,pe*=Ue),fe.set(ne,W,pe,Ue),ve.equals(fe)===!1&&(i.clearColor(ne,W,pe,Ue),ve.copy(fe))},reset:function(){U=!1,oe=null,ve.set(-1,0,0,0)}}}function n(){let U=!1,fe=!1,oe=null,ve=null,ne=null;return{setReversed:function(W){if(fe!==W){let pe=e.get("EXT_clip_control");W?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),fe=W;let Ue=ne;ne=null,this.setClear(Ue)}},getReversed:function(){return fe},setTest:function(W){W?ie(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(W){oe!==W&&!U&&(i.depthMask(W),oe=W)},setFunc:function(W){if(fe&&(W=uf[W]),ve!==W){switch(W){case za:i.depthFunc(i.NEVER);break;case Va:i.depthFunc(i.ALWAYS);break;case Ga:i.depthFunc(i.LESS);break;case Qi:i.depthFunc(i.LEQUAL);break;case Ha:i.depthFunc(i.EQUAL);break;case Wa:i.depthFunc(i.GEQUAL);break;case Xa:i.depthFunc(i.GREATER);break;case qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=W}},setLocked:function(W){U=W},setClear:function(W){ne!==W&&(ne=W,fe&&(W=1-W),i.clearDepth(W))},reset:function(){U=!1,oe=null,ve=null,ne=null,fe=!1}}}function s(){let U=!1,fe=null,oe=null,ve=null,ne=null,W=null,pe=null,Ue=null,ct=null;return{setTest:function(lt){U||(lt?ie(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(lt){fe!==lt&&!U&&(i.stencilMask(lt),fe=lt)},setFunc:function(lt,wn,Tn){(oe!==lt||ve!==wn||ne!==Tn)&&(i.stencilFunc(lt,wn,Tn),oe=lt,ve=wn,ne=Tn)},setOp:function(lt,wn,Tn){(W!==lt||pe!==wn||Ue!==Tn)&&(i.stencilOp(lt,wn,Tn),W=lt,pe=wn,Ue=Tn)},setLocked:function(lt){U=lt},setClear:function(lt){ct!==lt&&(i.clearStencil(lt),ct=lt)},reset:function(){U=!1,fe=null,oe=null,ve=null,ne=null,W=null,pe=null,Ue=null,ct=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},f={},h=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,b=null,A=null,w=null,C=new Q(0,0,0),_=0,S=!1,D=null,E=null,L=null,N=null,k=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,B=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(j)[1]),V=B>=1):j.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),V=B>=2);let $=null,le={},ce=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),Fe=new Ce().fromArray(ce),at=new Ce().fromArray(ue);function Ve(U,fe,oe,ve){let ne=new Uint8Array(4),W=i.createTexture();i.bindTexture(U,W),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pe=0;pe<oe;pe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(fe+pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return W}let K={};K[i.TEXTURE_2D]=Ve(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=Ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=Ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=Ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(Qi),Oe(!1),bt(hc),ie(i.CULL_FACE),ot(ei);function ie(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function se(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Pe(U,fe){return f[U]!==fe?(i.bindFramebuffer(U,fe),f[U]=fe,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=fe),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function Te(U,fe){let oe=d,ve=!1;if(U){oe=h.get(fe),oe===void 0&&(oe=[],h.set(fe,oe));let ne=U.textures;if(oe.length!==ne.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let W=0,pe=ne.length;W<pe;W++)oe[W]=i.COLOR_ATTACHMENT0+W;oe.length=ne.length,ve=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,ve=!0);ve&&i.drawBuffers(oe)}function Le(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let mt={[Pi]:i.FUNC_ADD,[Ph]:i.FUNC_SUBTRACT,[Lh]:i.FUNC_REVERSE_SUBTRACT};mt[Dh]=i.MIN,mt[Nh]=i.MAX;let Ye={[Uh]:i.ZERO,[Fh]:i.ONE,[Oh]:i.SRC_COLOR,[Ba]:i.SRC_ALPHA,[Hh]:i.SRC_ALPHA_SATURATE,[Vh]:i.DST_COLOR,[kh]:i.DST_ALPHA,[Bh]:i.ONE_MINUS_SRC_COLOR,[ka]:i.ONE_MINUS_SRC_ALPHA,[Gh]:i.ONE_MINUS_DST_COLOR,[zh]:i.ONE_MINUS_DST_ALPHA,[Wh]:i.CONSTANT_COLOR,[Xh]:i.ONE_MINUS_CONSTANT_COLOR,[qh]:i.CONSTANT_ALPHA,[Yh]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(U,fe,oe,ve,ne,W,pe,Ue,ct,lt){if(U===ei){x===!0&&(se(i.BLEND),x=!1);return}if(x===!1&&(ie(i.BLEND),x=!0),U!==Ih){if(U!==m||lt!==S){if((p!==Pi||b!==Pi)&&(i.blendEquation(i.FUNC_ADD),p=Pi,b=Pi),lt)switch(U){case ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rn:i.blendFunc(i.ONE,i.ONE);break;case fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Be("WebGLState: Invalid blending: ",U);break}else switch(U){case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fc:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dc:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",U);break}v=null,y=null,A=null,w=null,C.set(0,0,0),_=0,m=U,S=lt}return}ne=ne||fe,W=W||oe,pe=pe||ve,(fe!==p||ne!==b)&&(i.blendEquationSeparate(mt[fe],mt[ne]),p=fe,b=ne),(oe!==v||ve!==y||W!==A||pe!==w)&&(i.blendFuncSeparate(Ye[oe],Ye[ve],Ye[W],Ye[pe]),v=oe,y=ve,A=W,w=pe),(Ue.equals(C)===!1||ct!==_)&&(i.blendColor(Ue.r,Ue.g,Ue.b,ct),C.copy(Ue),_=ct),m=U,S=!1}function ht(U,fe){U.side===dt?se(i.CULL_FACE):ie(i.CULL_FACE);let oe=U.side===Lt;fe&&(oe=!oe),Oe(oe),U.blending===ji&&U.transparent===!1?ot(ei):ot(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ve=U.stencilWrite;o.setTest(ve),ve&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ke(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(U){D!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),D=U)}function bt(U){U!==Eh?(ie(i.CULL_FACE),U!==E&&(U===hc?i.cullFace(i.BACK):U===Ch?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),E=U}function I(U){U!==L&&(V&&i.lineWidth(U),L=U)}function ke(U,fe,oe){U?(ie(i.POLYGON_OFFSET_FILL),(N!==fe||k!==oe)&&(N=fe,k=oe,a.getReversed()&&(fe=-fe),i.polygonOffset(fe,oe))):se(i.POLYGON_OFFSET_FILL)}function J(U){U?ie(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function ee(U){U===void 0&&(U=i.TEXTURE0+O-1),$!==U&&(i.activeTexture(U),$=U)}function re(U,fe,oe){oe===void 0&&($===null?oe=i.TEXTURE0+O-1:oe=$);let ve=le[oe];ve===void 0&&(ve={type:void 0,texture:void 0},le[oe]=ve),(ve.type!==U||ve.texture!==fe)&&($!==oe&&(i.activeTexture(oe),$=oe),i.bindTexture(U,fe||K[U]),ve.type=U,ve.texture=fe)}function R(){let U=le[$];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(U){Be("WebGLState:",U)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(U){Be("WebGLState:",U)}}function Z(){try{i.texSubImage2D(...arguments)}catch(U){Be("WebGLState:",U)}}function q(){try{i.texSubImage3D(...arguments)}catch(U){Be("WebGLState:",U)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Be("WebGLState:",U)}}function _e(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Be("WebGLState:",U)}}function he(){try{i.texStorage2D(...arguments)}catch(U){Be("WebGLState:",U)}}function Re(){try{i.texStorage3D(...arguments)}catch(U){Be("WebGLState:",U)}}function Ne(){try{i.texImage2D(...arguments)}catch(U){Be("WebGLState:",U)}}function te(){try{i.texImage3D(...arguments)}catch(U){Be("WebGLState:",U)}}function ae(U){Fe.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Fe.copy(U))}function ye(U){at.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),at.copy(U))}function Me(U,fe){let oe=c.get(fe);oe===void 0&&(oe=new WeakMap,c.set(fe,oe));let ve=oe.get(U);ve===void 0&&(ve=i.getUniformBlockIndex(fe,U.name),oe.set(U,ve))}function xe(U,fe){let ve=c.get(fe).get(U);l.get(fe)!==ve&&(i.uniformBlockBinding(fe,ve,U.__bindingPointIndex),l.set(fe,ve))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},$=null,le={},f={},h=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,b=null,A=null,w=null,C=new Q(0,0,0),_=0,S=!1,D=null,E=null,L=null,N=null,k=null,Fe.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:se,bindFramebuffer:Pe,drawBuffers:Te,useProgram:Le,setBlending:ot,setMaterial:ht,setFlipSided:Oe,setCullFace:bt,setLineWidth:I,setPolygonOffset:ke,setScissorTest:J,activeTexture:ee,bindTexture:re,unbindTexture:R,compressedTexImage2D:M,compressedTexImage3D:F,texImage2D:Ne,texImage3D:te,updateUBOMapping:Me,uniformBlockBinding:xe,texStorage2D:he,texStorage3D:Re,texSubImage2D:Z,texSubImage3D:q,compressedTexSubImage2D:Y,compressedTexSubImage3D:_e,scissor:ae,viewport:ye,reset:Ge}}function Hv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,u=new WeakMap,f,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return d?new OffscreenCanvas(R,M):Ws("canvas")}function x(R,M,F){let Z=1,q=re(R);if((q.width>F||q.height>F)&&(Z=F/Math.max(q.width,q.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Y=Math.floor(Z*q.width),_e=Math.floor(Z*q.height);f===void 0&&(f=g(Y,_e));let he=M?g(Y,_e):f;return he.width=Y,he.height=_e,he.getContext("2d").drawImage(R,0,0,Y,_e),Ee("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+Y+"x"+_e+")."),he}else return"data"in R&&Ee("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,M,F,Z,q=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=M;if(M===i.RED&&(F===i.FLOAT&&(Y=i.R32F),F===i.HALF_FLOAT&&(Y=i.R16F),F===i.UNSIGNED_BYTE&&(Y=i.R8)),M===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.R8UI),F===i.UNSIGNED_SHORT&&(Y=i.R16UI),F===i.UNSIGNED_INT&&(Y=i.R32UI),F===i.BYTE&&(Y=i.R8I),F===i.SHORT&&(Y=i.R16I),F===i.INT&&(Y=i.R32I)),M===i.RG&&(F===i.FLOAT&&(Y=i.RG32F),F===i.HALF_FLOAT&&(Y=i.RG16F),F===i.UNSIGNED_BYTE&&(Y=i.RG8)),M===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RG8UI),F===i.UNSIGNED_SHORT&&(Y=i.RG16UI),F===i.UNSIGNED_INT&&(Y=i.RG32UI),F===i.BYTE&&(Y=i.RG8I),F===i.SHORT&&(Y=i.RG16I),F===i.INT&&(Y=i.RG32I)),M===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),F===i.UNSIGNED_INT&&(Y=i.RGB32UI),F===i.BYTE&&(Y=i.RGB8I),F===i.SHORT&&(Y=i.RGB16I),F===i.INT&&(Y=i.RGB32I)),M===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),F===i.UNSIGNED_INT&&(Y=i.RGBA32UI),F===i.BYTE&&(Y=i.RGBA8I),F===i.SHORT&&(Y=i.RGBA16I),F===i.INT&&(Y=i.RGBA32I)),M===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),M===i.RGBA){let _e=q?Ar:je.getTransfer(Z);F===i.FLOAT&&(Y=i.RGBA32F),F===i.HALF_FLOAT&&(Y=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Y=_e===pt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(R,M){let F;return R?M===null||M===Bn||M===ir?F=i.DEPTH24_STENCIL8:M===pn?F=i.DEPTH32F_STENCIL8:M===nr&&(F=i.DEPTH24_STENCIL8,Ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Bn||M===ir?F=i.DEPTH_COMPONENT24:M===pn?F=i.DEPTH_COMPONENT32F:M===nr&&(F=i.DEPTH_COMPONENT16),F}function A(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==It&&R.minFilter!==Pt?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function w(R){let M=R.target;M.removeEventListener("dispose",w),_(M),M.isVideoTexture&&u.delete(M)}function C(R){let M=R.target;M.removeEventListener("dispose",C),D(M)}function _(R){let M=n.get(R);if(M.__webglInit===void 0)return;let F=R.source,Z=h.get(F);if(Z){let q=Z[M.__cacheKey];q.usedTimes--,q.usedTimes===0&&S(R),Object.keys(Z).length===0&&h.delete(F)}n.remove(R)}function S(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let F=R.source,Z=h.get(F);delete Z[M.__cacheKey],a.memory.textures--}function D(R){let M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let q=0;q<M.__webglFramebuffer[Z].length;q++)i.deleteFramebuffer(M.__webglFramebuffer[Z][q]);else i.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)i.deleteFramebuffer(M.__webglFramebuffer[Z]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let F=R.textures;for(let Z=0,q=F.length;Z<q;Z++){let Y=n.get(F[Z]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(F[Z])}n.remove(R)}let E=0;function L(){E=0}function N(){let R=E;return R>=s.maxTextures&&Ee("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),E+=1,R}function k(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function O(R,M){let F=n.get(R);if(R.isVideoTexture&&J(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&F.__version!==R.version){let Z=R.image;if(Z===null)Ee("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ee("WebGLRenderer: Texture marked for update but image is incomplete");else{K(F,R,M);return}}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+M)}function V(R,M){let F=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){K(F,R,M);return}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+M)}function B(R,M){let F=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){K(F,R,M);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+M)}function j(R,M){let F=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&F.__version!==R.version){ie(F,R,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+M)}let $={[Li]:i.REPEAT,[_n]:i.CLAMP_TO_EDGE,[Gs]:i.MIRRORED_REPEAT},le={[It]:i.NEAREST,[mo]:i.NEAREST_MIPMAP_NEAREST,[hs]:i.NEAREST_MIPMAP_LINEAR,[Pt]:i.LINEAR,[tr]:i.LINEAR_MIPMAP_NEAREST,[On]:i.LINEAR_MIPMAP_LINEAR},ce={[ef]:i.NEVER,[af]:i.ALWAYS,[tf]:i.LESS,[tl]:i.LEQUAL,[nf]:i.EQUAL,[nl]:i.GEQUAL,[sf]:i.GREATER,[rf]:i.NOTEQUAL};function ue(R,M){if(M.type===pn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Pt||M.magFilter===tr||M.magFilter===hs||M.magFilter===On||M.minFilter===Pt||M.minFilter===tr||M.minFilter===hs||M.minFilter===On)&&Ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,$[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,$[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,$[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,le[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,le[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ce[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===It||M.minFilter!==hs&&M.minFilter!==On||M.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Fe(R,M){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",w));let Z=M.source,q=h.get(Z);q===void 0&&(q={},h.set(Z,q));let Y=k(M);if(Y!==R.__cacheKey){q[Y]===void 0&&(q[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),q[Y].usedTimes++;let _e=q[R.__cacheKey];_e!==void 0&&(q[R.__cacheKey].usedTimes--,_e.usedTimes===0&&S(M)),R.__cacheKey=Y,R.__webglTexture=q[Y].texture}return F}function at(R,M,F){return Math.floor(Math.floor(R/F)/M)}function Ve(R,M,F,Z){let Y=R.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,F,Z,M.data);else{Y.sort((te,ae)=>te.start-ae.start);let _e=0;for(let te=1;te<Y.length;te++){let ae=Y[_e],ye=Y[te],Me=ae.start+ae.count,xe=at(ye.start,M.width,4),Ge=at(ae.start,M.width,4);ye.start<=Me+1&&xe===Ge&&at(ye.start+ye.count-1,M.width,4)===xe?ae.count=Math.max(ae.count,ye.start+ye.count-ae.start):(++_e,Y[_e]=ye)}Y.length=_e+1;let he=i.getParameter(i.UNPACK_ROW_LENGTH),Re=i.getParameter(i.UNPACK_SKIP_PIXELS),Ne=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let te=0,ae=Y.length;te<ae;te++){let ye=Y[te],Me=Math.floor(ye.start/4),xe=Math.ceil(ye.count/4),Ge=Me%M.width,U=Math.floor(Me/M.width),fe=xe,oe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,Ge,U,fe,oe,F,Z,M.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,he),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function K(R,M,F){let Z=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=i.TEXTURE_3D);let q=Fe(R,M),Y=M.source;t.bindTexture(Z,R.__webglTexture,i.TEXTURE0+F);let _e=n.get(Y);if(Y.version!==_e.__version||q===!0){t.activeTexture(i.TEXTURE0+F);let he=je.getPrimaries(je.workingColorSpace),Re=M.colorSpace===yi?null:je.getPrimaries(M.colorSpace),Ne=M.colorSpace===yi||he===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let te=x(M.image,!1,s.maxTextureSize);te=ee(M,te);let ae=r.convert(M.format,M.colorSpace),ye=r.convert(M.type),Me=y(M.internalFormat,ae,ye,M.colorSpace,M.isVideoTexture);ue(Z,M);let xe,Ge=M.mipmaps,U=M.isVideoTexture!==!0,fe=_e.__version===void 0||q===!0,oe=Y.dataReady,ve=A(M,te);if(M.isDepthTexture)Me=b(M.format===Bi,M.type),fe&&(U?t.texStorage2D(i.TEXTURE_2D,1,Me,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,Me,te.width,te.height,0,ae,ye,null));else if(M.isDataTexture)if(Ge.length>0){U&&fe&&t.texStorage2D(i.TEXTURE_2D,ve,Me,Ge[0].width,Ge[0].height);for(let ne=0,W=Ge.length;ne<W;ne++)xe=Ge[ne],U?oe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,xe.width,xe.height,ae,ye,xe.data):t.texImage2D(i.TEXTURE_2D,ne,Me,xe.width,xe.height,0,ae,ye,xe.data);M.generateMipmaps=!1}else U?(fe&&t.texStorage2D(i.TEXTURE_2D,ve,Me,te.width,te.height),oe&&Ve(M,te,ae,ye)):t.texImage2D(i.TEXTURE_2D,0,Me,te.width,te.height,0,ae,ye,te.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){U&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Me,Ge[0].width,Ge[0].height,te.depth);for(let ne=0,W=Ge.length;ne<W;ne++)if(xe=Ge[ne],M.format!==mn)if(ae!==null)if(U){if(oe)if(M.layerUpdates.size>0){let pe=Fc(xe.width,xe.height,M.format,M.type);for(let Ue of M.layerUpdates){let ct=xe.data.subarray(Ue*pe/xe.data.BYTES_PER_ELEMENT,(Ue+1)*pe/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,Ue,xe.width,xe.height,1,ae,ct)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,xe.width,xe.height,te.depth,ae,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,Me,xe.width,xe.height,te.depth,0,xe.data,0,0);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,xe.width,xe.height,te.depth,ae,ye,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,Me,xe.width,xe.height,te.depth,0,ae,ye,xe.data)}else{U&&fe&&t.texStorage2D(i.TEXTURE_2D,ve,Me,Ge[0].width,Ge[0].height);for(let ne=0,W=Ge.length;ne<W;ne++)xe=Ge[ne],M.format!==mn?ae!==null?U?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,xe.width,xe.height,ae,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,Me,xe.width,xe.height,0,xe.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?oe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,xe.width,xe.height,ae,ye,xe.data):t.texImage2D(i.TEXTURE_2D,ne,Me,xe.width,xe.height,0,ae,ye,xe.data)}else if(M.isDataArrayTexture)if(U){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Me,te.width,te.height,te.depth),oe)if(M.layerUpdates.size>0){let ne=Fc(te.width,te.height,M.format,M.type);for(let W of M.layerUpdates){let pe=te.data.subarray(W*ne/te.data.BYTES_PER_ELEMENT,(W+1)*ne/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,W,te.width,te.height,1,ae,ye,pe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ae,ye,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Me,te.width,te.height,te.depth,0,ae,ye,te.data);else if(M.isData3DTexture)U?(fe&&t.texStorage3D(i.TEXTURE_3D,ve,Me,te.width,te.height,te.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ae,ye,te.data)):t.texImage3D(i.TEXTURE_3D,0,Me,te.width,te.height,te.depth,0,ae,ye,te.data);else if(M.isFramebufferTexture){if(fe)if(U)t.texStorage2D(i.TEXTURE_2D,ve,Me,te.width,te.height);else{let ne=te.width,W=te.height;for(let pe=0;pe<ve;pe++)t.texImage2D(i.TEXTURE_2D,pe,Me,ne,W,0,ae,ye,null),ne>>=1,W>>=1}}else if(Ge.length>0){if(U&&fe){let ne=re(Ge[0]);t.texStorage2D(i.TEXTURE_2D,ve,Me,ne.width,ne.height)}for(let ne=0,W=Ge.length;ne<W;ne++)xe=Ge[ne],U?oe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ae,ye,xe):t.texImage2D(i.TEXTURE_2D,ne,Me,ae,ye,xe);M.generateMipmaps=!1}else if(U){if(fe){let ne=re(te);t.texStorage2D(i.TEXTURE_2D,ve,Me,ne.width,ne.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,ye,te)}else t.texImage2D(i.TEXTURE_2D,0,Me,ae,ye,te);m(M)&&p(Z),_e.__version=Y.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ie(R,M,F){if(M.image.length!==6)return;let Z=Fe(R,M),q=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+F);let Y=n.get(q);if(q.version!==Y.__version||Z===!0){t.activeTexture(i.TEXTURE0+F);let _e=je.getPrimaries(je.workingColorSpace),he=M.colorSpace===yi?null:je.getPrimaries(M.colorSpace),Re=M.colorSpace===yi||_e===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Ne=M.isCompressedTexture||M.image[0].isCompressedTexture,te=M.image[0]&&M.image[0].isDataTexture,ae=[];for(let W=0;W<6;W++)!Ne&&!te?ae[W]=x(M.image[W],!0,s.maxCubemapSize):ae[W]=te?M.image[W].image:M.image[W],ae[W]=ee(M,ae[W]);let ye=ae[0],Me=r.convert(M.format,M.colorSpace),xe=r.convert(M.type),Ge=y(M.internalFormat,Me,xe,M.colorSpace),U=M.isVideoTexture!==!0,fe=Y.__version===void 0||Z===!0,oe=q.dataReady,ve=A(M,ye);ue(i.TEXTURE_CUBE_MAP,M);let ne;if(Ne){U&&fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Ge,ye.width,ye.height);for(let W=0;W<6;W++){ne=ae[W].mipmaps;for(let pe=0;pe<ne.length;pe++){let Ue=ne[pe];M.format!==mn?Me!==null?U?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,pe,0,0,Ue.width,Ue.height,Me,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,pe,Ge,Ue.width,Ue.height,0,Ue.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,pe,0,0,Ue.width,Ue.height,Me,xe,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,pe,Ge,Ue.width,Ue.height,0,Me,xe,Ue.data)}}}else{if(ne=M.mipmaps,U&&fe){ne.length>0&&ve++;let W=re(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Ge,W.width,W.height)}for(let W=0;W<6;W++)if(te){U?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,ae[W].width,ae[W].height,Me,xe,ae[W].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Ge,ae[W].width,ae[W].height,0,Me,xe,ae[W].data);for(let pe=0;pe<ne.length;pe++){let ct=ne[pe].image[W].image;U?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,pe+1,0,0,ct.width,ct.height,Me,xe,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,pe+1,Ge,ct.width,ct.height,0,Me,xe,ct.data)}}else{U?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,Me,xe,ae[W]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Ge,Me,xe,ae[W]);for(let pe=0;pe<ne.length;pe++){let Ue=ne[pe];U?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,pe+1,0,0,Me,xe,Ue.image[W]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,pe+1,Ge,Me,xe,Ue.image[W])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),Y.__version=q.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function se(R,M,F,Z,q,Y){let _e=r.convert(F.format,F.colorSpace),he=r.convert(F.type),Re=y(F.internalFormat,_e,he,F.colorSpace),Ne=n.get(M),te=n.get(F);if(te.__renderTarget=M,!Ne.__hasExternalTextures){let ae=Math.max(1,M.width>>Y),ye=Math.max(1,M.height>>Y);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?t.texImage3D(q,Y,Re,ae,ye,M.depth,0,_e,he,null):t.texImage2D(q,Y,Re,ae,ye,0,_e,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ke(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,q,te.__webglTexture,0,I(M)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,q,te.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(R,M,F){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let Z=M.depthTexture,q=Z&&Z.isDepthTexture?Z.type:null,Y=b(M.stencilBuffer,q),_e=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ke(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I(M),Y,M.width,M.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,I(M),Y,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Y,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,R)}else{let Z=M.textures;for(let q=0;q<Z.length;q++){let Y=Z[q],_e=r.convert(Y.format,Y.colorSpace),he=r.convert(Y.type),Re=y(Y.internalFormat,_e,he,Y.colorSpace);ke(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I(M),Re,M.width,M.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,I(M),Re,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Re,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(R,M,F){let Z=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(M.depthTexture);if(q.__renderTarget=M,(!q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Z){if(q.__webglInit===void 0&&(q.__webglInit=!0,M.depthTexture.addEventListener("dispose",w)),q.__webglTexture===void 0){q.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),ue(i.TEXTURE_CUBE_MAP,M.depthTexture);let Ne=r.convert(M.depthTexture.format),te=r.convert(M.depthTexture.type),ae;M.depthTexture.format===Wn?ae=i.DEPTH_COMPONENT24:M.depthTexture.format===Bi&&(ae=i.DEPTH24_STENCIL8);for(let ye=0;ye<6;ye++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ae,M.width,M.height,0,Ne,te,null)}}else O(M.depthTexture,0);let Y=q.__webglTexture,_e=I(M),he=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,Re=M.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Wn)ke(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,he,Y,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,Re,he,Y,0);else if(M.depthTexture.format===Bi)ke(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,he,Y,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,Re,he,Y,0);else throw new Error("Unknown depthTexture format")}function Le(R){let M=n.get(R),F=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let Z=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){let q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",q)};Z.addEventListener("dispose",q),M.__depthDisposeCallback=q}M.__boundDepthTexture=Z}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(F)for(let Z=0;Z<6;Z++)Te(M.__webglFramebuffer[Z],R,Z);else{let Z=R.texture.mipmaps;Z&&Z.length>0?Te(M.__webglFramebuffer[0],R,0):Te(M.__webglFramebuffer,R,0)}else if(F){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=i.createRenderbuffer(),Pe(M.__webglDepthbuffer[Z],R,!1);else{let q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,Y)}}else{let Z=R.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Pe(M.__webglDepthbuffer,R,!1);else{let q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(R,M,F){let Z=n.get(R);M!==void 0&&se(Z.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Le(R)}function Ye(R){let M=R.texture,F=n.get(R),Z=n.get(M);R.addEventListener("dispose",C);let q=R.textures,Y=R.isWebGLCubeRenderTarget===!0,_e=q.length>1;if(_e||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=M.version,a.memory.textures++),Y){F.__webglFramebuffer=[];for(let he=0;he<6;he++)if(M.mipmaps&&M.mipmaps.length>0){F.__webglFramebuffer[he]=[];for(let Re=0;Re<M.mipmaps.length;Re++)F.__webglFramebuffer[he][Re]=i.createFramebuffer()}else F.__webglFramebuffer[he]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){F.__webglFramebuffer=[];for(let he=0;he<M.mipmaps.length;he++)F.__webglFramebuffer[he]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(_e)for(let he=0,Re=q.length;he<Re;he++){let Ne=n.get(q[he]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ke(R)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let he=0;he<q.length;he++){let Re=q[he];F.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[he]);let Ne=r.convert(Re.format,Re.colorSpace),te=r.convert(Re.type),ae=y(Re.internalFormat,Ne,te,Re.colorSpace,R.isXRRenderTarget===!0),ye=I(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,ae,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,F.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe(F.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),ue(i.TEXTURE_CUBE_MAP,M);for(let he=0;he<6;he++)if(M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)se(F.__webglFramebuffer[he][Re],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Re);else se(F.__webglFramebuffer[he],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let he=0,Re=q.length;he<Re;he++){let Ne=q[he],te=n.get(Ne),ae=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ae=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,te.__webglTexture),ue(ae,Ne),se(F.__webglFramebuffer,R,Ne,i.COLOR_ATTACHMENT0+he,ae,0),m(Ne)&&p(ae)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(he=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,Z.__webglTexture),ue(he,M),M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)se(F.__webglFramebuffer[Re],R,M,i.COLOR_ATTACHMENT0,he,Re);else se(F.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,he,0);m(M)&&p(he),t.unbindTexture()}R.depthBuffer&&Le(R)}function ot(R){let M=R.textures;for(let F=0,Z=M.length;F<Z;F++){let q=M[F];if(m(q)){let Y=v(R),_e=n.get(q).__webglTexture;t.bindTexture(Y,_e),p(Y),t.unbindTexture()}}}let ht=[],Oe=[];function bt(R){if(R.samples>0){if(ke(R)===!1){let M=R.textures,F=R.width,Z=R.height,q=i.COLOR_BUFFER_BIT,Y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(R),he=M.length>1;if(he)for(let Ne=0;Ne<M.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let Re=R.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Ne=0;Ne<M.length;Ne++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Ne]);let te=n.get(M[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,F,Z,0,0,F,Z,q,i.NEAREST),l===!0&&(ht.length=0,Oe.length=0,ht.push(i.COLOR_ATTACHMENT0+Ne),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ht.push(Y),Oe.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Oe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Ne=0;Ne<M.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Ne]);let te=n.get(M[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function I(R){return Math.min(s.maxSamples,R.samples)}function ke(R){let M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function J(R){let M=a.render.frame;u.get(R)!==M&&(u.set(R,M),R.update())}function ee(R,M){let F=R.colorSpace,Z=R.format,q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||F!==Xt&&F!==yi&&(je.getTransfer(F)===pt?(Z!==mn||q!==Kt)&&Ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",F)),M}function re(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=O,this.setTexture2DArray=V,this.setTexture3D=B,this.setTextureCube=j,this.rebindTextures=mt,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=se,this.useMultisampledRTT=ke,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Wv(i,e){function t(n,s=yi){let r,a=je.getTransfer(s);if(n===Kt)return i.UNSIGNED_BYTE;if(n===xo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ac)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sc)return i.BYTE;if(n===wc)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===go)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===Ec)return i.ALPHA;if(n===Cc)return i.RGB;if(n===mn)return i.RGBA;if(n===Wn)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===_o)return i.RED;if(n===yo)return i.RED_INTEGER;if(n===fs)return i.RG;if(n===bo)return i.RG_INTEGER;if(n===Mo)return i.RGBA_INTEGER;if(n===Jr||n===jr||n===Qr||n===ea)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===So||n===wo||n===To||n===Ao)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===So)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===To)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Eo||n===Co||n===Ro||n===Io||n===Po||n===Lo||n===Do)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Eo||n===Co)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ro)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Io)return r.COMPRESSED_R11_EAC;if(n===Po)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Lo)return r.COMPRESSED_RG11_EAC;if(n===Do)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===ko||n===zo||n===Vo||n===Go||n===Ho||n===Wo||n===Xo||n===qo||n===Yo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===No)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ko)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Go)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ho)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zo||n===$o||n===Ko)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Zo)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$o)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jo||n===jo||n===Qo||n===el)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function Zv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Dc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,b){p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Lt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Lt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,b=v.envMapRotation;y&&(m.envMap.value=y,ms.copy(b),ms.x*=-1,ms.y*=-1,ms.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),m.envMapRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(ms)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Lt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $v(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let b=y.program;n.uniformBlockBinding(v,b)}function c(v,y){let b=s[v.id];b===void 0&&(g(v),b=u(v),s[v.id]=b,v.addEventListener("dispose",m));let A=y.program;n.updateUBOMapping(v,A);let w=e.render.frame;r[v.id]!==w&&(h(v),r[v.id]=w)}function u(v){let y=f();v.__bindingPointIndex=y;let b=i.createBuffer(),A=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,b),b}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return Be("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let y=s[v.id],b=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,C=b.length;w<C;w++){let _=Array.isArray(b[w])?b[w]:[b[w]];for(let S=0,D=_.length;S<D;S++){let E=_[S];if(d(E,w,S,A)===!0){let L=E.__offset,N=Array.isArray(E.value)?E.value:[E.value],k=0;for(let O=0;O<N.length;O++){let V=N[O],B=x(V);typeof V=="number"||typeof V=="boolean"?(E.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,L+k,E.__data)):V.isMatrix3?(E.__data[0]=V.elements[0],E.__data[1]=V.elements[1],E.__data[2]=V.elements[2],E.__data[3]=0,E.__data[4]=V.elements[3],E.__data[5]=V.elements[4],E.__data[6]=V.elements[5],E.__data[7]=0,E.__data[8]=V.elements[6],E.__data[9]=V.elements[7],E.__data[10]=V.elements[8],E.__data[11]=0):(V.toArray(E.__data,k),k+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,b,A){let w=v.value,C=y+"_"+b;if(A[C]===void 0)return typeof w=="number"||typeof w=="boolean"?A[C]=w:A[C]=w.clone(),!0;{let _=A[C];if(typeof w=="number"||typeof w=="boolean"){if(_!==w)return A[C]=w,!0}else if(_.equals(w)===!1)return _.copy(w),!0}return!1}function g(v){let y=v.uniforms,b=0,A=16;for(let C=0,_=y.length;C<_;C++){let S=Array.isArray(y[C])?y[C]:[y[C]];for(let D=0,E=S.length;D<E;D++){let L=S[D],N=Array.isArray(L.value)?L.value:[L.value];for(let k=0,O=N.length;k<O;k++){let V=N[k],B=x(V),j=b%A,$=j%B.boundary,le=j+$;b+=$,le!==0&&A-le<B.storage&&(b+=A-le),L.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=b,b+=B.storage}}}let w=b%A;return w>0&&(b+=A-w),v.__size=b,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?Ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ee("WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let b=a.indexOf(y.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}function Jv(){return ti===null&&(ti=new Js(Kv,16,16,fs,bn),ti.name="DFG_LUT",ti.minFilter=Pt,ti.magFilter=Pt,ti.wrapS=_n,ti.wrapT=_n,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var pm,mm,gm,xm,vm,_m,ym,bm,Mm,Sm,wm,Tm,Am,Em,Cm,Rm,Im,Pm,Lm,Dm,Nm,Um,Fm,Om,Bm,km,zm,Vm,Gm,Hm,Wm,Xm,qm,Ym,Zm,$m,Km,Jm,jm,Qm,eg,tg,ng,ig,sg,rg,ag,og,lg,cg,ug,hg,fg,dg,pg,mg,gg,xg,vg,_g,yg,bg,Mg,Sg,wg,Tg,Ag,Eg,Cg,Rg,Ig,Pg,Lg,Dg,Ng,Ug,Fg,Og,Bg,kg,zg,Vg,Gg,Hg,Wg,Xg,qg,Yg,Zg,$g,Kg,Jg,jg,Qg,e0,t0,n0,i0,s0,r0,a0,o0,l0,c0,u0,h0,f0,d0,p0,m0,g0,x0,v0,_0,y0,b0,M0,S0,w0,T0,A0,E0,C0,R0,I0,P0,L0,D0,N0,U0,F0,O0,B0,k0,z0,V0,G0,H0,W0,X0,q0,Ze,de,ni,il,ps,Y0,ki,mf,gs,Q0,na,gf,Bc,kc,zc,Vc,ex,rl,al,hx,Bf,Wc,kf,zf,Vf,yf,bf,Mf,Sf,wf,Xc,qc,Yc,Gc,ar,ev,tv,Ef,rv,sl,hv,fv,pv,gv,vv,yv,Mv,Av,$c,Kc,Dv,Ov,Bv,kv,zv,Ff,ia,Hc,Xv,qv,Jc,jc,ms,Yv,Kv,ti,ol,At=zn(()=>{Oc();Oc();pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Am=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Em=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Cm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Om=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Bm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,km=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ig=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,ag=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,fg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,dg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,mg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Sg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,jg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,t0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,i0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,o0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,l0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,f0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,y0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,b0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,M0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,A0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,E0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,C0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,I0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,L0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,N0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,U0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,B0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,z0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,G0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,H0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,W0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,X0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,q0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:xm,alphatest_fragment:vm,alphatest_pars_fragment:_m,aomap_fragment:ym,aomap_pars_fragment:bm,batching_pars_vertex:Mm,batching_vertex:Sm,begin_vertex:wm,beginnormal_vertex:Tm,bsdfs:Am,iridescence_fragment:Em,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Im,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Lm,color_fragment:Dm,color_pars_fragment:Nm,color_pars_vertex:Um,color_vertex:Fm,common:Om,cube_uv_reflection_fragment:Bm,defaultnormal_vertex:km,displacementmap_pars_vertex:zm,displacementmap_vertex:Vm,emissivemap_fragment:Gm,emissivemap_pars_fragment:Hm,colorspace_fragment:Wm,colorspace_pars_fragment:Xm,envmap_fragment:qm,envmap_common_pars_fragment:Ym,envmap_pars_fragment:Zm,envmap_pars_vertex:$m,envmap_physical_pars_fragment:ag,envmap_vertex:Km,fog_vertex:Jm,fog_pars_vertex:jm,fog_fragment:Qm,fog_pars_fragment:eg,gradientmap_pars_fragment:tg,lightmap_pars_fragment:ng,lights_lambert_fragment:ig,lights_lambert_pars_fragment:sg,lights_pars_begin:rg,lights_toon_fragment:og,lights_toon_pars_fragment:lg,lights_phong_fragment:cg,lights_phong_pars_fragment:ug,lights_physical_fragment:hg,lights_physical_pars_fragment:fg,lights_fragment_begin:dg,lights_fragment_maps:pg,lights_fragment_end:mg,logdepthbuf_fragment:gg,logdepthbuf_pars_fragment:xg,logdepthbuf_pars_vertex:vg,logdepthbuf_vertex:_g,map_fragment:yg,map_pars_fragment:bg,map_particle_fragment:Mg,map_particle_pars_fragment:Sg,metalnessmap_fragment:wg,metalnessmap_pars_fragment:Tg,morphinstance_vertex:Ag,morphcolor_vertex:Eg,morphnormal_vertex:Cg,morphtarget_pars_vertex:Rg,morphtarget_vertex:Ig,normal_fragment_begin:Pg,normal_fragment_maps:Lg,normal_pars_fragment:Dg,normal_pars_vertex:Ng,normal_vertex:Ug,normalmap_pars_fragment:Fg,clearcoat_normal_fragment_begin:Og,clearcoat_normal_fragment_maps:Bg,clearcoat_pars_fragment:kg,iridescence_pars_fragment:zg,opaque_fragment:Vg,packing:Gg,premultiplied_alpha_fragment:Hg,project_vertex:Wg,dithering_fragment:Xg,dithering_pars_fragment:qg,roughnessmap_fragment:Yg,roughnessmap_pars_fragment:Zg,shadowmap_pars_fragment:$g,shadowmap_pars_vertex:Kg,shadowmap_vertex:Jg,shadowmask_pars_fragment:jg,skinbase_vertex:Qg,skinning_pars_vertex:e0,skinning_vertex:t0,skinnormal_vertex:n0,specularmap_fragment:i0,specularmap_pars_fragment:s0,tonemapping_fragment:r0,tonemapping_pars_fragment:a0,transmission_fragment:o0,transmission_pars_fragment:l0,uv_pars_fragment:c0,uv_pars_vertex:u0,uv_vertex:h0,worldpos_vertex:f0,background_vert:d0,background_frag:p0,backgroundCube_vert:m0,backgroundCube_frag:g0,cube_vert:x0,cube_frag:v0,depth_vert:_0,depth_frag:y0,distance_vert:b0,distance_frag:M0,equirect_vert:S0,equirect_frag:w0,linedashed_vert:T0,linedashed_frag:A0,meshbasic_vert:E0,meshbasic_frag:C0,meshlambert_vert:R0,meshlambert_frag:I0,meshmatcap_vert:P0,meshmatcap_frag:L0,meshnormal_vert:D0,meshnormal_frag:N0,meshphong_vert:U0,meshphong_frag:F0,meshphysical_vert:O0,meshphysical_frag:B0,meshtoon_vert:k0,meshtoon_frag:z0,points_vert:V0,points_frag:G0,shadow_vert:H0,shadow_frag:W0,sprite_vert:X0,sprite_frag:q0},de={common:{diffuse:{value:new Q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Q(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},ni={basic:{uniforms:Jt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Jt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Q(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Jt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Q(0)},specular:{value:new Q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Jt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Jt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Q(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Jt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Jt([de.points,de.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Jt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Jt([de.common,de.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Jt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Jt([de.sprite,de.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:Jt([de.common,de.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:Jt([de.lights,de.fog,{color:{value:new Q(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};ni.physical={uniforms:Jt([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Q(0)},specularColor:{value:new Q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};il={r:0,b:0,g:0},ps=new Nn,Y0=new De;ki=4,mf=[.125,.215,.35,.446,.526,.582],gs=20,Q0=256,na=new Qn,gf=new Q,Bc=null,kc=0,zc=0,Vc=!1,ex=new P,rl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=ex}=r;Bc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),zc=this._renderer.getActiveMipmapLevel(),Vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Bc,kc,zc),this._renderer.xr.enabled=Vc,e.scissorTest=!1,rr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Oi||e.mapping===us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),zc=this._renderer.getActiveMipmapLevel(),Vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pt,minFilter:Pt,generateMipmaps:!1,type:bn,format:mn,colorSpace:Xt,depthBuffer:!1},s=xf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xf(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=tx(r)),this._blurMaterial=ix(r,e,t),this._ggxMaterial=nx(r,e,t)}return s}_compileMaterial(e){let t=new Xe(new nt,e);this._renderer.compile(t,na)}_sceneToCubeUV(e,t,n,s,r){let l=new Ut(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(gf),f.toneMapping=Fn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Xe(new Fi,new vt({name:"PMREM.Background",side:Lt,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,p=!1,v=e.background;v?v.isColor&&(m.color.copy(v),e.background=null,p=!0):(m.color.copy(gf),p=!0);for(let y=0;y<6;y++){let b=y%3;b===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):b===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));let A=this._cubeSize;rr(s,b*A,y>2?A:0,A,A),f.setRenderTarget(s),p&&f.render(x,l),f.render(e,l)}f.toneMapping=d,f.autoClear=h,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Oi||e.mapping===us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;rr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,na)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-u*u),h=0+c*1.25,d=f*h,{_lodMax:g}=this,x=this._sizeLods[n],m=3*x*(n>g-ki?n-g+ki:0),p=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=g-t,rr(r,m,p,3*x,2*x),s.setRenderTarget(r),s.render(o,na),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,rr(e,m,p,3*x,2*x),s.setRenderTarget(e),s.render(o,na)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Be("blur direction must be either latitudinal or longitudinal!");let u=3,f=this._lodMeshes[s];f.material=c;let h=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*gs-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):gs;m>gs&&Ee(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gs}`);let p=[],v=0;for(let C=0;C<gs;++C){let _=C/x,S=Math.exp(-_*_/2);p.push(S),C===0?v+=S:C<m&&(v+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:y}=this;h.dTheta.value=g,h.mipInt.value=y-n;let b=this._sizeLods[s],A=3*b*(s>y-ki?s-y+ki:0),w=4*(this._cubeSize-b);rr(t,A,w,3*b,2*b),l.setRenderTarget(t),l.render(f,na)}};al=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ur(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Fi(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Lt,blending:ei});r.uniforms.tEquirect.value=t;let a=new Xe(s,r),o=t.minFilter;return t.minFilter===On&&(t.minFilter=Pt),new uo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};hx={[mc]:"LINEAR_TONE_MAPPING",[gc]:"REINHARD_TONE_MAPPING",[xc]:"CINEON_TONE_MAPPING",[vc]:"ACES_FILMIC_TONE_MAPPING",[yc]:"AGX_TONE_MAPPING",[bc]:"NEUTRAL_TONE_MAPPING",[_c]:"CUSTOM_TONE_MAPPING"};Bf=new Ot,Wc=new Ui(1,1),kf=new Rr,zf=new Ka,Vf=new Ur,yf=[],bf=[],Mf=new Float32Array(16),Sf=new Float32Array(9),wf=new Float32Array(4);Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lx(t.type)}},qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jx(t.type)}},Yc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Gc=/(\w+)(\])?(\[|\.)?/g;ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Qx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};ev=37297,tv=0;Ef=new We;rv={[mc]:"Linear",[gc]:"Reinhard",[xc]:"Cineon",[vc]:"ACESFilmic",[yc]:"AgX",[bc]:"Neutral",[_c]:"Custom"};sl=new P;hv=/^[ \t]*#include +<([\w\d./]+)>/gm;fv=new Map;pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;gv={[$r]:"SHADOWMAP_TYPE_PCF",[er]:"SHADOWMAP_TYPE_VSM"};vv={[Oi]:"ENVMAP_TYPE_CUBE",[us]:"ENVMAP_TYPE_CUBE",[Kr]:"ENVMAP_TYPE_CUBE_UV"};yv={[us]:"ENVMAP_MODE_REFRACTION"};Mv={[pc]:"ENVMAP_BLENDING_MULTIPLY",[Zh]:"ENVMAP_BLENDING_MIX",[$h]:"ENVMAP_BLENDING_ADD"};Av=0,$c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kc(e),t.set(e,n)),n}},Kc=class{constructor(e){this.id=Av++,this.code=e,this.usedTimes=0}};Dv=0;Ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,kv=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],zv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Ff=new De,ia=new P,Hc=new P;Xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Or(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qe({vertexShader:Xv,fragmentShader:qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new Bt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jc=class extends pi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Jc,p={},v=t.getContextAttributes(),y=null,b=null,A=[],w=[],C=new ze,_=null,S=new Ut;S.viewport=new Ce;let D=new Ut;D.viewport=new Ce;let E=[S,D],L=new ho,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ie=A[K];return ie===void 0&&(ie=new Ys,A[K]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(K){let ie=A[K];return ie===void 0&&(ie=new Ys,A[K]=ie),ie.getGripSpace()},this.getHand=function(K){let ie=A[K];return ie===void 0&&(ie=new Ys,A[K]=ie),ie.getHandSpace()};function O(K){let ie=w.indexOf(K.inputSource);if(ie===-1)return;let se=A[ie];se!==void 0&&(se.update(K.inputSource,K.frame,c||a),se.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",B);for(let K=0;K<A.length;K++){let ie=w[K];ie!==null&&(w[K]=null,A[K].disconnect(ie))}N=null,k=null,m.reset();for(let K in p)delete p[K];e.setRenderTarget(y),d=null,h=null,f=null,s=null,b=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,Pe=null,Te=null;v.depth&&(Te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=v.stencil?Bi:Wn,Pe=v.stencil?ir:Bn);let Le={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Le),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new $t(h.textureWidth,h.textureHeight,{format:mn,type:Kt,depthTexture:new Ui(h.textureWidth,h.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new $t(d.framebufferWidth,d.framebufferHeight,{format:mn,type:Kt,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(K){for(let ie=0;ie<K.removed.length;ie++){let se=K.removed[ie],Pe=w.indexOf(se);Pe>=0&&(w[Pe]=null,A[Pe].disconnect(se))}for(let ie=0;ie<K.added.length;ie++){let se=K.added[ie],Pe=w.indexOf(se);if(Pe===-1){for(let Le=0;Le<A.length;Le++)if(Le>=w.length){w.push(se),Pe=Le;break}else if(w[Le]===null){w[Le]=se,Pe=Le;break}if(Pe===-1)break}let Te=A[Pe];Te&&Te.connect(se)}}let j=new P,$=new P;function le(K,ie,se){j.setFromMatrixPosition(ie.matrixWorld),$.setFromMatrixPosition(se.matrixWorld);let Pe=j.distanceTo($),Te=ie.projectionMatrix.elements,Le=se.projectionMatrix.elements,mt=Te[14]/(Te[10]-1),Ye=Te[14]/(Te[10]+1),ot=(Te[9]+1)/Te[5],ht=(Te[9]-1)/Te[5],Oe=(Te[8]-1)/Te[0],bt=(Le[8]+1)/Le[0],I=mt*Oe,ke=mt*bt,J=Pe/(-Oe+bt),ee=J*-Oe;if(ie.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ee),K.translateZ(J),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Te[10]===-1)K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let re=mt+J,R=Ye+J,M=I-ee,F=ke+(Pe-ee),Z=ot*Ye/R*re,q=ht*Ye/R*re;K.projectionMatrix.makePerspective(M,F,Z,q,re,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ce(K,ie){ie===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ie.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ie=K.near,se=K.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(se=m.depthFar)),L.near=D.near=S.near=ie,L.far=D.far=S.far=se,(N!==L.near||k!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,k=L.far),L.layers.mask=K.layers.mask|6,S.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let Pe=K.parent,Te=L.cameras;ce(L,Pe);for(let Le=0;Le<Te.length;Le++)ce(Te[Le],Pe);Te.length===2?le(L,S,D):L.projectionMatrix.copy(S.projectionMatrix),ue(K,L,Pe)};function ue(K,ie,se){se===null?K.matrix.copy(ie.matrixWorld):(K.matrix.copy(se.matrixWorld),K.matrix.invert(),K.matrix.multiply(ie.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ns*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(K){return p[K]};let Fe=null;function at(K,ie){if(u=ie.getViewerPose(c||a),g=ie,u!==null){let se=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let Pe=!1;se.length!==L.cameras.length&&(L.cameras.length=0,Pe=!0);for(let Ye=0;Ye<se.length;Ye++){let ot=se[Ye],ht=null;if(d!==null)ht=d.getViewport(ot);else{let bt=f.getViewSubImage(h,ot);ht=bt.viewport,Ye===0&&(e.setRenderTargetTextures(b,bt.colorTexture,bt.depthStencilTexture),e.setRenderTarget(b))}let Oe=E[Ye];Oe===void 0&&(Oe=new Ut,Oe.layers.enable(Ye),Oe.viewport=new Ce,E[Ye]=Oe),Oe.matrix.fromArray(ot.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(ot.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(ht.x,ht.y,ht.width,ht.height),Ye===0&&(L.matrix.copy(Oe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pe===!0&&L.cameras.push(Oe)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Ye=f.getDepthInformation(se[0]);Ye&&Ye.isValid&&Ye.texture&&m.init(Ye,s.renderState)}if(Te&&Te.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let Ye=0;Ye<se.length;Ye++){let ot=se[Ye].camera;if(ot){let ht=p[ot];ht||(ht=new Or,p[ot]=ht);let Oe=f.getCameraImage(ot);ht.sourceTexture=Oe}}}}for(let se=0;se<A.length;se++){let Pe=w[se],Te=A[se];Pe!==null&&Te!==void 0&&Te.update(Pe,ie,c||a)}Fe&&Fe(K,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let Ve=new Of;Ve.setAnimationLoop(at),this.setAnimationLoop=function(K){Fe=K},this.dispose=function(){}}},ms=new Nn,Yv=new De;Kv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;ol=class{constructor(e={}){let{canvas:t=of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Kt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=d,m=new Set([Mo,bo,yo]),p=new Set([Kt,Bn,nr,ir,xo,vo]),v=new Uint32Array(4),y=new Int32Array(4),b=null,A=null,w=[],C=[],_=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,D=!1;this._outputColorSpace=ft;let E=0,L=0,N=null,k=-1,O=null,V=new Ce,B=new Ce,j=null,$=new Q(0),le=0,ce=t.width,ue=t.height,Fe=1,at=null,Ve=null,K=new Ce(0,0,ce,ue),ie=new Ce(0,0,ce,ue),se=!1,Pe=new js,Te=!1,Le=!1,mt=new De,Ye=new P,ot=new Ce,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function bt(){return N===null?Fe:1}let I=n;function ke(T,z){return t.getContext(T,z)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",ct,!1),I===null){let z="webgl2";if(I=ke(z,T),I===null)throw ke(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw Be("WebGLRenderer: "+T.message),T}let J,ee,re,R,M,F,Z,q,Y,_e,he,Re,Ne,te,ae,ye,Me,xe,Ge,U,fe,oe,ve;function ne(){J=new rx(I),J.init(),fe=new Wv(I,J),ee=new J0(I,J,e,fe),re=new Gv(I,J),ee.reversedDepthBuffer&&h&&re.buffers.depth.setReversed(!0),R=new lx(I),M=new Cv,F=new Hv(I,J,re,M,ee,fe,R),Z=new sx(S),q=new dm(I),oe=new $0(I,q),Y=new ax(I,q,R,oe),_e=new ux(I,Y,q,oe,R),xe=new cx(I,ee,F),ae=new j0(M),he=new Ev(S,Z,J,ee,oe,ae),Re=new Zv(S,M),Ne=new Iv,te=new Fv(J),Me=new Z0(S,Z,re,_e,g,l),ye=new Vv(S,_e,ee),ve=new $v(I,R,ee,re),Ge=new K0(I,J,R),U=new ox(I,J,R),R.programs=he.programs,S.capabilities=ee,S.extensions=J,S.properties=M,S.renderLists=Ne,S.shadowMap=ye,S.state=re,S.info=R}ne(),x!==Kt&&(_=new fx(x,t.width,t.height,s,r));let W=new jc(S,I);this.xr=W,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=J.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=J.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Fe},this.setPixelRatio=function(T){T!==void 0&&(Fe=T,this.setSize(ce,ue,!1))},this.getSize=function(T){return T.set(ce,ue)},this.setSize=function(T,z,X=!0){if(W.isPresenting){Ee("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=T,ue=z,t.width=Math.floor(T*Fe),t.height=Math.floor(z*Fe),X===!0&&(t.style.width=T+"px",t.style.height=z+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(ce*Fe,ue*Fe).floor()},this.setDrawingBufferSize=function(T,z,X){ce=T,ue=z,Fe=X,t.width=Math.floor(T*X),t.height=Math.floor(z*X),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(x===Kt){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(V)},this.getViewport=function(T){return T.copy(K)},this.setViewport=function(T,z,X,H){T.isVector4?K.set(T.x,T.y,T.z,T.w):K.set(T,z,X,H),re.viewport(V.copy(K).multiplyScalar(Fe).round())},this.getScissor=function(T){return T.copy(ie)},this.setScissor=function(T,z,X,H){T.isVector4?ie.set(T.x,T.y,T.z,T.w):ie.set(T,z,X,H),re.scissor(B.copy(ie).multiplyScalar(Fe).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(T){re.setScissorTest(se=T)},this.setOpaqueSort=function(T){at=T},this.setTransparentSort=function(T){Ve=T},this.getClearColor=function(T){return T.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,X=!0){let H=0;if(T){let G=!1;if(N!==null){let me=N.texture.format;G=m.has(me)}if(G){let me=N.texture.type,be=p.has(me),ge=Me.getClearColor(),Se=Me.getClearAlpha(),Ae=ge.r,He=ge.g,$e=ge.b;be?(v[0]=Ae,v[1]=He,v[2]=$e,v[3]=Se,I.clearBufferuiv(I.COLOR,0,v)):(y[0]=Ae,y[1]=He,y[2]=$e,y[3]=Se,I.clearBufferiv(I.COLOR,0,y))}else H|=I.COLOR_BUFFER_BIT}z&&(H|=I.DEPTH_BUFFER_BIT),X&&(H|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&I.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ct,!1),Me.dispose(),Ne.dispose(),te.dispose(),M.dispose(),Z.dispose(),_e.dispose(),oe.dispose(),ve.dispose(),he.dispose(),W.dispose(),W.removeEventListener("sessionstart",Ou),W.removeEventListener("sessionend",Bu),Xi.stop()};function pe(T){T.preventDefault(),Er("WebGLRenderer: Context Lost."),D=!0}function Ue(){Er("WebGLRenderer: Context Restored."),D=!1;let T=R.autoReset,z=ye.enabled,X=ye.autoUpdate,H=ye.needsUpdate,G=ye.type;ne(),R.autoReset=T,ye.enabled=z,ye.autoUpdate=X,ye.needsUpdate=H,ye.type=G}function ct(T){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function lt(T){let z=T.target;z.removeEventListener("dispose",lt),wn(z)}function wn(T){Tn(T),M.remove(T)}function Tn(T){let z=M.get(T).programs;z!==void 0&&(z.forEach(function(X){he.releaseProgram(X)}),T.isShaderMaterial&&he.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,X,H,G,me){z===null&&(z=ht);let be=G.isMesh&&G.matrixWorld.determinant()<0,ge=rp(T,z,X,H,G);re.setMaterial(H,be);let Se=X.index,Ae=1;if(H.wireframe===!0){if(Se=Y.getWireframeAttribute(X),Se===void 0)return;Ae=2}let He=X.drawRange,$e=X.attributes.position,Ie=He.start*Ae,_t=(He.start+He.count)*Ae;me!==null&&(Ie=Math.max(Ie,me.start*Ae),_t=Math.min(_t,(me.start+me.count)*Ae)),Se!==null?(Ie=Math.max(Ie,0),_t=Math.min(_t,Se.count)):$e!=null&&(Ie=Math.max(Ie,0),_t=Math.min(_t,$e.count));let Rt=_t-Ie;if(Rt<0||Rt===1/0)return;oe.setup(G,H,ge,X,Se);let Et,yt=Ge;if(Se!==null&&(Et=q.get(Se),yt=U,yt.setIndex(Et)),G.isMesh)H.wireframe===!0?(re.setLineWidth(H.wireframeLinewidth*bt()),yt.setMode(I.LINES)):yt.setMode(I.TRIANGLES);else if(G.isLine){let qt=H.linewidth;qt===void 0&&(qt=1),re.setLineWidth(qt*bt()),G.isLineSegments?yt.setMode(I.LINES):G.isLineLoop?yt.setMode(I.LINE_LOOP):yt.setMode(I.LINE_STRIP)}else G.isPoints?yt.setMode(I.POINTS):G.isSprite&&yt.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Cr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))yt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let qt=G._multiDrawStarts,we=G._multiDrawCounts,un=G._multiDrawCount,ut=Se?q.get(Se).bytesPerElement:1,An=M.get(H).currentProgram.getUniforms();for(let kn=0;kn<un;kn++)An.setValue(I,"_gl_DrawID",kn),yt.render(qt[kn]/ut,we[kn])}else if(G.isInstancedMesh)yt.renderInstances(Ie,Rt,G.count);else if(X.isInstancedBufferGeometry){let qt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,we=Math.min(X.instanceCount,qt);yt.renderInstances(Ie,Rt,we)}else yt.render(Ie,Rt)};function Fu(T,z,X){T.transparent===!0&&T.side===dt&&T.forceSinglePass===!1?(T.side=Lt,T.needsUpdate=!0,ua(T,z,X),T.side=Dn,T.needsUpdate=!0,ua(T,z,X),T.side=dt):ua(T,z,X)}this.compile=function(T,z,X=null){X===null&&(X=T),A=te.get(X),A.init(z),C.push(A),X.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),T!==X&&T.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),A.setupLights();let H=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let me=G.material;if(me)if(Array.isArray(me))for(let be=0;be<me.length;be++){let ge=me[be];Fu(ge,X,G),H.add(ge)}else Fu(me,X,G),H.add(me)}),A=C.pop(),H},this.compileAsync=function(T,z,X=null){let H=this.compile(T,z,X);return new Promise(G=>{function me(){if(H.forEach(function(be){M.get(be).currentProgram.isReady()&&H.delete(be)}),H.size===0){G(T);return}setTimeout(me,10)}J.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let wl=null;function sp(T){wl&&wl(T)}function Ou(){Xi.stop()}function Bu(){Xi.start()}let Xi=new Of;Xi.setAnimationLoop(sp),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(T){wl=T,W.setAnimationLoop(T),T===null?Xi.stop():Xi.start()},W.addEventListener("sessionstart",Ou),W.addEventListener("sessionend",Bu),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;let X=W.enabled===!0&&W.isPresenting===!0,H=_!==null&&(N===null||X)&&_.begin(S,N);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(W.cameraAutoUpdate===!0&&W.updateCamera(z),z=W.getCamera()),T.isScene===!0&&T.onBeforeRender(S,T,z,N),A=te.get(T,C.length),A.init(z),C.push(A),mt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Pe.setFromProjectionMatrix(mt,Pn,z.reversedDepth),Le=this.localClippingEnabled,Te=ae.init(this.clippingPlanes,Le),b=Ne.get(T,w.length),b.init(),w.push(b),W.enabled===!0&&W.isPresenting===!0){let be=S.xr.getDepthSensingMesh();be!==null&&Tl(be,z,-1/0,S.sortObjects)}Tl(T,z,0,S.sortObjects),b.finish(),S.sortObjects===!0&&b.sort(at,Ve),Oe=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Oe&&Me.addToRenderList(b,T),this.info.render.frame++,Te===!0&&ae.beginShadows();let G=A.state.shadowsArray;if(ye.render(G,T,z),Te===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset(),(H&&_.hasRenderPass())===!1){let be=b.opaque,ge=b.transmissive;if(A.setupLights(),z.isArrayCamera){let Se=z.cameras;if(ge.length>0)for(let Ae=0,He=Se.length;Ae<He;Ae++){let $e=Se[Ae];zu(be,ge,T,$e)}Oe&&Me.render(T);for(let Ae=0,He=Se.length;Ae<He;Ae++){let $e=Se[Ae];ku(b,T,$e,$e.viewport)}}else ge.length>0&&zu(be,ge,T,z),Oe&&Me.render(T),ku(b,T,z)}N!==null&&L===0&&(F.updateMultisampleRenderTarget(N),F.updateRenderTargetMipmap(N)),H&&_.end(S),T.isScene===!0&&T.onAfterRender(S,T,z),oe.resetDefaultState(),k=-1,O=null,C.pop(),C.length>0?(A=C[C.length-1],Te===!0&&ae.setGlobalState(S.clippingPlanes,A.state.camera)):A=null,w.pop(),w.length>0?b=w[w.length-1]:b=null};function Tl(T,z,X,H){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Pe.intersectsSprite(T)){H&&ot.setFromMatrixPosition(T.matrixWorld).applyMatrix4(mt);let be=_e.update(T),ge=T.material;ge.visible&&b.push(T,be,ge,X,ot.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Pe.intersectsObject(T))){let be=_e.update(T),ge=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ot.copy(T.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),ot.copy(be.boundingSphere.center)),ot.applyMatrix4(T.matrixWorld).applyMatrix4(mt)),Array.isArray(ge)){let Se=be.groups;for(let Ae=0,He=Se.length;Ae<He;Ae++){let $e=Se[Ae],Ie=ge[$e.materialIndex];Ie&&Ie.visible&&b.push(T,be,Ie,X,ot.z,$e)}}else ge.visible&&b.push(T,be,ge,X,ot.z,null)}}let me=T.children;for(let be=0,ge=me.length;be<ge;be++)Tl(me[be],z,X,H)}function ku(T,z,X,H){let{opaque:G,transmissive:me,transparent:be}=T;A.setupLightsView(X),Te===!0&&ae.setGlobalState(S.clippingPlanes,X),H&&re.viewport(V.copy(H)),G.length>0&&ca(G,z,X),me.length>0&&ca(me,z,X),be.length>0&&ca(be,z,X),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function zu(T,z,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){let Ie=J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new $t(1,1,{generateMipmaps:!0,type:Ie?bn:Kt,minFilter:On,samples:Math.max(4,ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace})}let me=A.state.transmissionRenderTarget[H.id],be=H.viewport||V;me.setSize(be.z*S.transmissionResolutionScale,be.w*S.transmissionResolutionScale);let ge=S.getRenderTarget(),Se=S.getActiveCubeFace(),Ae=S.getActiveMipmapLevel();S.setRenderTarget(me),S.getClearColor($),le=S.getClearAlpha(),le<1&&S.setClearColor(16777215,.5),S.clear(),Oe&&Me.render(X);let He=S.toneMapping;S.toneMapping=Fn;let $e=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),A.setupLightsView(H),Te===!0&&ae.setGlobalState(S.clippingPlanes,H),ca(T,X,H),F.updateMultisampleRenderTarget(me),F.updateRenderTargetMipmap(me),J.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let _t=0,Rt=z.length;_t<Rt;_t++){let Et=z[_t],{object:yt,geometry:qt,material:we,group:un}=Et;if(we.side===dt&&yt.layers.test(H.layers)){let ut=we.side;we.side=Lt,we.needsUpdate=!0,Vu(yt,X,H,qt,we,un),we.side=ut,we.needsUpdate=!0,Ie=!0}}Ie===!0&&(F.updateMultisampleRenderTarget(me),F.updateRenderTargetMipmap(me))}S.setRenderTarget(ge,Se,Ae),S.setClearColor($,le),$e!==void 0&&(H.viewport=$e),S.toneMapping=He}function ca(T,z,X){let H=z.isScene===!0?z.overrideMaterial:null;for(let G=0,me=T.length;G<me;G++){let be=T[G],{object:ge,geometry:Se,group:Ae}=be,He=be.material;He.allowOverride===!0&&H!==null&&(He=H),ge.layers.test(X.layers)&&Vu(ge,z,X,Se,He,Ae)}}function Vu(T,z,X,H,G,me){T.onBeforeRender(S,z,X,H,G,me),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(S,z,X,H,T,me),G.transparent===!0&&G.side===dt&&G.forceSinglePass===!1?(G.side=Lt,G.needsUpdate=!0,S.renderBufferDirect(X,z,H,G,T,me),G.side=Dn,G.needsUpdate=!0,S.renderBufferDirect(X,z,H,G,T,me),G.side=dt):S.renderBufferDirect(X,z,H,G,T,me),T.onAfterRender(S,z,X,H,G,me)}function ua(T,z,X){z.isScene!==!0&&(z=ht);let H=M.get(T),G=A.state.lights,me=A.state.shadowsArray,be=G.state.version,ge=he.getParameters(T,G.state,me,z,X),Se=he.getProgramCacheKey(ge),Ae=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,H.fog=z.fog;let He=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=Z.get(T.envMap||H.environment,He),H.envMapRotation=H.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Ae===void 0&&(T.addEventListener("dispose",lt),Ae=new Map,H.programs=Ae);let $e=Ae.get(Se);if($e!==void 0){if(H.currentProgram===$e&&H.lightsStateVersion===be)return Hu(T,ge),$e}else ge.uniforms=he.getUniforms(T),T.onBeforeCompile(ge,S),$e=he.acquireProgram(ge,Se),Ae.set(Se,$e),H.uniforms=ge.uniforms;let Ie=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ie.clippingPlanes=ae.uniform),Hu(T,ge),H.needsLights=op(T),H.lightsStateVersion=be,H.needsLights&&(Ie.ambientLightColor.value=G.state.ambient,Ie.lightProbe.value=G.state.probe,Ie.directionalLights.value=G.state.directional,Ie.directionalLightShadows.value=G.state.directionalShadow,Ie.spotLights.value=G.state.spot,Ie.spotLightShadows.value=G.state.spotShadow,Ie.rectAreaLights.value=G.state.rectArea,Ie.ltc_1.value=G.state.rectAreaLTC1,Ie.ltc_2.value=G.state.rectAreaLTC2,Ie.pointLights.value=G.state.point,Ie.pointLightShadows.value=G.state.pointShadow,Ie.hemisphereLights.value=G.state.hemi,Ie.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ie.spotLightMatrix.value=G.state.spotLightMatrix,Ie.spotLightMap.value=G.state.spotLightMap,Ie.pointShadowMatrix.value=G.state.pointShadowMatrix),H.currentProgram=$e,H.uniformsList=null,$e}function Gu(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=ar.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Hu(T,z){let X=M.get(T);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function rp(T,z,X,H,G){z.isScene!==!0&&(z=ht),F.resetTextureUnits();let me=z.fog,be=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?z.environment:null,ge=N===null?S.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Xt,Se=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ae=Z.get(H.envMap||be,Se),He=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,$e=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ie=!!X.morphAttributes.position,_t=!!X.morphAttributes.normal,Rt=!!X.morphAttributes.color,Et=Fn;H.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Et=S.toneMapping);let yt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,qt=yt!==void 0?yt.length:0,we=M.get(H),un=A.state.lights;if(Te===!0&&(Le===!0||T!==O)){let Vt=T===O&&H.id===k;ae.setState(H,T,Vt)}let ut=!1;H.version===we.__version?(we.needsLights&&we.lightsStateVersion!==un.state.version||we.outputColorSpace!==ge||G.isBatchedMesh&&we.batching===!1||!G.isBatchedMesh&&we.batching===!0||G.isBatchedMesh&&we.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&we.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&we.instancing===!1||!G.isInstancedMesh&&we.instancing===!0||G.isSkinnedMesh&&we.skinning===!1||!G.isSkinnedMesh&&we.skinning===!0||G.isInstancedMesh&&we.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&we.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&we.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&we.instancingMorph===!1&&G.morphTexture!==null||we.envMap!==Ae||H.fog===!0&&we.fog!==me||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ae.numPlanes||we.numIntersection!==ae.numIntersection)||we.vertexAlphas!==He||we.vertexTangents!==$e||we.morphTargets!==Ie||we.morphNormals!==_t||we.morphColors!==Rt||we.toneMapping!==Et||we.morphTargetsCount!==qt)&&(ut=!0):(ut=!0,we.__version=H.version);let An=we.currentProgram;ut===!0&&(An=ua(H,z,G));let kn=!1,qi=!1,Ts=!1,Mt=An.getUniforms(),Wt=we.uniforms;if(re.useProgram(An.program)&&(kn=!0,qi=!0,Ts=!0),H.id!==k&&(k=H.id,qi=!0),kn||O!==T){re.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Mt.setValue(I,"projectionMatrix",T.projectionMatrix),Mt.setValue(I,"viewMatrix",T.matrixWorldInverse);let Si=Mt.map.cameraPosition;Si!==void 0&&Si.setValue(I,Ye.setFromMatrixPosition(T.matrixWorld)),ee.logarithmicDepthBuffer&&Mt.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Mt.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),O!==T&&(O=T,qi=!0,Ts=!0)}if(we.needsLights&&(un.state.directionalShadowMap.length>0&&Mt.setValue(I,"directionalShadowMap",un.state.directionalShadowMap,F),un.state.spotShadowMap.length>0&&Mt.setValue(I,"spotShadowMap",un.state.spotShadowMap,F),un.state.pointShadowMap.length>0&&Mt.setValue(I,"pointShadowMap",un.state.pointShadowMap,F)),G.isSkinnedMesh){Mt.setOptional(I,G,"bindMatrix"),Mt.setOptional(I,G,"bindMatrixInverse");let Vt=G.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),Mt.setValue(I,"boneTexture",Vt.boneTexture,F))}G.isBatchedMesh&&(Mt.setOptional(I,G,"batchingTexture"),Mt.setValue(I,"batchingTexture",G._matricesTexture,F),Mt.setOptional(I,G,"batchingIdTexture"),Mt.setValue(I,"batchingIdTexture",G._indirectTexture,F),Mt.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&Mt.setValue(I,"batchingColorTexture",G._colorsTexture,F));let Mi=X.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&xe.update(G,X,An),(qi||we.receiveShadow!==G.receiveShadow)&&(we.receiveShadow=G.receiveShadow,Mt.setValue(I,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&z.environment!==null&&(Wt.envMapIntensity.value=z.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=Jv()),qi&&(Mt.setValue(I,"toneMappingExposure",S.toneMappingExposure),we.needsLights&&ap(Wt,Ts),me&&H.fog===!0&&Re.refreshFogUniforms(Wt,me),Re.refreshMaterialUniforms(Wt,H,Fe,ue,A.state.transmissionRenderTarget[T.id]),ar.upload(I,Gu(we),Wt,F)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ar.upload(I,Gu(we),Wt,F),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Mt.setValue(I,"center",G.center),Mt.setValue(I,"modelViewMatrix",G.modelViewMatrix),Mt.setValue(I,"normalMatrix",G.normalMatrix),Mt.setValue(I,"modelMatrix",G.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Vt=H.uniformsGroups;for(let Si=0,As=Vt.length;Si<As;Si++){let Wu=Vt[Si];ve.update(Wu,An),ve.bind(Wu,An)}}return An}function ap(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function op(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(T,z,X){let H=M.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),M.get(T.texture).__webglTexture=z,M.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let X=M.get(T);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0};let lp=I.createFramebuffer();this.setRenderTarget=function(T,z=0,X=0){N=T,E=z,L=X;let H=null,G=!1,me=!1;if(T){let ge=M.get(T);if(ge.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(I.FRAMEBUFFER,ge.__webglFramebuffer),V.copy(T.viewport),B.copy(T.scissor),j=T.scissorTest,re.viewport(V),re.scissor(B),re.setScissorTest(j),k=-1;return}else if(ge.__webglFramebuffer===void 0)F.setupRenderTarget(T);else if(ge.__hasExternalTextures)F.rebindTextures(T,M.get(T.texture).__webglTexture,M.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let He=T.depthTexture;if(ge.__boundDepthTexture!==He){if(He!==null&&M.has(He)&&(T.width!==He.image.width||T.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(T)}}let Se=T.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(me=!0);let Ae=M.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ae[z])?H=Ae[z][X]:H=Ae[z],G=!0):T.samples>0&&F.useMultisampledRTT(T)===!1?H=M.get(T).__webglMultisampledFramebuffer:Array.isArray(Ae)?H=Ae[X]:H=Ae,V.copy(T.viewport),B.copy(T.scissor),j=T.scissorTest}else V.copy(K).multiplyScalar(Fe).floor(),B.copy(ie).multiplyScalar(Fe).floor(),j=se;if(X!==0&&(H=lp),re.bindFramebuffer(I.FRAMEBUFFER,H)&&re.drawBuffers(T,H),re.viewport(V),re.scissor(B),re.setScissorTest(j),G){let ge=M.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,ge.__webglTexture,X)}else if(me){let ge=z;for(let Se=0;Se<T.textures.length;Se++){let Ae=M.get(T.textures[Se]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Se,Ae.__webglTexture,X,ge)}}else if(T!==null&&X!==0){let ge=M.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ge.__webglTexture,X)}k=-1},this.readRenderTargetPixels=function(T,z,X,H,G,me,be,ge=0){if(!(T&&T.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=M.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&be!==void 0&&(Se=Se[be]),Se){re.bindFramebuffer(I.FRAMEBUFFER,Se);try{let Ae=T.textures[ge],He=Ae.format,$e=Ae.type;if(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ge),!ee.textureFormatReadable(He)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable($e)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-H&&X>=0&&X<=T.height-G&&I.readPixels(z,X,H,G,fe.convert(He),fe.convert($e),me)}finally{let Ae=N!==null?M.get(N).__webglFramebuffer:null;re.bindFramebuffer(I.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(T,z,X,H,G,me,be,ge=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=M.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&be!==void 0&&(Se=Se[be]),Se)if(z>=0&&z<=T.width-H&&X>=0&&X<=T.height-G){re.bindFramebuffer(I.FRAMEBUFFER,Se);let Ae=T.textures[ge],He=Ae.format,$e=Ae.type;if(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ge),!ee.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ie=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ie),I.bufferData(I.PIXEL_PACK_BUFFER,me.byteLength,I.STREAM_READ),I.readPixels(z,X,H,G,fe.convert(He),fe.convert($e),0);let _t=N!==null?M.get(N).__webglFramebuffer:null;re.bindFramebuffer(I.FRAMEBUFFER,_t);let Rt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await cf(I,Rt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ie),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,me),I.deleteBuffer(Ie),I.deleteSync(Rt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,X=0){let H=Math.pow(2,-X),G=Math.floor(T.image.width*H),me=Math.floor(T.image.height*H),be=z!==null?z.x:0,ge=z!==null?z.y:0;F.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,be,ge,G,me),re.unbindTexture()};let cp=I.createFramebuffer(),up=I.createFramebuffer();this.copyTextureToTexture=function(T,z,X=null,H=null,G=0,me=0){let be,ge,Se,Ae,He,$e,Ie,_t,Rt,Et=T.isCompressedTexture?T.mipmaps[me]:T.image;if(X!==null)be=X.max.x-X.min.x,ge=X.max.y-X.min.y,Se=X.isBox3?X.max.z-X.min.z:1,Ae=X.min.x,He=X.min.y,$e=X.isBox3?X.min.z:0;else{let Wt=Math.pow(2,-G);be=Math.floor(Et.width*Wt),ge=Math.floor(Et.height*Wt),T.isDataArrayTexture?Se=Et.depth:T.isData3DTexture?Se=Math.floor(Et.depth*Wt):Se=1,Ae=0,He=0,$e=0}H!==null?(Ie=H.x,_t=H.y,Rt=H.z):(Ie=0,_t=0,Rt=0);let yt=fe.convert(z.format),qt=fe.convert(z.type),we;z.isData3DTexture?(F.setTexture3D(z,0),we=I.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(F.setTexture2DArray(z,0),we=I.TEXTURE_2D_ARRAY):(F.setTexture2D(z,0),we=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment);let un=I.getParameter(I.UNPACK_ROW_LENGTH),ut=I.getParameter(I.UNPACK_IMAGE_HEIGHT),An=I.getParameter(I.UNPACK_SKIP_PIXELS),kn=I.getParameter(I.UNPACK_SKIP_ROWS),qi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Et.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Et.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ae),I.pixelStorei(I.UNPACK_SKIP_ROWS,He),I.pixelStorei(I.UNPACK_SKIP_IMAGES,$e);let Ts=T.isDataArrayTexture||T.isData3DTexture,Mt=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let Wt=M.get(T),Mi=M.get(z),Vt=M.get(Wt.__renderTarget),Si=M.get(Mi.__renderTarget);re.bindFramebuffer(I.READ_FRAMEBUFFER,Vt.__webglFramebuffer),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,Si.__webglFramebuffer);for(let As=0;As<Se;As++)Ts&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,M.get(T).__webglTexture,G,$e+As),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,M.get(z).__webglTexture,me,Rt+As)),I.blitFramebuffer(Ae,He,be,ge,Ie,_t,be,ge,I.DEPTH_BUFFER_BIT,I.NEAREST);re.bindFramebuffer(I.READ_FRAMEBUFFER,null),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||M.has(T)){let Wt=M.get(T),Mi=M.get(z);re.bindFramebuffer(I.READ_FRAMEBUFFER,cp),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,up);for(let Vt=0;Vt<Se;Vt++)Ts?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Wt.__webglTexture,G,$e+Vt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Wt.__webglTexture,G),Mt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mi.__webglTexture,me,Rt+Vt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Mi.__webglTexture,me),G!==0?I.blitFramebuffer(Ae,He,be,ge,Ie,_t,be,ge,I.COLOR_BUFFER_BIT,I.NEAREST):Mt?I.copyTexSubImage3D(we,me,Ie,_t,Rt+Vt,Ae,He,be,ge):I.copyTexSubImage2D(we,me,Ie,_t,Ae,He,be,ge);re.bindFramebuffer(I.READ_FRAMEBUFFER,null),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Mt?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(we,me,Ie,_t,Rt,be,ge,Se,yt,qt,Et.data):z.isCompressedArrayTexture?I.compressedTexSubImage3D(we,me,Ie,_t,Rt,be,ge,Se,yt,Et.data):I.texSubImage3D(we,me,Ie,_t,Rt,be,ge,Se,yt,qt,Et):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,me,Ie,_t,be,ge,yt,qt,Et.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,me,Ie,_t,Et.width,Et.height,yt,Et.data):I.texSubImage2D(I.TEXTURE_2D,me,Ie,_t,be,ge,yt,qt,Et);I.pixelStorei(I.UNPACK_ROW_LENGTH,un),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ut),I.pixelStorei(I.UNPACK_SKIP_PIXELS,An),I.pixelStorei(I.UNPACK_SKIP_ROWS,kn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qi),me===0&&z.generateMipmaps&&I.generateMipmap(we),re.unbindTexture()},this.initRenderTarget=function(T){M.get(T).__webglFramebuffer===void 0&&F.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?F.setTextureCube(T,0):T.isData3DTexture?F.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?F.setTexture2DArray(T,0):F.setTexture2D(T,0),re.unbindTexture()},this.resetState=function(){E=0,L=0,N=null,re.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}}});function ra(i,{audio:e,impulse:t,pulse:n}){let{sub:s,bass:r,lowMid:a,upperMid:o,sustain:l,treble:c}=e;i.set(Math.min(1,.65*r+.52*s),Math.min(1,.67*a+.52*l),Math.max(t,n),Math.min(1,.85*c+.38*o))}function vs(i,e){let t=i.findLastIndex(r=>e>=r);if(t<0)return{index:t,entry:0,blend:0};let n=i[t],s=Math.min(1,(e-n)/2.45);return{index:t,entry:n,blend:s*s*(3-2*s)}}function Vi({bands:i},{audio:e,impulse:t,pulse:n}){let s=t*(i.impulse??0)+n*(i.pulse??0);for(let r in e)s+=e[r]*(i[r]??0);return 1-(1-Math.min(1,s))**1.55}function aa(i,e){let{audio:t,impulse:n,pulse:s}=e,r=.28*Math.max(t.sub??0,t.bass??0,t.lowMid??0,t.treble??0,t.sustain??0,n,s);return Math.sqrt(Math.max(r,Vi(i,e)))}function Gi(i,e){let{position:t,uv:n}=i.attributes,s=new Float32Array(t.count*3),r=new Map,a=it(),o=new P;for(let l=0;l<t.count;l++){let c=1-n.getY(l),u=r.get(c);u||(u=e.at(c,a).position.clone(),r.set(c,u)),o.fromBufferAttribute(t,l).sub(u).negate().normalize().toArray(s,l*3)}i.setAttribute("wallNormal",new et(s,3))}function ii(i){let e=i.waveFronts.value,t=i.waveStrengths.value,n=l=>1-(1-Math.min(1,l))**1.85,s=0,r=0,a=0,o=1;return({audio:l,time:c,dt:u,wallTime:f=c,wallDt:h=u,flight:d,impulse:g,pulse:x,beat:m,audible:p})=>{i.time.value=f,i.musicTime.value+=h;let v=Math.max(.85*l.percussion,l.accent,x);i.energy.value.set(n(.92*l.sub+.81*l.bass+.18*l.lowMid),n(.42*l.sustain+.67*l.lowMid+.24*l.upperMid),n(Math.max(g,v)),n(.69*l.treble+.38*l.upperMid)),e.addScalar(15.5*h),t.multiplyScalar(Math.exp(-u/(p===!1?.1:.95))),o+=u;let y=m!==r&&g>0,b=v>.14&&v>a+.045;p!==!1&&o>=.15&&(y||b)&&(e.setComponent(s,d.distance-2.8),t.setComponent(s,n(Math.max(g,1.3*v))),s=(s+1)%3,o=0),r=m,a=p===!1?0:v}}var an,gn,it,on=zn(()=>{At();an=`
  uniform vec3 waveFronts, waveStrengths;
  float wallWave(float distance, float angle) {
    vec3 reach = waveFronts - distance + .47 * sin(3.0 * angle);
    vec3 heads = exp(-1.1 * reach * reach);
    vec3 tails = (1.0 - smoothstep(.3, 5.2, reach)) * smoothstep(-.4, .45, reach);
    return min(1.0, dot(heads * .78 + tails * .26, waveStrengths));
  }
`,gn=`
  vec3 surfaceResponse(float d, float angle, float t, vec4 bands) {
    float pressure = .62 + .38 * sin(d * .48 - t * 2.35 + angle * 3.0);
    float flow = .57 + .43 * cos(angle * 4.0 - d * .26 + t * 1.65 + .57 * sin(d * .21 + angle * 2.0));
    float sheen = .58 + .42 * sin(angle * 7.0 + d * .73 - t * 3.12);
    return vec3(pressure, flow, sheen) * bands.xyw;
  }
`;it=()=>({position:new P,right:new P,up:new P,forward:new P})});function sd(i,e){let t=new Ce(-400,0,-400,0),n=0,s=0;return{fronts:t,update(r,a,o,l,c){let u=Math.exp(-o/(c?e:.1));t.set(t.x+i*l,t.y*u,t.z+i*l,t.w*u),s-=o,r>.15&&r>n+.035&&s<=0&&(t.set(a,r,t.x,t.y),s=.1),n=r}}}function ri(i){let e=new Ce,t=new Ce,n=sd(10.2,1.1),s=sd(23,.51);return{uniforms:{articulation:{value:e},recordPlacement:{value:t},recordShape:{value:new Ce(...id[i]??id.quantum)},noteFronts:{value:n.fronts},airFronts:{value:s.fronts}},update({audio:r,dt:a,wallDt:o=a,flight:l,audible:c}){if(a<=0)return;let u=c!==!1,{noteBody:f=0,noteAttack:h=0,noteRegister:d=0,notePan:g=0,airTexture:x=0,airHit:m=0}=u?r:{};e.set(f,h,x,m),t.set(d,g,t.z+o*(2.6*f+.8*h),t.w+o*(3.4*x+3.1*m)),n.update(h,l.distance-2.4,a,o,u),s.update(m,l.distance-1.1,a,o,u)}}}var Ct,id,xn,dr=zn(()=>{At();Ct={stream:0,tiles:1,rings:2,facets:3},id={"lego-world":[Ct.tiles,14,.72,.12],underwater:[Ct.stream,5,.36,-.61],space:[Ct.rings,7,.45,.29],sky:[Ct.stream,3,.16,-.36],quantum:[Ct.rings,11,.65,.37],glass:[Ct.facets,9,.53,-.27],light:[Ct.stream,6,.78,.68],subatomic:[Ct.rings,12,1.03,-.44],"acid-tunnel":[Ct.stream,7,.62,.83],"digital-forest":[Ct.stream,8,.49,-.48],motherboard:[Ct.tiles,8,.98,0],iceberg:[Ct.facets,6,.42,-.14],"molecular-rings":[Ct.rings,8,1.55,.28],"sunflower-garden":[Ct.rings,7,1.1,-.47],"living-pebbles":[Ct.rings,9,1.02,.1],"golden-facets":[Ct.facets,11,1.15,.41],"nebula-ascent":[Ct.stream,4,.31,.75],"storm-passage":[Ct.stream,9,.69,-1.02],"chrome-corkscrew":[Ct.facets,8,.81,.94],"cosmic-masonry":[Ct.tiles,12,2.24,.18],"blue-slalom":[Ct.stream,7,.54,-.67],"silver-multiverse":[Ct.facets,10,.91,-.52]},xn=`
  uniform vec4 articulation, recordPlacement, recordShape, noteFronts, airFronts;

  float recordWave(float d, vec4 fronts, float width) {
    vec2 gap = (vec2(d) - fronts.xz) / width;
    return min(1.0, dot(exp(-gap * gap), fronts.yw));
  }

  float recordRelief(float d, float angle) {
    float lean = recordShape.w;
    float steer = cos(angle - recordPlacement.y * 1.0);
    float contour = sin(angle * recordShape.y + d * recordShape.z * lean
                        - recordPlacement.z - 3.2 * recordPlacement.x);
    return .31 * articulation.x * contour * (.70 + .30 * steer)
      + .26 * recordWave(d + lean * steer, noteFronts, 2.6) * contour;
  }

  vec4 recordDetail(float d, float angle) {
    float lean = recordShape.w;
    float noteHeight = recordPlacement.x;
    float steering = .62 + .38 * cos(angle - recordPlacement.y * 1.35 - .5);
    float x = angle * recordShape.y;
    float y = d * recordShape.z;
    float swing = sin(y * .48 + recordPlacement.z);
    vec2 cell = vec2(x + lean * swing + 2.5 * noteHeight, y - recordPlacement.z * .42);
    vec2 tileCoord = abs(fract(cell / 6.2831853) - .5);
    float face = .5 + .5 * cos(cell.x + lean * cell.y + .7 * swing);
    float grain = .5 + .5 * cos(2.0 * cell.x - 3.0 * cell.y + recordPlacement.w);
    if (recordShape.x == 1.0) {
      face = 1.0 - smoothstep(.29, .48, max(tileCoord.x, tileCoord.y));
      grain *= smoothstep(.18, .46, tileCoord.x);
    } else if (recordShape.x == 2.0) {
      float radius = length(tileCoord * vec2(1.0, 1.24));
      face = 1.0 - smoothstep(.061, .19, abs(radius - .32));
      grain *= .32 + .68 * face;
    } else if (recordShape.x == 3.0) {
      face = .22 + .78 * (1.0 - smoothstep(.21, .53, tileCoord.x + tileCoord.y));
      grain *= .25 + .75 * abs(cos(cell.x + cell.y));
    }
    float strike = recordWave(d + 1.45 * sin(angle * 3.0 + noteHeight * 3.0), noteFronts, 2.6);
    float spray = recordWave(d - .85 * cos(angle * 5.0), airFronts, 1.65);
    return vec4(articulation.x * steering * (.22 + .78 * face),
      (.20 * articulation.y + .80 * strike) * (.20 + .80 * face) * steering,
      articulation.z * (.12 + .88 * grain * grain),
      (.31 * articulation.w + .69 * spray) * grain * grain);
  }
`});var xl,Pu,Cd,Rd=zn(()=>{on();xl=[{name:"Bass swell",shape:0,speed:.85,turn:2,tint:4385727,bands:{sub:.88,bass:.42}},{name:"Treble rain",shape:1,speed:1.48,turn:7,tint:9358335,bands:{treble:.92,upperMid:.36}},{name:"Drum fronts",shape:2,speed:1.18,turn:3,tint:15520107,bands:{impulse:.83,percussion:.62}},{name:"Sustained ribbons",shape:3,speed:.7,turn:-3,tint:6942104,bands:{sustain:.64,lowMid:.66}},{name:"Crosscurrents",shape:4,speed:1.12,turn:4,tint:6532351,bands:{bass:.68,upperMid:.55}},{name:"Coral bloom",shape:0,speed:.56,turn:-2,tint:15048423,bands:{crescendo:1.05,sustain:.52}},{name:"Bass spiral",shape:4,speed:.94,turn:-5,tint:5368300,bands:{sub:.64,lowMid:.64}},{name:"Prismatic glints",shape:1,speed:.9,turn:-9,tint:11969535,bands:{upperMid:.72,treble:.57}},{name:"Percussion echoes",shape:2,speed:.73,turn:-5,tint:16755329,bands:{pulse:.67,accent:.77,impulse:.3}},{name:"Descending curtains",shape:3,speed:.52,turn:2,tint:12840571,bands:{lowMid:.85,sustain:.47}}],Pu=`
  float reefCrest(float phase, float sharpness) {
    return pow(.5 + .5 * sin(phase), sharpness);
  }
  float reefMotion(float shape, float d, float angle, float phase, float turn) {
    if (shape < .5) {
      return .34 + .66 * reefCrest(d * .56 - phase * 2.2 + angle * turn, 2.8);
    }
    if (shape < 1.5) {
      return .10 + .90 * reefCrest(d * 2.3 + phase * 4.1 + angle * turn, 8.0)
                  * reefCrest(d * 3.1 - phase * 5.3 - angle * turn * 2.0, 3.0);
    }
    if (shape < 2.5) {
      float crest = fract(d * .205 - phase * .92 + .12 * sin(angle * turn));
      float leading = (crest - .25) * 7.0;
      float wake = (crest - .59) * 6.0;
      return .12 + .72 * exp(-leading * leading) + .16 * exp(-wake * wake);
    }
    if (shape < 3.5) {
      return reefCrest(d * .30 + angle * turn - phase * 3.1, 4.0)
              * (.62 + .38 * sin(d * .18 + angle * 3.0 + phase));
    }
    float nearSide = .5 + .5 * sin(angle);
    return mix(reefCrest(d * .78 - phase * 4.2 + angle * turn, 3.0),
               reefCrest(d * .64 + phase * 3.7 - angle * turn, 3.0), nearSide);
  }
`,Cd=`
  vec3 passageMotion(float mode, float d, float a, float phase, float beatWave) {
    if (mode < .5) {
      float swell = sin(d * .53 - phase * 3.2);
      float crest = reefCrest(d * .53 - phase * 3.2 + .75 * sin(a * 2.0), 2.5);
      return vec3(swell, .22 * sin(a * 2.0 + phase), .20 + 1.05 * crest);
    }
    if (mode < 1.5) {
      vec2 drops = fract(vec2(a * 2.546 - phase * 1.7 + .25 * sin(d), d * .72 + .26 * sin(a * 9.0))) - .5;
      float rain = 1.0 - smoothstep(.10, .45, length(drops * vec2(.65, 1.55)));
      return vec3(.23 * sin(phase * 2.2 + d), -.76 * rain, .17 + rain * 1.53);
    }
    if (mode < 2.5) {
      float sheet = reefCrest(d * 1.46 - phase * 6.4 + .25 * sin(a * 3.0), 10.0);
      float rings = max(beatWave, .42 * sheet);
      return vec3(.75 * rings, .82 * rings * sin(d * 2.1 - phase * 6.4), .09 + 1.65 * rings);
    }
    if (mode < 3.5) {
      float ribbonPhase = a * 4.0 + d * .17 - phase * 2.0 + sin(d * .47 - phase * 3.3);
      float ribbon = reefCrest(ribbonPhase, 3.6);
      return vec3(.64 * sin(ribbonPhase), .25 * cos(a * 2.0 - phase), .12 + 1.4 * ribbon);
    }
    if (mode < 4.5) {
      float opposing = mix(sin(d * .77 - phase * 5.2 + a * 2.0),
        sin(d * .77 + phase * 5.2 - a * 2.0), smoothstep(-.40, .40, cos(a)));
      return vec3(.77 * opposing, .75 * cos(a) * opposing, .08 + 1.38 * pow(abs(opposing), 3.0));
    }
    if (mode < 5.5) {
      float petals = (.50 + .50 * sin(d * .45 + a * 5.0 + phase * 2.1))
        * reefCrest(d * .64 - a * 3.0 - phase * 2.8, 2.5);
      float body = sin(d * .30 + phase * 2.3);
      return vec3(.42 * body + .68 * petals, .78 * cos(a * 4.0) * petals, .16 + 1.44 * petals);
    }
    if (mode < 6.5) {
      float coil = a * 3.0 - d * .65 + phase * 6.1;
      return vec3(.96 * sin(coil), .82 * cos(coil), .07 + 1.38 * reefCrest(coil, 5.0));
    }
    if (mode < 7.5) {
      float prismA = a * 11.0 + d * 1.64 + phase * 4.5;
      float prismB = a * 9.0 - d * 1.33 - phase * 3.8;
      float prism = reefCrest(prismA, 4.5) * reefCrest(prismB, 4.5);
      return vec3(.28 * sin(prismA), .47 * sin(prismB), .11 + 1.68 * prism);
    }
    if (mode < 8.5) {
      float wedge = 3.9 * abs(sin(a * .5));
      float arrival = d * 1.27 + wedge - phase * 6.3;
      float echo = reefCrest(arrival, 9.0) + .55 * reefCrest(arrival - .85, 10.0);
      return vec3(.50 * echo, .89 * sin(arrival) * echo, .10 + echo * (.64 + .74 * beatWave));
    }
    float curtain = a * 5.0 - d * .27 + phase * 2.5;
    float sweep = reefCrest(curtain + .65 * sin(d * .49 + phase * 2.0), 2.8);
    return vec3(.28 * sin(a + phase), -.86 * sweep, .16 + 1.45 * sweep);
  }

  vec3 passageSample(vec4 passage, float d, float angle, float beatWave) {
    if (passage.w <= .001) return vec3(0.0);
    return passage.w * passageMotion(passage.y, d - passage.x, angle, passage.z, beatWave);
  }
`});var Pd={};Al(Pd,{underwater:()=>w_});function T_(i,e,t){return new qe({side:dt,uniforms:{art:{value:i},time:{value:0},musicTime:{value:0},exit:{value:e},energy:{value:new Ce},waveFronts:{value:new P},waveStrengths:{value:new P},passages:{value:[new Ce,new Ce]},passageColors:{value:[new Q(0),new Q(0)]},passageBlend:{value:0},...t.uniforms},vertexShader:`
      attribute vec3 wallNormal;
      uniform vec4 energy;
      uniform float musicTime;
      varying vec2 routeUV;
      varying float depth;
      ${an}
      ${Id}
      ${xn}
      void main() {
        routeUV = vec2(uv.x, 1.0 - uv.y);
        float distance = routeUV.y;
        float angle = routeUV.x * 6.2831853;
        float roll = sin(.84 * distance - 4.1 * musicTime + 3.0 * angle);
        float wave = wallWave(distance, angle);
        float branch = waterBlend(distance);
        float flex = .32 * energy.x * roll + .28 * wave + recordRelief(distance, angle);
        flex += .48 * mix(passageSample(passages[0], distance, angle, wave).x,
          passageSample(passages[1], distance, angle, wave).x, branch);
        vec4 view = modelViewMatrix * vec4(position + flex * wallNormal, 1.0);
        depth = -view.z;
        gl_Position = projectionMatrix * view;
      }`,fragmentShader:`
      uniform sampler2D art;
      uniform vec4 energy;
      uniform float time, musicTime, exit;
      uniform vec3 passageColors[2];
      varying vec2 routeUV;
      varying float depth;
      ${an}
      ${Id}
      ${gn}
      ${xn}
      float crest(float phase) { return pow(.5 + .5 * sin(phase), 5.0); }
      vec2 mirrorArtwork(vec2 uv) { return 1.0 - abs(mod(uv, 2.0) - 1.0); }
      void main() {
        float d = routeUV.y;
        if (d > exit) discard;
        float angle = routeUV.x * 6.2831853;
        float front = wallWave(d, angle);
        vec3 surface = surfaceResponse(d, angle, musicTime, energy);
        vec4 detail = recordDetail(d, angle);
        float bend = .19 * sin(d * .066) + .043 * sin(time * 1.35);
        float current = sin(d * .49 - musicTime * 3.9 + angle * 3.0);
        float undertow = sin(d * .31 + musicTime * 2.7 - angle * 5.0);
        float branch = waterBlend(d);
        vec3 olderCurrent = passageSample(passages[0], d, angle, front);
        vec3 newerCurrent = passageSample(passages[1], d, angle, front);
        vec3 waterMotion = mix(olderCurrent, newerCurrent, branch);
        vec3 passageLight = mix(olderCurrent.z * passageColors[0], newerCurrent.z * passageColors[1], branch);
        float drive = mix(passages[0].w, passages[1].w, branch);
        vec3 atmosphere = mix(passages[0].w * passageColors[0], passages[1].w * passageColors[1], branch);
        float flow = angle + bend + .095 * energy.x * current - .10 * front + .42 * waterMotion.x;
        float reach = .34 + .14 * cos(d * .47) + .047 * energy.y * undertow;
        vec2 uv = .5 + vec2(.97 * cos(flow), -.82 * sin(flow)) * reach;
        uv += vec2(current, undertow) * (.012 * energy.y + .018 * front);
        uv += waterMotion.xy * vec2(.094, .117);
        uv += vec2(.045 * (surface.x - .62 * energy.x) + .019 * front,
          .060 * (surface.y - .57 * energy.y) + .028 * surface.z * undertow);
        uv += vec2(.057 * detail.x * current - .023 * detail.y, .037 * detail.y * undertow + .016 * detail.w);
        vec3 city = texture2D(art, mirrorArtwork(uv)).rgb;
        float shafts = crest(d * .54 + angle * 4.0 - time * 1.16);
        float weave = crest(d * .91 + angle * 7.0 + .95 * sin(angle * 4.0 - musicTime * 2.5) - musicTime * 5.1);
        float crossing = crest(d * .58 - angle * 11.0 + musicTime * 3.8);
        float caustic = weave * (.34 + .66 * crossing);
        float purple = crest(d * .72 - angle * 5.0 - musicTime * 3.3) * energy.w;
        // The beds of reef across the passage hold their position even when
        // the faster refracted light and ripples are active.
        float shelves = crest(d * .42 + .37 * sin(3.0 * angle));
        vec3 water = city * vec3(.56, .96, 1.02) * (.86 + .22 * shafts - .30 * shelves + .25 * energy.x * current);
        water += city * vec3(.46,.93,1.) * (.36 * surface.x + .46 * surface.y + .32 * surface.z);
        water += mix(vec3(.012,.13,.18), vec3(.025,.25,.19), .5 + .5 * undertow)
          * (.48 * surface.x + .55 * surface.y + .42 * surface.z + .40 * front);
        water += vec3(.009, .094, .123) * (.40 + .9 * shafts);
        water += vec3(.025, .48, .42) * (caustic * (.14 + .30 * energy.y) + front * (.12 + .26 * shafts));
        water += vec3(.17, .058, .29) * (purple * .19 + front * energy.z * .17);
        water += vec3(.018, .35, .29) * detail.x * (.48 + .52 * shafts);
        water += vec3(.06, .38, .52) * detail.y * (.54 + .46 * crossing);
        water += vec3(.32, .53, .58) * (.34 * detail.z + .56 * detail.w) * (.61 + .39 * caustic);
        water *= 1.0 - .34 * drive + .45 * atmosphere;
        water += .38 * passageLight;
        water = mix(water, vec3(.008, .076, .105), .72 * smoothstep(13.0, 76.0, depth));
        gl_FragColor = vec4(water, 1.0);
        #include <colorspace_fragment>
      }`})}function A_(i,e,t,n,s,r,a){let o=n===0,l=[2774103,4350812,5003368],c=[7792596,6528956,9799900],u=n%l.length,{position:f,right:h,up:d,forward:g}=e.at(t,it()),x=new Tt;x.position.copy(f),x.quaternion.setFromRotationMatrix(new De().makeBasis(h,d,g.negate())),i.add(x),x.rotation.z+=.19*Math.sin(n*2.18);let m=new Xe(s,new Yn({color:l[u],roughness:.88,flatShading:!0,emissive:c[u],emissiveIntensity:.075,vertexColors:!0}));m.scale.set(o?1:.98+.03*Math.sin(n*2.36),o?1:.96+.05*Math.cos(n*1.49),o?1.22:1),x.add(m);let p=new Ht(r,new Yn({roughness:.93,flatShading:!0}),26);p.frustumCulled=!1;let v=new tt,y=new Q,b=[3636341,5534058,7902082,8477557,8092760];for(let D=0;D<p.count;D++){let E=D*2*Math.PI/p.count,L=.55+.45*Math.sin(E*3+n),N=e.radius-.2+.22*Math.sin(D*2.18+n);v.position.set(Math.cos(E)*N,Math.sin(E)*N,.17+.44*Math.sin(D*6.9+n)),v.rotation.set(E+D,.55*Math.cos(D*6.3),E*2.2),v.scale.set(.32+.48*L,.24+.44*L,.34+.3*L),v.updateMatrix(),p.setMatrixAt(D,v.matrix),p.setColorAt(D,y.setHex(b[(D+n)%b.length]))}x.add(p);let A=[],w=new Float32Array(97);for(let D=0;D<w.length;D++){let E=D*Math.PI/48,L=e.radius-.86+.12*Math.sin(4*E)+.085*Math.cos(9*E);A.push(new P(L*Math.cos(E),L*Math.sin(E),.35+.1*Math.sin(3*E))),w[D]=E}let C=new nt().setFromPoints(A);C.setAttribute("rimAngle",new et(w,1));let _=new Q(a.tint),S=new qn(C,new qe({transparent:!0,depthWrite:!1,blending:rn,uniforms:{color:{value:new Q(c[u])},tint:{value:_},motion:{value:new P(a.shape,a.turn,0)},amount:{value:0},idle:{value:o?.6:.36}},vertexShader:`
      attribute float rimAngle;
      varying float angle;
      void main() {
        angle = rimAngle;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform vec3 color, tint, motion;
      uniform float amount, idle;
      varying float angle;
      ${Pu}
      void main() {
        float glow = amount * reefMotion(motion.x, .0, angle, motion.z, motion.y);
        gl_FragColor = vec4(mix(color, tint, glow), idle + .65 * glow);
        #include <colorspace_fragment>
      }`}));return m.material.emissive.copy(_),x.add(S),{distance:t,response:a,tintColor:_,update(D,E,L){x.visible=t>D.distance-15&&t<D.distance+63,x.visible&&(S.material.uniforms.motion.value.z=E*a.speed+n*1.71,S.material.uniforms.amount.value=L,m.material.emissiveIntensity=.075+.28*L)}}}function E_(i,e){let t=new gi(e.radius-.44,.54,9,72),n=t.attributes.position,s=new et(new Float32Array(n.count*3),3);for(let o=0;o<n.count;o++){let l=n.getX(o),c=n.getY(o),u=n.getZ(o),f=Math.atan2(c,l),h=.12*Math.sin(f*4)+.085*Math.cos(f*9),d=Math.hypot(l,c),g=1+h/d,x=.71+.14*Math.sin(f*14+u*8)+.11*Math.sin(f*29-u*11);n.setXYZ(o,l*g,c*g,u+.18*Math.sin(f*3)),s.setXYZ(o,x*.91,x,x*.95)}t.setAttribute("color",s),t.computeVertexNormals();let r=new os(1,0),a=new cs(12447463,1.55);return a.position.set(-4,6,3),i.add(a,new Hr(10937567,2505043,1.2)),e.passages.map((o,l)=>A_(i,e,o,l,t,r,xl[l%xl.length]))}function C_(i,e,t){let n=it(),s=new P,r=new Un(1,24,12,0,2*Math.PI,0,.61*Math.PI),a=new gi(.94,.025,5,28).rotateX(Math.PI/2),o=[8100076,10844625,7725007],l=Array.from({length:28},(m,p)=>{let v=new Tt,y=o[p%o.length],b=new Xe(r,new vt({color:y,transparent:!0,opacity:.31,side:dt,depthWrite:!1}));b.scale.y=.55;let A=new Xe(a,new vt({color:y,transparent:!0,opacity:.62,blending:rn,depthWrite:!1}));A.position.y=-.11;let w=Array.from({length:7},()=>{let C=new nt,_=new et(new Float32Array(33),3);C.setAttribute("position",_);let S=new qn(C,new Xn({color:y,transparent:!0,opacity:.56,depthWrite:!1,blending:rn}));return S.frustumCulled=!1,v.add(S),_});return v.add(b,A),i.add(v),{group:v,bell:b,tendrils:w,distance:e.entrance+6+p*10.1}}),c=new Bt(1.25,1.25*t.image.height/t.image.width),u=new vt({map:t,color:9623761,side:dt,alphaTest:.14,alphaToCoverage:!0}),f=Array.from({length:7},(m,p)=>{let v=new Tt;for(let y=0;y<6;y++)v.add(new Xe(c,u));return i.add(v),{group:v,distance:e.entrance+16+p*39,side:p%2?-1:1}}),h=new nt,d=new et(new Float32Array(288),3);h.setAttribute("position",d);let g=new yn(h,new qe({uniforms:{glow:{value:.4}},transparent:!0,depthWrite:!1,vertexShader:`
      varying float size;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * view;
        size = fract(sin(float(gl_VertexID) * 4.17) * 112.1);
        gl_PointSize = clamp((48.0 + size * 74.0) / -view.z, 1.0, 22.0);
      }`,fragmentShader:`
      uniform float glow;
      varying float size;
      void main() {
        vec2 p = gl_PointCoord - .5;
        float r = length(p);
        float rim = (1.0 - smoothstep(.36, .49, r)) * smoothstep(.26, .39, r);
        float shine = 1.0 - smoothstep(.025, .20, length(p - vec2(-.18, -.19)));
        gl_FragColor = vec4(.49, .88, .91, glow * (rim * (.35 + .38 * size) + shine * .60));
        #include <colorspace_fragment>
      }`}));g.frustumCulled=!1,i.add(g);function x(m,p,v,y){e.at(m,n),y.copy(n.position).addScaledVector(n.right,p).addScaledVector(n.up,v)}return({audio:m,flight:p,camera:v,impulse:y},b)=>{for(let[w,{group:C,bell:_,tendrils:S,distance:D}]of l.entries()){if(C.visible=D>p.distance-10&&D<p.distance+63,!C.visible)continue;let E=b*(1.72+.65*m.sustain)+w*1.42,L=.5+.5*Math.sin(E),N=w%2?1:-1;x(D+.62*Math.sin(b*.65+w),N*(2.65+.58*Math.cos(w*6.3)+.23*Math.sin(E)),1.35+1.38*Math.sin(w*1.79),C.position),C.quaternion.copy(v.quaternion),C.rotateX(.21),C.rotateZ(.18*Math.sin(E+w)),C.scale.setScalar(.43+.19*(w%3)+.12*m.sub),_.scale.set(1+.21*L,.52-.11*L,1+.21*L),_.material.opacity=.33+.14*L+.21*m.upperMid;for(let[k,O]of S.entries()){let V=(k-3)*.23;for(let B=0;B<O.count;B++){let j=B/(O.count-1),$=j*(.13+.23*m.lowMid)*Math.sin(E+4.9*j+k);O.setXYZ(B,V+$,-.1-j*(1.42+.33*Math.sin(k*4.11)),.1*Math.cos(E+j*5))}O.needsUpdate=!0}}for(let[w,{group:C,distance:_,side:S}]of f.entries()){if(C.visible=_>p.distance-12&&_<p.distance+64,!C.visible)continue;let D=b*(.67+.42*m.bass)+w*2.8,E=Math.sin(D);for(let[L,N]of C.children.entries()){let k=1+.23*m.percussion;x(_+L*1.14+2.1*E,S*(2.7+.91*E-L*.34*k),(L%2?-.38:.51)+.6*Math.cos(D+L*.44)+S*.56,N.position),N.quaternion.copy(v.quaternion),N.rotateY(.39*Math.sin(D*7.5+L)),N.rotateZ(.12*Math.cos(D+L)-S*.21*y);let O=.43+.09*(L%3);N.scale.set(S*Math.sign(Math.cos(D)||1)*O,O,O)}}let A=Math.floor((p.distance-5)/.56);for(let w=0;w<d.count;w++){let C=A+w,_=C*2.39996,S=(b*.45+C*.732)%1;x(C*.56,(2.4+C%5*.38)*Math.cos(_)+.24*Math.sin(b+_),-3.4+7.1*S,s),d.setXYZ(w,s.x,s.y,s.z)}d.needsUpdate=!0,g.material.uniforms.glow.value=.52+.46*m.treble}}async function R_(i,e,t,{openExit:n=!1}={}){i.background=new Q(402994);let s=e.getObjectByName("Tunnel");if(!s?.geometry.attributes.uv)throw new Error("The Blender export is missing the Underwater tunnel.");let r=new Qt,[a,o]=await Promise.all(["underwater-city.png","mandarinfish.png"].map(b=>r.loadAsync(b)));for(let b of[a,o])b.colorSpace=ft;a.flipY=!1,Gi(s.geometry,t);let l=ri("underwater");s.material=T_(a,n?t.end:t.length+1,l);let c=ii(s.material.uniforms),u=C_(i,t,o),f=E_(i,t),{passages:h,passageColors:d,passageBlend:g,musicTime:x}=s.material.uniforms,m=t.at(t.length,it()),p=new Xe(new as(t.radius+.9,48),new vt({color:2454403,side:dt}));p.position.copy(m.position),p.lookAt(m.position.clone().sub(m.forward)),n||i.add(p);let v=0,y="";return{effectName:()=>y,update(b){v+=b.dt,c(b),l.update(b),u(b,v);for(let C of f)C.update(b.flight,v,Vi(C.response,b));let{index:A,blend:w}=vs(t.passages,b.flight.distance);y=f[A]?.response.name??"",g.value=w;for(let C=0;C<h.value.length;C++){let _=C===0?A-1:A,S=f[_];if(!S){h.value[C].w=0;continue}let{response:D}=S;h.value[C].set(S.distance,_%xl.length,x.value*D.speed+_*1.71,aa(D,b)),d.value[C].copy(S.tintColor)}}}}var w_,Id,Ld=zn(()=>{At();on();dr();Rd();w_={model:"assets/underwater.glb",route:"assets/underwater-route.json",framing:{sway:1.22,lift:1.1,gap:5.85,pitch:.67,bank:.84,gapSwing:1.65,sideSwing:1.37,verticalSwing:.58,lookAhead:.39},install:R_},Id=`
  uniform vec4 passages[2];
  uniform float passageBlend;
  ${Pu}
  ${Cd}
  float waterBlend(float d) {
    return passageBlend * smoothstep(passages[1].x - .5, passages[1].x + 1.35, d);
  }
`});var Ud={};Al(Ud,{orbitResponses:()=>Nd,space:()=>I_});function P_(i,{observer:e,gate:t,axis:n,aperture:s,time:r,airBands:a}){let l=new Float32Array(4200),c=new Float32Array(1400*3);for(let d=0;d<1400;d++){let g=.48+.52*(d+.5)/1400,x=d*2.39996323,m=Math.sqrt(1-g*g);l.set([Math.cos(x)*m,g,Math.sin(x)*m],d*3),c.set([d*.56984%1,d*.7548777%1,d*.82931%1],d*3)}let u=new nt;u.setAttribute("position",new et(l,3)),u.setAttribute("variation",new et(c,3));let f=new qe({transparent:!0,depthWrite:!1,blending:rn,uniforms:{observer:e,gate:t,axis:n,aperture:s,time:r,airBands:a},vertexShader:`
      attribute vec3 variation;
      uniform vec3 observer, gate, axis;
      uniform float aperture, time;
      uniform vec4 airBands;
      varying vec3 hue;
      varying float brightness, sparkle;

      void main() {
        vec3 east = normalize(cross(vec3(0.0, 1.0, 0.0), position));
        vec3 north = cross(position, east);
        float sway = time * mix(.43, 1.15, variation.y) + variation.x * 32.0;
        // Different arcs and speeds keep nearby stars moving independently.
        vec3 ray = normalize(position + east * sin(sway) * mix(.025, .097, variation.z)
          + north * cos(sway * .76 + variation.z * 11.0) * mix(.022, .080, variation.x));
        float approach = dot(gate - observer, axis);
        float facing = dot(ray, axis);
        if (aperture > 0.0 && approach > 0.0 && (facing <= 0.0
          || length(observer + ray * (approach / max(facing, .001)) - gate) > aperture)) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 1.0;
          return;
        }

        float phase = time * mix(2.5, 8.0, variation.z) + 35.0 * variation.y;
        float glint = .5 + .5 * sin(phase);
        sparkle = glint * glint * glint;
        float size = variation.y * variation.y;
        vec3 cool = mix(vec3(.11, .33, 1.0), vec3(.06, .94, .72), variation.x * 2.0);
        vec3 warm = mix(vec3(1.0, .13, .57), vec3(1.0, .60, .12), variation.x * 2.0 - 1.0);
        hue = variation.x < .5 ? cool : warm;
        float visibility = smoothstep(.49, .63, ray.y);
        brightness = visibility * (.19 + .81 * sparkle)
          * (1.0 + .50 * airBands.w * sparkle + .18 * airBands.z * size);
        gl_PointSize = mix(5.5, 13.0, size) * (1.0 + .28 * sparkle);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(ray * 272.0, 1.0);
      }`,fragmentShader:`
      varying vec3 hue;
      varying float brightness, sparkle;
      void main() {
        vec2 point = 2.0 * gl_PointCoord - 1.0;
        float radius = dot(point, point);
        float core = exp(-22.0 * radius);
        float glow = exp(-5.3 * radius);
        vec2 axes = abs(point);
        float crossLight = exp(-38.0 * min(axes.x, axes.y)) * (1.0 - smoothstep(.12, .92, max(axes.x, axes.y)));
        float edge = 1.0 - smoothstep(.62, 1.0, radius);
        float light = (.83 * core + .49 * glow + .64 * crossLight * sparkle) * edge * brightness;
        gl_FragColor = vec4(mix(hue, vec3(1.0), .72 * core), min(1.0, light));
        #include <colorspace_fragment>
      }`}),h=new yn(u,f);return h.name="Orbital starlight",h.frustumCulled=!1,h.renderOrder=-20,i.add(h),h}function L_(i,e,t,n,s,r){let a=e.at(e.entrance,it()),o=new qe({side:Lt,depthWrite:!1,defines:r?{STAR_SCINTILLATION:1}:{},uniforms:{stars:{value:t},footage:{value:n},time:{value:0},observer:{value:new P},gate:{value:a.position},axis:{value:a.forward},aperture:{value:s?e.radius:0},airBands:{value:new Ce},track:{value:0},driftTime:{value:0}},vertexShader:`
      varying vec3 direction;
      void main() {
        direction = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform sampler2D stars, footage;
      uniform float time, aperture, track, driftTime;
      uniform vec4 airBands;
      uniform vec3 observer, gate, axis;
      varying vec3 direction;
      ${gn}

      #ifdef STAR_SCINTILLATION
        vec3 starShimmer(vec2 uv, vec3 color) {
          // Use the photograph's bright points as a mask. Keep the timing
          // anchored to the sky so it stays put when the viewer turns.
          vec2 grid = uv * vec2(108.0, 96.0);
          float seed = fract(52.9829189 * fract(dot(floor(grid), vec2(.06711056, .00583715))));
          vec2 edge = abs(fract(grid) - .5);
          float cellBlend = 1.0 - smoothstep(.36, .50, max(edge.x, edge.y));
          float glint = .5 + .5 * sin(time * mix(2.3, 7.3, seed) + 35.0 * seed);
          glint *= glint;
          float starlight = smoothstep(.025, .34, max(color.r, max(color.g, color.b)));
          vec3 temperature = mix(vec3(.35, .76, 1.18), vec3(1.24, .65, .25), seed);
          return 1.0 + starlight * cellBlend * ((1.65 + .52 * airBands.w) * glint * temperature - .31);
        }
      #endif

      vec3 frameAt(float frame, vec2 uv) {
        vec2 tile = vec2(mod(frame, 6.0), floor(frame / 6.0));
        vec2 inset = vec2(1.0 / 512.0, 1.0 / 288.0);
        return texture2D(footage, (tile + mix(inset, 1.0 - inset, clamp(uv, 0.0, 1.0))) / vec2(6.0, 7.0)).rgb;
      }

      void main() {
        vec3 ray = normalize(direction);
        float approach = dot(gate - observer, axis);
        if (aperture > 0.0 && approach > 0.0) {
          float facing = dot(ray, axis);
          if (facing <= 0.0 || length(observer + ray * (approach / facing) - gate) > aperture) discard;
        }
        float azimuth = atan(ray.x, -ray.z);
        float elevation = asin(ray.y);
        vec2 angles = vec2(azimuth, elevation);
        vec3 surface = surfaceResponse(track + 14.0 * elevation, azimuth, driftTime, airBands);
        vec2 view = vec2(.52, .47) + angles * vec2(.40, -.86);
        float crop = smoothstep(0.0, .13, view.x) * (1.0 - smoothstep(.87, 1.0, view.x)) *
          smoothstep(0.0, .13, view.y) * (1.0 - smoothstep(.90, 1.0, view.y));
        vec2 coated = vec2(.49, .47) + angles * vec2(.36, -.56);
        vec2 starUV = 1.0 - abs(mod(coated, 2.0) - 1.0);
        vec3 cloud = texture2D(stars, starUV).rgb;
        #ifdef STAR_SCINTILLATION
          cloud *= starShimmer(starUV, cloud);
        #endif
        vec3 sky = vec3(.005, .006, .018) + cloud * vec3(.35, .39, .55);
        sky += (cloud * vec3(.18,.28,.46) + vec3(.012,.029,.064))
          * (.81 * surface.x + .83 * surface.y + .69 * surface.z);
        float frame = 18.0 - 18.0 * cos(time * .135 - .5);
        vec3 orbit = mix(frameAt(floor(frame), view), frameAt(min(36.0, ceil(frame)), view), fract(frame));
        float luminance = dot(orbit, vec3(.28, .58, .14));
        float side = clamp((view.x - .52) * 2.0, -1.0, 1.0);
        float belowHorizon = smoothstep(.56 + .09 * side * side, .74, view.y);
        float ground = max(.94 * belowHorizon, smoothstep(.008, .12, luminance));
        sky = mix(sky, orbit * vec3(.98, .95, 1.10) + vec3(.008, .010, .025), crop * ground);
        float horizon = exp(-24.0 * pow(view.y - .60 - .085 * side * side, 2.0)) * crop;
        sky += (vec3(.11,.23,.43) * (.31 * surface.x + .38 * surface.y + .25 * surface.z)
          + vec3(.12,.08,.23) * airBands.z * .16) * horizon;
        gl_FragColor = vec4(sky, 1.0);
        #include <colorspace_fragment>
      }`}),l=new Xe(new Un(285,24,16),o);l.name="Orbital background",l.frustumCulled=!1,l.renderOrder=-20,i.add(l);let c=r?P_(i,o.uniforms):null;return u=>{let{camera:f,flight:h,dt:d}=u;ra(o.uniforms.airBands.value,u),o.uniforms.track.value=h.distance,o.uniforms.driftTime.value+=d,l.position.copy(f.position),c?.position.copy(f.position),o.uniforms.observer.value.copy(f.position),o.uniforms.time.value+=d}}function D_(i,e){return new qe({transparent:!0,depthWrite:!1,blending:rn,uniforms:{time:{value:0},musicTime:{value:0},exit:{value:i},distance:{value:0},energy:{value:new Ce},waveFronts:{value:new P},waveStrengths:{value:new P},passages:{value:[new Ce,new Ce]},passageBlend:{value:0},colors:{value:[new Q(0),new Q(0)]},...e.uniforms},vertexShader:`
      attribute vec3 wallNormal;
      uniform float musicTime;
      uniform vec4 energy;
      varying vec2 field;
      varying float depth;
      ${an}
      ${Dd}
      ${gn}
      ${xn}
      void main() {
        field = vec2(uv.x * 6.2831853, 1.0 - uv.y);
        float beat = wallWave(field.y, field.x);
        float flex = mix(orbitPattern(passages[0], field.y, field.x, beat).x,
          orbitPattern(passages[1], field.y, field.x, beat).x, mixPassage(field.y));
        float pressure = surfaceResponse(field.y, field.x, musicTime, energy).x - .62 * energy.x;
        float distortion = .52 * flex + .25 * beat + .47 * pressure + recordRelief(field.y, field.x);
        vec4 view = modelViewMatrix * vec4(position + distortion * wallNormal, 1.0);
        depth = -view.z;
        gl_Position = projectionMatrix * view;
      }`,fragmentShader:`
      uniform float time, musicTime, exit, distance;
      uniform vec4 energy;
      uniform vec3 colors[2];
      varying vec2 field;
      varying float depth;
      ${an}
      ${Dd}
      ${gn}
      ${xn}
      void main() {
        float d = field.y;
        float arc = field.x;
        if (d > exit || depth < .55 || depth > 83.0) discard;
        float beat = wallWave(d, arc);
        float blend = mixPassage(d);
        vec3 older = colors[0] * orbitPattern(passages[0], d, arc, beat).y;
        vec3 newer = colors[1] * orbitPattern(passages[1], d, arc, beat).y;
        float trace = crest(arc * 5.0 + d * .22 + 1.5 * sin(d * .15), 28.0);
        float drift = crest(d * .51 - time * 1.44 + arc * 2.0, 3.0);
        vec3 light = vec3(.18, .34, .74) * trace * (.021 + .029 * drift);
        vec3 surface = surfaceResponse(d, arc, musicTime, energy);
        vec4 detail = recordDetail(d, arc);
        vec3 plasma = mix(vec3(.036,.090,.21), vec3(.12,.047,.18),
          .5 + .5 * sin(arc * 3.0 - d * .24 + musicTime * .68));
        light += plasma * (.67 * surface.x + .72 * surface.y + .60 * surface.z + .42 * beat);
        light += 1.10 * mix(older, newer, blend) + vec3(.20, .33, .71) * beat * .18;
        light += vec3(.15, .25, .79) * (.27 * detail.x + .26 * detail.y);
        light += vec3(.52, .66, .90) * (.15 * detail.z + .19 * detail.w) * (.51 + .49 * trace);
        float visible = smoothstep(.55, 3.0, depth) * (1.0 - smoothstep(27.0, 83.0, depth));
        visible *= smoothstep(distance - 4.0, distance - .5, d);
        gl_FragColor = vec4(light, visible * (.41 + .10 * energy.z));
        #include <colorspace_fragment>
      }`})}function Lu(i,e,t=!1){return new qe({side:dt,uniforms:{base:{value:new Q(i)},tint:{value:e},gain:{value:0},isTrace:{value:t?1:0}},vertexShader:`
      varying vec3 facet;
      void main() {
        facet = normalMatrix * normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform vec3 base, tint;
      uniform float gain, isTrace;
      varying vec3 facet;
      void main() {
        float edge = pow(abs(dot(normalize(facet), vec3(.40, .54, .74))), 2.4);
        vec3 metal = base * (.48 + 1.28 * edge) + tint * (.025 + .105 * gain) * (.20 + edge);
        vec3 trace = tint * (.67 + .88 * gain) + vec3(.075, .080, .11);
        gl_FragColor = vec4(mix(metal, trace, isTrace), 1.0);
        #include <colorspace_fragment>
      }`})}function N_(i,e,t){return e.passages.map((n,s)=>{let r=Nd[s],a=new Q(r.tint),o=String(s+1).padStart(2,"0"),l=i.getObjectByName("Gate_"+o),c=i.getObjectByName("Ribs_"+o),u=i.getObjectByName("Trace_"+o);if(!l||!c||!u)throw new Error("The Blender export is missing orbital gate "+o+".");l.material=Lu(4411767,a),c.material=Lu(6714003,a),u.material=Lu(0,a,!0);let f=[l,c,u];return{distance:n,response:r,color:a,update(h){let d=n-h.flight.distance,g=!(t&&s===0)&&d>-14&&d<100,x=g?Vi(r,h):0;for(let m of f)m.visible=g,m.material.uniforms.gain.value=x}}})}function U_(i,e){let t=new et(new Float32Array(336),3),n=new nt;n.setAttribute("position",t);let s=new qe({transparent:!0,depthWrite:!1,blending:rn,uniforms:{tint:{value:new Q(11058431)},gain:{value:0}},vertexShader:`
      uniform float gain;
      varying float visibility, size;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        float depth = -view.z;
        size = fract(sin(float(gl_VertexID) * 17.723) * 124.62);
        visibility = smoothstep(1.3, 6.0, depth) * (1.0 - smoothstep(17.0, 67.0, depth));
        gl_PointSize = clamp((22.0 + size * (37.0 + gain * 46.0)) / max(1.0, depth), 1.0, 10.0);
        gl_Position = projectionMatrix * view;
      }`,fragmentShader:`
      uniform float gain;
      uniform vec3 tint;
      varying float visibility, size;
      void main() {
        vec2 point = gl_PointCoord - .5;
        float halo = 1.0 - smoothstep(.04, .50, length(point));
        float core = 1.0 - smoothstep(.03, .22, length(point));
        gl_FragColor = vec4(tint, visibility * (halo * (.16 + .26 * gain) + core * (.38 + .18 * size)));
        #include <colorspace_fragment>
      }`}),r=new yn(n,s);r.frustumCulled=!1,i.add(r);let a=it(),o=new P;return(l,c,u)=>{s.uniforms.gain.value=.63*l.audio.treble+.34*l.audio.upperMid,u?s.uniforms.tint.value.copy(u.color):s.uniforms.tint.value.setHex(11058431);let f=Math.floor(Math.max(e.entrance,l.flight.distance-6)/.64);for(let h=0;h<t.count;h++){let d=f+h,g=d*2.39996+.2*Math.sin(c*.69+d),x=2.72+d*.317%1*5.4;e.at(d*.64+.43*Math.sin(c*.42+d*.21),a),o.copy(a.position).addScaledVector(a.up,x*Math.sin(g)).addScaledVector(a.right,x*Math.cos(g)),t.setXYZ(h,o.x,o.y,o.z)}t.needsUpdate=!0}}async function F_(i,e,t,{joined:n=!1,openExit:s=!1,starScintillation:r=!1}={}){i.background=new Q(263700);let a=e.getObjectByName("Tunnel");if(!a?.geometry.attributes.uv)throw new Error("The Blender export is missing the Space field.");let o=new Qt,[l,c]=await Promise.all(["space-stars.jpg","assets/space-orbit.jpg"].map(w=>o.loadAsync(w)));for(let w of[l,c])w.colorSpace=ft,w.flipY=!1;c.generateMipmaps=!1,c.minFilter=c.magFilter;let u=L_(i,t,l,c,n,r);Gi(a.geometry,t);let f=ri("space");a.material=D_(s?t.end:t.length+1,f),a.renderOrder=1;let h=ii(a.material.uniforms),d=N_(e,t,n),g=U_(i,t),{passages:x,passageBlend:m,colors:p,distance:v,musicTime:y}=a.material.uniforms,b=0,A="";return{effectName:()=>A,update(w){b+=w.dt,u(w),h(w),f.update(w),v.value=w.flight.distance;for(let S of d)S.update(w);let{index:C,blend:_}=vs(t.passages,w.flight.distance);A=d[C]?.response.name??"",g(w,b,d[C]),m.value=_;for(let S=0;S<x.value.length;S++){let D=C+S-1,E=d[D];if(!E){x.value[S].w=0;continue}x.value[S].set(E.distance,D,y.value*E.response.rate+D,aa(E.response,w)),p.value[S].copy(E.color)}}}}var Nd,I_,Dd,Fd=zn(()=>{At();on();dr();Nd=[{name:"Gravity pulses",tint:8562943,rate:.82,bands:{sub:.88,bass:.54}},{name:"Solar ribbons",tint:16756331,rate:.63,bands:{sustain:.92,lowMid:.5}},{name:"Meteor shower",tint:10083583,rate:1.1,bands:{treble:.92,upperMid:.38}},{name:"Counter-orbits",tint:14194175,rate:.97,bands:{bass:.63,upperMid:.58}},{name:"Aurora curtains",tint:6488016,rate:.57,bands:{lowMid:.65,sustain:.65}},{name:"Ion spiral",tint:7374847,rate:1.12,bands:{sub:.65,lowMid:.62}},{name:"Prismatic flares",tint:16753884,rate:.91,bands:{upperMid:.63,treble:.61}},{name:"Warp echoes",tint:12175871,rate:.76,bands:{impulse:.83,percussion:.62,pulse:.35}}],I_={model:"assets/space.glb",route:"assets/space-route.json",framing:{sway:1.17,lift:1.03,gap:6.7,pitch:.57,bank:1.03,gapSwing:1.57,sideSwing:1.32,verticalSwing:.58,lookAhead:.36},entryRim:{shell:2309448,destination:2370901,light:9626845,destinationLight:10660607},install:F_};Dd=`
  float crest(float phase, float power) { return pow(.5 + .5 * sin(phase), power); }

  // The channels are radial displacement and visible light along the passage.
  vec2 orbitPattern(vec4 passage, float d, float arc, float beat) {
    float mode = passage.y;
    float phase = passage.z;
    float amount = passage.w;
    d -= passage.x;
    if (mode < .5) {
      float ripple = sin(d * .48 - phase * 3.2 + .92 * sin(arc * 2.0));
      return amount * vec2(ripple, crest(d * .92 - phase * 3.2 + .72 * sin(arc * 3.0), 13.0));
    }
    if (mode < 1.5) {
      float sweep = arc * 3.0 - d * .23 - phase * 2.1 + .83 * sin(d * .22 - phase * 2.7);
      return amount * vec2(sin(sweep) * .5, crest(sweep, 8.0) * (.44 + .56 * crest(d * .47 - phase * 3.5, 2.0)));
    }
    if (mode < 2.5) {
      vec2 lane = vec2(arc * 12.0 / 6.2831853, d * .28 - phase * 2.2);
      float trail = pow(1.0 - abs(2.0 * fract(lane.x) - 1.0), 14.0);
      trail *= pow(fract(lane.y + fract(floor(lane.x) * .382)), 6.0);
      return amount * vec2(.1 * trail, 2.4 * trail);
    }
    if (mode < 3.5) {
      float left = arc * 4.0 - d * .64 - phase * 3.5;
      float right = arc * 4.0 + d * .64 + phase * 3.5;
      float shear = mix(left, right, step(0.0, sin(arc)));
      return amount * vec2(.64 * sin(shear), crest(shear, 7.0));
    }
    if (mode < 4.5) {
      float drape = sin(d * .40 - phase * 3.8) * .45 + arc * 2.0 - phase * .94;
      float fringe = crest(d * 2.7 + arc * 5.0 - phase, 2.0);
      return amount * vec2(.86 * sin(drape), (.17 + .83 * fringe) * crest(drape, 3.0));
    }
    if (mode < 5.5) {
      float coil = arc * 3.0 + d * .55 - phase * 4.1;
      return amount * vec2(.85 * sin(coil), crest(coil, 7.0) + .27 * crest(coil + .64, 13.0));
    }
    if (mode < 6.5) {
      float facetA = crest(arc * 7.0 + d * 1.17 - phase * 3.6, 8.0);
      float facetB = crest(arc * 6.0 - d * 1.62 - phase * 1.7, 5.0);
      float flare = facetA * facetB;
      return amount * vec2(flare, 2.6 * flare);
    }
    float wake = d * 1.31 + 1.8 * cos(arc) - phase * 5.6;
    float echo = .58 * crest(wake, 16.0) + .20 * crest(wake - 1.1, 21.0) + .74 * beat;
    return amount * vec2(.68 * echo, echo);
  }

  uniform vec4 passages[2];
  uniform float passageBlend;
  float mixPassage(float d) {
    return passageBlend * smoothstep(passages[1].x - .35, passages[1].x + 2.35, d);
  }
`});function O_(i,e){let{index:t}=vs(i.passages,e);if(t<0)return{index:t,from:0,to:0,distance:e,travelled:0,progress:0};let n=i.passages[t],s=i.passages[t+1],r=e-n;return{index:t,from:t,to:s===void 0?-1:t+1,distance:e,travelled:r,progress:mr(r/((s??i.end)-n),0,1)}}function B_(i,{audio:e,impulse:t=0,pulse:n=0}){let s=mr(.72*(e.sub??0)+.64*(e.bass??0)+.24*(e.lowMid??0),0,1),r=mr(.71*(e.treble??0)+.55*(e.upperMid??0),0,1),a=mr(.77*t+.44*n+.4*(e.percussion??0)+.26*(e.accent??0),0,1),o=bs(r*.93+a*.4,.15,.81);return{bass:s,highs:r,attack:a,variation:o,level:Vi(i,{audio:e,impulse:t,pulse:n})}}function k_(i){let e=Math.floor(i/ln),t=i%ln,n=e%2,s=ys*(t*3+Math.floor(e/2)+.5*n)/(ai/2),r=.5+.5*Math.sin(i*7.534+1.92);return{row:e,column:t,rim:n,turn:s,grain:r,offset:Math.sin(i*2.39996)}}function Od(i,e,t,n,s,r){let a=i.turn+e*.49+.105*Math.sin(t*.75+e),o=Math.sin(a*4-t*(1.23+n.highs)),l=(i.rim?5.79:5)+.1*i.offset+.2*n.bass*o;return r.set(l*Math.cos(a),l*Math.sin(a),s.passages[e]+(i.rim-.5)*.7+.3*o+.12*i.offset),a+Math.PI/2+.2*i.offset}function Bd(i,e,t,n,s){let{row:r,column:a,offset:o}=e,l=Math.floor(r/2),c=(a+.5*(r%2))/ln,u=1+.23*n.bass+.14*n.attack,f=c*ys+l*.13+t,h=5.35,d=1,g=l*5.65;switch(i){case"helix":{let x=(r*ln/2+Math.floor(a/2))/(ai/2-1);f=x*ys*1.62+a%2*Math.PI+t,h=5.15+.32*Math.cos(2*f-t),g=x*17.4;break}case"diamond":{let x=l*.1+t*.48;f=c*ys+x,h=6.52/(Math.abs(Math.cos(f-x))+Math.abs(Math.sin(f-x))),g+=.85*Math.sin(f*2);break}case"chevron":{let x=r%2?-1:1,m=(2*a/(ln-1)-1)*7.35,p=x*(4.11-.39*Math.abs(m))+.53*Math.sin(t*2+l);return s.set(u*m,u*p,g+.51*Math.abs(m)+.13*o),x*(.34-.49*Math.sign(m))+.17*Math.sin(t+l)}case"rosette":h=4.96+1.64*Math.cos(4*(f-t+.12*l)),g+=.46*Math.sin(4*f+l);break;case"orbits":f=c*ys+(l%2?-t:t)+l*.32,d=.79+.18*Math.cos(t+l*1.18),h=5.12+l*.49,g+=Math.sin(f)*(l%2?-2.3:2.3);break;case"star":f=c*ys+l*.27-t*.81,h=5.23+1.43*Math.cos(5*f+t*1.55),g+=.77*Math.cos(5*f+t*1.55);break}return s.set(u*h*Math.cos(f),u*h*Math.sin(f)*d,g+.12*o),f+Math.PI/2}function z_(i){let e=Array.from({length:ai},(l,c)=>k_(c)),t=Ms.map(l=>l.palette.map(c=>new Q(c))),n=it(),s=new P,r=new P,a=new P,o=new P;return(l,c,u,f,h)=>{let d=e[l],g=Ms[c.from],x=Od(d,c.from,u,f,i,s),m=.16+.84*d.grain,p=bs(c.travelled,m*.91,4.55+1.28*m),v=c.to>0?bs(c.progress,.53+.08*d.grain,.84+.05*d.grain):0,y=x;if(p>0&&v<1){let A=u*g.rate*.54+c.travelled*.12,w=Bd(g.form,d,A,f,r),C=Bd(g.variation,d,A*1.24+.64,f,a);r.lerp(a,f.variation);let _=Math.sin(u*2.2-r.z*.57+d.turn)*f.attack,S=c.to<0?1+.42*bs(c.progress,.66,1):1;r.x*=S+.065*_,r.y=r.y*(S+.065*_)+.48*_;let D=6.15+1.38*f.bass,E=c.to>0?i.passages[c.to]-c.distance:28;r.z=c.distance+Math.min(D,E*.69)+(r.z+.94*_)*mr((E-D)/17.5,.15,1),s.lerp(r,p),y=Du(x,Du(w,C,f.variation),p)}if(v>0){let A=Od(d,c.to,u,f,i,o);v===1?(s.copy(o),y=A):(s.lerp(o,v),y=Du(y,A,v))}i.at(s.z,n),h.position.copy(n.position).addScaledVector(n.right,s.x).addScaledVector(n.up,s.y),h.roll=y,h.release=p,h.size=.48+.16*d.grain+.072*f.attack,h.yaw=.25*d.offset+p*(1-v)*.32*Math.sin(u+d.row);let b=(Math.floor(d.turn/ys*10)+d.rim*2)%g.palette.length;return h.color.copy(t[v===1?c.to:c.from][b]),v>0&&v<1&&h.color.lerp(t[c.to][b],v),h}}function V_(i,e){let t=Math.floor(e/ln),n=e%ln;return i==="helix"?n<ln-2?e+2:t===kd-1?-1:(t+1)*ln+n%2:i==="chevron"?n<ln-1?e+1:-1:t%2?(t-1)*ln+(n+1)%ln:e+ln}function G_(i,e){let t=new nt,n=new et(new Float32Array(ai*6),3),s=new et(new Float32Array(ai*6),3),r=new et(new Float32Array(ai*2),1);t.setAttribute("position",n),t.setAttribute("color",s),t.setAttribute("opacity",r);let a=new ss(t,new qe({vertexColors:!0,transparent:!0,depthWrite:!1,vertexShader:`
      attribute float opacity;
      varying vec3 hue;
      varying float strength;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        hue = color;
        strength = opacity * smoothstep(2.0, 7.0, -view.z);
        gl_Position = projectionMatrix * view;
      }`,fragmentShader:`
      varying vec3 hue;
      varying float strength;
      void main() {
        gl_FragColor = vec4(hue * 1.28, strength);
        #include <colorspace_fragment>
      }`}));a.frustumCulled=!1,a.renderOrder=1,i.add(a);let o=new P,l=new P;return(c,u,f,h)=>{let d=c.to>0?1-bs(c.progress,.52,.78):1,g=bs(c.travelled,5.2,8.6)*d,x=1-.86*Math.sin(f.variation*Math.PI),m=g*x*Math.max(f.highs,f.bass,f.attack)*.64;if(a.visible=m>.016,!a.visible)return;let p=f.variation<.5?u.form:u.variation,v=0;for(let y=0;y<e.length;y++){let b=V_(p,y);if(b<0)continue;let A=e[y],w=e[b],C=A.distanceTo(w);C>2.45||(o.copy(A).lerp(w,.17),l.copy(A).lerp(w,.92),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(v+1,l.x,l.y,l.z),s.setXYZ(v,h.getX(y),h.getY(y),h.getZ(y)),s.setXYZ(v+1,h.getX(b),h.getY(b),h.getZ(b)),r.setX(v,m*(1-bs(C,1.6,2.45))),r.setX(v+1,0),v+=2)}t.setDrawRange(0,v),n.needsUpdate=s.needsUpdate=r.needsUpdate=!0}}function zd(i,e,t){let n=new Bt(1,t.image.height/t.image.width,10,3),s=new qe({side:dt,uniforms:{gull:{value:t},time:{value:0},flutter:{value:0},flash:{value:0}},vertexShader:`
      uniform float time, flutter, flash;
      varying vec2 featherUv;
      varying vec3 pigment;
      varying float glint, depth;
      void main() {
        float bird = float(gl_InstanceID);
        featherUv = vec2(mod(bird, 2.0) < .5 ? uv.x : 1.0 - uv.x, uv.y);
        pigment = instanceColor;
        float stroke = sin(time * 4.15 + flutter + bird * .638);
        vec3 body = position;
        float wing = smoothstep(.06, .48, abs(body.x - .02));
        body.y += (.115 + .16 * flash) * stroke * wing;
        body.z += .25 * stroke * wing;
        glint = wing * (.5 + .5 * stroke) * flash;
        vec4 view = modelViewMatrix * instanceMatrix * vec4(body, 1.0);
        depth = -view.z;
        gl_Position = projectionMatrix * view;
      }`,fragmentShader:`
      uniform sampler2D gull;
      varying vec2 featherUv;
      varying vec3 pigment;
      varying float glint, depth;
      void main() {
        vec4 feather = texture2D(gull, featherUv);
        if (depth < .35 || feather.a < .30 + .35 * (1.0 - smoothstep(.35, 1.5, depth))) discard;
        float light = dot(feather.rgb, vec3(.27, .61, .12));
        float highlight = smoothstep(.55, .97, light);
        vec3 paint = pigment * (.22 + .83 * light + .25 * glint);
        paint += vec3(.10, .088, .07) * highlight + vec3(.15, .14, .12) * glint;
        gl_FragColor = vec4(paint, 1.0);
        #include <colorspace_fragment>
      }`}),r=new Ht(n,s,ai);r.frustumCulled=!1,r.setColorAt(ai-1,new Q(16777215)),i.add(r);let a=z_(e),o={position:new P,color:new Q},l=new tt,c=Array.from({length:ai},()=>new P),u=G_(i,c),f=0,h=0;return d=>{let g=O_(e,d.flight.distance),x=Ms[g.from],m=B_(x,d);f+=d.dt*(.67+.57*m.bass+.35*m.level),h+=d.dt*m.highs*4.3,s.uniforms.time.value+=d.dt,s.uniforms.flutter.value=h,s.uniforms.flash.value=mr(.53*m.highs+.66*m.attack,0,1);for(let p=0;p<ai;p++)a(p,g,f,m,o),c[p].copy(o.position),l.position.copy(o.position),l.quaternion.copy(d.camera.quaternion),l.rotateY(o.yaw),l.rotateZ(o.roll),l.scale.setScalar(o.size),l.updateMatrix(),r.setMatrixAt(p,l.matrix),r.setColorAt(p,o.color);return r.instanceMatrix.needsUpdate=r.instanceColor.needsUpdate=!0,u(g,x,m,r.instanceColor),{progress:g,response:x,signal:m,motion:f}}}var mr,jS,bs,ys,kd,ln,ai,Ms,Du,vl=zn(()=>{At();on();({clamp:mr,lerp:jS,smoothstep:bs}=Ft),ys=Math.PI*2,kd=6,ln=24,ai=kd*ln,Ms=[{name:"Double helix",form:"helix",variation:"rosette",rate:.82,palette:[16737097,16758059,16767589,14955633,16747056],bands:{sub:.83,bass:.53}},{name:"Diamond lattice",form:"diamond",variation:"orbits",rate:.61,palette:[47325,1268991,4782304,8628991,370108],bands:{sustain:.92,lowMid:.49}},{name:"Chevron waves",form:"chevron",variation:"helix",rate:1.13,palette:[16067713,11021272,16746093,15952318,11152797],bands:{treble:.92,upperMid:.36}},{name:"Flower of flight",form:"rosette",variation:"diamond",rate:.76,palette:[1358209,9232168,16771408,39028,12840792],bands:{bass:.56,upperMid:.65}},{name:"Counter-orbits",form:"orbits",variation:"star",rate:.91,palette:[6634219,11892223,5011967,15111162,5848004],bands:{lowMid:.76,sustain:.56}},{name:"Star spiral",form:"star",variation:"chevron",rate:.8,palette:[16748605,13976474,2974157,16040191,16759137],bands:{impulse:.79,percussion:.62,pulse:.38}}];Du=(i,e,t)=>i+t*Math.atan2(Math.sin(e-i),Math.cos(e-i))});function H_({index:i,travelled:e,progress:t,to:n}){if(i<0)return 0;let s=Nu(e,0,3.6),r=n>0?1-Nu(t,.81,1):1-.56*Nu(t,.88,1);return s*r}function W_(i){let e=new nt,t=Math.ceil((i.end+17-i.entrance)/_l),n=[],s=[],r=[],a=[],o=it(),l=new P,c=new P;for(let u=0;u<=t;u++){let f=i.entrance+u*_l;i.at(f,o);for(let h=0;h<=gr;h++){let d=h*Math.PI*2/gr;l.copy(o.right).multiplyScalar(Math.cos(d)).addScaledVector(o.up,Math.sin(d));let g=i.radius+1.03+.21*Math.sin(f*.41-d*3);if(c.copy(o.position).addScaledVector(l,g),n.push(c.x,c.y,c.z),s.push(l.x,l.y,l.z),r.push(d,f),u>0&&h>0){let x=u*(gr+1)+h,m=x-gr-1;a.push(m-1,m,x,m-1,x,x-1)}}}return e.setAttribute("position",new Ke(n,3)),e.setAttribute("outward",new Ke(s,3)),e.setAttribute("uv",new Ke(r,2)),e.setIndex(a),e}function X_(i){return new qe({transparent:!0,depthWrite:!1,uniforms:{...i,time:{value:0},musicTime:{value:0},viewer:{value:0},phase:{value:0},morph:{value:0},glow:{value:0},phrase:{value:new Ce},pigments:{value:[new Q,new Q,new Q]},energy:{value:new Ce},waveFronts:{value:new P},waveStrengths:{value:new P}},vertexShader:`
      attribute vec3 outward;
      uniform vec4 energy;
      uniform float glow;
      varying vec2 shell;
      varying vec3 viewPoint, normalView;
      ${an}
      ${Gd}
      void main() {
        shell = uv;
        float beat = wallWave(shell.y, shell.x);
        float pulse = passageLight(shell, beat).z;
        float live = .31 + .74 * energy.x + .21 * energy.z;
        float flex = glow * passageWindow(shell.y) * (live * pulse + .36 * beat);
        vec4 view = modelViewMatrix * vec4(position + outward * flex, 1.0);
        viewPoint = view.xyz;
        normalView = normalMatrix * outward;
        gl_Position = projectionMatrix * view;
      }`,fragmentShader:`
      uniform vec4 energy;
      uniform vec3 pigments[3];
      uniform float glow, musicTime;
      varying vec2 shell;
      varying vec3 viewPoint, normalView;
      ${yl}
      ${an}
      ${Gd}
      void main() {
        float depth = -viewPoint.z;
        float portal = 1.0 - smoothstep(opening - .35, opening + .05, entranceRadius(viewPoint));
        float window = passageWindow(shell.y);
        if (depth < .45 || window * portal <= .001) discard;
        float beat = wallWave(shell.y, shell.x);
        vec3 field = passageLight(shell, beat);
        float flow = shell.x * 7.0 - shell.y * .83 + musicTime * .95;
        float grain = peak(flow + .86 * sin(shell.y * .28 - shell.x * 3.0), 4.6);
        float fine = peak(shell.y * 3.15 + shell.x * 15.0 - phase * 3.2, 15.0);
        float ribbons = field.x * (.72 + .26 * energy.w) + beat * .46;
        float mist = .095 + .29 * field.y + .10 * grain + .16 * energy.y;
        vec3 shade = mix(pigments[0] * .61, pigments[2] * .72, .29 + .42 * grain);
        vec3 luminous = mix(pigments[0], pigments[1], .45 + .40 * field.y);
        vec3 color = mix(shade, luminous + vec3(.16, .11, .13), clamp(ribbons, 0.0, 1.0));
        color += (.18 * fine * (.23 + energy.w) + .23 * beat) * pigments[1];
        float distanceFade = smoothstep(.45, 4.1, depth) * (1.0 - smoothstep(29.0, 93.0, depth));
        float surfaceFade = smoothstep(viewer - 6.0, viewer - 1.0, shell.y);
        float grazingFade = smoothstep(.025, .28, abs(dot(normalize(normalView), normalize(viewPoint))));
        float opacity = glow * window * portal * distanceFade * surfaceFade * grazingFade *
          clamp(mist + ribbons * (.45 + .17 * energy.z), 0.0, .85);
        gl_FragColor = vec4(color, opacity);
        #include <colorspace_fragment>
      }`})}function Hd(i,e,t,n){let s=X_(t),r=W_(e),a=new Xe(r,s);a.renderOrder=.8,i.add(a);let o=ii(s.uniforms),l=Ms.map(m=>({base:Vd.indexOf(m.form),variation:Vd.indexOf(m.variation),colors:[m.palette[0],m.palette[2],m.palette[3]].map(p=>new Q(p))})),{phase:c,morph:u,viewer:f,glow:h,phrase:d,pigments:g}=s.uniforms,x=-1;return(m,{progress:p,response:v,signal:y,motion:b})=>{if(o(m),h.value=H_(p),a.visible=h.value>.001,!!a.visible){if(x!==p.index){x=p.index;let{base:A,variation:w,colors:C}=l[x],_=e.passages[x],S=e.passages[x+1]??e.end+(n?0:17);d.value.set(_,S,A,w);let D=Math.floor((_-e.entrance)/_l),E=Math.ceil((S-e.entrance)/_l);r.setDrawRange(D*gr*6,(E-D)*gr*6);for(let L=0;L<C.length;L++)g.value[L].copy(C[L])}c.value=b*v.rate*.54+p.travelled*.12,u.value=y.variation,f.value=p.distance}}}var Nu,Vd,gr,_l,yl,Gd,Wd=zn(()=>{At();on();vl();({smoothstep:Nu}=Ft),Vd=["helix","diamond","chevron","rosette","orbits","star"],gr=72,_l=.56,yl=`
  uniform vec3 entranceView, axisView;
  uniform float opening;
  float entranceRadius(vec3 fromEye) {
    float approach = dot(entranceView, axisView);
    if (opening <= 0.0 || approach <= 0.0) return -10.0;
    vec3 ray = normalize(fromEye);
    float facing = dot(ray, axisView);
    if (facing <= .0001) return opening + 10.0;
    return length(ray * (approach / facing) - entranceView);
  }
`;Gd=`
  uniform vec4 phrase;
  uniform float phase, morph, viewer;

  float peak(float phaseAngle, float width) {
    return pow(.5 + .5 * sin(phaseAngle), width);
  }

  // The channels carry a narrow light ribbon, a broader haze, and radial motion.
  vec3 geometryOfLight(float form, float d, float a, float t, float beat) {
    if (form < .5) {
      float twist = a * 2.0 + d * .57 - t * 1.53;
      float second = twist + .61 + .22 * sin(d * .40 - t);
      return vec3(peak(twist, 17.0) + .32 * peak(second, 13.0),
        .18 + .82 * peak(twist + .24, 2.4), .56 * sin(twist));
    }
    if (form < 1.5) {
      float da = a * 4.0 + d * .66 - t * 1.29;
      float db = a * 4.0 - d * .66 + t * 1.29;
      float facets = max(peak(da, 15.0), peak(db, 15.0));
      float tile = (.5 + .5 * sin(da)) * (.5 + .5 * sin(db));
      return vec3(.79 * facets + .19 * peak(da + db, 20.0), .18 + .82 * tile, .41 * sin(a * 4.0 - t * .46));
    }
    if (form < 2.5) {
      float edge = 2.0 * abs(sin(a + .24 * sin(t * .6)));
      float crest = d * .89 - t * 1.91 + edge;
      return vec3(peak(crest, 17.0) + .33 * peak(crest - .68, 11.0),
        .24 + .76 * peak(crest + .35, 3.6), .46 * sin(crest));
    }
    if (form < 3.5) {
      float petal = a * 4.0 - t * .79 + .78 * sin(d * .44 - t * 1.36);
      float lip = peak(petal, 14.0) * (.41 + .59 * peak(d * .78 - .95 * t, 3.0));
      return vec3(lip + .28 * peak(petal - .63, 14.0), .10 + .90 * peak(petal, 1.75), .62 * sin(petal));
    }
    if (form < 4.5) {
      float one = d * .95 + 1.62 * cos(a - t * .77) - t * 1.66;
      float two = d * .64 - 1.21 * sin(a + t * .81) + t * 1.14;
      return vec3(.79 * peak(one, 19.0) + .54 * peak(two, 15.0),
        .29 + .48 * peak(one, 3.1) + .23 * peak(two, 2.4), .27 * sin(one) + .27 * sin(two));
    }
    float spoke = a * 5.0 + d * .41 - t * 1.37;
    float wake = d * 1.35 + sin(spoke) * 2.0 - t * 2.07;
    return vec3(.74 * peak(spoke, 11.0) + .40 * peak(wake, 24.0) + .25 * beat,
      .14 + .63 * peak(spoke, 2.8) + .23 * peak(wake, 4.4), .47 * sin(spoke));
  }

  vec3 passageLight(vec2 shell, float beat) {
    float span = shell.y - phrase.x;
    float angle = shell.x;
    return mix(geometryOfLight(phrase.z, span, angle, phase, beat),
      geometryOfLight(phrase.w, span, angle, 1.24 * phase + .64, beat), morph);
  }
  float passageWindow(float d) {
    return smoothstep(phrase.x + .26, phrase.x + 3.6, d) *
      (1.0 - smoothstep(phrase.y - 7.0, phrase.y - 1.15, d));
  }
`});var Xd={};Al(Xd,{sky:()=>q_,skyResponses:()=>Ms});function Y_(i,e){let{position:t,forward:n}=i.at(i.entrance,it()),s=new xt,r={entranceView:{value:new P},axisView:{value:new P},opening:{value:e?i.radius-.38:0}};return{uniforms:r,update(a){s.copy(a.quaternion).invert(),r.entranceView.value.copy(t).sub(a.position).applyQuaternion(s),r.axisView.value.copy(n).applyQuaternion(s)}}}function Z_(i,e,t){let n=ri("sky"),s=new qe({side:Lt,transparent:!0,depthWrite:!1,uniforms:{...t,footage:{value:e},time:{value:0},airBands:{value:new Ce},track:{value:0},driftTime:{value:0},...n.uniforms},vertexShader:`
      varying vec3 direction, viewRay;
      void main() {
        direction = position;
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        viewRay = view.xyz;
        gl_Position = projectionMatrix * view;
      }`,fragmentShader:`
      uniform sampler2D footage;
      uniform float time, track, driftTime;
      uniform vec4 airBands;
      varying vec3 direction, viewRay;
      ${yl}
      ${gn}
      ${xn}
      vec3 frameAt(float frame, vec2 uv) {
        vec2 tile = vec2(mod(frame, 6.0), floor(frame / 6.0));
        vec2 inset = vec2(1.0 / 512.0, 1.0 / 288.0);
        return texture2D(footage, (tile + mix(inset, 1.0 - inset, clamp(uv, 0.0, 1.0))) / vec2(6.0, 7.0)).rgb;
      }
      void main() {
        float radius = entranceRadius(viewRay);
        float reveal = 1.0 - smoothstep(opening - .34, opening + .28, radius);
        if (reveal <= .001) discard;
        vec3 ray = normalize(direction);
        vec2 pos = vec2(atan(ray.x, -ray.z), asin(ray.y));
        vec3 surface = surfaceResponse(track + 14.0 * pos.y, pos.x, driftTime, airBands);
        vec4 detail = recordDetail(track + 14.0 * pos.y, pos.x);
        vec2 uv = vec2(.50, .47) + pos * vec2(.37, -.62);
        vec2 edge = smoothstep(vec2(0.0), vec2(.16), uv) * (1.0 - smoothstep(vec2(.84), vec2(1.0), uv));
        float frame = 18.0 - 18.0 * cos(time * .070 + .75);
        vec2 shift = vec2(.076 * (surface.y - .57 * airBands.y) + .022 * surface.z,
          .062 * (surface.x - .62 * airBands.x));
        shift += vec2(.066 * detail.x - .031 * detail.y, -.049 * detail.x + .018 * detail.w);
        vec3 recorded = mix(frameAt(floor(frame), uv + shift), frameAt(min(36.0, ceil(frame)), uv + shift), fract(frame));
        float white = smoothstep(.015, .30, min(recorded.r, recorded.g));
        float height = smoothstep(-.47, .54, ray.y);
        vec3 clear = mix(vec3(.35, .63, .82), vec3(.024, .128, .325), height);
        vec3 cloudy = recorded * vec3(1.11, 1.14, 1.17) + vec3(.05, .075, .095);
        vec3 air = mix(clear, cloudy, edge.x * edge.y * white);
        air = mix(air, air * vec3(1.11, 1.02, .87), .70 * detail.y * white);
        air += vec3(.066, .13, .22) * detail.x * (1.0 - .66 * white);
        air += vec3(.20, .18, .12) * (.45 * detail.z + .74 * detail.w) * white;
        air *= 1.0 - .19 * surface.x + .20 * surface.y + .16 * surface.z;
        air += mix(vec3(.035,.075,.15), vec3(.24,.14,.05), white) *
          (.34 * surface.x + .52 * surface.y + .46 * surface.z);
        float sun = max(0.0, dot(ray, normalize(vec3(-.72, .43, -.73))));
        air += vec3(.42, .25, .10) * pow(sun, 38.0) + vec3(.32, .22, .10) * pow(sun, 260.0);
        float edgeLight = smoothstep(opening - .78, opening - .07, radius);
        air = mix(air, vec3(1.0, .66, .32), edgeLight * .36);
        gl_FragColor = vec4(air, reveal);
        #include <colorspace_fragment>
      }`}),r=new Xe(new Un(285,24,16),s);return r.name="Daylight",r.frustumCulled=!1,r.renderOrder=-19,i.add(r),a=>{let{camera:o,flight:l,dt:c}=a;ra(s.uniforms.airBands.value,a),n.update(a),s.uniforms.track.value=l.distance,s.uniforms.driftTime.value+=c,r.position.copy(o.position),s.uniforms.time.value+=c}}function $_(i,e,t,n){let s=new Bt(1,1),r={value:new Ce},a={value:0},o=Array.from({length:4},(u,f)=>new qe({transparent:!0,depthWrite:!1,uniforms:{...n,clouds:{value:t},tile:{value:f},gain:{value:0},airBands:r,driftTime:a},vertexShader:`
      varying vec2 cloudUv;
      varying vec3 viewPoint;
      void main() {
        cloudUv = vec2(uv.x, 1.0 - uv.y);
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        viewPoint = view.xyz;
        gl_Position = projectionMatrix * view;
      }`,fragmentShader:`
      uniform sampler2D clouds;
      uniform float tile, gain, driftTime;
      uniform vec4 airBands;
      varying vec2 cloudUv;
      varying vec3 viewPoint;
      ${yl}
      ${gn}
      void main() {
        float reveal = 1.0 - smoothstep(opening - .34, opening + .22, entranceRadius(viewPoint));
        if (reveal <= .001) discard;
        vec2 index = vec2(mod(tile, 2.0), floor(tile * .5));
        vec3 surface = surfaceResponse(tile * 9.0 + cloudUv.y * 11.0, cloudUv.x * 6.2831853, driftTime, airBands);
        vec2 slide = vec2(.077 * (surface.y - .57 * airBands.y), .088 * (surface.x - .62 * airBands.x));
        vec2 coat = clamp(cloudUv + slide, .0, 1.0) * .995 + .0025;
        vec4 cloud = texture2D(clouds, (index + coat) * .5);
        float depth = -viewPoint.z;
        float fade = smoothstep(2.0, 9.0, depth) * (1.0 - smoothstep(51.0, 86.0, depth));
        vec3 air = vec3(.18, .34, .58) + cloud.rgb * (.69 + .13 * gain + .28 * surface.y + .22 * surface.z);
        air += vec3(.13,.25,.40) * (.32 * surface.x + .28 * surface.z);
        gl_FragColor = vec4(air, cloud.a * fade * reveal * (.69 + .18 * surface.x + .10 * surface.y));
        #include <colorspace_fragment>
      }`})),l=Array.from({length:92},(u,f)=>{let h=new Xe(s,o[f%o.length]);return i.add(h),{mesh:h,distance:e.entrance+4+f*3.2,side:f%2?1:-1}}),c=it();return(u,f)=>{ra(r.value,u),a.value=f;let h=.49*u.audio.bass+.29*u.audio.sustain+.18*u.pulse;for(let d of o)d.uniforms.gain.value=h;for(let[d,{mesh:g,distance:x,side:m}]of l.entries()){let p=x-u.flight.distance;if(g.visible=p>-12&&p<87,!g.visible)continue;let v=Math.sin(d*2.291+f*.36),y=d%5===0,b=m*(6.6+4.6*Math.abs(Math.sin(d*5.22))+v*(.72+h*1.35)),A=y?-7.3:-1.5+4*Math.cos(d*3.493);e.at(x+.83*Math.sin(d+f*.26),c),g.position.copy(c.position).addScaledVector(c.right,b).addScaledVector(c.up,A+v*(.35+h*.73)),g.quaternion.copy(u.camera.quaternion),g.rotateZ(v*.16);let w=(y?20:6.6)+6.3*Math.abs(Math.cos(d*4.12));g.scale.set(w,w*(y?.47:.74),1)}}}async function K_(i,e,t,{joined:n=!1,openExit:s=!1}={}){i.background=new Q(2721738);let r=new Qt,[a,o,l]=await Promise.all(["assets/sky-footage.jpg","assets/sky-clouds.png","gull.png"].map(m=>r.loadAsync(m)));for(let m of[a,o,l])m.colorSpace=ft;for(let m of[a,o])m.flipY=!1,m.generateMipmaps=!1,m.minFilter=m.magFilter;let c=Y_(t,n),u=Z_(i,a,c.uniforms),f=$_(i,t,o,c.uniforms),h=zd(i,t,l),d=Hd(i,t,c.uniforms,s),g=0,x="";return{effectName:()=>x,update(m){g+=m.dt,c.update(m.camera),u(m);let p=h(m);x=p.progress.index<0?"":p.response.name,d(m,p),f(m,g)}}}var q_,qd=zn(()=>{At();vl();Wd();on();dr();vl();q_={route:"assets/sky-route.json",framing:{sway:1.18,lift:1.06,gap:6.15,pitch:.51,bank:1.08,gapSwing:1.46,sideSwing:1.29,verticalSwing:.58,lookAhead:.37},entryRim:!1,install:K_}});At();var Gf={sub:[.24,.95],bass:[.08,.45],lowMid:[.18,.66],upperMid:[.1,.35],treble:[.035,.2],percussion:[.025,.24],sustain:[.38,1.4],crescendo:[.48,1.35],accent:[.021,.32],complexity:[.29,.72],noteBody:[.1,.32],noteAttack:[.025,.14],noteRegister:[.08,.08],notePan:[.12,.12],airTexture:[.1,.37],airHit:[.02,.13]},ul=Object.keys(Gf),xs=i=>Math.max(0,Math.min(1,Number(i)||0)),jv=i=>Math.max(-1,Math.min(1,Number(i)||0)),Qc=.38,lr=Object.freeze(Object.fromEntries(ul.map(i=>[i,0]))),hl=class{values={...lr};target={...this.values};audible=!1;time=0;releaseLeft=0;lastBeat=null;beat=0;impulse=0;incomingBeat=0;pulse=0;pulseTarget=0;tempo=0;tempoTarget=0;vocal=0;vocalTarget=0;upperPercussion=null;upperPercussionTarget=null;rhythm=null;rhythmTarget=null;update(e){let t=this.audible=!!((e?.signal??e?.active)&&!e?.error&&!e?.waiting);t&&(this.releaseLeft=Qc),this.pulseTarget=t?xs(e.pulse):0,this.tempoTarget=t?Math.min(250,Math.max(0,Number(e.tempo)||0)):0,this.vocalTarget=t?xs(e.features?.vocals):0,t?this.upperPercussionTarget=e.features?.upperPercussion==null?null:xs(e.features.upperPercussion):this.upperPercussionTarget!==null&&(this.upperPercussionTarget=0),this.rhythmTarget=this.upperPercussionTarget===null?null:Math.max(this.target.accent,xs((xs(e.features?.percussion)-.22)*2.2),.84*this.upperPercussionTarget);for(let n of ul){let s=e?.features?.[n];this.target[n]=t?n==="notePan"?jv(s):xs(s):0}t?e.beat!==this.lastBeat&&(this.lastBeat=e.beat,this.beat=Number(e.beat)||0,this.incomingBeat=this.beat?xs(e.beat_strength):0):this.incomingBeat=0}environment(e,t=!0){return this.step(e),this.time+=e,{audible:t&&this.audible,audio:t?this.values:lr,time:this.time,dt:e,beat:this.beat,tempo:t?this.tempo:0,impulse:t?this.impulse:0,pulse:t?this.pulse:0,vocal:t?this.vocal:0,upperPercussion:t?this.upperPercussion:null,rhythm:t?this.rhythm:null}}step(e){if(!this.audible){let t=Math.max(0,this.releaseLeft-e),n=this.releaseLeft>0?t/this.releaseLeft:0;this.releaseLeft=t;for(let s of ul)this.values[s]*=n;return this.impulse*=n,this.pulse*=n,this.tempo*=n,this.vocal*=n,this.upperPercussion!==null&&(this.upperPercussion*=n),this.rhythm!==null&&(this.rhythm*=n),this.values}for(let t of ul){let[n,s]=Gf[t],r=this.target[t]>this.values[t]?n:s;this.values[t]+=(this.target[t]-this.values[t])*-Math.expm1(-e/r)}return this.impulse=Math.max(this.impulse*Math.exp(-e/.32),this.incomingBeat),this.pulse=Math.max(this.pulse*Math.exp(-e/.16),this.pulseTarget),this.tempo+=(this.tempoTarget-this.tempo)*-Math.expm1(-e/2.4),this.vocal+=(this.vocalTarget-this.vocal)*-Math.expm1(-e/.55),this.upperPercussion=this.upperPercussionTarget===null?null:Math.max(this.upperPercussionTarget,(this.upperPercussion??0)*Math.exp(-e/.105)),this.rhythm=this.rhythmTarget===null?null:Math.max(this.rhythmTarget,(this.rhythm??0)*Math.exp(-e/1.65)),this.incomingBeat=0,this.values}};At();var{clamp:fl,smoothstep:Hf}=Ft,bi={gapSwing:1.18,sideSwing:1.06,verticalSwing:.47,lookAhead:.32,stroke:1,anticipation:0};function Wf(i){return i*.187+.46*Math.sin(i*.064)}var cr=()=>({position:new P,up:new P,right:new P,forward:new P}),ur=class{constructor(e){this.points=e.points.map(([t,n,s,r,a,o,l])=>({d:t,p:new P(n,s,r),up:new P(a,o,l)})),this.sections=e.sections,this.radius=e.radius,this.start=e.start,this.entrance=e.entrance,this.passages=e.passages??[],this.craters=e.craters??[],this.quietWaves=e.quietWaves,this.end=e.length-e.tail,this.length=e.length,this.duration=e.duration,this.cruise=(this.end-this.start)/this.duration,this.launchTime=Math.min(18,this.duration),this.launchLead=e.entrance?Math.min(e.entrance-e.start+4,20):0,this.cruiseAfterLaunch=this.cruise-this.launchLead/this.duration,this.samples=this.points.length}at(e,t){e=fl(e,0,this.length);let n=0,s=this.points.length-1;for(;s-n>1;){let l=n+s>>1;this.points[l].d>e?s=l:n=l}let r=this.points[n],a=this.points[s],o=(e-r.d)/(a.d-r.d);return t.position.copy(r.p).lerp(a.p,o),t.up.copy(r.up).lerp(a.up,o),t.forward.subVectors(this.points[Math.min(this.points.length-1,s+1)].p,this.points[Math.max(0,n-1)].p).normalize(),t.right.crossVectors(t.forward,t.up).normalize(),t.up.crossVectors(t.right,t.forward).normalize(),t}phase(e){let t=this.sections.findIndex(n=>n.distance>e);return this.sections[t===-1?this.sections.length-1:Math.max(0,t-1)].name}quietDistance(e){let t=Math.max(0,1-e/this.launchTime);return this.start+e*this.cruiseAfterLaunch+this.launchLead*(1-t**3)+this.quietOffset(e)}quietSpeed(e){let t=Math.max(0,1-e/this.launchTime);return this.cruiseAfterLaunch+3*this.launchLead/this.launchTime*t**2+this.quietSpeedOffset(e)}quietOffset(e){if(!this.quietWaves)return 0;let[t,n]=this.quietWaves,s=2*Math.PI*e/this.duration;return(this.end-this.entrance)*Math.sin(s/2)**2*(t*Math.sin(s)+n*Math.sin(2*s+.75))}quietSpeedOffset(e){if(!this.quietWaves)return 0;let[t,n]=this.quietWaves,s=2*Math.PI*e/this.duration;return 2*Math.PI*(this.end-this.entrance)/this.duration*(.5*Math.sin(s)*(t*Math.sin(s)+n*Math.sin(2*s+.75))+Math.sin(s/2)**2*(t*Math.cos(s)+2*n*Math.cos(2*s+.75)))}};function Qv(i){return 1+.68*fl(.31*i.sub+.33*i.bass+.2*i.lowMid+.15*i.sustain+.13*i.crescendo,0,1)}var zi=class{constructor(e,t){this.route=e,this.framing=t,this.actor=cr(),this.pose=new xt,this.eye=new P,this.focus=new P,this.cameraUp=new P,this.center=cr(),this.before=cr(),this.after=cr(),this.chase=cr(),this.lookAhead=cr(),this.basis=new De,this.pitch=new xt,this.rolledUp=new P,this.rolledRight=new P,this.axisX=new P(1,0,0),this.seek(0)}seek(e){this.time=fl(e,0,this.route.duration),this.pace=1,this.updateLocation()}step(e,t,n=Qv(t)){if(this.time===this.route.duration)return;let s=n>this.pace?.7:1.52,r=-Math.expm1(-e/s),a=n*e+(this.pace-n)*s*r;this.pace+=(n-this.pace)*r,this.time+=a,this.time>this.route.duration-1e-8&&(this.time=this.route.duration),this.updateLocation()}updateLocation(){this.distance=this.time===this.route.duration?this.route.end:this.route.quietDistance(this.time),this.speed=this.route.quietSpeed(this.time)*this.pace,this.sample()}travellerAt(e,t,n=this.framing){this.route.at(e,t);let s=n.stroke??bi.stroke,r=Wf(e),a=n.sway*(.92*Math.sin(e*.072)+.43*Math.sin(e*.128+1.2))+s*.57*Math.sin(r*.64+1),o=n.lift*(.62*Math.sin(e*.093+.8)+.25*Math.cos(e*.137))+s*(1.03*Math.sin(r)-.31*Math.cos(2*r-.4));return t.position.addScaledVector(t.right,a).addScaledVector(t.up,o),t}sample(){let e=this.distance,t=this.speed,n=this.route,s=n.framingAt?.(e)??this.framing;n.at(e,this.center),this.travellerAt(e,this.actor,s),this.travellerAt(e-.9,this.before,s),this.travellerAt(e+.9,this.after,s),this.actor.forward.subVectors(this.after.position,this.before.position).normalize(),this.actor.right.crossVectors(this.actor.forward,this.center.up).normalize(),this.actor.up.crossVectors(this.actor.right,this.actor.forward),n.at(e+5.2,this.after),n.at(e-3.6,this.before),this.turn=fl(this.after.forward.sub(this.before.forward).dot(this.actor.right)*2.7,-1,1),this.climb=this.actor.forward.y;let r=Wf(e);this.dive=Hf(-this.climb,.02,.44),this.stroke=(s.stroke??bi.stroke)*Math.max(this.dive,.68*Hf(-Math.cos(r),.14,.92));let a=this.turn*s.bank;this.rolledUp.copy(this.actor.up).applyAxisAngle(this.actor.forward,-a),this.rolledRight.crossVectors(this.actor.forward,this.rolledUp).normalize(),this.basis.makeBasis(this.rolledRight,this.rolledUp,this.after.forward.copy(this.actor.forward).negate()),this.pose.setFromRotationMatrix(this.basis).multiply(this.pitch.setFromAxisAngle(this.axisX,-(s.pitch+.027*t-this.climb*.23+.2*this.stroke)));let o=s.gap+.115*t+(s.gapSwing??bi.gapSwing)*Math.sin(e*.125-1.5)+.48*Math.sin(e*.071)+.72*Math.abs(this.turn)+.88*this.stroke;n.at(e-o,this.chase),this.eye.copy(this.chase.position).addScaledVector(this.chase.right,.35+(s.sideSwing??bi.sideSwing)*Math.sin(e*.092-.85)-.62*this.turn).addScaledVector(this.chase.up,.67+(s.verticalSwing??bi.verticalSwing)*Math.sin(e*.104)+.39*this.stroke);let l=s.anticipation??bi.anticipation;n.at(e+8.5+.21*t+l*(4.4+2.1*Math.abs(this.turn)),this.lookAhead);let c=(s.lookAhead??bi.lookAhead)+.105*Math.abs(this.turn)+.072*this.stroke+.26*l;this.focus.copy(this.actor.position).lerp(this.lookAhead.position,c),this.cameraUp.copy(this.chase.up).applyAxisAngle(this.chase.forward,-a*(.28+.36*l))}};At();on();var{lerp:e_,smoothstep:Xf}=Ft,qf=({right:i,up:e,forward:t})=>new xt().setFromRotationMatrix(new De().makeBasis(i,e,t.clone().negate())),eu=class{constructor(e){this.stages=[],this.start=e[0].route.start;let t=this.start,n=0,s;for(let a of e){let o=this.stages.at(-1),{route:l}=a,c=o?l.entrance:l.start,u=new xt,f=new P;if(o){let g=l.at(c,it()),x=this.atOnStage(o,o.end,it());u.copy(qf(x)).multiply(qf(g).invert()),f.copy(x.position).sub(g.position.clone().applyQuaternion(u))}let h=l.end-c,d=h/l.duration;this.stages.push({...a,rotation:u,placement:f,localStart:c,start:t,end:t+h,offset:t-c,time:n,cruise:d,incomingSpeed:s,framing:{...bi,...a.framing}}),t+=h,n+=l.duration,s=o?d:l.quietSpeed(l.duration)}this.end=t,this.duration=n;let r=this.stages.at(-1);this.length=r.offset+r.route.length,this.framing={...this.stages[0].framing},this.tangentBehind=it(),this.tangentAhead=it()}atOnStage(e,t,n){return e.route.at(t-e.offset,n),n.position.applyQuaternion(e.rotation).add(e.placement),n.right.applyQuaternion(e.rotation),n.up.applyQuaternion(e.rotation),n.forward.applyQuaternion(e.rotation),n}stageAtDistance(e){return this.stages.findLastIndex(t=>e>=t.start)}at(e,t){let n=Math.max(0,this.stageAtDistance(e)),s=this.stages[n];this.atOnStage(s,e,t);let r=n>0?e-s.start:1/0,a=this.stages[n+1]?s.end-e:1/0,o=Math.min(r,a);if(o<2.4){let l=e-.72,c=e+.72;this.atOnStage(this.stages[Math.max(0,this.stageAtDistance(l))],l,this.tangentBehind),this.atOnStage(this.stages[Math.max(0,this.stageAtDistance(c))],c,this.tangentAhead);let u=this.tangentAhead.position.sub(this.tangentBehind.position).normalize();t.forward.lerp(u,1-Xf(o,.9,2.4)).normalize(),t.right.crossVectors(t.forward,t.up).normalize(),t.up.crossVectors(t.right,t.forward).normalize()}return t}phase(e){let t=this.stages[Math.max(0,this.stageAtDistance(e))];return t.route.phase(e-t.offset)}chapterAtTime(e){return this.stages.findLastIndex(t=>e>=t.time)}quietDistance(e){let t=this.stages[this.chapterAtTime(e)];if(t.time===0)return t.route.quietDistance(e);let n=e-t.time,s=1-n/t.route.duration;return t.start+t.cruise*n+(t.incomingSpeed-t.cruise)*n*s**2+t.route.quietOffset(n)}quietSpeed(e){let t=this.stages[this.chapterAtTime(e)];if(t.time===0)return t.route.quietSpeed(e);let n=(e-t.time)/t.route.duration;return t.cruise+(t.incomingSpeed-t.cruise)*(1-n)*(1-3*n)+t.route.quietSpeedOffset(e-t.time)}framingAt(e){let t=Math.max(0,this.stageAtDistance(e)),n=this.stages[t],s=this.stages[t+1],r=11,a=s&&s.start-e<r?t+1:t>0&&e-n.start<r?t:0;if(!a)return n.framing;let o=this.stages[a],l=this.stages[a-1],c=Xf(e,o.start-r,o.start+r);for(let u of Object.keys(this.framing))this.framing[u]=e_(l.framing[u],o.framing[u],c);return this.framing}};function t_(i,e,t,n){let s=e.at(n.start,it()),r=Math.min(t.route.radius,n.route.radius)-.3,a=[[-1.25,t.route.radius-.045],[-.62,t.route.radius-.08],[-.15,r],[.21,r],[.62,n.route.radius+.6]],o=72,l=[],c=[],u=[],f=new P;for(let[p,[v,y]]of a.entries())for(let b=0;b<=o;b++){let A=b/o,w=A*2*Math.PI;if(f.copy(s.position).addScaledVector(s.forward,v).addScaledVector(s.right,y*Math.cos(w)).addScaledVector(s.up,y*Math.sin(w)),l.push(f.x,f.y,f.z),c.push(A,p/(a.length-1)),p>0&&b>0){let C=p*(o+1)+b,_=C-o-1;u.push(_-1,_,C,_-1,C,C-1)}}let h=new nt;h.setAttribute("position",new Ke(l,3)),h.setAttribute("uv",new Ke(c,2)),h.setIndex(u);let{entryRim:d}=n,g=d?[d.shell,d.destination,d.light,d.destinationLight].map(p=>new Q(p)):[new Q(.09,.12,.15),new Q(.022,.14,.16),new Q(.34,.18,.066),new Q(.07,.46,.48)],x=new qe({side:dt,uniforms:{gain:{value:0},time:{value:0},palette:{value:g}},vertexShader:`
      varying vec2 gate;
      void main() {
        gate = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform float gain, time;
      uniform vec3 palette[4];
      varying vec2 gate;
      void main() {
        float shell = .62 + .38 * sin(gate.x * 6.2831853 * 24.0);
        float progress = smoothstep(.16, .86, gate.y);
        vec3 base = mix(palette[0], palette[1], progress) * shell;
        float bead = 1.0 - smoothstep(.025, .09, abs(gate.y - .54));
        float current = .64 + .36 * sin(gate.x * 6.2831853 * 5.0 - time * 3.2);
        base += mix(palette[2], palette[3], progress) * bead * current * (.62 + gain);
        gl_FragColor = vec4(base, 1.0);
        #include <colorspace_fragment>
      }`}),m=new Xe(h,x);return i.add(m),{mesh:m,update({audio:p,impulse:v,dt:y}){x.uniforms.time.value+=y,x.uniforms.gain.value=Math.max(p.bass,v)}}}async function Yf(i,e){let t=new mi,n=await Promise.all(i.map((u,f)=>e(u,{joined:!0,openExit:f<i.length-1})));t.background=n[0].scene.background??new Q(133390);let s=t.background,r=new eu(n),a=new zi(r,n[0].framing),o=r.stages.map((u,f)=>(u.scene.position.copy(u.placement),u.scene.quaternion.copy(u.rotation),t.add(u.scene),{stage:u,camera:{position:new P,quaternion:new xt},inverse:u.rotation.clone().invert(),flight:{distance:0,time:0},rim:f&&u.entryRim!==!1?t_(t,r,r.stages[f-1],u):null})),l=(u=a.distance)=>Math.max(0,r.stageAtDistance(u));function c(u,f){u.flight.distance=f.distance-u.stage.offset,u.flight.time=Math.max(0,f.time-u.stage.time)}return{scene:t,route:r,flight:a,effectName:()=>n[l()].effectName?.()??"",pace:u=>n[l(u.flight.distance)].pace?.(u),update(u){let{flight:f}=u,h=u.recordChapter??null;t.background=h===null?s:o[h].stage.scene.background;for(let[d,g]of o.entries()){let x=g.stage;x.scene.visible=h===null?f.distance>x.start-110&&f.distance<x.end+35:d===h,g.rim&&(g.rim.mesh.visible=h===null||d===h),x.scene.visible&&(c(g,f),g.camera.position.copy(u.camera.position).sub(x.placement).applyQuaternion(g.inverse),g.camera.quaternion.copy(g.inverse).multiply(u.camera.quaternion),x.update({...u,flight:g.flight,camera:g.camera}),g.rim?.update(u))}}}}var n_=["sub","bass","lowMid","upperMid","treble"];function i_(i,e,t,n){if(!(i.signal??i.active)||i.waiting)return null;let s=Math.max(7e-4,t*.034),r=n===null?s:Math.min(s,Math.max(7e-4,n*2.7));if(Number.isFinite(e)&&e<r)return null;let a=n_.map(l=>Math.max(0,Number(i.features?.[l])||0)**2),o=a.reduce((l,c)=>l+c,0);return o>=.045?a.map(l=>l/o):null}function dl(i,e,t){return e.map((n,s)=>i[s]+(n-i[s])*t)}function Zf(i,e){return i.reduce((t,n,s)=>t+Math.abs(n-e[s]),0)/2}function s_(i){let e=i.record_pattern;if(e?.spectrum?.length!==13||e?.rhythm?.length!==3)return null;let t=[...e.spectrum,e.tonality,...e.rhythm];return t.every(Number.isFinite)?t:null}function r_(i,e){let t=Math.abs(i[13]-e[13]),n=Zf(i.slice(0,13),e.slice(0,13)),s=Math.abs(i[14]-e[14]),r=Math.abs(i[15]-e[15]),a=Math.abs(i[16]-e[16]),o=.4*s+.4*r+.2*a;return+(n>=.13)+ +(t>=.09)+ +(o>=.1)>=2?.95*n+.92*t+1.15*o:0}var hr=class{reference=null;recent=null;lastReading=null;quietSince=null;musicSince=null;contrastSince=null;patternReference=null;patternRecent=null;patternSince=null;patternReadyAfter=0;programLevel=0;quietLevel=0;armed=!1;observe(e,t){let n=this.lastReading===null?0:Math.min(450,t-this.lastReading),s=this.lastReading!==null&&t-this.lastReading>2400;if(this.lastReading=t,(s||!e||e.error)&&(this.resetSample(),this.quietSince=null,!e||e.error))return!1;let r=Number.isFinite(e.input_rms)?e.input_rms:e.level,a=i_(e,r,this.programLevel,this.armed?this.quietLevel:null);if(!a){if(!this.armed){let c=Number.isFinite(r)?r:0;this.quietLevel=this.quietSince===null?c:this.quietLevel+(c-this.quietLevel)*-Math.expm1(-n/320)}return this.quietSince??=t,this.reference&&t-this.quietSince>=1450&&(this.armed=!0),this.resetSample(),!1}this.quietSince!==null&&(this.reference&&t-this.quietSince>=1450&&(this.armed=!0),this.quietSince=null),this.musicSince??=t;let o=t-this.musicSince;if(this.recent=this.recent?dl(this.recent,a,-Math.expm1(-n/380)):a,Number.isFinite(r)&&(this.programLevel=this.programLevel?this.programLevel+(r-this.programLevel)*-Math.expm1(-n/1800):r),!this.reference)return o>=900&&(this.reference=this.recent),!1;if(this.armed)return o>=380&&this.accept(r,t);if(Zf(this.reference,this.recent)>=.36){if(this.contrastSince??=t,t-this.contrastSince>=1650)return this.accept(r,t)}else this.contrastSince=null,this.reference=dl(this.reference,this.recent,-Math.expm1(-n/3e3));return this.observePattern(e,t,n,o)&&this.accept(r,t)}observePattern(e,t,n,s){let r=s_(e);return!r||s<1750||t<this.patternReadyAfter?(this.patternRecent=null,this.patternSince=null,!1):(this.patternRecent=this.patternRecent?dl(this.patternRecent,r,-Math.expm1(-n/950)):r,this.patternReference?r_(this.patternReference,this.patternRecent)>=(this.patternSince===null?.29:.25)?(this.patternSince??=t,t-this.patternSince>=2200):(this.patternSince=null,this.patternReference=dl(this.patternReference,this.patternRecent,-Math.expm1(-n/1e4)),!1):(s>=3100&&t>=this.patternReadyAfter+1350&&(this.patternReference=this.patternRecent),!1))}resetSample(){this.recent=null,this.musicSince=null,this.contrastSince=null,this.patternRecent=null,this.patternSince=null}accept(e,t){return this.reference=this.recent,Number.isFinite(e)&&(this.programLevel=e),this.contrastSince=null,this.patternReference=null,this.patternRecent=null,this.patternSince=null,this.patternReadyAfter=t+1750,this.armed=!1,!0}};function $f(i,e){let t=i.stages[e].time,n=i.stages[e+1]?.time??i.duration;return{start:t+5,end:n-9}}At();At();At();function tu(i,e){if(e===Rc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===sr||e===ta){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===sr)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Kf(i){let e=new Map,t=new Map,n=i.clone();return Jf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Jf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Jf(i.children[n],e.children[n],t)}var pl=class extends jn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new lu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new ml(t,Je.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ml(t,Je.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new bu(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=_i.extractUrlBase(e);a=_i.resolveURL(c,this.path)}else a=_i.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Qs(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===nd){try{a[Je.KHR_BINARY_GLTF]=new Mu(e)}catch(f){s&&s(f);return}r=JSON.parse(a[Je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ru(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case Je.KHR_MATERIALS_UNLIT:a[f]=new au;break;case Je.KHR_DRACO_MESH_COMPRESSION:a[f]=new Su(r,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:a[f]=new wu;break;case Je.KHR_MESH_QUANTIZATION:a[f]=new Tu;break;default:h.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function a_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Dt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ru=class{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Q(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Xt);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new cs(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Yr(u),c.distance=f;break;case"spot":c=new qr(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),si(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},au=class{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return vt}extendParams(e,t,n){let s=[];e.color=new Q(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Xt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,ft))}return Promise.all(s)}},ou=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},lu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ze(r,r)}return Promise.all(s)}},cu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},uu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},hu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Q(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Xt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,ft)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},fu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},du=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Q().setRGB(r[0],r[1],r[2],Xt),Promise.all(s)}},pu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5),Promise.resolve()}},mu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Q().setRGB(r[0],r[1],r[2],Xt),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,ft)),Promise.all(s)}},gu=class{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},xu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},vu=class{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},_u=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},yu=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},ml=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(d),u,f,h,s.mode,s.filter),d})})}else return null}},bu=class{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Mn.TRIANGLES&&c.mode!==Mn.TRIANGLE_STRIP&&c.mode!==Mn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],h=c[0].count,d=[];for(let g of f){let x=new De,m=new P,p=new xt,v=new P(1,1,1),y=new Ht(g.geometry,g.material,h);for(let b=0;b<h;b++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,b),l.SCALE&&v.fromBufferAttribute(l.SCALE,b),y.setMatrixAt(b,x.compose(m,p,v));for(let b in l)if(b==="_COLOR_0"){let A=l[b];y.instanceColor=new Di(A.array,A.itemSize,A.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,l[b]);tt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},nd="glTF",oa=12,jf={JSON:1313821514,BIN:5130562},Mu=class{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,oa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==nd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-oa,r=new DataView(e,oa),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===jf.JSON){let c=new Uint8Array(e,oa+a,o);this.content=n.decode(c)}else if(l===jf.BIN){let c=oa+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Su=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let f=Eu[u]||u.toLowerCase();o[f]=a[u]}for(let u in e.attributes){let f=Eu[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],d=fr[h.componentType];c[f]=d.name,l[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(d){for(let g in d.attributes){let x=d.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}f(d)},o,c,Xt,h)})})}},wu=class{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Tu=class{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}},gl=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,f=(n-t)/u,h=f*f,d=h*f,g=e*c,x=g-c,m=-2*d+3*h,p=d-h,v=1-m,y=p-h+f;for(let b=0;b!==o;b++){let A=a[x+b+o],w=a[x+b+l]*u,C=a[g+b+o],_=a[g+b]*u;r[b]=v*A+y*w+m*C+p*_}return r}},o_=new xt,Au=class extends gl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return o_.fromArray(r).normalize().toArray(r),r}},Mn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},fr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qf={9728:It,9729:Pt,9984:mo,9985:tr,9986:hs,9987:On},ed={33071:_n,33648:Gs,10497:Li},nu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Eu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},l_={CUBICSPLINE:void 0,LINEAR:ts,STEP:es},iu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function c_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Yn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Dn})),i.DefaultMaterial}function _s(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function si(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function u_(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(h)}if(s){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],h=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function h_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function f_(i){let e,t=i.extensions&&i.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+su(t.attributes):e=i.indices+":"+su(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+su(i.targets[n]);return e}function su(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Cu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function d_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var p_=new De,Ru=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new a_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Qt(this.options.manager):this.textureLoader=new Zr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return _s(r,o,s),si(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(_i.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=nu[s.type],o=fr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new et(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=nu[s.type],c=fr[s.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(d&&d!==f){let p=Math.floor(h/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(v);y||(x=new c(o,p*d,s.count*d/u),y=new Zs(x,d/u),t.cache.add(v,y)),m=new $s(y,l,h%d/u,g)}else o===null?x=new c(s.count*l):x=new c(o,h,s.count*l),m=new et(x,l,g);if(s.sparse!==void 0){let p=nu.SCALAR,v=fr[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,A=new v(a[1],y,s.sparse.count*p),w=new c(a[2],b,s.sparse.count*l);o!==null&&(m=new et(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,_=A.length;C<_;C++){let S=A[C];if(m.setX(S,w[C*l]),l>=2&&m.setY(S,w[C*l+1]),l>=3&&m.setZ(S,w[C*l+2]),l>=4&&m.setW(S,w[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return u.magFilter=Qf[h.magFilter]||Pt,u.minFilter=Qf[h.minFilter]||On,u.wrapS=ed[h.wrapS]||Li,u.wrapT=ed[h.wrapT]||Li,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==It&&u.minFilter!==Pt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let h=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(h),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(f){return new Promise(function(h,d){let g=h;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Ot(x);m.needsUpdate=!0,h(m)}),t.load(_i.resolveURL(f,r.path),g,void 0,d)})}).then(function(f){return c===!0&&o.revokeObjectURL(l),si(f,a),f.userData.mimeType=a.mimeType||d_(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Je.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ni,tn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Xn,tn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Yn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Je.KHR_MATERIALS_UNLIT]){let f=s[Je.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new Q(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Xt),o.opacity=h[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,ft)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=dt);let u=r.alphaMode||iu.OPAQUE;if(u===iu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===iu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==vt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ze(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==vt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==vt){let f=r.emissiveFactor;o.emissive=new Q().setRGB(f[0],f[1],f[2],Xt)}return r.emissiveTexture!==void 0&&a!==vt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,ft)),Promise.all(c).then(function(){let f=new a(o);return r.name&&(f.name=r.name),si(f,r),t.associations.set(f,{materials:e}),r.extensions&&_s(s,f,r),f})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return td(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=f_(c),f=s[u];if(f)a.push(f.promise);else{let h;c.extensions&&c.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=td(new nt,c,t),s[u]={primitive:c,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?c_(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let d=0,g=u.length;d<g;d++){let x=u[d],m=a[d],p,v=c[d];if(m.mode===Mn.TRIANGLES||m.mode===Mn.TRIANGLE_STRIP||m.mode===Mn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Dr(x,v):new Xe(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Mn.TRIANGLE_STRIP?p.geometry=tu(p.geometry,ta):m.mode===Mn.TRIANGLE_FAN&&(p.geometry=tu(p.geometry,sr));else if(m.mode===Mn.LINES)p=new ss(x,v);else if(m.mode===Mn.LINE_STRIP)p=new qn(x,v);else if(m.mode===Mn.LINE_LOOP)p=new rs(x,v);else if(m.mode===Mn.POINTS)p=new yn(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&h_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),si(p,r),m.extensions&&_s(s,p,m),t.assignFinalMaterial(p),f.push(p)}for(let d=0,g=f.length;d<g;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&_s(s,f[0],r),f[0];let h=new Tt;r.extensions&&_s(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,g=f.length;d<g;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ut(Ft.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Qn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),si(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let f=a[c];if(f){o.push(f);let h=new De;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Nr(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){let d=s.channels[f],g=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],g=f[2],x=f[3],m=f[4],p=[];for(let y=0,b=h.length;y<b;y++){let A=h[y],w=d[y],C=g[y],_=x[y],S=m[y];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let D=n._createAnimationTracks(A,w,C,_,S);if(D)for(let E=0;E<D.length;E++)p.push(D[E])}let v=new Gr(r,void 0,p);return si(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],f=c[1],h=c[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,p_)});for(let d=0,g=f.length;d<g;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,g=f[0];u.pivot=new P().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Ks:c.length>1?u=new Tt:c.length===1?u=c[0]:u=new tt,u!==c[0])for(let f=0,h=c.length;f<h;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=a),si(u,r),r.extensions&&_s(n,u,r),r.matrix!==void 0){let f=new De;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Tt;n.name&&(r.name=s.createUniqueName(n.name)),si(r,n),n.extensions&&_s(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,f=l.length;u<f;u++){let h=l[u];h.parent!==null?r.add(Kf(h)):r.add(h)}let c=u=>{let f=new Map;for(let[h,d]of s.associations)(h instanceof tn||h instanceof Ot)&&f.set(h,d);return u.traverse(h=>{let d=s.associations.get(h);d!=null&&f.set(h,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];Hi[r.path]===Hi.weights?e.traverse(function(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}):l.push(o);let c;switch(Hi[r.path]){case Hi.weights:c=$n;break;case Hi.rotation:c=Kn;break;case Hi.translation:case Hi.scale:c=Jn;break;default:n.itemSize===1?c=$n:c=Jn;break}let u=s.interpolation!==void 0?l_[s.interpolation]:ts,f=this._getArrayFromAccessor(n);for(let h=0,d=l.length;h<d;h++){let g=new c(l[h]+"."+Hi[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Cu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Kn?Au:gl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function m_(i,e,t){let n=e.attributes,s=new dn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let u=Cu(fr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,l=new P;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,g=h.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),h.normalized){let x=Cu(fr[h.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new en;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function td(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Eu[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return je.workingColorSpace!==Xt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${je.workingColorSpace}" not supported.`),si(i,e),m_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?u_(i,e.targets,t):i})}At();on();dr();var rd={model:"assets/lego.glb",route:"assets/lego-route.json",framing:{sway:1.25,lift:1.06,gap:5.35,pitch:.55,bank:.82},install:__};function g_(i,e,t){return new qe({side:dt,uniforms:{art:{value:i},time:{value:0},musicTime:{value:0},exit:{value:e},energy:{value:new Ce},waveFronts:{value:new P},waveStrengths:{value:new P},...t.uniforms},vertexShader:`
      attribute vec3 wallNormal;
      uniform vec4 energy;
      uniform float musicTime;
      varying vec2 routeUV;
      varying float depth;
      ${an}
      ${xn}
      void main() {
        routeUV = vec2(uv.x, 1.0 - uv.y);
        float distance = routeUV.y;
        float angle = routeUV.x * 6.2831853;
        float flex = .40 * energy.x * sin(distance * 1.16 - musicTime * 5.2 + angle * 2.0)
                   + .10 * energy.y * sin(distance * .49 - musicTime * 2.8 - angle * 3.0)
                   + .27 * wallWave(distance, angle) + recordRelief(distance, angle);
        vec4 view = modelViewMatrix * vec4(position + wallNormal * flex, 1.0);
        depth = -view.z;
        gl_Position = projectionMatrix * view;
      }`,fragmentShader:`
      uniform sampler2D art;
      uniform float time, musicTime, exit;
      uniform vec4 energy;
      varying vec2 routeUV;
      varying float depth;
      ${an}
      ${gn}
      ${xn}

      float crest(float a) { return pow(0.5 + 0.5 * sin(a), 4.0); }
      vec2 mirrorArtwork(vec2 p) { return 1.0 - abs(mod(p, 2.0) - 1.0); }
      void main() {
        float distance = routeUV.y;
        if (distance > exit) discard;
        float angle = routeUV.x * 6.2831853;
        // Sample the original radial artwork by wall distance. This keeps
        // motifs in physical locations as the traveller and camera pass them.
        float twist = .09 * sin(distance * .08) + .038 * sin(time * 1.45);
        float lane = distance * .09 + .16 * sin(distance * .067);
        float radius = .32 - .19 * cos(lane * 6.2831853);
        vec2 radial = vec2(.5628 * cos(angle + twist), -sin(angle + twist));
        vec2 coord = .5 + radial * radius;
        // Offsets and highlights stay on the wall as the camera moves. Bass
        // shifts entire rows, while attacks move individual brick faces.
        float row = floor(distance * 1.95);
        vec2 cell = fract(vec2(routeUV.x * 28.0, distance * 1.95)) - .5;
        float wave = wallWave(distance, angle);
        float bassRoll = sin(distance * 1.16 - musicTime * 5.2 + angle * 2.0);
        float rowOffset = .026 * energy.x * sin(row * .62 - musicTime * 4.6) + .014 * wave;
        float rush = .025 * energy.y * sin(angle * 3.0 - musicTime * 3.1 + distance * .43);
        vec2 movement = radial * (.026 * energy.x * bassRoll + .038 * wave) + vec2(rowOffset, rush);
        movement += vec2(-cell.y, cell.x) * (.043 * energy.z + .032 * wave);
        vec3 surface = surfaceResponse(distance, angle, musicTime, energy);
        vec4 detail = recordDetail(distance, angle);
        movement += radial * (.055 * (surface.x - .62 * energy.x));
        movement += vec2(.033 * (surface.y - .57 * energy.y), .028 * surface.z * sin(row * .58));
        movement += vec2(.025 * detail.x * sin(row * .61), .034 * detail.y - .010 * detail.w);
        vec3 base = texture2D(art, mirrorArtwork(coord + movement)).rgb;

        float light = .23 * pow(.5 + .5 * sin(distance * .85 + angle * 5.0 - time * 2.1), 5.0);
        float trench = 1.0 - smoothstep(.025, .10, abs(cell.y + .39));
        float helix = crest(distance * .77 - musicTime * 4.8 + angle * 3.0);
        float gold = crest(row * .71 - musicTime * 6.0 - angle * 5.0);
        float cyanLight = wave * (.30 + .70 * trench) + energy.y * helix * (.12 + .42 * trench);
        float goldLight = (.27 * energy.w + .53 * energy.z) * gold * (1.0 - .78 * trench);
        base *= 1.0 + light + energy.x * (.20 + .29 * bassRoll) + .55 * wave
          + .35 * surface.x + .39 * surface.y + .24 * surface.z;
        base += mix(vec3(.016,.11,.18), vec3(.14,.08,.019), .5 + .5 * bassRoll) *
          (.34 * surface.x + .44 * surface.y + .31 * surface.z);
        base += vec3(.008, .22, .39) * cyanLight + vec3(.44, .15, .026) * goldLight;
        base *= 1.0 + .62 * detail.y * (1.0 - trench);
        base += vec3(.023, .36, .51) * detail.x + vec3(.49, .24, .061) * (.54 * detail.z + .79 * detail.w);
        base *= mix(1.0, .61, smoothstep(13.0, 60.0, depth));
        gl_FragColor = vec4(base, 1.0);
        #include <colorspace_fragment>
      }`})}function Iu(i,e,t,n){let{position:s,right:r,up:a,forward:o}=e.at(t,it()),l=new Tt;l.position.copy(s),l.quaternion.setFromRotationMatrix(new De().makeBasis(r,a,o.negate())),i.add(l);let c=new Xe(new gi(e.radius,n?.26:.13,8,72),new vt({color:n?471876:1060932})),u=new Xe(new gi(e.radius-.15,n?.066:.035,6,72),new vt({color:n?5890037:2454403}));l.add(c,u);let f=n?24:14,h=new Ht(new Fi(n?.9:.72,.34,.4),new vt,f),d=new Br(.085,.085,.07,8).rotateX(Math.PI/2),g=new Ht(d,new vt,2*f),x=[12690532,2111878,3433594,2982990,10237991,2648200],m=new Q,p=new tt;for(let y=0;y<f;y++){let b=y*2*Math.PI/f,A=e.radius+(n?.17:-.13),w=Math.cos(b)*A,C=Math.sin(b)*A;p.rotation.z=b+Math.PI/2,p.position.set(w,C,.09),p.updateMatrix(),h.setMatrixAt(y,p.matrix),m.setHex(x[y%x.length]),h.setColorAt(y,m);for(let _=0;_<2;_++){let S=_?.18:-.18;p.position.set(w-S*Math.sin(b),C+S*Math.cos(b),.31),p.updateMatrix(),g.setMatrixAt(2*y+_,p.matrix),g.setColorAt(2*y+_,m)}}l.add(h,g);let v=u.material.color.clone();return({bass:y},b)=>{u.material.color.copy(v).multiplyScalar(1+.85*y+.4*b)}}function x_(i,e,t,n){let s=e.at(e.length,it()),r=new Xe(new as(e.radius*1.002,48),new qe({side:dt,uniforms:{art:{value:t},time:n},vertexShader:`
      varying vec2 local;
      varying float depth;
      void main() {
        local = (uv - .5) * 2.0;
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        depth = -view.z;
        gl_Position = projectionMatrix * view;
      }`,fragmentShader:`
      uniform sampler2D art;
      uniform float time;
      varying vec2 local;
      varying float depth;
      void main() {
        float twist = -time * .17;
        vec2 q = mat2(cos(twist), sin(twist), -sin(twist), cos(twist)) * local;
        vec2 sampleUV = .5 + vec2(.5628*q.x, -q.y) * 4.092 / max(1.0, depth);
        gl_FragColor = vec4(texture2D(art, sampleUV).rgb, 1.0);
        #include <colorspace_fragment>
      }`}));r.position.copy(s.position),r.quaternion.setFromRotationMatrix(new De().makeBasis(s.right,s.up,s.forward.negate())),i.add(r)}function v_(i,e,t,n=e.length){let s=new Tt;i.add(s);let r=it(),a=new Bt(1,1),o=Array.from({length:6},(p,v)=>{let y=t.clone();return y.repeat.set(.5,1/3),y.offset.set(v%2*.5,(2-(v>>1))/3),y.needsUpdate=!0,y}),l=Array.from({length:48},()=>{let p=new Xe(a,new vt({side:dt,transparent:!0,depthWrite:!1,alphaTest:.055}));return s.add(p),p}),c=new nt().setFromPoints([[-.7,.4,0],[.7,.4,0],[.7,-.4,0],[-.7,-.4,0]].map(p=>new P(...p))),u=[16764013,16484236,7463645],f=Array.from({length:14},(p,v)=>{let y=new rs(c,new Xn({color:u[v%u.length],transparent:!0,depthWrite:!1,blending:rn}));return s.add(y),y}),h=new nt,d=new et(new Float32Array(252),3);h.setAttribute("position",d);let g=new yn(h,new Ni({color:new Q(6015978),size:.039,blending:rn,opacity:.63,transparent:!0,depthWrite:!1}));g.frustumCulled=!1,s.add(g);let x=new P;function m(p,v,y,b){return e.at(p,r),b.copy(r.position).addScaledVector(r.right,Math.cos(v)*y).addScaledVector(r.up,Math.sin(v)*y)}return function({flight:v,camera:y,time:b,audio:A,impulse:w}){let C=v.distance-4.6,_=Math.floor(C/2.2);for(let L=0;L<l.length;L++){let N=_+(L>>1),k=N*2+L%2,O=N*2.2,V=N*2.39996+L%2*Math.PI+.2*Math.sin(b*.65+k),B=Math.abs(Math.sin(b*(.53+k%12*.042)+N*.82)),j=2.65+.325*(1+Math.sin(b*.38+k))-.4*A.percussion*B,$=l[L];if($.visible=O>=0&&O<=n&&O>C,!$.visible)continue;m(O,V,j,$.position),$.quaternion.copy(y.quaternion),$.rotateZ(k*.73+b*.52*(k%3?1:-1)+w*.27*Math.sin(k)),$.rotateY(.39*Math.sin(b*.77+k)),$.rotateX(.27*Math.cos(b*.83+V));let le=o[k%6];$.material.map!==le&&($.material.map=le,$.material.needsUpdate=!0);let ce=(.62+.07*(k%4))*(1+.21*A.sub*B);$.scale.setScalar(ce),$.material.opacity=Math.min(1,(O-C)/1.8,(_*2.2+53-O)/5)}for(let L=0;L<f.length;L++){let N=Math.floor(v.distance/3.8)+(L>>1),k=N*3.8+5.5,O=N*2+L%2,V=Math.abs(Math.sin(b*(.53+O%12*.042)+N*.82)),B=L%2?1:-1,j=f[L];j.visible=k<n-1,m(k-V*A.percussion*.45,L%2*Math.PI+N*2.39996+.2*B,3.55+.26*(O%3)+.27*A.bass*V,j.position),j.quaternion.copy(y.quaternion),j.rotateZ(.78+B*(.15+.61*A.percussion)*Math.sin(b+N)),j.scale.setScalar(.32+.072*(N%4)),j.material.opacity=(.032+.27*A.bass+.18*w)*(.63+.3*V)}let S=b*.45,D=Math.floor((v.distance+S)/.65),E=n===e.length?d.count:Math.max(0,Math.min(d.count,Math.floor((n+S)/.65)-D+1));for(let L=0;L<E;L++){let N=D+L;m(N*.65-S,N*2.39996+.15*Math.sin(b*.31+N),2.5+N%7*.22,x),d.setXYZ(L,x.x,x.y,x.z)}h.setDrawRange(0,E),d.needsUpdate=!0,g.material.opacity=.53+.4*A.treble}}async function __(i,e,t,{openExit:n=!1}={}){let s=e.getObjectByName("Tunnel");if(!s?.geometry.attributes.uv)throw new Error("The Blender export is missing the LEGO wall.");let r=new Qt,[a,o]=await Promise.all(["lego-wall.png","brick-atlas.png"].map(x=>r.loadAsync(x)));for(let x of[a,o])x.colorSpace=ft;a.flipY=!1,Gi(s.geometry,t);let l=n?t.end:t.length+1,c=ri("lego-world");s.material=g_(a,l,c);let u=s.material.uniforms,f=ii(u),h=[Iu(i,t,t.entrance,!0)];for(let x of t.sections)(x.name==="Dive"||x.name==="Corkscrew")&&h.push(Iu(i,t,x.distance+9,!1));n?h.push(Iu(i,t,l-1.8,!1)):x_(i,t,a,u.time);let d=v_(i,t,o,n?l:t.length);function g(x){let{audio:m,impulse:p}=x;f(x),c.update(x);for(let v of h)v(m,p);d(x)}return{update:g}}At();on();dr();At();var od=`
  uniform vec4 musicBands, musicPhases;
  uniform vec3 kickFronts, kickStrengths, upperFronts, upperStrengths;

  float travellingPeak(float d, vec3 fronts, vec3 strengths, float width, float trail) {
    vec3 reach = fronts - d;
    vec3 head = reach / width;
    vec3 wake = smoothstep(-.4, width, reach) * (1.0 - smoothstep(width, trail, reach));
    return min(1.0, dot(exp(-head * head) * .78 + wake * .30, strengths));
  }

  float kickWave(float d, float a) {
    return travellingPeak(d + .66 * sin(3.0 * a), kickFronts, kickStrengths, 1.65, 7.4);
  }

  float upperWave(float d, float a) {
    return travellingPeak(d + 1.48 * sin(5.0 * a), upperFronts, upperStrengths, .76, 3.8);
  }
`;function ad(i,e){let t=new P(-400,-400,-400),n=new P,s=0;return{fronts:t,strengths:n,advance(r,a,o){t.addScalar(i*a),n.multiplyScalar(Math.exp(-r/(o===!1?.1:e)))},launch(r,a){t.setComponent(s,r),n.setComponent(s,a),s=(s+1)%3}}}var pr=i=>Math.sqrt(Math.min(1,Math.max(0,i)));function ld(){let i=new Ce,e=new Ce,t=ad(13.7,.93),n=ad(24.2,.53),s,r=0,a=1;return{uniforms:{musicBands:{value:i},musicPhases:{value:e},kickFronts:{value:t.fronts},kickStrengths:{value:t.strengths},upperFronts:{value:n.fronts},upperStrengths:{value:n.strengths}},update({audio:o,dt:l,wallDt:c=l,flight:u,beat:f,impulse:h,upperPercussion:d,audible:g}){if(l<=0)return;i.set(pr(.82*o.sub+.81*o.bass),pr(.46*o.lowMid+.68*o.upperMid)*(.74+.26*o.sustain),pr(o.treble*1.17),pr(o.crescendo)),e.set(e.x+2.45*c*i.x,e.y+2.9*c*i.y,e.z+4.65*c*i.z,e.w+1.35*c*i.w),t.advance(l,c,g),n.advance(l,c,g),a+=l,g!==!1&&s!==void 0&&f!==s&&h>0&&t.launch(u.distance+.65,pr(h)),s=f;let x=g===!1?0:d??0;a>=.09&&x>.19&&(r<=.19||x-r>.085)&&(n.launch(u.distance+1.4,pr(x)),a=0),r=x}}}var y_=`
  uniform float musicTime;
  uniform vec4 energy;
  const float TAU = 6.28318530718;
  vec2 mirroredTile(vec2 uv) { return 1.0 - abs(mod(uv, 2.0) - 1.0); }
  ${an}
  ${gn}
  ${xn}
`;function st(i,e){let t=y_+(e.musicLayers?od:"");return{model:"assets/"+i+".glb",route:"assets/"+i+"-route.json",framing:{sway:.31,lift:.24,gap:5.2,pitch:.26,bank:.45,stroke:.27,gapSwing:.31,sideSwing:.29,verticalSwing:.17,lookAhead:.43,...e.framing},entryRim:{shell:595489,destination:e.colors[0],light:2111578,destinationLight:e.colors[1]},async install(n,s,r,{joined:a=!1,openExit:o=!1,lowDetail:l=!1}={}){n.background=new Q(e.background);let c=s.getObjectByName("Tunnel");if(!c?.geometry.attributes.uv)throw new Error("Blender tunnel mesh is missing");let u=await new Qt().loadAsync("assets/"+i+".jpg");u.colorSpace=ft,Gi(c.geometry,r);let f=e.musicLayers&&ld(),h=ri(i),d={art:{value:u},time:{value:0},musicTime:{value:0},waveFronts:{value:new P(-400,-400,-400)},waveStrengths:{value:new P},energy:{value:new Ce},firstColor:{value:new Q(e.colors[0])},secondColor:{value:new Q(e.colors[1])},background:{value:new Q(e.background)},minimum:{value:a?r.entrance:0},maximum:{value:o?r.end:r.length+1},...f?.uniforms,...h.uniforms};c.material=new qe({side:dt,uniforms:d,vertexShader:`
          attribute vec3 wallNormal;
          varying vec2 routeUV;
          varying vec3 viewPoint;
          ${t}
          void main() {
            routeUV = vec2(uv.x, 1.0 - uv.y);
            float a = routeUV.x * TAU, d = routeUV.y, t = musicTime;
            float pulse = wallWave(d, a);
            vec3 surface = surfaceResponse(d, a, t, energy);
            float drift = .12 * sin(a * 3.0 + d * .47 - t * .88) + .05 * sin(a * 5.0 - d * .19 + t * .68);
            float flex = drift + (${e.flex}) + .32 * (surface.x - .62 * energy.x) + recordRelief(d, a);
            vec4 view = modelViewMatrix * vec4(position + wallNormal * flex, 1.0);
            viewPoint = view.xyz;
            gl_Position = projectionMatrix * view;
          }`,fragmentShader:`
          varying vec2 routeUV;
          varying vec3 viewPoint;
          uniform sampler2D art;
          uniform vec3 firstColor, secondColor, background;
          uniform float minimum, maximum;
          ${t}
          void main() {
            float u = routeUV.x, a = u * TAU, d = routeUV.y, t = musicTime;
            if (d < minimum || d > maximum) discard;
            float pulse = wallWave(d, a);
            vec3 surface = surfaceResponse(d, a, t, energy);
            vec4 detail = recordDetail(d, a);
            vec3 color;
            ${e.light}
            color *= 1.0 + .22 * detail.x + .26 * detail.y;
            color += secondColor * (.43 * detail.x + .19 * detail.z);
            color += firstColor * (.63 * detail.y + .32 * detail.w);
            float fade = smoothstep(13.0, 62.0, length(viewPoint)) * .78;
            gl_FragColor = vec4(mix(color, background, fade), 1.0);
            #include <colorspace_fragment>
          }`});let g=f?p=>{d.musicTime.value+=p.wallDt??p.dt,f.update(p)}:ii(d),x=e.motif&&b_(n,r,e,l),m=e.panels?.(n,r,u);return{pace:({audio:p,tempo:v,impulse:y})=>e.pace(p,v,y),update(p){g(p),h.update(p),x?.(p,d.musicTime.value,d.minimum.value,d.maximum.value),m?.(p,d)}}}}}function b_(i,e,t,n){let s=n?72:144,r=new zr(1,0),a=new vt({color:16777215}),o=new Ht(r,a,s);o.frustumCulled=!1,i.add(o);let l=new tt,c=it(),u=new P,f=new Q,h={},d=t.colors.map(g=>new Q(g));return({flight:g,audio:x,impulse:m},p,v,y)=>{let b=0,A=Math.max(0,Math.floor((g.distance-24)/t.pitch));for(let w=0;w<s;w++){let C=A+Math.floor(w/t.lanes),_=w%t.lanes;t.motif(h,C,_,p,x,m),!(h.distance<v+1||h.distance>y-1)&&(e.at(h.distance,c),l.position.copy(c.position).addScaledVector(c.right,h.radius*Math.cos(h.angle)).addScaledVector(c.up,h.radius*Math.sin(h.angle)),l.rotation.set(0,0,0),l.lookAt(u.copy(l.position).add(c.forward)),l.rotateZ(h.rotation),l.scale.set(h.size,h.height,h.length),l.updateMatrix(),o.setMatrixAt(b,l.matrix),f.copy(d[_%d.length]).multiplyScalar(h.glow),o.setColorAt(b++,f))}o.count=b,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)}}function rt(i,e,t,[n,s,r,a,o]){let l=Math.min(1,e/165);return 1+Math.min(.6,i.sub*n+i.bass*s+i.lowMid*r+i.sustain*a+t*o*(.5+.5*l))}var cd={slug:"quantum",title:"Quantum",label:"Lattice \xB7 paired orbits \xB7 travelling interference",load:async()=>st("quantum",{background:1049893,colors:[5633535,15493887,8548863],pitch:4.2,lanes:6,pace:(i,e,t)=>rt(i,e,t,[.28,.23,.12,.13,.11]),flex:".25 * energy.x * sin(a * 4.0 - d * .26 + t * 1.9) + .27 * pulse * cos(a * 3.0 + d * .18)",light:`
      float counter = sin(a * 4.0 + d * .47 - t * (1.1 + energy.y * .48))
                    * sin(a * 3.0 - d * .33 - t * 1.27);
      float arcPhase = .5 + .5 * cos(a * 6.0 + d * .44 - counter * .80);
      float shellPhase = .5 + .5 * sin(d * 1.28 + .67 * sin(a * 4.0 + t * .57));
      float arcs = pow(arcPhase, 92.0) + .17 * pow(arcPhase, 16.0);
      float shells = pow(shellPhase, 116.0) + .19 * pow(shellPhase, 18.0);
      float meshGrid = max(pow(.5+.5*cos(a * 19.0 + d * .3 + counter), 42.0),
        pow(.5+.5*sin(d * 2.4 - .42 * cos(a * 6.0)), 58.0));
      float pairs = pow(.5 + .5 * cos(d * 2.3 - a * 11.0 + t * 2.3), 28.0) * arcs;
      float phase = a * 2.0 + d * .17 + .64 * (surface.x - surface.y);
      vec3 plate = texture2D(art, vec2(u, .5 + .46 * sin(phase))).rgb;
      vec3 interference = mix(vec3(.026,.135,.21), vec3(.106,.011,.16), .5 + .5 * counter);
      color = plate * (1.35 + .53 * surface.x + .22 * surface.z);
      color += interference * (.45 * surface.x + .66 * surface.y + .34 * pulse + .35 * surface.z);
      color += mix(firstColor, secondColor, .38) * meshGrid * (.065 + .07 * energy.y);
      color += firstColor * arcs * (.18 + .26 * energy.y + .21 * max(0.0, counter));
      color += secondColor * shells * (.15 + .45 * pulse + .22 * energy.x);
      color += mix(firstColor, vec3(.9,.91,1.), .38) * pairs * (.19 + energy.w * .58);
    `,motif(i,e,t,n,s,r){let a=Math.floor(t/2),o=n*(.37+.08*a)+e*.54+a*2.094+t%2*Math.PI;i.angle=a*2.094+e*.35+.26*Math.cos(o),i.distance=e*4.2+.76*Math.sin(o),i.radius=3.86+.47*Math.cos(o)-.3*s.lowMid,i.size=i.height=.055+.073*s.treble,i.length=i.size*(1.35+r*.8),i.rotation=o,i.glow=.6+.29*Math.sin(o)+.46*s.treble}})};At();on();function M_(i,e,t){let s=new qe({side:dt,transparent:!0,depthWrite:!1,uniforms:{art:{value:t},clock:{value:0},treble:{value:0}},vertexShader:`
      varying vec2 pane;
      varying vec3 eye;
      void main() {
        pane = uv;
        vec4 p = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        eye = p.xyz;
        gl_Position = projectionMatrix * p;
      }`,fragmentShader:`
      varying vec2 pane;
      varying vec3 eye;
      uniform sampler2D art;
      uniform float clock, treble;
      void main() {
        vec3 n = normalize(cross(dFdx(eye), dFdy(eye)));
        vec3 mirror = reflect(normalize(eye), n);
        vec2 coords = clamp(vec2(.5,.52) + mirror.xy * .43 + (pane - .5) * .27, .01, .99);
        vec3 image = texture2D(art, coords).rgb;
        float outline = 1.0 - smoothstep(.007, .021, min(min(pane.x, 1.0-pane.x), min(pane.y,1.0-pane.y)));
        float glint = pow(.5+.5*sin(pane.x * 5.0 + pane.y * 3.3 - clock * 1.7 + eye.x), 18.0);
        float fresnel = pow(1.0 - abs(dot(n, normalize(eye))), 2.0);
        vec3 tint = mix(vec3(.07,.17,.24), image, .76) + vec3(.34,.61,.77) * outline;
        tint += vec3(.78,.89,1.) * glint * (.10 + treble * .46);
        gl_FragColor = vec4(tint, (.24 + fresnel*.31 + outline*.44) * (1.0-smoothstep(18.0,45.0,length(eye))));
        #include <colorspace_fragment>
      }`}),r=new Ht(new Bt(1,1),s,40);r.frustumCulled=!1,i.add(r);let a=new tt,o=it();return({flight:l,audio:c},u)=>{s.uniforms.clock.value=u.musicTime.value,s.uniforms.treble.value=c.treble;let f=Math.max(0,Math.floor((l.distance-10)/4.7)),h=0;for(let d=0;d<40;d++){let g=f+Math.floor(d/4),x=d%4,m=g*4.7+x*.42;if(m<u.minimum.value+2||m>u.maximum.value-2)continue;let p=x*Math.PI/2+g*.63;e.at(m,o);let v=4.07+.22*(x%2);a.position.copy(o.position).addScaledVector(o.right,v*Math.cos(p)).addScaledVector(o.up,v*Math.sin(p)),a.up.copy(o.up),a.lookAt(o.position),a.rotateY(.24*Math.sin(g+x+u.musicTime.value*.55)*(.5+c.lowMid)),a.rotateZ(.19*Math.sin(x+g*.71)),a.scale.set(1.38,.82+.25*(x%2),1),a.updateMatrix(),r.setMatrixAt(h++,a.matrix)}r.count=h,r.instanceMatrix.needsUpdate=!0}}var ud={slug:"glass",title:"Glass",label:"Mirror facets \xB7 caustics \xB7 chromatic highlights",load:async()=>st("glass",{background:596779,colors:[11464447,13349375,15989759],pitch:4.7,lanes:5,pace:(i,e,t)=>rt(i,e,t,[.1,.18,.24,.2,.09]),flex:".10 * energy.x * sin(a * 6.0 + d * .4) + .17 * pulse * cos(a * 6.0)",light:`
      vec3 n = normalize(cross(dFdx(viewPoint), dFdy(viewPoint)));
      vec3 reflected = reflect(normalize(viewPoint), n);
      float panel = floor(u * 12.0), phase = fract(u * 12.0);
      float side = mod(panel, 2.0) * 2.0 - 1.0;
      vec2 uvArt = vec2(.5 + side * reflected.x * .45, .52 + reflected.y * .38);
      uvArt += vec2(.072 * (surface.x - .62 * energy.x) + side * .030 * pulse,
        .104 * (surface.y - .57 * energy.y));
      float prism = (.004 + .039 * surface.z) * (1.0 - .65 * abs(reflected.z));
      vec3 plate = vec3(texture2D(art, uvArt + vec2(prism,0.)).r,
                        texture2D(art, uvArt).g,
                        texture2D(art, uvArt - vec2(prism,0.)).b);
      float edge = 1.0 - smoothstep(.008,.045,min(phase,1.0-phase));
      float seam = pow(.5+.5*cos(d * 1.72 + side * phase * 3.2), 56.0);
      float caustic = pow(.5+.5*cos(d * .84 - 3.0 * t + cos(a * 2.0 + panel * .11)), 13.0);
      float glint = pow(.5+.5*cos(d * 3.05 + panel * 1.8 + t * 1.71), 35.0);
      color = background * .7 + plate * (.39 + .15 * max(0.0, side)
        + .29 * surface.x + .28 * surface.y + .24 * surface.z) + firstColor * seam * .084;
      color += mix(vec3(.014,.067,.115),vec3(.082,.043,.12),phase) * (.44 * surface.y + .42 * pulse + .25 * surface.z);
      color += firstColor * edge * (.19 + glint * (.12 + .48 * energy.w));
      color += mix(firstColor, secondColor, .38) * caustic * (.055 + .23 * energy.y + .34 * pulse);
    `,panels:M_,motif(i,e,t,n,s,r){let a=n*(.45+t*.06)+e*.8;i.angle=t*1.256+e*.41+.13*Math.sin(a),i.distance=e*4.7+1.17*t+.42*Math.sin(a),i.radius=4.13+.31*Math.sin(a),i.size=.06+.075*s.treble,i.height=i.size*1.6,i.length=i.size*(.69+r),i.rotation=a,i.glow=.38+.47*s.upperMid+.52*s.treble}})};var hd={slug:"light",title:"Light",label:"Spectral rails \xB7 overtaking packets \xB7 beam heads",load:async()=>st("light",{background:525331,colors:[16732830,5629695,13209087,16761938,5370802,16746303],pitch:6.2,lanes:8,pace:(i,e,t)=>rt(i,e,t,[.16,.21,.18,.16,.19]),flex:".23 * (energy.y + .4 * pulse) * sin(a * 5.0 - d * .26 + t * 1.65)",light:`
      float wire = 15.0*u + .41*sin(d * .22 - t * .87) + .28*sin(d * .42 + a * 2.0);
      float lane = floor(wire + .5);
      float needle = min(fract(wire), 1.0-fract(wire));
      float core = 1.0 - smoothstep(.024, .061 + .036 * energy.z, needle);
      float halo = 1.0 - smoothstep(.045,.157,needle);
      float velocity = 1.17 + mod(lane, 4.0) * .17;
      float q = fract(d * (.041 + .005 * mod(lane, 3.0)) - t * velocity + lane * .273);
      float head = exp(-91.0 * (q-.70) * (q-.70));
      float train = smoothstep(.10,.31,q) * (1.0-smoothstep(.70,.77,q));
      float envelope = .21 + .21 * energy.y + train * (.32 + .26 * energy.z) + head * .28;
      vec3 spectrum = .50 + .50 * cos(TAU * (mod(lane, 6.0) / 6.0 + vec3(.06,.68,.38)));
      vec3 plate = texture2D(art, vec2(u, .55 + .35 * sin(d * .45 + a + .66 * surface.y))).rgb;
      float rings = pow(.5+.5*cos(d * 1.62 + .25*sin(a*8.0) - t*.91), 46.0);
      color = background * .8 + plate * .18 + spectrum * (core + .20 * halo) * envelope;
      vec3 casing = mix(vec3(.19,.035,.15), vec3(.028,.15,.19), .5 + .5 * sin(a * 3.0 - d * .30 + t * .6));
      color += casing * (.46 * surface.x + .43 * surface.y + .33 * surface.z + .34 * pulse);
      color += plate * (.22 * surface.x + .26 * surface.y + .17 * surface.z);
      color += mix(spectrum, vec3(.94,.97,1.), .72) * core * head * (.18 + .70 * energy.w);
      color += mix(firstColor, secondColor, .59) * rings * (.055 + pulse * .32);
    `,motif(i,e,t,n,s,r){let a=1.55+t%4*.7,o=(e*.61+t*.337+n*a/6.2)%1,l=e*.54+t*Math.PI/4;i.angle=l+.23*Math.sin(n*.55+e*.6),i.distance=e*6.2+o*6.2,i.radius=3.68+.82*Math.sin(l*2+o)+.32*s.sustain;let c=Math.sin(Math.PI*o);i.size=i.height=.024+c*(.016+.037*s.treble),i.length=.16+c*(.78+1.28*s.percussion),i.rotation=0,i.glow=c*(.65+.51*s.treble+.38*r)}})};At();on();function S_(i,e){let s=new Ht(new os(1,1),new vt({color:16777215}),168);s.frustumCulled=!1,i.add(s);let r=new tt,a=new P,o=it(),l=new Q,c=[new Q(15688825),new Q(6735359)];return({flight:u,audio:f,impulse:h},d)=>{let g=0,x=d.musicTime.value,m=Math.max(0,Math.floor((u.distance-13)/3.75));for(let p=0;p<24;p++){let v=m+p,y=v*3.75+.44*Math.sin(v+x*.58);if(y<d.minimum.value+1||y>d.maximum.value-1)continue;e.at(y,o);let b=v*2.39996+.24*Math.sin(v*.76+x*.6),A=2.3+1.59*Math.abs(Math.sin(v*1.32));a.copy(o.position).addScaledVector(o.right,A*Math.cos(b)).addScaledVector(o.up,A*Math.sin(b));let w=(.16+.1*Math.abs(Math.sin(v)))*(1+.48*f.bass+.18*h);for(let C=0;C<7;C++){let _=C*2.39996+x*(.67+.83*f.lowMid)+v,S=(C/6-.5)*2;r.position.copy(a).addScaledVector(o.right,w*Math.cos(_)).addScaledVector(o.up,w*S).addScaledVector(o.forward,w*Math.sin(_)),r.scale.setScalar(w*(.46+.12*f.sustain)),r.updateMatrix(),s.setMatrixAt(g,r.matrix),l.copy(c[C%2]).multiplyScalar(.56+.24*Math.cos(_)+.42*f.treble),s.setColorAt(g++,l)}}s.count=g,s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)}}var fd={slug:"subatomic",title:"Subatomic",load:async()=>st("subatomic",{background:461854,colors:[6810859,12354047,16762723],pitch:3.1,lanes:5,framing:{sway:.16,lift:.14,gap:4.65,stroke:.16,bank:.65,sideSwing:.66,verticalSwing:.41,anticipation:.72},pace:(i,e,t)=>rt(i,e,t,[.22,.21,.19,.13,.15]),flex:".38 * energy.x * sin(a * 6.0 - d * .48 + t * 1.6) + .27 * pulse * cos(a * 4.0 - d * .36)",light:`
      vec2 plateUv = vec2(u, .52 + .43 * cos(d * .11 + a + .48 * surface.y));
      plateUv += vec2(.047 * (surface.x - .62 * energy.x), .051 * surface.z * sin(a * 9.0 + d * 1.34));
      vec3 plate = texture2D(art, fract(plateUv)).rgb;
      float bend = .97 * cos(a * 4.0 - d * .36 + t * (.88 + energy.y * .45));
      float trace = pow(.5+.5*cos(d * 1.63 + bend + a * 2.0), 67.0);
      float collision = pow(.5+.5*sin(a * 13.0 + d * 1.63 - t * 2.2), 34.0);
      float clouds = pow(.5+.5*sin(a * 9.0 - d * .9 + t * 1.1) *
        cos(d * 1.71 + a * 7.0 - t * 1.2), 14.0);
      float seams = pow(.5+.5*cos(d * 1.08 + .36 * cos(a * 3.0)), 63.0);
      float leftRight = .54 + .46 * cos(a * 2.0 - d * .16 + t * .89);
      color = plate * (.73 + .59 * surface.x + .44 * surface.y + .36 * surface.z)
        + background * .28 + firstColor * trace * (.065 + .14 * energy.y);
      vec3 density = mix(vec3(.024,.095,.152), vec3(.079,.027,.161), .5 + .5 * sin(a * 3.0 - d * .38 + t));
      color += density * (.36 * surface.x + .48 * surface.y + .41 * surface.z + .34 * pulse);
      color += secondColor * clouds * (.19 + .52 * energy.w);
      color += mix(firstColor, vec3(.9,.95,1.), .58) * trace * collision * (.11 + .62 * pulse);
      color += mix(secondColor, firstColor, leftRight) * seams * (.14 + .28 * energy.x + .46 * pulse);
    `,panels:S_,motif(i,e,t,n,s,r){let a=e*2.39996+t*1.26+n*(.4+t*.11);i.angle=a+.32*Math.sin(n*.95+e),i.distance=e*3.1+.91*Math.sin(a),i.radius=3.28+1.1*Math.sin(a+t),i.size=i.height=.018+.035*s.treble,i.length=i.size*(1.3+.8*r),i.rotation=a,i.glow=.42+.36*Math.sin(a)+.53*s.treble}})};var dd={slug:"acid-tunnel",title:"Acid Tunnel",load:async()=>st("acid-tunnel",{background:1049886,colors:[13041490,16731326,5889535,16759114],pitch:3.8,lanes:7,framing:{sway:.15,lift:.17,gap:4.75,stroke:.2,bank:.68,sideSwing:.69,verticalSwing:.42,anticipation:.76},pace:(i,e,t)=>rt(i,e,t,[.2,.26,.13,.13,.17]),flex:`.49 * energy.x * sin(a * 5.0 + d * .56 - t * 2.4)
      + .29 * energy.y * sin(a * 8.0 - d * .41 + t * 1.32)
      + .35 * pulse * cos(a * 3.0 - d * .49)`,light:`
      float twist = .94 * sin(a * 5.0 - d * .31 + t * 1.42)
                  + .51 * sin(a * 8.0 + d * .27 - t * 1.18 + energy.y);
      float density = d * 2.02 + twist + .73 * sin(a * 2.0 - d * .48);
      float ridge = .5 + .5 * cos(density);
      float edge = pow(ridge, 89.0);
      float halo = pow(ridge, 13.0);
      float channels = pow(.5+.5*cos(a * 9.0 + d * .67 + twist + t), 47.0);
      float beads = pow(.5+.5*cos(a * 16.0 + d * .39 - t * 3.18), 21.0) * edge;
      float folds = pow(.5+.5*cos(d * .83 + .58 * cos(a * 4.0)), 52.0);
      vec3 acid = .53 + .47 * cos(TAU * (d * .088 + .08 * sin(a * 3.0) - t * .045 + vec3(.12,.79,.43)));
      vec2 film = vec2(u + .041 * (surface.x - .62 * energy.x),
        .56 + .35 * sin(d * .28 - a + .76 * surface.y + .30 * pulse));
      vec3 plate = texture2D(art, fract(film)).rgb;
      color = plate * (.32 + .46 * surface.x + .40 * surface.y + .32 * surface.z)
        + background * .4 + acid * (.035 + halo * (.10 + .14 * energy.x));
      float liquid = .29 + .71 * pow(.5+.5*cos(density + a * 2.0 - t * .69), 1.65);
      color += acid * liquid * (.105 * surface.x + .13 * surface.y + .086 * surface.z + .12 * pulse);
      color += acid * edge * (.43 + .33 * energy.y + .60 * pulse);
      color += mix(firstColor, secondColor, .5 + .5 * cos(a * 4.0 + d * .27)) * channels * (.19 + .28 * energy.y);
      color += vec3(.91,.97,.86) * beads * (.15 + .72 * energy.w);
      color += mix(firstColor, vec3(.23,.66,1.), .36) * folds * (.115 + .35 * energy.x + .31 * pulse);
    `,motif(i,e,t,n,s,r){let a=t*.8976+e*.72+n*(.49+.19*(t%3));i.angle=a+.22*Math.sin(a*3+n),i.distance=e*3.8+.82*Math.sin(a+n*.57),i.radius=4.59+.32*Math.sin(a*5+e)-.22*s.bass,i.size=i.height=.033+.074*s.treble,i.length=i.size*(1.1+.76*s.percussion),i.rotation=a,i.glow=.48+.3*Math.cos(a*2)+.52*r}})};var pd={slug:"digital-forest",title:"Digital Forest",load:async()=>st("digital-forest",{background:464682,colors:[5239213,6585343,16759130,15034566],framing:{sway:.18,lift:.14,gap:4.65,stroke:.13,bank:.64,sideSwing:.71,verticalSwing:.43,anticipation:.79},pace:(i,e,t)=>rt(i,e,t,[.13,.2,.16,.24,.12]),flex:`.83 * sqrt(surface.x) * sin(a * 4.0 - d * .47 + t * 1.65)
      + .47 * sqrt(surface.y) * sin(a * 7.0 + d * .32 - t * 1.3)
      + .50 * pulse * cos(a * 5.0 + d * .72)`,light:`
      float floorLevel = smoothstep(.47, .76, -sin(a));
      float crawl = sin(d * .31 + a * 3.0 - t * (1.22 + .58 * energy.y));
      float weave = a * 10.0 - d * .44 + .65 * crawl;
      float veins = pow(.5+.5*cos(weave), 38.0);
      float growth = pow(.5+.5*sin(a * 4.0 + d * .58 - t * 1.44), 5.0);
      float hoop = .5+.5*cos(d * 1.23 + .38 * cos(a * 3.0));
      float ribs = pow(hoop, 66.0);
      float shoulder = pow(hoop, 21.0);
      float rootline = pow(.5+.5*cos(a * 8.0 + .48 * sin(d * .18)), 56.0) * floorLevel;
      float packet = pow(.5+.5*cos(d * 1.44 - t * 4.3 + a * 6.0), 25.0);
      float tips = pow(.5+.5*sin(a * 43.0 + d * .83 + crawl), 39.0) * veins;
      // Displace and shade the painted leaf faces independently of the ribs.
      float canopy = sin(a * 5.0 - d * .34 + t * 1.9);
      vec2 leafBend = vec2(.084 * sqrt(surface.x) * canopy + .052 * sqrt(surface.y) * crawl,
        .128 * sqrt(surface.y) * sin(a * 8.0 + d * .58 - t * 2.38) + .063 * pulse * cos(a * 3.0 + d * .34));
      leafBend += sqrt(surface.z) * .021 * vec2(sin(a * 19.0 - d * .61 + t * 4.8), cos(a * 11.0 + d * .89 - t * 4.0));
      leafBend += vec2(.085 * detail.x * canopy - .045 * detail.y * crawl,
        .065 * detail.x * crawl + .028 * detail.w * canopy);
      vec3 leaves = texture2D(art, fract(vec2(u, d / 54.0) + leafBend)).rgb;
      float pigment = smoothstep(.02, .44, max(leaves.r, max(leaves.g, leaves.b)));
      leaves *= 1.0 + 1.08 * sqrt(surface.x) + .92 * sqrt(surface.y) + .71 * sqrt(surface.z) + .46 * pulse;
      leaves += pigment * (vec3(.04,.19,.09) * sqrt(surface.y) + vec3(.14,.15,.08) * sqrt(surface.z));
      leaves *= 1.0 + .70 * detail.y * pigment;
      leaves += pigment * (firstColor * .31 * detail.x + vec3(.56,.39,.09) * .44 * detail.w);
      vec3 vine = mix(firstColor, vec3(.12,.63,.94), .43 + .35 * sin(d * .15 + a * 2.0));
      vec3 sap = mix(firstColor, vec3(1.,.51,.12), .69 * growth);
      vec3 roots = vec3(.019,.032,.082) * (1.0 + .68 * surface.x + .37 * pulse);
      color = mix(background + leaves * (.48 + .20 * energy.y * growth), roots, floorLevel * .66);
      color += vine * shoulder * (.04 + .14 * energy.x);
      color += vine * ribs * (.18 + .32 * energy.x + .64 * pulse);
      color += sap * veins * (.13 + growth * (.09 + .57 * energy.y) + .36 * pulse);
      color += mix(firstColor, secondColor, .54) * rootline * (.21 + .30 * energy.y + .41 * pulse);
      color += vec3(.78,1.,.91) * tips * packet * (.13 + .78 * energy.w + .98 * detail.z);
    `})};var md={slug:"motherboard",title:"Motherboard",load:async()=>st("motherboard",{background:596761,colors:[16760947,5887397],framing:{sway:.18,lift:.15,gap:4.65,stroke:.11,bank:.65,sideSwing:.58,verticalSwing:.43,anticipation:.87},pace:(i,e,t)=>rt(i,e,t,[.14,.23,.21,.19,.23]),flex:`.76 * sqrt(surface.x) * (.36 + .64 * pow(.5+.5*cos(a * 8.0 - d * .30 + t * 1.8), 2.0))
      + .34 * sqrt(surface.y) * sin(d * .64 + a * 4.0 - t * 2.0)
      + .44 * pulse * (.72 + .28 * cos(a * 8.0))`,light:`
      float bass = sqrt(surface.x);
      float mids = sqrt(surface.y);
      float treble = sqrt(surface.z);
      float sector = .5+.5*cos(a * 4.0 + d * .41 - t * 2.35);
      vec2 bend = vec2(.041 * bass * sin(d * .65 + a * 5.0 - t * 2.15) + .022 * detail.x * (2.0 * sector - 1.0),
        .068 * mids * (2.0 * sector - 1.0) + .034 * detail.y * (2.0 * sector - 1.0));
      vec2 artwork = mirroredTile(vec2(2.0 * u, d / 38.0) + bend);
      vec3 board = texture2D(art, artwork).rgb;
      // Rectangular packages, sockets, and their contact pads sit flush in the PCB.
      vec2 cell = vec2(u * 8.0, d / 6.4);
      cell.y += .5 * mod(floor(cell.x), 2.0);
      vec2 edge = abs(fract(cell) - .5);
      float package = (1.0 - smoothstep(.27, .32, edge.x)) * (1.0 - smoothstep(.29, .33, edge.y));
      float socket = (1.0 - smoothstep(.32, .36, edge.x)) * (1.0 - smoothstep(.33, .38, edge.y));
      float contactGap = edge.x - .358;
      float latchGap = edge.y - .32;
      float contact = exp(-1850.0 * contactGap * contactGap)
        * (1.0 - smoothstep(.28, .34, edge.y)) * pow(.5+.5*cos(cell.y * TAU * 13.0), 5.0);
      float pinField = package * pow(.5+.5*cos(cell.x * TAU * 13.0), 10.0)
        * pow(.5+.5*cos(cell.y * TAU * 13.0), 10.0);
      float latch = (1.0 - smoothstep(.03, .07, edge.x)) * exp(-1800.0 * latchGap * latchGap);
      float trace = pow(.5+.5*cos(cell.x * TAU * 7.0 + .72 * floor(cell.y + .5)), 29.0) * (1.0 - socket);
      float packetX = pow(.5+.5*cos(d * 1.6 - t * 5.4 + floor(cell.x) * .79), 13.0);
      float packetY = pow(.5+.5*cos(a * 16.0 + t * 3.8 - floor(cell.y) * 1.1), 8.0);
      float phase = .5+.5*cos(floor(cell.x) * 1.89 + floor(cell.y) * .83 - t * 2.75);
      float threshold = smoothstep(.09, .66, mids * (.36 + .54 * phase) + .57 * pulse);
      float sweep = .5+.5*sin(d * .49 - a * 4.0 - t * 3.3);
      float chipFace = .32 + .68 * (1.0 - smoothstep(.08, .31, edge.y)) * (.63 + .37 * sector);
      float glint = pow(.5+.5*cos(cell.y * TAU * 3.0 - a * 8.0 + t * 5.1), 5.0);
      vec3 current = mix(vec3(.025,.55,.49), vec3(.035,.41,1.0), smoothstep(.1,.9,sweep));
      vec3 bus = mix(vec3(.23,.075,.94), vec3(.90,.045,.36), phase);
      vec3 solder = mix(vec3(.20,.29,.27), firstColor, .38 + .50 * treble);
      vec3 die = vec3(.023,.037,.036) + secondColor * .075;
      // The board substrate and chip faces both carry color, while contacts and traces have their own accents.
      color = background + board * (1.36 + 1.32 * bass + .92 * mids + .89 * treble + .82 * pulse);
      color += current * bass * (.21 + .51 * sweep);
      color += bus * mids * (.20 + .49 * sector);
      color += firstColor * treble * (.14 + .26 * (1.0 - sector));
      color += mix(current, firstColor, .36) * pulse * (.36 + .32 * sector);
      die += current * bass * (.24 + .48 * chipFace) + bus * mids * (.16 + .67 * threshold) * chipFace;
      die += mix(vec3(.14,.46,.88), firstColor, phase) * treble * (.19 + .52 * glint) * chipFace;
      die += firstColor * pulse * (.13 + .56 * chipFace);
      die += (bus * .65 * detail.x + firstColor * .93 * detail.y) * chipFace;
      color = mix(color, die, package * .91);
      color += solder * (socket - package) * (.23 + .80 * bass + .47 * treble);
      color += solder * (contact + .42 * pinField) * (.31 + 1.42 * treble * (.41 + .59 * glint) + pulse
        + 1.25 * detail.w + .58 * detail.z);
      color += bus * latch * (.12 + 1.50 * threshold * packetY) + secondColor * latch * .26;
      color += firstColor * trace * (.12 + .57 * mids + 1.35 * pulse * packetX + .66 * treble * packetY);
      color /= 1.0 + .38 * color;
    `})};var gd={slug:"iceberg",title:"Iceberg",load:async()=>st("iceberg",{background:532542,colors:[6481919,11847679],framing:{sway:.16,lift:.14,gap:4.78,stroke:.12,bank:.61,sideSwing:.62,verticalSwing:.5,anticipation:.9},pace:(i,e,t)=>rt(i,e,t,[.24,.24,.17,.24,.12]),flex:`.41 * (surface.x - .62 * energy.x) * cos(a * 5.0 + d * .31)
      + .30 * surface.y * sin(a * 8.0 - d * .47) + .28 * pulse * cos(a * 7.0 + d * .38)`,light:`
      float facet = .5+.5*cos(a * 7.0 + d * .27 + .61 * sin(a * 11.0 - d * .36));
      float strata = .5+.5*sin(a * 5.0 - d * .68 + .61 * cos(a * 3.0 + d * .31));
      float fracture = 1.0 - smoothstep(.06, .17, abs(strata - .54));
      float inIce = .5+.5*cos(a * 5.0 + d * .49 - 1.78 * t);
      float caustic = pow(.5+.5*sin(d * .93 + a * 8.0 - 2.1 * t + 1.3 * inIce), 11.0);
      float split = cos(a * 19.0 - d * 1.07 + 2.8 * t);
      vec2 refraction = vec2(.028 * surface.y * (2.0 * inIce - 1.0) + .008 * surface.z * split,
        .050 * (surface.x - .62 * energy.x) + .039 * pulse * sin(a * 6.0 + d * .44));
      vec2 artwork = mirroredTile(vec2(2.0 * u + .032 * sin(d * .19), d / 41.0) + refraction);
      vec3 crystal = texture2D(art, artwork).rgb;
      float pigment = smoothstep(.03, .52, max(crystal.b, crystal.g));
      float polished = pow(facet, 5.0) * (.3 + .7 * pigment);
      float glitter = pow(.5+.5*cos(a * 50.0 + d * 2.3 + .9 * split), 26.0) * polished;
      vec3 deepIce = mix(vec3(.012,.065,.19), vec3(.07,.28,.45), facet * facet);
      vec3 diffuse = crystal * (.52 + .52 * facet + 1.12 * surface.x + .83 * surface.y + .57 * surface.z);
      color = background + deepIce * (.29 + .75 * surface.x + .56 * pulse) + diffuse;
      color += firstColor * (.07 + .24 * surface.y) * pigment * inIce;
      color += firstColor * fracture * (.06 + .50 * pulse + .26 * surface.x);
      color += secondColor * polished * (.12 + .54 * surface.z) * (.56 + .44 * strata);
      color += firstColor * caustic * (.055 + .64 * surface.y) * (.28 + .54 * inIce);
      color += vec3(.74,.91,1.) * glitter * (.08 + .81 * surface.z);
    `})};var xd={slug:"molecular-rings",title:"Molecular Rings",load:async()=>st("molecular-rings",{background:333096,colors:[7208916,3844599],framing:{sway:.18,lift:.15,gap:4.65,stroke:.13,bank:.66,sideSwing:.58,verticalSwing:.49,anticipation:.87},pace:(i,e,t)=>rt(i,e,t,[.22,.21,.16,.21,.2]),flex:`.84 * sqrt(surface.x) * cos(a * 7.0 + d * .55 - t * 2.35)
      + .47 * sqrt(surface.y) * sin(a * 5.0 - d * .77 + t * 1.85)
      + .46 * pulse * cos(a * 5.0 + d * .51)`,light:`
      float bass = sqrt(surface.x), mids = sqrt(surface.y), high = sqrt(surface.z);
      float ripple = sin(d * .94 + a * 3.0 - t * 2.6);
      float crossflow = cos(a * 3.0 - d * .41 + t * 2.14);
      vec2 cell = vec2(u * 8.0, d / 4.06) + vec2(.64 * mids * crossflow + .31 * bass * ripple,
        .39 * bass * crossflow - .31 * mids * ripple - .23 * pulse);
      cell.y += .5 * mod(floor(cell.x), 2.0);
      vec2 o = fract(cell) - .5;
      float lane = mod(floor(cell.x), 8.0) * 1.7 + floor(cell.y) * .68;
      float tilt = sin(lane - t * 3.15);
      float torsion = .27 * sin(d * .29 + a * 3.0) + (.84 * mids + .68 * detail.x) * tilt;
      o = mat2(cos(torsion), sin(torsion), -sin(torsion), cos(torsion)) * o;
      float radius = length(o * vec2(1.0 + .31 * mids * tilt, 1.07 + .22 * sin(d * .25) - .22 * bass * tilt));
      float threshold = .34 + .067 * bass * (.61 + .39 * ripple) + .055 * pulse + .057 * detail.y;
      float outerGap = radius - threshold;
      float innerGap = outerGap + .022;
      float orbitGap = outerGap + .087 + .024 * high * tilt;
      float ring = exp(-980.0 * outerGap * outerGap);
      float inner = exp(-1700.0 * innerGap * innerGap);
      float orbit = exp(-2900.0 * orbitGap * orbitGap);
      float edge = .48 + .52 * cos(atan(o.y, o.x + .00001) * 2.0 - d * .82 + t * (1.1 + energy.y));
      float strings = pow(.5+.5*cos(a * 24.0 - d * .67), 26.0);
      float beads = exp(-120.0 * dot(o - vec2(.37, .31), o - vec2(.37, .31)));
      vec3 beadColor = mix(vec3(1.,.07,.44), vec3(.99,.73,.11), .5+.5*cos(floor(cell.y) * 3.0 + floor(cell.x)));
      vec3 film = texture2D(art, mirroredTile(vec2(2.0 * u + .094 * mids * ripple,
        d / 38.0 + .106 * bass * crossflow))).rgb;
      color = background + film * (.42 + 1.22 * bass + 1.02 * mids + .82 * high);
      color += secondColor * (.061 * strings + .32 * orbit * mids + .18 * bass);
      color += firstColor * ring * (.24 + edge * (.43 + .84 * high) + 1.17 * pulse);
      color += mix(firstColor, vec3(.94,.91,.35), .67 * edge) * inner * (.21 + .69 * mids);
      color += beadColor * beads * (.26 + 1.12 * high + .62 * pulse + 1.4 * detail.w + .68 * detail.z);
      color /= 1.0 + .20 * color;
    `})};var vd={slug:"sunflower-garden",title:"Sunflower Garden",load:async()=>st("sunflower-garden",{background:2232582,colors:[16758845,10266438],framing:{sway:.18,lift:.15,gap:4.65,stroke:.13,bank:.63,sideSwing:.58,verticalSwing:.46,anticipation:.87},pace:(i,e,t)=>rt(i,e,t,[.16,.22,.21,.24,.15]),flex:`.51 * surface.x * sin(a * 6.0 - d * .41 + t * 1.7)
      + .26 * surface.y * sin(a * 9.0 + d * .68 - t * 2.4) + .29 * pulse * cos(a * 6.0 + d * .55)`,light:`
      float curl = sin(a * 6.0 - d * .43 + t * 1.83);
      vec2 filmUV = mirroredTile(vec2(2.0 * u + .027 * surface.y * curl,
        d / 38.0 + .07 * (surface.x - .62 * energy.x) + .034 * pulse * sin(a * 5.0 + d * .6)));
      vec3 leaves = texture2D(art, filmUV).rgb;
      vec2 cell = vec2(7.0 * u + .34 * sin(d * .11), d / 6.1);
      cell.y += .5 * mod(floor(cell.x), 2.0);
      vec2 local = (fract(cell) - .5) * vec2(1.0, 1.12);
      float r = length(local);
      float azimuth = atan(local.y, local.x + .00001);
      float petals = .5+.5*cos(azimuth * 12.0 + .48 * sin(d + a * 4.0) + 1.75 * surface.y * curl);
      float reach = .26 + .15 * pow(petals, .53) + .059 * surface.x + .044 * pulse;
      float bloom = (1.0 - smoothstep(reach - .045, reach, r)) * smoothstep(.115, .165, r);
      float rib = pow(petals, 2.1) * bloom;
      float heart = 1.0 - smoothstep(.11, .16, r);
      float seeds = pow(.5+.5*cos(r * 339.0 + 13.0 * azimuth), 13.0) * heart;
      float pollen = pow(.5+.5*cos(a * 33.0 + d * 1.37 - t * 4.6), 22.0) * bloom;
      float vein = pow(.5+.5*cos(a * 11.0 + d * .47 + .75 * curl), 10.0);
      vec3 autumn = mix(vec3(.29,.048,.009), firstColor, .32 + .39 * rib + .17 * surface.y);
      vec3 veinColor = mix(secondColor, firstColor, .43 + .26 * curl);
      color = background + leaves * (.78 + .91 * surface.x + .84 * surface.y + .66 * surface.z);
      color += veinColor * (.13 * vein + .26 * surface.y) + firstColor * (.23 * surface.x + .16 * surface.z);
      color = mix(color, autumn * (.63 + .83 * surface.x + .79 * surface.y + .48 * pulse), bloom * .76);
      color = mix(color, vec3(.16,.074,.019) * (1.0 + .97 * surface.x + .86 * pulse), heart * .86);
      color += firstColor * (seeds * (.24 + .86 * surface.z) + pollen * (.12 + .95 * surface.z + .42 * pulse));
      color /= 1.0 + .24 * color;
    `})};var _d={slug:"living-pebbles",title:"Living Pebbles",load:async()=>st("living-pebbles",{background:467753,colors:[7598515,15322232],framing:{sway:.17,lift:.16,gap:4.65,stroke:.13,bank:.67,sideSwing:.6,verticalSwing:.48,anticipation:.86},pace:(i,e,t)=>rt(i,e,t,[.22,.2,.17,.24,.13]),flex:`.91 * sqrt(surface.x) * sin(a * 5.0 - d * .58 + t * 2.25)
      + .44 * sqrt(surface.y) * cos(a * 9.0 + d * .71 - t * 2.9)
      + .51 * pulse * (.72 + .28 * cos(a * 6.0 - d * 1.14))`,light:`
      float bass = sqrt(surface.x), mids = sqrt(surface.y), high = sqrt(surface.z);
      float eddy = sin(a * 5.0 - d * .49 + t * 2.15);
      float lift = cos(a * 3.0 + d * .38 - t * 2.55);
      // The spiral lanes carry the pebbles along the wall. Their local offsets then vary within each lane.
      vec2 drift = vec2((.72 * mids + .29 * bass) * eddy + .27 * pulse,
        .56 * bass * lift + .28 * mids * sin(a * 7.0 - d * .28 - t * 2.85) - .29 * pulse);
      vec2 tile = vec2(u * 15.0 - d * .23, d / 1.92) + drift;
      tile.y += .24 * sin(tile.x * TAU);
      vec2 id = floor(tile);
      vec2 q = fract(tile) - .5;
      float grain = id.y * 2.11 + mod(id.x, 15.0) * 2.89;
      float roll = sin(grain + t * 3.55);
      q -= vec2(.086 * mids * roll, .078 * bass * cos(grain - t * 2.83));
      q *= vec2(1.04 + .25 * mids * roll, .95 + .11 * cos(id.y * 1.7) - .20 * bass * roll);
      float r = length(q);
      float size = .365 + .034 * sin(grain) + .067 * bass * (.55 + .45 * roll) + .054 * pulse;
      float stone = (1.0 - smoothstep(size - .033, size, r))
        * (1.0 - smoothstep(.44, .5, max(abs(fract(tile.x) - .5), abs(fract(tile.y) - .5))));
      float dome = sqrt(max(0.0, 1.0 - dot(q, q) / (size * size)));
      vec3 normal = normalize(vec3(q, dome + .006));
      vec3 lightDir = normalize(vec3(.63 * eddy + .22 * high * roll, .47 + .30 * cos(d * .52 - t * 3.2), .75));
      float diffuse = .40 + .60 * max(0.0, dot(normal, lightDir));
      float sheen = pow(max(0.0, dot(normal, lightDir)), 28.0);
      float colorPhase = .5+.5*sin(mod(id.x,15.0) * 2.12 + id.y * 1.19 + .43 * eddy);
      vec3 mineral = mix(vec3(.025,.40,.37), firstColor, smoothstep(.03,.60,colorPhase));
      mineral = mix(mineral, secondColor, smoothstep(.56,.98,colorPhase));
      vec2 filmUV = mirroredTile(vec2(u * 2.0, d / 46.0) + vec2(.093 * mids * eddy, .086 * bass * lift + .041 * pulse));
      vec3 mosaic = texture2D(art, filmUV).rgb;
      float grout = .5+.5*cos(a * 15.0 - d * .60 + .65 * eddy);
      color = background + mosaic * (.22 + .55 * mids + .58 * bass + .40 * high);
      color += firstColor * grout * (.045 + .32 * mids + .40 * pulse);
      vec3 body = mix(mineral, mosaic, .16) * diffuse * (.79 + 1.12 * bass + .70 * mids);
      body += mix(firstColor, vec3(.14,.66,.97), .5+.5*eddy) * mids * (.18 + .44 * dome);
      body += vec3(.86,1.,.80) * sheen * (.11 + 2.02 * high + .72 * pulse);
      body += secondColor * (.29 * high + .39 * pulse) * diffuse;
      color = mix(color, body, stone * .94);
      color /= 1.0 + .24 * color;
    `})};var yd={slug:"golden-facets",title:"Golden Facets",load:async()=>st("golden-facets",{background:2495242,colors:[16758603,16770723],framing:{sway:.19,lift:.15,gap:4.65,stroke:.13,bank:.65,sideSwing:.62,verticalSwing:.48,anticipation:.9},pace:(i,e,t)=>rt(i,e,t,[.23,.23,.19,.23,.19]),flex:`.55 * (surface.x - .54 * energy.x) * cos(a * 8.0 + d * .67)
      + .31 * surface.y * sin(a * 15.0 - d * .51 - t * 1.7)
      + .39 * pulse * abs(cos(a * 5.0 + d * .71))`,light:`
      float pressure = sin(a * 6.0 + d * .47 - t * 2.0);
      vec2 sheet = vec2(13.0 * u + d * .12, d / 2.17);
      sheet.y += .31 * sin(sheet.x * TAU);
      vec2 block = floor(sheet);
      vec2 plane = fract(sheet);
      float tilt = .72 + .24 * cos(block.y * 2.1 + block.x * 3.2);
      float line = plane.y - tilt * plane.x;
      float face = smoothstep(-.043, .043, line);
      vec2 rim = min(plane, 1.0 - plane);
      float seam = min(min(rim.x, rim.y), abs(line));
      float cut = smoothstep(.028, .122, seam);
      float vein = .5+.5*cos(d * 1.11 + a * 5.0 + .44 * cos(d * .23));
      float sweep = .5+.5*sin(block.y * 1.53 + block.x * 2.09 - t * 3.4);
      float spectrum = .5+.5*sin(a * 5.0 - d * .57 + t * 2.9);
      float glint = pow(.5+.5*sin(d * 1.62 + a * 19.0 - t * 5.9), 23.0) * cut;
      vec2 filmUV = mirroredTile(vec2(2.0 * u + .025 * surface.y * pressure,
        d / 41.0 + .048 * surface.x * pressure + .040 * pulse));
      vec3 ore = texture2D(art, filmUV).rgb;
      vec3 prism = mix(vec3(.22,.74,.85), vec3(.91,.18,.51), spectrum);
      vec3 gold = mix(vec3(.37,.114,.031), firstColor, .32 + .56 * face);
      color = background + ore * (.79 + .82 * surface.x + .64 * surface.y + .47 * surface.z);
      color = mix(color, gold * (.40 + .36 * face + .74 * surface.x + .50 * surface.y * sweep), cut * .52);
      color += mix(firstColor, secondColor, face) * (.13 * vein + .32 * surface.x + .56 * pulse * vein);
      color += prism * surface.y * cut * (.13 + .34 * sweep);
      color += mix(secondColor, prism, .47) * surface.z * (glint * 1.24 + cut * (.12 + .38 * face));
      color /= 1.0 + .29 * color;
    `})};var bd={slug:"nebula-ascent",title:"Nebula Ascent",load:async()=>st("nebula-ascent",{background:1183276,colors:[8875263,16756316],framing:{sway:.18,lift:.15,gap:4.65,stroke:.13,bank:.65,sideSwing:.58,verticalSwing:.48,anticipation:.87},pace:(i,e,t)=>rt(i,e,t,[.2,.22,.17,.24,.16]),flex:`.75 * sqrt(surface.x) * cos(a * 4.0 - d * .48 + t * 1.94)
      + .48 * sqrt(surface.y) * sin(a * 7.0 + d * .38 - t * 2.19)
      + .43 * pulse * cos(a * 5.0 + d * .72)`,light:`
      float bass = sqrt(surface.x), mids = sqrt(surface.y), high = sqrt(surface.z);
      float current = a * 4.0 - d * .41 + .92 * sin(d * .24 + a * 3.0 - t * 1.75);
      float drift = sin(current + t * 1.21);
      float compression = sin(a * 6.0 + d * .61 - t * 2.38);
      vec2 uvDrift = vec2(.15 * mids * drift + .052 * pulse, .112 * bass * compression - .072 * mids * drift);
      vec3 cloud = texture2D(art, mirroredTile(vec2(2.0 * u + .027 * sin(current), d / 42.0) + uvDrift)).rgb;
      float lane = .5+.5*cos(current - 1.8 * mids * compression);
      float filament = pow(.5+.5*cos(current * 2.0 - d * .23 - t * 3.4), 12.0);
      float grains = pow(.5+.5*cos(a * 59.0 + d * 1.9 + drift), 20.0)
        * pow(.5+.5*sin(a * 27.0 - d * 3.3 - t * 3.8), 13.0);
      vec3 gas = mix(vec3(.045,.65,.90), firstColor, .18 + .69 * lane);
      vec3 dust = mix(vec3(.84,.07,.45), secondColor, .5+.5*compression);
      color = background + cloud * (.82 + .77 * bass + .72 * mids + .46 * high);
      color += gas * (lane * (.11 + .35 * mids) + .22 * bass);
      color += dust * (filament * (.10 + .43 * mids + .59 * pulse) + .21 * bass * lane);
      color += mix(secondColor, vec3(.54,.91,1.), lane) * grains * (.14 + 1.32 * high);
      color /= 1.0 + .30 * color;
    `})};var Md={slug:"storm-passage",title:"Storm Passage",load:async()=>st("storm-passage",{background:1055011,colors:[7383007,12969215],framing:{sway:.17,lift:.15,gap:4.65,stroke:.14,bank:.65,sideSwing:.59,verticalSwing:.48,anticipation:.88},pace:(i,e,t)=>rt(i,e,t,[.2,.22,.2,.18,.24]),flex:`.82 * sqrt(surface.x) * sin(a * 5.0 + d * .41 - t * 2.10)
      + .49 * sqrt(surface.y) * cos(a * 7.0 - d * .37 - t * 2.42)
      + .47 * pulse * (.38 + .62 * cos(a * 8.0 + d * .87))`,light:`
      float bass = sqrt(surface.x), mids = sqrt(surface.y), high = sqrt(surface.z);
      float vortex = sin(a * 5.0 + d * .37 - t * (1.57 + .58 * mids));
      float shear = cos(a * 7.0 - d * .29 + t * 2.31);
      vec2 change = vec2(.12 * mids * shear + .036 * pulse * vortex,
        .15 * bass * vortex + .06 * mids * cos(a * 4.0 + d * .26 - t * 2.59));
      vec3 bank = texture2D(art, mirroredTile(vec2(2.0 * u, d / 36.0) + change)).rgb;
      float fold = .5+.5*cos(a * 5.0 + d * .57 + .96 * vortex);
      float weather = pow(.5+.5*cos(a * 8.0 - d * .79 + 1.43 * shear), 5.0);
      float rain = pow(.5+.5*cos(a * 49.0 + d * 1.67 + 1.3 * shear), 22.0)
        * pow(.5+.5*sin(d * 6.4 - t * 8.5 + a * 17.0), 9.0);
      float branching = pow(.5+.5*cos(a * 16.0 - d * .48 + .73 * sin(a * 9.0 + d * 2.8)), 13.0);
      vec3 vapor = mix(vec3(.10,.18,.27), firstColor, .25 + .64 * fold);
      float silver = smoothstep(.10,.59,max(bank.r,max(bank.g,bank.b)));
      color = background + bank * (.72 + .94 * bass + .71 * mids + .56 * high);
      color += vapor * (.16 * fold + bass * (.21 + .31 * fold) + .27 * mids * weather);
      color += secondColor * (.11 * silver + pulse * (.50 * branching + .29 * silver * weather));
      color += mix(firstColor, secondColor, fold) * (.08 + .99 * high) * rain;
      color /= 1.0 + .28 * color;
    `})};var Sd={slug:"chrome-corkscrew",title:"Chrome Corkscrew",load:async()=>st("chrome-corkscrew",{background:1512216,colors:[12111846,15706977],framing:{sway:.18,lift:.15,gap:4.66,stroke:.13,bank:.68,sideSwing:.61,verticalSwing:.47,anticipation:.87},pace:(i,e,t)=>rt(i,e,t,[.22,.19,.23,.19,.18]),flex:`.77 * sqrt(surface.x) * cos(a * 5.0 - d * .69 + t * 1.72)
      + .51 * sqrt(surface.y) * sin(a * 10.0 - d * 1.38 - t * 2.36)
      + .43 * pulse * cos(a * 5.0 + d * 1.31)`,light:`
      float bass = sqrt(surface.x), mids = sqrt(surface.y), high = sqrt(surface.z);
      float winding = a * 5.0 - d * .69;
      float turn = sin(a * 4.0 + d * .47 - t * 2.35);
      float opposedTurn = cos(a * 6.0 - d * .54 + t * 2.19);
      float helix = winding + 1.48 * mids * turn + .62 * bass * opposedTurn;
      vec2 distortion = vec2(.099 * mids * turn + .053 * pulse, .107 * bass * opposedTurn + .044 * high * turn);
      vec3 steel = texture2D(art, mirroredTile(vec2(2.0 * u, d / 37.0) + distortion)).rgb;
      float lobe = .5+.5*cos(helix);
      float flange = pow(lobe, 8.5);
      float coldEdge = pow(.5+.5*cos(helix + .37), 25.0);
      float copperEdge = pow(.5+.5*cos(helix - .43), 20.0);
      float joint = pow(.5+.5*cos(d * 2.12 + .76 * sin(helix)), 18.0);
      float specular = pow(.5+.5*cos(d * 1.04 + a * 4.0 - t * 4.08 + 2.12 * turn), 12.0);
      float brush = pow(.5+.5*cos(a * 43.0 - d * 2.31 + turn), 16.0);
      vec3 alloy = mix(vec3(.18,.20,.28), firstColor, .35 + .53 * lobe);
      color = background + steel * (.64 + .89 * bass + .69 * mids + .49 * high);
      color += alloy * (flange * (.16 + .53 * bass + .55 * mids) + .16 * bass);
      color += firstColor * coldEdge * (.24 + high * (.51 + .89 * specular) + .40 * pulse);
      color += secondColor * (copperEdge * (.21 + .60 * mids + .96 * pulse) + .13 * high * brush);
      color += mix(firstColor, secondColor, lobe) * joint * (.08 + .27 * high + .43 * pulse);
      color /= 1.0 + .31 * color;
    `})};var wd={slug:"cosmic-masonry",title:"Cosmic Masonry",load:async()=>st("cosmic-masonry",{background:594982,colors:[16756313,6802175],musicLayers:!0,framing:{sway:.18,lift:.15,gap:4.65,stroke:.13,bank:.65,sideSwing:.58,verticalSwing:.47,anticipation:.87},pace:(i,e,t)=>rt(i,e,t,[.17,.18,.07,.09,.12]),flex:`.91 * musicBands.x * sin(a * 6.0 + d * .39 - musicPhases.x)
      + .42 * kickWave(d, a) * cos(a * 6.0 + d * .30)
      + .18 * upperWave(d, a) * sin(a * 11.0 - d * .32)`,light:`
      float bass = musicBands.x, mids = musicBands.y, high = musicBands.z, rise = musicBands.w;
      float thump = kickWave(d, a), strike = upperWave(d, a);
      float weight = sin(a * 6.0 + d * .39 - musicPhases.x);
      float drift = sin(a * 4.0 - d * .61 + musicPhases.y);
      float ember = .5+.5*cos(a * 6.0 + d * .47 - t * 1.12);
      vec3 film = texture2D(art, mirroredTile(vec2(2.0 * u + .035 * mids * drift,
        d / 41.0 + .09 * bass * weight))).rgb;

      vec2 course = vec2(12.0 * u + .27 * sin(d * .32), d / 2.8);
      course.x += .5 * mod(floor(course.y), 2.0);
      vec2 brick = abs(fract(course) - .5);
      float block = 1.0 - smoothstep(.40, .49, max(brick.x, brick.y));
      float bevel = smoothstep(.30, .39, max(brick.x, brick.y)) * block;
      float arch = .5+.5*cos(a * 6.0 + d * .52);
      float mortar = 1.0 - block;
      float blueFlow = pow(.5+.5*cos(a * 8.0 - d * .53 + musicPhases.y + .75 * drift), 6.0);
      float fissure = pow(.5+.5*cos(a * 24.0 + d * 1.77 + .71 * sin(d * 2.48)), 18.0);
      float grit = pow(.5+.5*sin(a * 61.0 + d * 2.93 - musicPhases.z), 13.0)
        * pow(.5+.5*cos(a * 23.0 - d * 7.24 + musicPhases.z * .59), 13.0);
      float halo = .5+.5*cos(a * 4.0 - d * .22 - musicPhases.w);
      vec3 stone = mix(vec3(.13,.057,.032), firstColor, .18 + .55 * arch);
      color = background + film * (.67 + .82 * bass * (.55 + .45 * weight));
      color = mix(color, stone * (.56 + .48 * arch + .64 * bass * (.6+.4*weight)), block * .58);
      color += firstColor * (.075 * bevel + .025 * mortar) * ember;
      color += secondColor * mids * (.28 * film.b + .74 * blueFlow * (.26 + .74 * mortar));
      color += firstColor * thump * (.32 * block + .93 * bevel + .24 * arch);
      color += vec3(.64,.74,1.) * strike * (.24 * bevel + .93 * fissure);
      color += vec3(.94,.82,.59) * high * (.14 * bevel + 1.25 * grit);
      color += vec3(.68,.21,.53) * rise * (.14 + .39 * halo) * (.44 + .56 * mortar);
      color /= 1.0 + .31 * color;
    `})};var Td={slug:"blue-slalom",title:"Blue Slalom",load:async()=>st("blue-slalom",{background:396597,colors:[3655167,10318847],musicLayers:!0,framing:{sway:.17,lift:.15,gap:4.66,stroke:.13,bank:.68,sideSwing:.6,verticalSwing:.48,anticipation:.89},pace:(i,e,t)=>rt(i,e,t,[.16,.18,.12,.08,.11]),flex:`.92 * musicBands.x * cos(a * 5.0 - d * .60 + musicPhases.x)
      + .29 * musicBands.y * cos(a * 7.0 + d * .36 - musicPhases.y)
      + .34 * kickWave(d, a) * sin(a * 4.0 - d * .21)`,light:`
      float bass = musicBands.x, mids = musicBands.y, high = musicBands.z, rise = musicBands.w;
      float thump = kickWave(d, a), strike = upperWave(d, a);
      float swell = cos(a * 5.0 - d * .60 + musicPhases.x);
      float shear = sin(a * 4.0 + d * .38 - musicPhases.y);
      float current = sin(a * 3.0 - d * .29 + t * .96);
      vec2 blueUV = mirroredTile(vec2(2.0 * u + .018 * current + .12 * mids * shear,
        d / 38.0 + .017 * cos(a * 5.0 + d * .35 - t * .81) + .13 * bass * swell));
      vec3 water = texture2D(art, blueUV).rgb;
      float lane = a * 7.0 - d * .61 + .91 * sin(d * .34 + a * 3.0 - musicPhases.y);
      float ribbon = pow(.5+.5*cos(lane + musicPhases.y), 7.0);
      float fin = pow(.5+.5*cos(lane * 2.0 + d * 1.49), 16.0);
      float rake = pow(.5+.5*cos(a * 18.0 + d * 2.29 + .73 * shear), 12.0);
      vec2 bubble = fract(vec2(u * 23.0 + d * .31 + .19 * shear, d / 1.36 - .24 * musicPhases.z)) - .5;
      float pearl = exp(-156.0 * dot(bubble, bubble));
      float colorDrift = .5+.5*sin(d * .32 - a * 4.0 + musicPhases.w);
      color = background + water * (.70 + bass * (.66 + .47 * swell));
      color += firstColor * (.11 * ribbon + .046 * (.5+.5*current) * fin + .24 * bass * (.59 + .41 * swell));
      color += mix(secondColor, firstColor, .28 + .24 * shear) * mids * (.20 + .61 * ribbon + .32 * fin);
      color += firstColor * thump * (.44 + .46 * ribbon);
      color += vec3(.88,.77,1.) * strike * (.17 + .78 * rake);
      color += vec3(.69,.94,1.) * high * (.15 * fin + 1.22 * pearl);
      color += mix(firstColor, vec3(.49,.15,.86), colorDrift) * rise * (.12 + .38 * ribbon);
      color /= 1.0 + .27 * color;
    `})};var Ad={slug:"silver-multiverse",title:"Silver Multiverse",load:async()=>st("silver-multiverse",{background:1382177,colors:[13625599,13352191],musicLayers:!0,framing:{sway:.18,lift:.15,gap:4.66,stroke:.13,bank:.65,sideSwing:.61,verticalSwing:.49,anticipation:.89},pace:(i,e,t)=>rt(i,e,t,[.18,.19,.1,.09,.12]),flex:`.82 * musicBands.x * cos(a * 8.0 + d * .42 - musicPhases.x)
      + .28 * musicBands.y * sin(a * 5.0 - d * .73 + musicPhases.y)
      + .40 * kickWave(d, a) * cos(a * 4.0 + d * .19)`,light:`
      float bass = musicBands.x, mids = musicBands.y, high = musicBands.z, rise = musicBands.w;
      float thump = kickWave(d, a), strike = upperWave(d, a);
      float press = cos(a * 8.0 + d * .42 - musicPhases.x);
      float spin = sin(a * 4.0 - d * .63 + musicPhases.y);
      float reflection = .5+.5*cos(a * 4.0 + d * .45 - t * .92);
      vec3 plate = texture2D(art, mirroredTile(vec2(2.0 * u + .075 * mids * spin, d / 40.0 + .09 * bass * press))).rgb;
      vec2 cell = vec2(u * 7.0 + .43 * mids * spin, d / 4.55);
      cell.y += .5 * mod(floor(cell.x), 2.0);
      vec2 p = fract(cell) - .5;
      p.x += .086 * mids * spin;
      float r = length(p * vec2(1.0, 1.10 + .14 * spin));
      float edge = r - (.33 + .083 * bass * (.62 + .38 * press));
      float rim = exp(-730.0 * edge * edge);
      float lens = 1.0 - smoothstep(-.075, .018, edge);
      float azimuth = atan(p.y, p.x + .00001);
      float orbit = pow(.5+.5*cos(azimuth * 5.0 - r * 24.0 + musicPhases.y * 1.18), 6.0);
      float fineRing = exp(-1400.0 * (edge + .083) * (edge + .083));
      float gleam = pow(.5+.5*cos(a * 44.0 + d * 3.44 - musicPhases.z), 19.0);
      float spectrum = .5+.5*cos(azimuth + r * 13.0 + d * .92 + musicPhases.z * .71);
      vec3 glass = mix(vec3(.06,.095,.16), firstColor, .18 + .49 * (1.0 - smoothstep(.025,.43,r)));
      color = background + plate * (.50 + .66 * bass * (.50 + .50 * press));
      color = mix(color, glass * (.46 + .74 * bass), lens * .56);
      color += firstColor * rim * (.19 + .103 * reflection + .43 * bass);
      color += secondColor * (.043 * reflection * lens + .028 * (1.0 - reflection) * fineRing);
      color += secondColor * mids * (.70 * orbit * lens + .27 * fineRing);
      color += vec3(1.,.69,.36) * thump * (.30 * lens + .97 * rim);
      color += vec3(.64,.83,1.) * strike * (.17 + .99 * fineRing);
      color += mix(vec3(.25,.91,.86), vec3(.95,.44,.72), spectrum) * high * (gleam * .68 + .28 * rim + .12 * lens);
      color += mix(secondColor, firstColor, .5+.5*sin(d * .34 + musicPhases.w)) * rise * (.17 + .39 * lens);
      color /= 1.0 + .28 * color;
    `})};var Ed=[cd,ud,hd,fd,dd,pd,md,gd,xd,vd,_d,yd,bd,Md,Sd,wd,Td,Ad];var cn=[{slug:"lego-world",title:"LEGO World",load:async()=>rd},{slug:"underwater",title:"Underwater",load:async()=>(await Promise.resolve().then(()=>(Ld(),Pd))).underwater},{slug:"space",title:"Space",load:async()=>(await Promise.resolve().then(()=>(Fd(),Ud))).space},{slug:"sky",title:"Sky",load:async()=>(await Promise.resolve().then(()=>(qd(),Xd))).sky},...Ed];async function J_(i){let e=await fetch(i,{signal:AbortSignal.timeout(2e4)});if(!e.ok)throw new Error("The Blender route file could not be loaded.");return new ur(await e.json())}async function j_(i,e){let t=await fetch(i,{signal:AbortSignal.timeout(2e4)});if(!t.ok)throw new Error("The Blender mesh could not be loaded.");let n=await t.arrayBuffer();return e?.(),new pl().parseAsync(n,"")}async function Yd(i,e={},t){let n=await i.load(),s=e.joined?new Tt:new mi;s.background=new Q(133390);let[r,a]=await Promise.all([J_(n.route),n.model&&j_(n.model,t)]);a&&s.add(a.scene);let o=await n.install(s,a?.scene,r,e);return{scene:s,route:r,framing:n.framing,entryRim:n.entryRim,flight:e.joined?null:new zi(r,n.framing),...o}}At();var bl=class{constructor(e){this.renderer=e;let t=e.extensions.has("EXT_color_buffer_float")?bn:Kt;this.outgoing=new $t(1,1,{type:t}),this.incoming=new $t(1,1,{type:t}),this.size=new ze,this.screen=new mi,this.camera=new Qn(-1,1,1,-1,0,1),this.material=new qe({depthTest:!1,depthWrite:!1,uniforms:{outgoing:{value:this.outgoing.texture},incoming:{value:this.incoming.texture},progress:{value:0},melt:{value:1},aspect:{value:1}},vertexShader:`
        varying vec2 screenUv;
        void main() {
          screenUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }`,fragmentShader:`
        varying vec2 screenUv;
        uniform sampler2D outgoing, incoming;
        uniform float progress, melt, aspect;
        void main() {
          vec2 offset = screenUv - 0.5;
          vec2 point = offset * vec2(aspect, 1.0);
          float radius = length(point) / length(vec2(aspect, 1.0) * 0.5);
          float ripple = sin(point.x * 10.0 + point.y * 6.0 + progress * 2.6)
                       * sin(point.y * 13.0 - point.x * 3.0 - progress * 2.0);
          float edge = radius + 0.09 * ripple;
          float front = mix(-0.26, 1.29, progress);
          float reveal = 1.0 - smoothstep(front - 0.18, front + 0.24, edge);
          float weight = mix(progress, mix(progress, reveal, 0.84), melt);
          float seam = 4.0 * reveal * (1.0 - reveal) * sin(progress * 3.14159265) * melt;
          vec2 flow = 0.036 * seam * (offset + vec2(0.13 * ripple, 0.20));
          vec3 from = texture2D(outgoing, screenUv + flow).rgb;
          vec3 to = texture2D(incoming, screenUv - flow).rgb;
          gl_FragColor = vec4(mix(from, to, weight), 1.0);
          #include <colorspace_fragment>
        }`});let n=new Xe(new Bt(2,2),this.material);n.frustumCulled=!1,this.screen.add(n)}render(e,t,n,s){let r=this.renderer,{x:a,y:o}=r.getDrawingBufferSize(this.size),l=Math.min(1,1600/a,900/o),c=Math.max(1,Math.round(a*l)),u=Math.max(1,Math.round(o*l));this.outgoing.setSize(c,u),this.incoming.setSize(c,u),this.material.uniforms.progress.value=e,this.material.uniforms.melt.value=n,this.material.uniforms.aspect.value=t;try{r.setRenderTarget(this.outgoing),s(!1),r.setRenderTarget(this.incoming),s(!0)}finally{r.setRenderTarget(null)}r.render(this.screen,this.camera)}};At();At();on();var Q_=`
  attribute vec3 tckTangent;
  uniform vec4 tckBands, tckMotion;
  uniform vec4 tckProfile;
  uniform vec2 tckLimits;
  uniform vec3 tckWaveCenters, tckWaveStrengths;

  vec3 tckShape(float d, float angle, vec3 radial) {
    float lanes = tckProfile.x, spacing = tckProfile.y, lean = tckProfile.z;
    float phase = tckMotion.x;
    float window = smoothstep(tckLimits.x, tckLimits.x + 5.0, d)
      * (1.0 - smoothstep(tckLimits.y - 5.0, tckLimits.y, d));
    float phaseBand = d * spacing + angle * lanes + phase * .71;
    float bass = tckBands.x * (.72 + .28 * sin(phaseBand * .5 + angle * (.5 * lanes)));
    float mid = tckBands.y * sin(angle * lanes - d * spacing * (.65 + lean) - phase);
    float detail = tckBands.z * sin(angle * (lanes + 4.0) + d * spacing * 2.15 + phase * 1.65);
    // The local contraction marks the hit. Rings then travel along the wall,
    // with room for several closely spaced beats to coexist.
    float impact = tckBands.w * (1.0 - smoothstep(4.0, 23.0, abs(d - tckMotion.y)));
    vec3 waveDistance = (vec3(d) - tckWaveCenters) / tckMotion.w;
    float rings = dot(exp(-waveDistance * waveDistance), tckWaveStrengths);
    vec3 trailing = waveDistance + 1.25;
    float rebound = dot(exp(-trailing * trailing), tckWaveStrengths);
    vec3 around = normalize(cross(tckTangent, radial));
    float twist = (.53 + abs(lean) * .44) * mid;
    float ripple = .72 * bass - .09 * tckBands.x + .21 * detail;
    float beat = -.70 * impact - .62 * rings + .20 * rebound;
    return window * tckProfile.w * (tckMotion.z
      * (radial * ripple + around * twist + tckTangent * .21 * mid) + radial * beat);
  }
`;function Zd(i,e){let t=[],n=it(),{route:s}=i,r=new P,a=new P,o=Math.max(3,Math.min(5,s.radius*.43)),l=23+Math.min(11,s.radius);if(i.scene.traverse(f=>{let h=f.geometry,d=f.material,g=e==="sky"&&h?.hasAttribute("outward");if(!f.isMesh||!d?.isShaderMaterial||!g&&!h.hasAttribute("wallNormal"))return;let x=/vec4\(position(?=[ +,])/;if(!x.test(d.vertexShader))throw new Error("Unsupported surface shader in "+e);let m=h.attributes.uv,p=new Float32Array(m.count*3),v=new Map;for(let _=0;_<m.count;_++){let S=g?m.getY(_):1-m.getY(_);v.has(S)||v.set(S,s.at(S,n).forward.clone()),v.get(S).toArray(p,_*3)}h.setAttribute("tckTangent",new Ke(p,3));let y=d.uniforms.recordShape?.value,b=y?[y.y,y.z,y.w]:[5,.28,-.45],A=new Ce,w=new Ce(0,0,1,o);Object.assign(d.uniforms,{tckBands:{value:A},tckMotion:{value:w},tckProfile:{value:new Ce(...b,Math.max(.85,s.radius*.15))},tckLimits:{value:[s.entrance,s.end]},tckWaveCenters:{value:r},tckWaveStrengths:{value:a}});let C=g?"uv.y, uv.x, outward":"1.0 - uv.y, uv.x * 6.28318530718, -wallNormal";d.vertexShader=Q_+d.vertexShader.replace(x,"vec4(position + tckShape("+C+")"),d.needsUpdate=!0,t.push({bands:A,motion:w})}),!t.length)throw new Error("No reactive geometry in "+e);let c=i.update,u=0;return i.update=f=>{let{audio:h,flight:d,audible:g,dt:x,wallDt:m=x,wallTime:p,recentBeats:v,musicClock:y,beatResponse:b=1}=f,A=g?Math.min(1,.6*h.sub+.65*h.bass+(f.speakerMotion?.28*f.pulse:0)):0,w=g?Math.min(1,.42*h.lowMid+.52*h.upperMid+.34*h.noteBody+(f.speakerMotion?.45*h.noteAttack:0)):0,C=g?Math.min(1,.72*h.treble+.38*h.airTexture+(f.speakerMotion?.55*h.airHit:0)):0,_=Math.max(d.distance+8,s.entrance+5),S=0;if(a.set(0,0,0),g&&v)for(let[E,L]of v.entries()){let N=Math.max(0,(y-L.at)/1e3);if(N>=1.1)break;let k=L.strength*b;E===0&&(S=k*Math.min(1,.5+N/.032)*Math.exp(-N/.105)),r.setComponent(E,_+(p-L.wallTime)*l),a.setComponent(E,k*Math.exp(-N/.42)*(1-N/1.1))}let D=f.speakerMotion?1.8*A+2.1*w+1.7*C+2.4*f.pulse:0;u+=m*(.85+2.8*w+1.4*C+D);for(let E of t)E.bands.set(A,w,C,S),E.motion.set(u,_,f.wallResponse??1,o);c(f)},i}function $d(i){let e=new Set;i.traverse(t=>{t.geometry&&e.add(t.geometry);for(let n of[].concat(t.material??[])){e.add(n);for(let s of Object.values(n))s?.isTexture&&e.add(s);for(let s of Object.values(n.uniforms??{}))s.value?.isTexture&&e.add(s.value)}});for(let t of e)t.dispose(),t.isTexture&&t.source?.data?.close?.();i.removeFromParent()}var Ml=class{constructor(e){this.chapters=e,this.stages=new Map,this.slots=new Map,this.wanted=new Set,this.work=Promise.resolve()}async prepare(e,t){let n=await e.load(),s=await fetch(n.route,{signal:AbortSignal.timeout(2e4)});if(!s.ok)throw new Error("Could not load the Blender path for "+e.title);let r=new ur(await s.json()),a=new Tt;a.background=new Q(133390);let o={scene:a,options:t,visuals:null},l=this.chapters.indexOf(e);return this.slots.set(l,o),{scene:a,route:r,framing:n.framing,entryRim:n.entryRim,update:c=>o.visuals?.update(c)}}retain(e){this.wanted=new Set(e.filter(t=>t>=0&&t<this.chapters.length));for(let[t,n]of this.slots)n.visuals&&!this.wanted.has(t)&&($d(n.visuals.scene),n.visuals=null,this.stages.delete(t))}ready(e){return!!this.slots.get(e)?.visuals}load(e){if(!this.slots.has(e))return Promise.resolve();if(this.stages.has(e))return this.stages.get(e);let t=this.slots.get(e),n=this.chapters[e],s=this.work.then(async()=>{if(!this.wanted.has(e))return;let r=n.slug==="space"?{...t.options,starScintillation:!0}:t.options,a=Zd(await Yd(n,r),n.slug);if(!this.wanted.has(e)){$d(a.scene);return}t.visuals=a,t.scene.background=a.scene.background,t.scene.add(a.scene)}).finally(()=>{t.visuals||this.stages.delete(e)});return this.stages.set(e,s),this.work=s.catch(()=>{}),s}};At();on();function Kd(i,e,t,n,s,r,a){let o=new Tt;e.add(o);let l=it(),c=it(),u=new P(0,1,0),f=new xt,h=new xt,d=new xt,g=new P(0,0,-1),x=0,m=0,p=!1,v={position:new P,quaternion:new xt},y=new Xe(new Un(.45,16,10),new vt({color:0,side:Lt,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));y.visible=!1,y.frustumCulled=!1,y.renderOrder=1e4,t.add(y);let b=ey(t),A=document.getElementById("xr-status"),w=document.getElementById("xr-enter"),C=document.getElementById("xr-comfort"),_=document.getElementById("xr-speed"),S=document.createElement("input");S.type="range",S.id="xr-wall-speed";let D=document.createElement("label");D.append("Wall speed ",S),_.after(D);let E={input:_,label:"Travel",guide:"Right thumbstick or A / B",value:1,min:.5,max:1.5,direction:0,repeatAfter:0},L={input:S,label:"Walls",guide:"Left thumbstick or X / Y",value:1,min:.3,max:2,direction:0,repeatAfter:0},N=[E,L],k="Right \u2194 roll \xB7 Right \u2191\u2193 travel \xB7 Left \u2191\u2193 walls",O=null,V=null,B=null,j=null,$=!1,le=null,ce=!0,ue="",Fe=!1;i.xr.enabled=!0,i.xr.setReferenceSpaceType("local"),i.xr.setFramebufferScaleFactor(.68);function at(I,ke,J){b.show(I.label+" "+I.value.toFixed(1)+"\xD7",ke,J)}function Ve(){C.textContent=ce?"Low motion on":"Low motion off",C.setAttribute("aria-pressed",String(ce))}function K(){ce=!ce,Ve(),at(E,ce?"Low motion on":"Low motion off")}function ie(I,ke,J=!0){I.value=Ft.clamp(Math.round(ke*10)/10,I.min,I.max),I.input.value=I.value,I.input.title=I.label+" "+I.value.toFixed(1)+"\xD7",I.input.setAttribute("aria-valuetext",I.input.title),J&&at(I,I.guide)}function se(I){m=0;let ke=!1;E.inputDirection=L.inputDirection=0,E.hasGamepad=L.hasGamepad=!1;for(let J of O.inputSources){if(J.hand||!J.gamepad)continue;let ee=J.handedness==="left"?L:E;ee.hasGamepad=!0;let{axes:re,buttons:R,mapping:M}=J.gamepad,F=re.length>=4?2:re.length===2?0:-1,Z=F<0?0:-re[F+1],q=M==="xr-standard"&&J.handedness!=="none"?+!!R[4]?.pressed-+!!R[5]?.pressed:0;if(J.handedness==="right"){let Y=F<0?0:re[F],_e=M==="xr-standard"&&R[3]?.pressed;if(ke=_e||Math.abs(Y)>.2&&Math.abs(Y)>Math.abs(Z),ke){!E.waitForRelease&&!$&&(_e?p=!0:m=Math.sign(Y)*(Math.abs(Y)-.2)/.8),E.inputDirection||=q;continue}}ee.inputDirection||=q||(Math.abs(Z)>=.5?Math.sign(Z):0)}for(let J of N){let ee=J.inputDirection;if(J.waitForRelease){!ee&&J.hasGamepad&&!(J===E&&ke)&&(J.waitForRelease=!1);continue}if(!ee){J.direction=0;continue}ee===J.direction&&I<J.repeatAfter||(J.repeatAfter=I+(ee===J.direction?180:350),J.direction=ee,ie(J,J.value+ee*.1))}}C.onclick=K;for(let I of N)I.input.min=I.min,I.input.max=I.max,I.input.step=.1,I.input.oninput=()=>ie(I,I.input.valueAsNumber),ie(I,1,!1);Ve();let Pe={select:new Set,squeeze:new Set};function Te(I){I.direction=0,I.waitForRelease=!0,I===E&&(m=0,p=!1)}function Le(){Pe.select.clear(),Pe.squeeze.clear();for(let I of N)Te(I)}function mt(){$||($=!0,a(!0))}function Ye(){!O||B===O.visibilityState||(B=O.visibilityState,j=null,Le(),B==="hidden"?mt():a(!1),B==="visible"&&$&&b.show("Flight paused","Press the trigger to continue",6500))}function ot(I,ke){for(let[J,ee]of Object.entries(Pe))I.addEventListener(J+"start",re=>{I===O&&I.visibilityState==="visible"&&j!==null&&ee.add(re.inputSource)},ke),I.addEventListener(J,re=>{I!==O||I.visibilityState!=="visible"||!ee.delete(re.inputSource)||(J==="select"?r():K())},ke),I.addEventListener(J+"end",re=>ee.delete(re.inputSource),ke);I.addEventListener("inputsourceschange",J=>{for(let ee of J.removed)Pe.select.delete(ee),Pe.squeeze.delete(ee);for(let ee of[...J.removed,...J.added])!ee.hand&&ee.gamepad&&Te(ee.handedness==="left"?L:E)},ke)}(window.isSecureContext&&navigator.xr?navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1):Promise.resolve(!1)).then(I=>{le=I,w.disabled=!le,A.textContent=I?document.body?.hasAttribute("data-speaker-input")?"":k:"Immersive VR requires a supported headset browser over HTTPS."});function Oe(I){I===O&&(O=null,V.abort(),V=null,B=null,j=null,o.remove(t),y.visible=!1,w.disabled=!1,A.textContent=$?"Flight paused. Enter VR to continue from here.":ue?"Last headset interval \xB7 "+ue+" FPS":"VR session ended.",queueMicrotask(()=>{O||s(!1)}))}async function bt(){if(O||le===!1)return!0;if(!navigator.xr||le===null)return A.textContent="Checking headset support. Press Play again in a moment.",!1;w.disabled=!0;let I;try{I=await navigator.xr.requestSession("immersive-vr"),O=I,V=new AbortController;let ke={signal:V.signal};return I.addEventListener("end",()=>Oe(I),{...ke,once:!0}),I.addEventListener("visibilitychange",Ye,ke),ot(I,ke),t.position.set(0,0,0),t.quaternion.identity(),x=0,h.identity(),o.add(t),Ye(),ue="",Fe=!1,await i.xr.setSession(I),O!==I?!1:(i.xr.setFoveation(.75),I.supportedFrameRates?.includes(72)&&I.updateTargetFrameRate&&I.updateTargetFrameRate(72).catch(()=>{}),s(!0),$?b.show("Flight paused","Press the trigger to continue",6500):at(E,k,4500),A.textContent="",!0)}catch(ke){return I&&await I.end().catch(()=>{}),I&&Oe(I),w.disabled=!1,A.textContent="Could not enter VR. "+ke.message,!1}}return w.onclick=bt,{enter:bt,async leave(){let I=O;if(I)try{await I.end()}catch{I===O&&(A.textContent="Use the Meta menu to exit VR.")}},clearHold(){$&&(b.until=0),$=!1},reportFPS(I){ue=I},reportMusic(I){!I||Fe||$||(Fe=!0,at(E,"Live music \xB7 "+k))},get active(){return!!(O&&i.xr.isPresenting)},get blurred(){return B==="visible-blurred"},get speed(){return E.value},get wallSpeed(){return L.value},get lowMotion(){return ce},updateControls(I){return Ye(),B!=="visible"?!1:(j!==null&&I-j>1500&&(Le(),mt(),b.show("Flight paused","Press the trigger to continue",6500)),j=I,se(I),!0)},pose(I,ke,J,ee){n.at(I.distance,l),n.at(Math.min(n.length,I.distance+5),c);let re=l.position.x-c.position.x,R=l.position.z-c.position.z;re*re+R*R>.001&&f.setFromAxisAngle(u,Math.atan2(re,R)),o.position.lerp(l.position,J?1:-Math.expm1(-ke*13)),h.slerp(f,J?1:-Math.expm1(-ke*(ce?1.5:3.2)));let M=ke*(ce?Math.PI/3:Math.PI/2);return m?(p=!1,x=Ft.euclideanModulo(x+m*M+Math.PI,2*Math.PI)-Math.PI):p&&(x-=Ft.clamp(x,-M,M),p=x!==0),o.quaternion.copy(h).multiply(d.setFromAxisAngle(g,x)),t.getWorldPosition(v.position),t.getWorldQuaternion(v.quaternion),y.visible=ee>0,y.material.opacity=ee,b.mesh.visible=b.until>performance.now(),v}}}function ey(i){let e=document.createElement("canvas");e.width=640,e.height=156;let t=e.getContext("2d"),n=new Fr(e);n.colorSpace=ft;let s=new Xe(new Bt(.72,.176),new vt({map:n,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));return s.position.set(0,-.38,-1.55),s.frustumCulled=!1,s.renderOrder=10001,s.visible=!1,i.add(s),{mesh:s,until:0,show(r,a,o=2400){t.clearRect(0,0,e.width,e.height),t.fillStyle="#0b1524ee",t.fillRect(0,0,e.width,e.height),t.textAlign="center",t.fillStyle="#35e5e9",t.font="600 52px sans-serif",t.fillText(r,320,66),t.fillStyle="#eaf3fb",t.font="31px sans-serif",t.fillText(a,320,119,608),n.needsUpdate=!0,this.until=performance.now()+o}}}function Jd(i,e=fetch){let t=null,n=0,s=0,r=!1;function a(){r||(r=!0,i(null))}return function(l){if(s&&l>=s&&(s=0,a()),t&&l-t.started>=1500&&(t.controller.abort(),t=null,a()),t||l<n)return;let c={started:l,controller:new AbortController};t=c,n=l+65,e("level",{cache:"no-store",signal:c.controller.signal}).then(u=>{if(!u.ok)throw new Error("Audio service unavailable");return u.json()}).then(u=>{t===c&&(s=c.started+1100,r=!1,i(u))}).catch(()=>{t===c&&!s&&a()}).finally(()=>{t===c&&(t=null)})}}function jd(i){return i.trim().split(/[\\/]/).at(-1).toLowerCase()}async function ty(i){let e=i.filter(a=>/\.(mp3|m4a|aac|wav|flac|ogg|opus)$/i.test(a.name)),t=i.find(a=>/\.m3u8?$/i.test(a.name));if(!t)return{tracks:e,missing:0};let n=(await t.text()).split(/\r?\n/).map(a=>a.trim()).filter(a=>a&&!a.startsWith("#")).map(jd),s=new Map(e.map(a=>[jd(a.name),a])),r=n.map(a=>s.get(a)).filter(Boolean);return{tracks:r,missing:n.length-r.length}}function Qd(i){let e=A=>document.getElementById(A),t=e("guest-files"),n=e("guest-track"),s=e("guest-play"),r=e("guest-enter"),a=e("guest-next"),o=e("guest-volume"),l=e("guest-status"),c=new Audio;c.preload="metadata";let u=[],f=0,h=0,d="",g,x,m,p=0;function v(A){c.pause(),d&&URL.revokeObjectURL(d),d=URL.createObjectURL(u[A]),c.src=d,n.value=String(A),f=A,h++,x?.reset()}t.onchange=async()=>{let A=++p,w=[...t.files];t.value="";let C;try{C=await ty(w)}catch{l.textContent="Could not read the playlist file.";return}if(A===p){if(!C.tracks.length){l.textContent="Choose your audio files. For an M3U playlist, select its audio files too.";return}u=C.tracks,n.replaceChildren(...u.map((_,S)=>new Option(_.name,S))),v(0),n.disabled=s.disabled=r.disabled=a.disabled=!1,l.textContent=u.length+(u.length===1?" track ready":" tracks ready")+(C.missing?" \xB7 "+C.missing+" missing from the selected files":"")}};function y(){g||(g=new AudioContext,x=ep(g),m=g.createGain(),m.gain.value=Number(o.value),g.createMediaElementSource(c).connect(x.analyser).connect(m).connect(g.destination));let A=h;return Promise.all([g.resume(),c.play()]).then(()=>{h===A&&!c.paused&&(l.textContent="")}).catch(()=>{h===A&&c.paused&&(l.textContent="Playback did not start. Press Play or try another track.")})}function b(){if(f+1>=u.length){l.textContent="End of playlist";return}v(f+1),y()}return n.onchange=()=>{v(Number(n.value)),y()},a.onclick=()=>{f+1===u.length?(v(0),y()):b()},c.onended=b,c.onplay=()=>{s.textContent="Pause"},c.onpause=()=>{s.textContent="Play"},c.onerror=()=>{l.textContent="Could not decode this track. Choose another audio file."},s.onclick=()=>{if(!c.paused){c.pause();return}c.ended&&v(0),y()},r.onclick=()=>{c.ended&&v(0),y(),i()},o.oninput=()=>{m&&m.gain.setTargetAtTime(Number(o.value),g.currentTime,.02)},function(w,C){let _=!c.paused&&!c.ended&&!c.seeking,S={signal:!1,sourceRevision:h,device:"Guest playlist"};x?x.sample(w,C,S,_):C(S)}}function ep(i,e=null){let t=i.createAnalyser();t.fftSize=e?2048:4096,t.smoothingTimeConstant=e?.12:.22;let n=new Float32Array(t.frequencyBinCount),s=new Float32Array(t.fftSize),r=0,a=-1/0,o=0,l=0,c=0,u=0,f=0,h=-1/0,d,g=0,x=0,m=0;function p(){o=l=f=u=0,h=-1/0,d=null,x=0,m=0,g=0,a=-1/0}function v(y,b,A,w){if(y<r)return;if(r=y+(e?20:32),A.beat=c,!w||i.state!=="running"){e&&(e.value=0),o=l=0,b(A);return}t.getFloatTimeDomainData(s);let C=0;for(let Ve of s)C+=Ve*Ve;let _=Math.sqrt(C/s.length);e&&(x=Math.max(Math.sqrt(_*14),x*Math.exp(-(y-m)/220)),m=y,e.value=Math.min(1,x));let S=e?y-h<400?2e-4:4e-4:.0015;if(_<S){if(e&&y-h<120){b({...A,signal:!0,features:d});return}e&&(o=l=g=0),b(A);return}e&&(y-h>1e3&&(f=_),f+=(_-f)*(_>f?.1:.018),h=y);let D=e?Math.min(650,Math.max(7,2.4/f)):7;t.getFloatFrequencyData(n);let E=i.sampleRate/t.fftSize;function L(Ve,K){let ie=-1/0;for(let Pe=Math.ceil(Ve/E);Pe<Math.min(n.length,Math.ceil(K/E));Pe++)ie=Math.max(ie,n[Pe]);let se=D*10**(ie/20);return e?-Math.expm1(-se):Math.min(1,se)}let N=L(24,72),k=L(72,185),O=L(185,660),V=L(660,2400),B=L(2400,11500),j=e?.48*N+.52*k:.74*N+.26*k,$=Math.max(0,j-o),le=e?Math.max(0,O-(d?.lowMid??0),V-(d?.upperMid??0)):0,ce=e?Math.max(0,B-(d?.treble??0)):0,ue=Math.max($,.68*le,.62*ce),Fe=e?.042+1.65*g:.07,at=j>l+.085||e&&Math.max(le,ce)>.12;ue>Fe&&at&&y-a>(e?180:200)&&(c++,u=Math.min(1,.53+1.65*ue),a=y),o=j,g+=.025*(ue-g),l+=.16*(j-l),d={sub:N,bass:k,lowMid:O,upperMid:V,treble:B,sustain:O,noteBody:V,airTexture:B},b({...A,signal:!0,beat:c,beat_strength:u,pulse:Math.min(1,ue*2),features:{...d,percussion:ue,accent:ue,noteAttack:le*2.5,airHit:ce*2.5,upperPercussion:e?ce*2:null}})}return{analyser:t,sample:v,reset:p,get lastSignal(){return h}}}function tp(){let i=document.getElementById("speaker-toggle"),e=document.getElementById("speaker-status"),t=document.getElementById("speaker-level"),n,s,r,a,o=0;function l(u="Microphone off"){o++,s?.disconnect(),a?.getTracks().forEach(f=>f.stop()),a=s=null,r?.reset(),t.value=0,i.disabled=!1,i.textContent="Listen to speaker",e.textContent=u}i.onclick=async()=>{if(a){l();return}if(!navigator.mediaDevices?.getUserMedia){e.textContent="Open this page in Quest Browser to use the microphone.";return}let u=++o;i.disabled=!0,e.textContent="Allow microphone access in your browser.";try{n||(n=new AudioContext,r=ep(n,t)),await n.resume();let f=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1},video:!1});if(u!==o){f.getTracks().forEach(h=>h.stop());return}a=f,s=n.createMediaStreamSource(a),s.connect(r.analyser),a.getAudioTracks()[0].onended=()=>{u===o&&l("Microphone disconnected. Try again.")},i.disabled=!1,i.textContent="Stop listening",e.textContent="Listening \xB7 waiting for music"}catch(f){if(u!==o)return;l(f.name==="NotAllowedError"?"Allow microphone access for this site and try again.":"Microphone unavailable. Check your headset and try again.")}},window.addEventListener("pagehide",()=>l());function c(u,f){let h={signal:!1,sourceRevision:o,device:"Speaker microphone"};if(r?r.sample(u,f,h,!!a):f(h),!a)return;let d=n.state!=="running"||a.getAudioTracks()[0].muted?"Microphone interrupted \xB7 restart listening":u-r.lastSignal<1500?"Listening \xB7 sound detected":"Listening \xB7 waiting for music";e.textContent!==d&&(e.textContent=d)}return{sample:c,stop:l}}var Wi=60,Ss=Wi*cn.length,la=2.65,wt=i=>document.getElementById(i),ws=wt("view"),Sl=wt("position"),np=document.body.hasAttribute("data-quest"),Uu=document.body.hasAttribute("data-guest-playlist"),Sn=document.body.hasAttribute("data-speaker-input"),ip=i=>Math.floor(i/60)+":"+String(Math.floor(i%60)).padStart(2,"0");async function ny(){let i=new ol({canvas:ws,powerPreference:"high-performance"}),e=new Ut(58,1,.1,450),t=new De,n=new xt,s=new hl,r=Sn?tp():null,a=new bl(i),o=matchMedia("(prefers-reduced-motion: reduce)"),l=new Ml(cn),{route:c,flight:u,scene:f,update:h}=await Yf(cn,(J,ee)=>l.prepare(J,{...ee,lowDetail:np}));l.retain([0,1]),await l.load(0),f.background=c.stages[0].scene.background;let d=0,g=0,x=1,m=null,p=-1,v=!1,y=!0,b=!1,A=!1,w=!1,C=!0,_=new hr,S="",D=!1,E=null,L="",N="",k=0,O=0,V=0,B=null,j=document.body.hasAttribute("data-autostart-vr"),$=!1,le=!1,ce=[],ue=null,Fe=null,at=null,Ve=()=>wt("mode").value==="follow",K=J=>Math.min(cn.length-1,Math.floor(J/Wi));function ie(J){let ee=c.stages[J],{start:re,end:R}=$f(c,J),M=F=>J*Wi+(F-ee.time)*Wi/ee.route.duration;return{start:M(re),end:M(R)}}function se(){if(B?.active)return;let J=ws.clientWidth,ee=ws.clientHeight;!J||!ee||(e.aspect=J/ee,e.fov=J<ee?65:58,e.updateProjectionMatrix(),i.setPixelRatio(Math.min(window.devicePixelRatio||1,1,1440/J,810/ee)),i.setSize(J,ee,!1),w=!1)}new ResizeObserver(se).observe(ws),se(),document.addEventListener("visibilitychange",()=>{m=null});function Pe(J,ee,re,R){J.position.lerp(ee.eye,R?1:-Math.expm1(-re*17)),t.lookAt(J.position,ee.focus,ee.cameraUp),n.setFromRotationMatrix(t),J.quaternion.slerp(n,R?1:-Math.expm1(-re*10))}function Te(J){if(d=Ft.clamp(J,0,Ss),Ve()){let{start:ee,end:re}=ie(K(d));d=Ft.clamp(d,ee,re-la)}E=null,C=!0}function Le(J){if(J<0||J>=cn.length||E)return;let ee=new zi(c,u.framing);ee.time=u.time,ee.pace=u.pace,ee.updateLocation();let re={flight:ee,camera:e.clone(),chapter:p,elapsed:0};Te(J*Wi+(!Ve()&&J>0?2:0)),E=re}function mt(){wt("play").textContent=v?"Pause flight":d>=Ss?"Replay flight":d===0?"Start flight":"Resume flight",wt("back").disabled=p<=0,wt("next").disabled=p>=cn.length-1}function Ye(){y=!1,d>=Ss&&Te(0),v=!v,v&&(le=!1,B?.clearHold()),mt()}wt("play").onclick=Ye,wt("restart").onclick=()=>{y=!1,le=!1,B?.clearHold(),Te(0),v=!0,mt()},wt("back").onclick=()=>Le(p-1),wt("next").onclick=()=>Le(p+1),wt("mode").onchange=()=>{_=new hr,D=!1,Te(d)},Sl.max=Ss,Sl.oninput=()=>Te(Number(Sl.value)),np?(B=Kd(i,f,e,c,J=>{J?$?(v=!0,$=!1):j&&y&&(y=!1,v=!0):(r?.stop(),$=v,v=!1),J&&(j=!1),mt(),m=null,C=!0,se()},Ye,J=>{m=null,C=!0,J&&ot()}),window.tck07VR=B):wt("full").onclick=()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(ee=>{wt("full").title=ee.message})},wt("notice").hidden=!0,wt("controls").hidden=!1;function ot(){le=!0,y=v=$=D=!1,m=null,C=!0,mt()}function ht(J){ot();let ee=wt("notice");return ee.textContent=J,ee.hidden=!1,B?.leave(),ee}ws.addEventListener("webglcontextlost",J=>{J.preventDefault(),b=!0,ht("Graphics connection lost. Waiting for the browser to restore it\u2026")}),ws.addEventListener("webglcontextrestored",()=>{b=A=!1,m=null,C=!0,se()});let Oe=document.createElement("span");Oe.id="music-status",Oe.style.color="#99e7ed",Oe.textContent="Connecting to music\u2026",Sn||wt("fps").before(Oe);function bt(J){if(s.update(J),(!J||J.sourceRevision!==Fe)&&(Fe=J?.sourceRevision,ue=null,ce.length=0),!s.audible&&!Sn&&(ce.length=0),Number.isSafeInteger(J?.beat)&&(ue===null||J.beat>ue)&&(ue!==null&&s.audible&&J.beat_strength>0&&(ce.unshift({at:performance.now(),wallTime:g,strength:Math.min(1,J.beat_strength)}),ce.length>3&&ce.pop()),ue=J.beat),!Sn){let ee=s.audible?Uu?"Playlist audio":"Live music":J?"Waiting for music":"Music feed offline";Oe.textContent!==ee&&(Oe.textContent=ee)}if(y&&s.audible&&!Sn&&(y=!1,v=!0,mt()),Uu)s.audible&&J.sourceRevision!==at&&(at!==null&&Ve()&&!le&&(D=!0),at=J.sourceRevision);else{let ee=J?.device??"";ee!==S&&(S=ee,_=new hr,D=!1),Ve()&&_.observe(J,performance.now())&&!le&&(D=!0)}}let I=r?r.sample:Uu?Qd(()=>B.enter()):Jd(bt);function ke(J){let ee=B?.active;if(ee&&!B.updateControls(J)){B.blurred&&i.render(f,e);return}let re=performance.now();I(re,bt);let R=m===null?0:(J-m)/1e3;m=J;let M=Math.min(R,.15);if(D&&!E&&p>=0&&(D=!1,Le((p+1)%cn.length)),v&&Ve()&&!E){let W=K(d);d+R+la>=ie(W).end&&Le(W)}let F=ee?Math.min(R,.08)*B.speed:R,Z=v?Math.min(Ss,d+F):d,q=K(Z),Y=Z-q*Wi<6,_e=E?.chapter??(!Ve()&&Y&&l.ready(q-1)?q-1:q+1),he=q+":"+_e;if(L!==he){L=he,N="",l.retain([q,_e]);for(let W of new Set([q,_e]))l.load(W).catch(pe=>{L===he&&(N=cn[W].title+" \xB7 "+pe.message),console.error(pe)})}if(!l.ready(q)){wt("notice").hidden=!1,wt("notice").textContent=N||"Loading "+cn[q].title+"\u2026";return}wt("notice").hidden=!0,d=Z,d===Ss&&v&&(v=!1,mt());let Re=Sn&&s.releaseLeft>0,Ne=!v&&!s.audible&&!Re&&!E&&!C&&p===q;if(!ee&&Ne&&w)return;w=Ne;let te=c.stages[q];u.pace=te.route.duration/Wi,u.time=te.time+(d-q*Wi)*u.pace,u.updateLocation();let ae=C;ee||Pe(e,u,M,ae),C=!1;let ye=s.environment(M),Me=ee||Sn?B.wallSpeed:1;x+=(Me-x)*-Math.expm1(-M/.1);let xe=M*x;g+=xe;let Ge=ye.audible||Sn&&s.releaseLeft>0;Ge||(ce.length=0);let U=Sn?.65+1.45*x:ee?1.5:1,fe=(ee&&B.lowMotion?.65:1)*(Sn?.65+.55*x:1),oe=Ge?{...ye,audible:!0,recentBeats:ce,musicClock:re,wallResponse:U,speakerMotion:Sn,beatResponse:fe*(ye.audible?1:s.releaseLeft/Qc)}:{...ye,audio:lr,impulse:0,pulse:0,upperPercussion:0,rhythm:0,vocal:0};function ve(W,pe,Ue,ct=!0,lt=W){h({...oe,dt:ct?oe.dt:0,wallDt:ct?xe:0,wallTime:g,camera:lt,flight:pe,recordChapter:Ue}),i.render(f,W)}if(E&&(E.elapsed+=M,E.elapsed>=la&&(E=null)),ee){B.reportMusic(ye.audible);let W=E?E.elapsed/la:1,pe=E&&W<.5,Ue=pe?E.flight:u;pe&&v&&Ue.step(F,lr,Ue.pace);let ct=E&&!pe&&!E.arrived;ct&&(E.arrived=!0);let lt=E?1-Ft.smoothstep(Math.abs(W-.5),0,.34):0,wn=B.pose(Ue,M,ae&&!pe||ct,lt),Tn=pe?E.chapter:Ve()||E?q:null;ve(e,Ue,Tn,!0,wn)}else if(E){v&&E.flight.step(M,lr,E.flight.pace),E.camera.aspect=e.aspect,E.camera.updateProjectionMatrix(),Pe(E.camera,E.flight,M,!1);let W=Ft.smoothstep(E.elapsed,0,la);a.render(W,e.aspect,o.matches?0:1,pe=>{pe?ve(e,u,q):ve(E.camera,E.flight,E.chapter,E.chapter!==q)})}else ve(e,u,Ve()?q:null);q!==p&&(p=q,ws.setAttribute("aria-label",cn[q].title+" 3D flight"),wt("world").textContent=cn[q].title,wt("chapter").textContent=Sn?`World ${q+1} of ${cn.length}`:`${q+1} / ${cn.length}`,mt()),Sl.value=Math.floor(d);let ne=ip(d)+" / "+ip(Ss);if(wt("clock").value!==ne&&(wt("clock").value=ne),R>0&&(k+=R,O++,V=Math.max(V,R),k>=2)){let W=O/k;ee&&B.reportFPS(W.toFixed(1)),wt("fps").value=Math.round(W)+" FPS",wt("fps").title=`${Math.round(V*1e3)} ms longest frame in the last interval`,k=O=V=0}}i.setAnimationLoop(J=>{if(!(b||A))try{ke(J)}catch(ee){A=!0,console.error(ee);let re=ht("The 3D renderer stopped. Your flight position is held."),R=document.createElement("button");R.textContent="Retry graphics",R.onclick=()=>{A=!1},re.append(document.createElement("br"),R)}})}ny().catch(i=>{wt("notice").textContent=i.message,console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
