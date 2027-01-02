import{r as F0,g as O0,R as z0,a as ct,j as mt,F as ai,L as Ul,T as mg,b as xS,B as df,s as SS,w as bS,c as rh,d as gg,e as yS,t as B0,f as sh,h as k0,l as MS,i as ES,k as TS}from"./index-ZIrIiTS1.js";const ah="182",wS=0,_g=1,AS=2,CS=0,So=1,ru=2,ya=3,Zr=0,$n=1,Li=2,br=0,Ea=1,vg=2,xg=3,Sg=4,RS=5,Es=100,PS=101,LS=102,IS=103,DS=104,NS=200,US=201,FS=202,OS=203,rd=204,sd=205,zS=206,BS=207,kS=208,VS=209,HS=210,GS=211,WS=212,XS=213,qS=214,ad=0,od=1,ld=2,wa=3,ud=4,cd=5,fd=6,dd=7,V0=0,YS=1,jS=2,Di=0,H0=1,G0=2,W0=3,oh=4,X0=5,q0=6,Y0=7,j0=300,Rs=301,Aa=302,hd=303,pd=304,Eu=306,md=1e3,Sr=1001,gd=1002,Rn=1003,$S=1004,Fl=1005,Un=1006,hf=1007,ws=1008,ui=1009,$0=1010,K0=1011,Eo=1012,lh=1013,tr=1014,Zi=1015,Mr=1016,uh=1017,ch=1018,To=1020,Z0=35902,Q0=35899,J0=1021,e_=1022,Si=1023,Er=1026,As=1027,t_=1028,fh=1029,Ca=1030,dh=1031,hh=1033,su=33776,au=33777,ou=33778,lu=33779,_d=35840,vd=35841,xd=35842,Sd=35843,bd=36196,yd=37492,Md=37496,Ed=37488,Td=37489,wd=37490,Ad=37491,Cd=37808,Rd=37809,Pd=37810,Ld=37811,Id=37812,Dd=37813,Nd=37814,Ud=37815,Fd=37816,Od=37817,zd=37818,Bd=37819,kd=37820,Vd=37821,Hd=36492,Gd=36494,Wd=36495,Xd=36283,qd=36284,Yd=36285,jd=36286,KS=3200,ZS=0,QS=1,jr="",jn="srgb",Ps="srgb-linear",du="linear",Bt="srgb",oa=7680,bg=519,JS=512,eb=513,tb=514,ph=515,nb=516,ib=517,mh=518,rb=519,yg=35044,Mg="300 es",Qi=2e3,hu=2001;function n_(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function pu(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function sb(){const r=pu("canvas");return r.style.display="block",r}const Eg={};function Tg(...r){const e="THREE."+r.shift();console.log(e,...r)}function et(...r){const e="THREE."+r.shift();console.warn(e,...r)}function At(...r){const e="THREE."+r.shift();console.error(e,...r)}function wo(...r){const e=r.join(" ");e in Eg||(Eg[e]=!0,et(...r))}function ab(r,e,n){return new Promise(function(s,o){function u(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:o();break;case r.TIMEOUT_EXPIRED:setTimeout(u,n);break;default:s()}}setTimeout(u,n)})}class La{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(n)===-1&&s[e].push(n)}hasEventListener(e,n){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(n)!==-1}removeEventListener(e,n){const s=this._listeners;if(s===void 0)return;const o=s[e];if(o!==void 0){const u=o.indexOf(n);u!==-1&&o.splice(u,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const s=n[e.type];if(s!==void 0){e.target=this;const o=s.slice(0);for(let u=0,f=o.length;u<f;u++)o[u].call(this,e);e.target=null}}}const Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pf=Math.PI/180,$d=180/Math.PI;function Io(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Dn[r&255]+Dn[r>>8&255]+Dn[r>>16&255]+Dn[r>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[n&63|128]+Dn[n>>8&255]+"-"+Dn[n>>16&255]+Dn[n>>24&255]+Dn[s&255]+Dn[s>>8&255]+Dn[s>>16&255]+Dn[s>>24&255]).toLowerCase()}function bt(r,e,n){return Math.max(e,Math.min(n,r))}function ob(r,e){return(r%e+e)%e}function mf(r,e,n){return(1-n)*r+n*e}function co(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function qn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class kt{constructor(e=0,n=0){kt.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,s=this.y,o=e.elements;return this.x=o[0]*n+o[3]*s+o[6],this.y=o[1]*n+o[4]*s+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=bt(this.x,e.x,n.x),this.y=bt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=bt(this.x,e,n),this.y=bt(this.y,e,n),this}clampLength(e,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(bt(s,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const s=this.dot(e)/n;return Math.acos(bt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,s=this.y-e.y;return n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,s){return this.x=e.x+(n.x-e.x)*s,this.y=e.y+(n.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const s=Math.cos(n),o=Math.sin(n),u=this.x-e.x,f=this.y-e.y;return this.x=u*s-f*o+e.x,this.y=u*o+f*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Do{constructor(e=0,n=0,s=0,o=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=s,this._w=o}static slerpFlat(e,n,s,o,u,f,d){let p=s[o+0],m=s[o+1],g=s[o+2],_=s[o+3],x=u[f+0],S=u[f+1],M=u[f+2],T=u[f+3];if(d<=0){e[n+0]=p,e[n+1]=m,e[n+2]=g,e[n+3]=_;return}if(d>=1){e[n+0]=x,e[n+1]=S,e[n+2]=M,e[n+3]=T;return}if(_!==T||p!==x||m!==S||g!==M){let b=p*x+m*S+g*M+_*T;b<0&&(x=-x,S=-S,M=-M,T=-T,b=-b);let v=1-d;if(b<.9995){const R=Math.acos(b),I=Math.sin(R);v=Math.sin(v*R)/I,d=Math.sin(d*R)/I,p=p*v+x*d,m=m*v+S*d,g=g*v+M*d,_=_*v+T*d}else{p=p*v+x*d,m=m*v+S*d,g=g*v+M*d,_=_*v+T*d;const R=1/Math.sqrt(p*p+m*m+g*g+_*_);p*=R,m*=R,g*=R,_*=R}}e[n]=p,e[n+1]=m,e[n+2]=g,e[n+3]=_}static multiplyQuaternionsFlat(e,n,s,o,u,f){const d=s[o],p=s[o+1],m=s[o+2],g=s[o+3],_=u[f],x=u[f+1],S=u[f+2],M=u[f+3];return e[n]=d*M+g*_+p*S-m*x,e[n+1]=p*M+g*x+m*_-d*S,e[n+2]=m*M+g*S+d*x-p*_,e[n+3]=g*M-d*_-p*x-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,s,o){return this._x=e,this._y=n,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const s=e._x,o=e._y,u=e._z,f=e._order,d=Math.cos,p=Math.sin,m=d(s/2),g=d(o/2),_=d(u/2),x=p(s/2),S=p(o/2),M=p(u/2);switch(f){case"XYZ":this._x=x*g*_+m*S*M,this._y=m*S*_-x*g*M,this._z=m*g*M+x*S*_,this._w=m*g*_-x*S*M;break;case"YXZ":this._x=x*g*_+m*S*M,this._y=m*S*_-x*g*M,this._z=m*g*M-x*S*_,this._w=m*g*_+x*S*M;break;case"ZXY":this._x=x*g*_-m*S*M,this._y=m*S*_+x*g*M,this._z=m*g*M+x*S*_,this._w=m*g*_-x*S*M;break;case"ZYX":this._x=x*g*_-m*S*M,this._y=m*S*_+x*g*M,this._z=m*g*M-x*S*_,this._w=m*g*_+x*S*M;break;case"YZX":this._x=x*g*_+m*S*M,this._y=m*S*_+x*g*M,this._z=m*g*M-x*S*_,this._w=m*g*_-x*S*M;break;case"XZY":this._x=x*g*_-m*S*M,this._y=m*S*_-x*g*M,this._z=m*g*M+x*S*_,this._w=m*g*_+x*S*M;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+f)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const s=n/2,o=Math.sin(s);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,s=n[0],o=n[4],u=n[8],f=n[1],d=n[5],p=n[9],m=n[2],g=n[6],_=n[10],x=s+d+_;if(x>0){const S=.5/Math.sqrt(x+1);this._w=.25/S,this._x=(g-p)*S,this._y=(u-m)*S,this._z=(f-o)*S}else if(s>d&&s>_){const S=2*Math.sqrt(1+s-d-_);this._w=(g-p)/S,this._x=.25*S,this._y=(o+f)/S,this._z=(u+m)/S}else if(d>_){const S=2*Math.sqrt(1+d-s-_);this._w=(u-m)/S,this._x=(o+f)/S,this._y=.25*S,this._z=(p+g)/S}else{const S=2*Math.sqrt(1+_-s-d);this._w=(f-o)/S,this._x=(u+m)/S,this._y=(p+g)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let s=e.dot(n)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,n){const s=this.angleTo(e);if(s===0)return this;const o=Math.min(1,n/s);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const s=e._x,o=e._y,u=e._z,f=e._w,d=n._x,p=n._y,m=n._z,g=n._w;return this._x=s*g+f*d+o*m-u*p,this._y=o*g+f*p+u*d-s*m,this._z=u*g+f*m+s*p-o*d,this._w=f*g-s*d-o*p-u*m,this._onChangeCallback(),this}slerp(e,n){if(n<=0)return this;if(n>=1)return this.copy(e);let s=e._x,o=e._y,u=e._z,f=e._w,d=this.dot(e);d<0&&(s=-s,o=-o,u=-u,f=-f,d=-d);let p=1-n;if(d<.9995){const m=Math.acos(d),g=Math.sin(m);p=Math.sin(p*m)/g,n=Math.sin(n*m)/g,this._x=this._x*p+s*n,this._y=this._y*p+o*n,this._z=this._z*p+u*n,this._w=this._w*p+f*n,this._onChangeCallback()}else this._x=this._x*p+s*n,this._y=this._y*p+o*n,this._z=this._z*p+u*n,this._w=this._w*p+f*n,this.normalize();return this}slerpQuaternions(e,n,s){return this.copy(e).slerp(n,s)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(o*Math.sin(e),o*Math.cos(e),u*Math.sin(n),u*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Q{constructor(e=0,n=0,s=0){Q.prototype.isVector3=!0,this.x=e,this.y=n,this.z=s}set(e,n,s){return s===void 0&&(s=this.z),this.x=e,this.y=n,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(wg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(wg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,s=this.y,o=this.z,u=e.elements;return this.x=u[0]*n+u[3]*s+u[6]*o,this.y=u[1]*n+u[4]*s+u[7]*o,this.z=u[2]*n+u[5]*s+u[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,s=this.y,o=this.z,u=e.elements,f=1/(u[3]*n+u[7]*s+u[11]*o+u[15]);return this.x=(u[0]*n+u[4]*s+u[8]*o+u[12])*f,this.y=(u[1]*n+u[5]*s+u[9]*o+u[13])*f,this.z=(u[2]*n+u[6]*s+u[10]*o+u[14])*f,this}applyQuaternion(e){const n=this.x,s=this.y,o=this.z,u=e.x,f=e.y,d=e.z,p=e.w,m=2*(f*o-d*s),g=2*(d*n-u*o),_=2*(u*s-f*n);return this.x=n+p*m+f*_-d*g,this.y=s+p*g+d*m-u*_,this.z=o+p*_+u*g-f*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,s=this.y,o=this.z,u=e.elements;return this.x=u[0]*n+u[4]*s+u[8]*o,this.y=u[1]*n+u[5]*s+u[9]*o,this.z=u[2]*n+u[6]*s+u[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=bt(this.x,e.x,n.x),this.y=bt(this.y,e.y,n.y),this.z=bt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=bt(this.x,e,n),this.y=bt(this.y,e,n),this.z=bt(this.z,e,n),this}clampLength(e,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(bt(s,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,s){return this.x=e.x+(n.x-e.x)*s,this.y=e.y+(n.y-e.y)*s,this.z=e.z+(n.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const s=e.x,o=e.y,u=e.z,f=n.x,d=n.y,p=n.z;return this.x=o*p-u*d,this.y=u*f-s*p,this.z=s*d-o*f,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const s=e.dot(this)/n;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return gf.copy(this).projectOnVector(e),this.sub(gf)}reflect(e){return this.sub(gf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const s=this.dot(e)/n;return Math.acos(bt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,s=this.y-e.y,o=this.z-e.z;return n*n+s*s+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,s){const o=Math.sin(n)*e;return this.x=o*Math.sin(s),this.y=Math.cos(n)*e,this.z=o*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,s){return this.x=e*Math.sin(n),this.y=s,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=s,this.z=o,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,s=Math.sqrt(1-n*n);return this.x=s*Math.cos(e),this.y=n,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const gf=new Q,wg=new Do;class at{constructor(e,n,s,o,u,f,d,p,m){at.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,s,o,u,f,d,p,m)}set(e,n,s,o,u,f,d,p,m){const g=this.elements;return g[0]=e,g[1]=o,g[2]=d,g[3]=n,g[4]=u,g[5]=p,g[6]=s,g[7]=f,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,s=e.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],this}extractBasis(e,n,s){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const s=e.elements,o=n.elements,u=this.elements,f=s[0],d=s[3],p=s[6],m=s[1],g=s[4],_=s[7],x=s[2],S=s[5],M=s[8],T=o[0],b=o[3],v=o[6],R=o[1],I=o[4],P=o[7],D=o[2],N=o[5],F=o[8];return u[0]=f*T+d*R+p*D,u[3]=f*b+d*I+p*N,u[6]=f*v+d*P+p*F,u[1]=m*T+g*R+_*D,u[4]=m*b+g*I+_*N,u[7]=m*v+g*P+_*F,u[2]=x*T+S*R+M*D,u[5]=x*b+S*I+M*N,u[8]=x*v+S*P+M*F,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],s=e[1],o=e[2],u=e[3],f=e[4],d=e[5],p=e[6],m=e[7],g=e[8];return n*f*g-n*d*m-s*u*g+s*d*p+o*u*m-o*f*p}invert(){const e=this.elements,n=e[0],s=e[1],o=e[2],u=e[3],f=e[4],d=e[5],p=e[6],m=e[7],g=e[8],_=g*f-d*m,x=d*p-g*u,S=m*u-f*p,M=n*_+s*x+o*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/M;return e[0]=_*T,e[1]=(o*m-g*s)*T,e[2]=(d*s-o*f)*T,e[3]=x*T,e[4]=(g*n-o*p)*T,e[5]=(o*u-d*n)*T,e[6]=S*T,e[7]=(s*p-m*n)*T,e[8]=(f*n-s*u)*T,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,s,o,u,f,d){const p=Math.cos(u),m=Math.sin(u);return this.set(s*p,s*m,-s*(p*f+m*d)+f+e,-o*m,o*p,-o*(-m*f+p*d)+d+n,0,0,1),this}scale(e,n){return this.premultiply(_f.makeScale(e,n)),this}rotate(e){return this.premultiply(_f.makeRotation(-e)),this}translate(e,n){return this.premultiply(_f.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),s=Math.sin(e);return this.set(n,-s,0,s,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,s=e.elements;for(let o=0;o<9;o++)if(n[o]!==s[o])return!1;return!0}fromArray(e,n=0){for(let s=0;s<9;s++)this.elements[s]=e[s+n];return this}toArray(e=[],n=0){const s=this.elements;return e[n]=s[0],e[n+1]=s[1],e[n+2]=s[2],e[n+3]=s[3],e[n+4]=s[4],e[n+5]=s[5],e[n+6]=s[6],e[n+7]=s[7],e[n+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const _f=new at,Ag=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cg=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lb(){const r={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(o,u,f){return this.enabled===!1||u===f||!u||!f||(this.spaces[u].transfer===Bt&&(o.r=yr(o.r),o.g=yr(o.g),o.b=yr(o.b)),this.spaces[u].primaries!==this.spaces[f].primaries&&(o.applyMatrix3(this.spaces[u].toXYZ),o.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===Bt&&(o.r=Ta(o.r),o.g=Ta(o.g),o.b=Ta(o.b))),o},workingToColorSpace:function(o,u){return this.convert(o,this.workingColorSpace,u)},colorSpaceToWorking:function(o,u){return this.convert(o,u,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===jr?du:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,u=this.workingColorSpace){return o.fromArray(this.spaces[u].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,u,f){return o.copy(this.spaces[u].toXYZ).multiply(this.spaces[f].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,u){return wo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(o,u)},toWorkingColorSpace:function(o,u){return wo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(o,u)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[Ps]:{primaries:e,whitePoint:s,transfer:du,toXYZ:Ag,fromXYZ:Cg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:jn},outputColorSpaceConfig:{drawingBufferColorSpace:jn}},[jn]:{primaries:e,whitePoint:s,transfer:Bt,toXYZ:Ag,fromXYZ:Cg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:jn}}}),r}const Et=lb();function yr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ta(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let la;class ub{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{la===void 0&&(la=pu("canvas")),la.width=e.width,la.height=e.height;const o=la.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),s=la}return s.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=pu("canvas");n.width=e.width,n.height=e.height;const s=n.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const o=s.getImageData(0,0,e.width,e.height),u=o.data;for(let f=0;f<u.length;f++)u[f]=yr(u[f]/255)*255;return s.putImageData(o,0,0),n}else if(e.data){const n=e.data.slice(0);for(let s=0;s<n.length;s++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[s]=Math.floor(yr(n[s]/255)*255):n[s]=yr(n[s]);return{data:n,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cb=0;class gh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cb++}),this.uuid=Io(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let u;if(Array.isArray(o)){u=[];for(let f=0,d=o.length;f<d;f++)o[f].isDataTexture?u.push(vf(o[f].image)):u.push(vf(o[f]))}else u=vf(o);s.url=u}return n||(e.images[this.uuid]=s),s}}function vf(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ub.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}let fb=0;const xf=new Q;class Fn extends La{constructor(e=Fn.DEFAULT_IMAGE,n=Fn.DEFAULT_MAPPING,s=Sr,o=Sr,u=Un,f=ws,d=Si,p=ui,m=Fn.DEFAULT_ANISOTROPY,g=jr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fb++}),this.uuid=Io(),this.name="",this.source=new gh(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=u,this.minFilter=f,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xf).x}get height(){return this.source.getSize(xf).y}get depth(){return this.source.getSize(xf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const s=e[n];if(s===void 0){et(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){et(`Texture.setValues(): property '${n}' does not exist.`);continue}o&&s&&o.isVector2&&s.isVector2||o&&s&&o.isVector3&&s.isVector3||o&&s&&o.isMatrix3&&s.isMatrix3?o.copy(s):this[n]=s}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),n||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==j0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case md:e.x=e.x-Math.floor(e.x);break;case Sr:e.x=e.x<0?0:1;break;case gd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case md:e.y=e.y-Math.floor(e.y);break;case Sr:e.y=e.y<0?0:1;break;case gd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=j0;Fn.DEFAULT_ANISOTROPY=1;class nn{constructor(e=0,n=0,s=0,o=1){nn.prototype.isVector4=!0,this.x=e,this.y=n,this.z=s,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,s,o){return this.x=e,this.y=n,this.z=s,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,s=this.y,o=this.z,u=this.w,f=e.elements;return this.x=f[0]*n+f[4]*s+f[8]*o+f[12]*u,this.y=f[1]*n+f[5]*s+f[9]*o+f[13]*u,this.z=f[2]*n+f[6]*s+f[10]*o+f[14]*u,this.w=f[3]*n+f[7]*s+f[11]*o+f[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,s,o,u;const p=e.elements,m=p[0],g=p[4],_=p[8],x=p[1],S=p[5],M=p[9],T=p[2],b=p[6],v=p[10];if(Math.abs(g-x)<.01&&Math.abs(_-T)<.01&&Math.abs(M-b)<.01){if(Math.abs(g+x)<.1&&Math.abs(_+T)<.1&&Math.abs(M+b)<.1&&Math.abs(m+S+v-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const I=(m+1)/2,P=(S+1)/2,D=(v+1)/2,N=(g+x)/4,F=(_+T)/4,Y=(M+b)/4;return I>P&&I>D?I<.01?(s=0,o=.707106781,u=.707106781):(s=Math.sqrt(I),o=N/s,u=F/s):P>D?P<.01?(s=.707106781,o=0,u=.707106781):(o=Math.sqrt(P),s=N/o,u=Y/o):D<.01?(s=.707106781,o=.707106781,u=0):(u=Math.sqrt(D),s=F/u,o=Y/u),this.set(s,o,u,n),this}let R=Math.sqrt((b-M)*(b-M)+(_-T)*(_-T)+(x-g)*(x-g));return Math.abs(R)<.001&&(R=1),this.x=(b-M)/R,this.y=(_-T)/R,this.z=(x-g)/R,this.w=Math.acos((m+S+v-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=bt(this.x,e.x,n.x),this.y=bt(this.y,e.y,n.y),this.z=bt(this.z,e.z,n.z),this.w=bt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=bt(this.x,e,n),this.y=bt(this.y,e,n),this.z=bt(this.z,e,n),this.w=bt(this.w,e,n),this}clampLength(e,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(bt(s,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,s){return this.x=e.x+(n.x-e.x)*s,this.y=e.y+(n.y-e.y)*s,this.z=e.z+(n.z-e.z)*s,this.w=e.w+(n.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class db extends La{constructor(e=1,n=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=s.depth,this.scissor=new nn(0,0,e,n),this.scissorTest=!1,this.viewport=new nn(0,0,e,n);const o={width:e,height:n,depth:s.depth},u=new Fn(o);this.textures=[];const f=s.count;for(let d=0;d<f;d++)this.textures[d]=u.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const n={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,s=1){if(this.width!==e||this.height!==n||this.depth!==s){this.width=e,this.height=n,this.depth=s;for(let o=0,u=this.textures.length;o<u;o++)this.textures[o].image.width=e,this.textures[o].image.height=n,this.textures[o].image.depth=s,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const o=Object.assign({},e.textures[n].image);this.textures[n].source=new gh(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ji extends db{constructor(e=1,n=1,s={}){super(e,n,s),this.isWebGLRenderTarget=!0}}class i_ extends Fn{constructor(e=null,n=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:s,depth:o},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hb extends Fn{constructor(e=null,n=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:s,depth:o},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class No{constructor(e=new Q(1/0,1/0,1/0),n=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,s=e.length;n<s;n+=3)this.expandByPoint(Ai.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,s=e.count;n<s;n++)this.expandByPoint(Ai.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,s=e.length;n<s;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const s=Ai.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(n===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let f=0,d=u.count;f<d;f++)e.isMesh===!0?e.getVertexPosition(f,Ai):Ai.fromBufferAttribute(u,f),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ol.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Ol.copy(s.boundingBox)),Ol.applyMatrix4(e.matrixWorld),this.union(Ol)}const o=e.children;for(let u=0,f=o.length;u<f;u++)this.expandByObject(o[u],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,s;return e.normal.x>0?(n=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),n<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fo),zl.subVectors(this.max,fo),ua.subVectors(e.a,fo),ca.subVectors(e.b,fo),fa.subVectors(e.c,fo),Hr.subVectors(ca,ua),Gr.subVectors(fa,ca),_s.subVectors(ua,fa);let n=[0,-Hr.z,Hr.y,0,-Gr.z,Gr.y,0,-_s.z,_s.y,Hr.z,0,-Hr.x,Gr.z,0,-Gr.x,_s.z,0,-_s.x,-Hr.y,Hr.x,0,-Gr.y,Gr.x,0,-_s.y,_s.x,0];return!Sf(n,ua,ca,fa,zl)||(n=[1,0,0,0,1,0,0,0,1],!Sf(n,ua,ca,fa,zl))?!1:(Bl.crossVectors(Hr,Gr),n=[Bl.x,Bl.y,Bl.z],Sf(n,ua,ca,fa,zl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pr=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Ai=new Q,Ol=new No,ua=new Q,ca=new Q,fa=new Q,Hr=new Q,Gr=new Q,_s=new Q,fo=new Q,zl=new Q,Bl=new Q,vs=new Q;function Sf(r,e,n,s,o){for(let u=0,f=r.length-3;u<=f;u+=3){vs.fromArray(r,u);const d=o.x*Math.abs(vs.x)+o.y*Math.abs(vs.y)+o.z*Math.abs(vs.z),p=e.dot(vs),m=n.dot(vs),g=s.dot(vs);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>d)return!1}return!0}const pb=new No,ho=new Q,bf=new Q;class _h{constructor(e=new Q,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const s=this.center;n!==void 0?s.copy(n):pb.setFromPoints(e).getCenter(s);let o=0;for(let u=0,f=e.length;u<f;u++)o=Math.max(o,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const s=this.center.distanceToSquared(e);return n.copy(e),s>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);const n=ho.lengthSq();if(n>this.radius*this.radius){const s=Math.sqrt(n),o=(s-this.radius)*.5;this.center.addScaledVector(ho,o/s),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(bf)),this.expandByPoint(ho.copy(e.center).sub(bf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const mr=new Q,yf=new Q,kl=new Q,Wr=new Q,Mf=new Q,Vl=new Q,Ef=new Q;class r_{constructor(e=new Q,n=new Q(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const s=n.dot(this.direction);return s<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=mr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(mr.copy(this.origin).addScaledVector(this.direction,n),mr.distanceToSquared(e))}distanceSqToSegment(e,n,s,o){yf.copy(e).add(n).multiplyScalar(.5),kl.copy(n).sub(e).normalize(),Wr.copy(this.origin).sub(yf);const u=e.distanceTo(n)*.5,f=-this.direction.dot(kl),d=Wr.dot(this.direction),p=-Wr.dot(kl),m=Wr.lengthSq(),g=Math.abs(1-f*f);let _,x,S,M;if(g>0)if(_=f*p-d,x=f*d-p,M=u*g,_>=0)if(x>=-M)if(x<=M){const T=1/g;_*=T,x*=T,S=_*(_+f*x+2*d)+x*(f*_+x+2*p)+m}else x=u,_=Math.max(0,-(f*x+d)),S=-_*_+x*(x+2*p)+m;else x=-u,_=Math.max(0,-(f*x+d)),S=-_*_+x*(x+2*p)+m;else x<=-M?(_=Math.max(0,-(-f*u+d)),x=_>0?-u:Math.min(Math.max(-u,-p),u),S=-_*_+x*(x+2*p)+m):x<=M?(_=0,x=Math.min(Math.max(-u,-p),u),S=x*(x+2*p)+m):(_=Math.max(0,-(f*u+d)),x=_>0?u:Math.min(Math.max(-u,-p),u),S=-_*_+x*(x+2*p)+m);else x=f>0?-u:u,_=Math.max(0,-(f*x+d)),S=-_*_+x*(x+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,_),o&&o.copy(yf).addScaledVector(kl,x),S}intersectSphere(e,n){mr.subVectors(e.center,this.origin);const s=mr.dot(this.direction),o=mr.dot(mr)-s*s,u=e.radius*e.radius;if(o>u)return null;const f=Math.sqrt(u-o),d=s-f,p=s+f;return p<0?null:d<0?this.at(p,n):this.at(d,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/n;return s>=0?s:null}intersectPlane(e,n){const s=this.distanceToPlane(e);return s===null?null:this.at(s,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let s,o,u,f,d,p;const m=1/this.direction.x,g=1/this.direction.y,_=1/this.direction.z,x=this.origin;return m>=0?(s=(e.min.x-x.x)*m,o=(e.max.x-x.x)*m):(s=(e.max.x-x.x)*m,o=(e.min.x-x.x)*m),g>=0?(u=(e.min.y-x.y)*g,f=(e.max.y-x.y)*g):(u=(e.max.y-x.y)*g,f=(e.min.y-x.y)*g),s>f||u>o||((u>s||isNaN(s))&&(s=u),(f<o||isNaN(o))&&(o=f),_>=0?(d=(e.min.z-x.z)*_,p=(e.max.z-x.z)*_):(d=(e.max.z-x.z)*_,p=(e.min.z-x.z)*_),s>p||d>o)||((d>s||s!==s)&&(s=d),(p<o||o!==o)&&(o=p),o<0)?null:this.at(s>=0?s:o,n)}intersectsBox(e){return this.intersectBox(e,mr)!==null}intersectTriangle(e,n,s,o,u){Mf.subVectors(n,e),Vl.subVectors(s,e),Ef.crossVectors(Mf,Vl);let f=this.direction.dot(Ef),d;if(f>0){if(o)return null;d=1}else if(f<0)d=-1,f=-f;else return null;Wr.subVectors(this.origin,e);const p=d*this.direction.dot(Vl.crossVectors(Wr,Vl));if(p<0)return null;const m=d*this.direction.dot(Mf.cross(Wr));if(m<0||p+m>f)return null;const g=-d*Wr.dot(Ef);return g<0?null:this.at(g/f,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rn{constructor(e,n,s,o,u,f,d,p,m,g,_,x,S,M,T,b){rn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,s,o,u,f,d,p,m,g,_,x,S,M,T,b)}set(e,n,s,o,u,f,d,p,m,g,_,x,S,M,T,b){const v=this.elements;return v[0]=e,v[4]=n,v[8]=s,v[12]=o,v[1]=u,v[5]=f,v[9]=d,v[13]=p,v[2]=m,v[6]=g,v[10]=_,v[14]=x,v[3]=S,v[7]=M,v[11]=T,v[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rn().fromArray(this.elements)}copy(e){const n=this.elements,s=e.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],n[9]=s[9],n[10]=s[10],n[11]=s[11],n[12]=s[12],n[13]=s[13],n[14]=s[14],n[15]=s[15],this}copyPosition(e){const n=this.elements,s=e.elements;return n[12]=s[12],n[13]=s[13],n[14]=s[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,s){return this.determinant()===0?(e.set(1,0,0),n.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,n,s){return this.set(e.x,n.x,s.x,0,e.y,n.y,s.y,0,e.z,n.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const n=this.elements,s=e.elements,o=1/da.setFromMatrixColumn(e,0).length(),u=1/da.setFromMatrixColumn(e,1).length(),f=1/da.setFromMatrixColumn(e,2).length();return n[0]=s[0]*o,n[1]=s[1]*o,n[2]=s[2]*o,n[3]=0,n[4]=s[4]*u,n[5]=s[5]*u,n[6]=s[6]*u,n[7]=0,n[8]=s[8]*f,n[9]=s[9]*f,n[10]=s[10]*f,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,s=e.x,o=e.y,u=e.z,f=Math.cos(s),d=Math.sin(s),p=Math.cos(o),m=Math.sin(o),g=Math.cos(u),_=Math.sin(u);if(e.order==="XYZ"){const x=f*g,S=f*_,M=d*g,T=d*_;n[0]=p*g,n[4]=-p*_,n[8]=m,n[1]=S+M*m,n[5]=x-T*m,n[9]=-d*p,n[2]=T-x*m,n[6]=M+S*m,n[10]=f*p}else if(e.order==="YXZ"){const x=p*g,S=p*_,M=m*g,T=m*_;n[0]=x+T*d,n[4]=M*d-S,n[8]=f*m,n[1]=f*_,n[5]=f*g,n[9]=-d,n[2]=S*d-M,n[6]=T+x*d,n[10]=f*p}else if(e.order==="ZXY"){const x=p*g,S=p*_,M=m*g,T=m*_;n[0]=x-T*d,n[4]=-f*_,n[8]=M+S*d,n[1]=S+M*d,n[5]=f*g,n[9]=T-x*d,n[2]=-f*m,n[6]=d,n[10]=f*p}else if(e.order==="ZYX"){const x=f*g,S=f*_,M=d*g,T=d*_;n[0]=p*g,n[4]=M*m-S,n[8]=x*m+T,n[1]=p*_,n[5]=T*m+x,n[9]=S*m-M,n[2]=-m,n[6]=d*p,n[10]=f*p}else if(e.order==="YZX"){const x=f*p,S=f*m,M=d*p,T=d*m;n[0]=p*g,n[4]=T-x*_,n[8]=M*_+S,n[1]=_,n[5]=f*g,n[9]=-d*g,n[2]=-m*g,n[6]=S*_+M,n[10]=x-T*_}else if(e.order==="XZY"){const x=f*p,S=f*m,M=d*p,T=d*m;n[0]=p*g,n[4]=-_,n[8]=m*g,n[1]=x*_+T,n[5]=f*g,n[9]=S*_-M,n[2]=M*_-S,n[6]=d*g,n[10]=T*_+x}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mb,e,gb)}lookAt(e,n,s){const o=this.elements;return oi.subVectors(e,n),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Xr.crossVectors(s,oi),Xr.lengthSq()===0&&(Math.abs(s.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Xr.crossVectors(s,oi)),Xr.normalize(),Hl.crossVectors(oi,Xr),o[0]=Xr.x,o[4]=Hl.x,o[8]=oi.x,o[1]=Xr.y,o[5]=Hl.y,o[9]=oi.y,o[2]=Xr.z,o[6]=Hl.z,o[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const s=e.elements,o=n.elements,u=this.elements,f=s[0],d=s[4],p=s[8],m=s[12],g=s[1],_=s[5],x=s[9],S=s[13],M=s[2],T=s[6],b=s[10],v=s[14],R=s[3],I=s[7],P=s[11],D=s[15],N=o[0],F=o[4],Y=o[8],w=o[12],C=o[1],O=o[5],$=o[9],X=o[13],ne=o[2],re=o[6],B=o[10],G=o[14],te=o[3],fe=o[7],de=o[11],Te=o[15];return u[0]=f*N+d*C+p*ne+m*te,u[4]=f*F+d*O+p*re+m*fe,u[8]=f*Y+d*$+p*B+m*de,u[12]=f*w+d*X+p*G+m*Te,u[1]=g*N+_*C+x*ne+S*te,u[5]=g*F+_*O+x*re+S*fe,u[9]=g*Y+_*$+x*B+S*de,u[13]=g*w+_*X+x*G+S*Te,u[2]=M*N+T*C+b*ne+v*te,u[6]=M*F+T*O+b*re+v*fe,u[10]=M*Y+T*$+b*B+v*de,u[14]=M*w+T*X+b*G+v*Te,u[3]=R*N+I*C+P*ne+D*te,u[7]=R*F+I*O+P*re+D*fe,u[11]=R*Y+I*$+P*B+D*de,u[15]=R*w+I*X+P*G+D*Te,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],s=e[4],o=e[8],u=e[12],f=e[1],d=e[5],p=e[9],m=e[13],g=e[2],_=e[6],x=e[10],S=e[14],M=e[3],T=e[7],b=e[11],v=e[15],R=p*S-m*x,I=d*S-m*_,P=d*x-p*_,D=f*S-m*g,N=f*x-p*g,F=f*_-d*g;return n*(T*R-b*I+v*P)-s*(M*R-b*D+v*N)+o*(M*I-T*D+v*F)-u*(M*P-T*N+b*F)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,s){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=n,o[14]=s),this}invert(){const e=this.elements,n=e[0],s=e[1],o=e[2],u=e[3],f=e[4],d=e[5],p=e[6],m=e[7],g=e[8],_=e[9],x=e[10],S=e[11],M=e[12],T=e[13],b=e[14],v=e[15],R=_*b*m-T*x*m+T*p*S-d*b*S-_*p*v+d*x*v,I=M*x*m-g*b*m-M*p*S+f*b*S+g*p*v-f*x*v,P=g*T*m-M*_*m+M*d*S-f*T*S-g*d*v+f*_*v,D=M*_*p-g*T*p-M*d*x+f*T*x+g*d*b-f*_*b,N=n*R+s*I+o*P+u*D;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/N;return e[0]=R*F,e[1]=(T*x*u-_*b*u-T*o*S+s*b*S+_*o*v-s*x*v)*F,e[2]=(d*b*u-T*p*u+T*o*m-s*b*m-d*o*v+s*p*v)*F,e[3]=(_*p*u-d*x*u-_*o*m+s*x*m+d*o*S-s*p*S)*F,e[4]=I*F,e[5]=(g*b*u-M*x*u+M*o*S-n*b*S-g*o*v+n*x*v)*F,e[6]=(M*p*u-f*b*u-M*o*m+n*b*m+f*o*v-n*p*v)*F,e[7]=(f*x*u-g*p*u+g*o*m-n*x*m-f*o*S+n*p*S)*F,e[8]=P*F,e[9]=(M*_*u-g*T*u-M*s*S+n*T*S+g*s*v-n*_*v)*F,e[10]=(f*T*u-M*d*u+M*s*m-n*T*m-f*s*v+n*d*v)*F,e[11]=(g*d*u-f*_*u-g*s*m+n*_*m+f*s*S-n*d*S)*F,e[12]=D*F,e[13]=(g*T*o-M*_*o+M*s*x-n*T*x-g*s*b+n*_*b)*F,e[14]=(M*d*o-f*T*o-M*s*p+n*T*p+f*s*b-n*d*b)*F,e[15]=(f*_*o-g*d*o+g*s*p-n*_*p-f*s*x+n*d*x)*F,this}scale(e){const n=this.elements,s=e.x,o=e.y,u=e.z;return n[0]*=s,n[4]*=o,n[8]*=u,n[1]*=s,n[5]*=o,n[9]*=u,n[2]*=s,n[6]*=o,n[10]*=u,n[3]*=s,n[7]*=o,n[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,s,o))}makeTranslation(e,n,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,s,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,n,-s,0,0,s,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),s=Math.sin(e);return this.set(n,0,s,0,0,1,0,0,-s,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),s=Math.sin(e);return this.set(n,-s,0,0,s,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const s=Math.cos(n),o=Math.sin(n),u=1-s,f=e.x,d=e.y,p=e.z,m=u*f,g=u*d;return this.set(m*f+s,m*d-o*p,m*p+o*d,0,m*d+o*p,g*d+s,g*p-o*f,0,m*p-o*d,g*p+o*f,u*p*p+s,0,0,0,0,1),this}makeScale(e,n,s){return this.set(e,0,0,0,0,n,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,n,s,o,u,f){return this.set(1,s,u,0,e,1,f,0,n,o,1,0,0,0,0,1),this}compose(e,n,s){const o=this.elements,u=n._x,f=n._y,d=n._z,p=n._w,m=u+u,g=f+f,_=d+d,x=u*m,S=u*g,M=u*_,T=f*g,b=f*_,v=d*_,R=p*m,I=p*g,P=p*_,D=s.x,N=s.y,F=s.z;return o[0]=(1-(T+v))*D,o[1]=(S+P)*D,o[2]=(M-I)*D,o[3]=0,o[4]=(S-P)*N,o[5]=(1-(x+v))*N,o[6]=(b+R)*N,o[7]=0,o[8]=(M+I)*F,o[9]=(b-R)*F,o[10]=(1-(x+T))*F,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,n,s){const o=this.elements;if(e.x=o[12],e.y=o[13],e.z=o[14],this.determinant()===0)return s.set(1,1,1),n.identity(),this;let u=da.set(o[0],o[1],o[2]).length();const f=da.set(o[4],o[5],o[6]).length(),d=da.set(o[8],o[9],o[10]).length();this.determinant()<0&&(u=-u),Ci.copy(this);const m=1/u,g=1/f,_=1/d;return Ci.elements[0]*=m,Ci.elements[1]*=m,Ci.elements[2]*=m,Ci.elements[4]*=g,Ci.elements[5]*=g,Ci.elements[6]*=g,Ci.elements[8]*=_,Ci.elements[9]*=_,Ci.elements[10]*=_,n.setFromRotationMatrix(Ci),s.x=u,s.y=f,s.z=d,this}makePerspective(e,n,s,o,u,f,d=Qi,p=!1){const m=this.elements,g=2*u/(n-e),_=2*u/(s-o),x=(n+e)/(n-e),S=(s+o)/(s-o);let M,T;if(p)M=u/(f-u),T=f*u/(f-u);else if(d===Qi)M=-(f+u)/(f-u),T=-2*f*u/(f-u);else if(d===hu)M=-f/(f-u),T=-f*u/(f-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=g,m[4]=0,m[8]=x,m[12]=0,m[1]=0,m[5]=_,m[9]=S,m[13]=0,m[2]=0,m[6]=0,m[10]=M,m[14]=T,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,n,s,o,u,f,d=Qi,p=!1){const m=this.elements,g=2/(n-e),_=2/(s-o),x=-(n+e)/(n-e),S=-(s+o)/(s-o);let M,T;if(p)M=1/(f-u),T=f/(f-u);else if(d===Qi)M=-2/(f-u),T=-(f+u)/(f-u);else if(d===hu)M=-1/(f-u),T=-u/(f-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=g,m[4]=0,m[8]=0,m[12]=x,m[1]=0,m[5]=_,m[9]=0,m[13]=S,m[2]=0,m[6]=0,m[10]=M,m[14]=T,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const n=this.elements,s=e.elements;for(let o=0;o<16;o++)if(n[o]!==s[o])return!1;return!0}fromArray(e,n=0){for(let s=0;s<16;s++)this.elements[s]=e[s+n];return this}toArray(e=[],n=0){const s=this.elements;return e[n]=s[0],e[n+1]=s[1],e[n+2]=s[2],e[n+3]=s[3],e[n+4]=s[4],e[n+5]=s[5],e[n+6]=s[6],e[n+7]=s[7],e[n+8]=s[8],e[n+9]=s[9],e[n+10]=s[10],e[n+11]=s[11],e[n+12]=s[12],e[n+13]=s[13],e[n+14]=s[14],e[n+15]=s[15],e}}const da=new Q,Ci=new rn,mb=new Q(0,0,0),gb=new Q(1,1,1),Xr=new Q,Hl=new Q,oi=new Q,Rg=new rn,Pg=new Do;class Tr{constructor(e=0,n=0,s=0,o=Tr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=s,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,s,o=this._order){return this._x=e,this._y=n,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,s=!0){const o=e.elements,u=o[0],f=o[4],d=o[8],p=o[1],m=o[5],g=o[9],_=o[2],x=o[6],S=o[10];switch(n){case"XYZ":this._y=Math.asin(bt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,S),this._z=Math.atan2(-f,u)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-_,u),this._z=0);break;case"ZXY":this._x=Math.asin(bt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-_,S),this._z=Math.atan2(-f,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-bt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(x,S),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-f,m));break;case"YZX":this._z=Math.asin(bt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-_,u)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-bt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-g,S),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,s){return Rg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rg,n,s)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Pg.setFromEuler(this),this.setFromQuaternion(Pg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tr.DEFAULT_ORDER="XYZ";let Ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_b=0;const Lg=new Q,ha=new Do,gr=new rn,Gl=new Q,po=new Q,vb=new Q,xb=new Do,Ig=new Q(1,0,0),Dg=new Q(0,1,0),Ng=new Q(0,0,1),Ug={type:"added"},Sb={type:"removed"},pa={type:"childadded",child:null},Tf={type:"childremoved",child:null};class ci extends La{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_b++}),this.uuid=Io(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ci.DEFAULT_UP.clone();const e=new Q,n=new Tr,s=new Do,o=new Q(1,1,1);function u(){s.setFromEuler(n,!1)}function f(){n.setFromQuaternion(s,void 0,!1)}n._onChange(u),s._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new rn},normalMatrix:{value:new at}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=ci.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ha.setFromAxisAngle(e,n),this.quaternion.multiply(ha),this}rotateOnWorldAxis(e,n){return ha.setFromAxisAngle(e,n),this.quaternion.premultiply(ha),this}rotateX(e){return this.rotateOnAxis(Ig,e)}rotateY(e){return this.rotateOnAxis(Dg,e)}rotateZ(e){return this.rotateOnAxis(Ng,e)}translateOnAxis(e,n){return Lg.copy(e).applyQuaternion(this.quaternion),this.position.add(Lg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Ig,e)}translateY(e){return this.translateOnAxis(Dg,e)}translateZ(e){return this.translateOnAxis(Ng,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gr.copy(this.matrixWorld).invert())}lookAt(e,n,s){e.isVector3?Gl.copy(e):Gl.set(e,n,s);const o=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gr.lookAt(po,Gl,this.up):gr.lookAt(Gl,po,this.up),this.quaternion.setFromRotationMatrix(gr),o&&(gr.extractRotation(o.matrixWorld),ha.setFromRotationMatrix(gr),this.quaternion.premultiply(ha.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(At("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ug),pa.child=e,this.dispatchEvent(pa),pa.child=null):At("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Sb),Tf.child=e,this.dispatchEvent(Tf),Tf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gr.multiply(e.parent.matrixWorld)),e.applyMatrix4(gr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ug),pa.child=e,this.dispatchEvent(pa),pa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let s=0,o=this.children.length;s<o;s++){const f=this.children[s].getObjectByProperty(e,n);if(f!==void 0)return f}}getObjectsByProperty(e,n,s=[]){this[e]===n&&s.push(this);const o=this.children;for(let u=0,f=o.length;u<f;u++)o[u].getObjectsByProperty(e,n,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,e,vb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,xb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateMatrixWorld(e)}updateWorldMatrix(e,n){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const o=this.children;for(let u=0,f=o.length;u<f;u++)o[u].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",s={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(d=>({...d})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function u(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=u(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const _=p[m];u(e.shapes,_)}else u(e.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(u(e.materials,this.material[p]));o.material=d}else o.material=u(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];o.animations.push(u(e.animations,p))}}if(n){const d=f(e.geometries),p=f(e.materials),m=f(e.textures),g=f(e.images),_=f(e.shapes),x=f(e.skeletons),S=f(e.animations),M=f(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),g.length>0&&(s.images=g),_.length>0&&(s.shapes=_),x.length>0&&(s.skeletons=x),S.length>0&&(s.animations=S),M.length>0&&(s.nodes=M)}return s.object=o,s;function f(d){const p=[];for(const m in d){const g=d[m];delete g.metadata,p.push(g)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let s=0;s<e.children.length;s++){const o=e.children[s];this.add(o.clone())}return this}}ci.DEFAULT_UP=new Q(0,1,0);ci.DEFAULT_MATRIX_AUTO_UPDATE=!0;ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ri=new Q,_r=new Q,wf=new Q,vr=new Q,ma=new Q,ga=new Q,Fg=new Q,Af=new Q,Cf=new Q,Rf=new Q,Pf=new nn,Lf=new nn,If=new nn;class Ii{constructor(e=new Q,n=new Q,s=new Q){this.a=e,this.b=n,this.c=s}static getNormal(e,n,s,o){o.subVectors(s,n),Ri.subVectors(e,n),o.cross(Ri);const u=o.lengthSq();return u>0?o.multiplyScalar(1/Math.sqrt(u)):o.set(0,0,0)}static getBarycoord(e,n,s,o,u){Ri.subVectors(o,n),_r.subVectors(s,n),wf.subVectors(e,n);const f=Ri.dot(Ri),d=Ri.dot(_r),p=Ri.dot(wf),m=_r.dot(_r),g=_r.dot(wf),_=f*m-d*d;if(_===0)return u.set(0,0,0),null;const x=1/_,S=(m*p-d*g)*x,M=(f*g-d*p)*x;return u.set(1-S-M,M,S)}static containsPoint(e,n,s,o){return this.getBarycoord(e,n,s,o,vr)===null?!1:vr.x>=0&&vr.y>=0&&vr.x+vr.y<=1}static getInterpolation(e,n,s,o,u,f,d,p){return this.getBarycoord(e,n,s,o,vr)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,vr.x),p.addScaledVector(f,vr.y),p.addScaledVector(d,vr.z),p)}static getInterpolatedAttribute(e,n,s,o,u,f){return Pf.setScalar(0),Lf.setScalar(0),If.setScalar(0),Pf.fromBufferAttribute(e,n),Lf.fromBufferAttribute(e,s),If.fromBufferAttribute(e,o),f.setScalar(0),f.addScaledVector(Pf,u.x),f.addScaledVector(Lf,u.y),f.addScaledVector(If,u.z),f}static isFrontFacing(e,n,s,o){return Ri.subVectors(s,n),_r.subVectors(e,n),Ri.cross(_r).dot(o)<0}set(e,n,s){return this.a.copy(e),this.b.copy(n),this.c.copy(s),this}setFromPointsAndIndices(e,n,s,o){return this.a.copy(e[n]),this.b.copy(e[s]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,n,s,o){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),_r.subVectors(this.a,this.b),Ri.cross(_r).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Ii.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,s,o,u){return Ii.getInterpolation(e,this.a,this.b,this.c,n,s,o,u)}containsPoint(e){return Ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const s=this.a,o=this.b,u=this.c;let f,d;ma.subVectors(o,s),ga.subVectors(u,s),Af.subVectors(e,s);const p=ma.dot(Af),m=ga.dot(Af);if(p<=0&&m<=0)return n.copy(s);Cf.subVectors(e,o);const g=ma.dot(Cf),_=ga.dot(Cf);if(g>=0&&_<=g)return n.copy(o);const x=p*_-g*m;if(x<=0&&p>=0&&g<=0)return f=p/(p-g),n.copy(s).addScaledVector(ma,f);Rf.subVectors(e,u);const S=ma.dot(Rf),M=ga.dot(Rf);if(M>=0&&S<=M)return n.copy(u);const T=S*m-p*M;if(T<=0&&m>=0&&M<=0)return d=m/(m-M),n.copy(s).addScaledVector(ga,d);const b=g*M-S*_;if(b<=0&&_-g>=0&&S-M>=0)return Fg.subVectors(u,o),d=(_-g)/(_-g+(S-M)),n.copy(o).addScaledVector(Fg,d);const v=1/(b+T+x);return f=T*v,d=x*v,n.copy(s).addScaledVector(ma,f).addScaledVector(ga,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const s_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qr={h:0,s:0,l:0},Wl={h:0,s:0,l:0};function Df(r,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?r+(e-r)*6*n:n<1/2?e:n<2/3?r+(e-r)*6*(2/3-n):r}class Ot{constructor(e,n,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,s)}set(e,n,s){if(n===void 0&&s===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,n,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,n),this}setRGB(e,n,s,o=Et.workingColorSpace){return this.r=e,this.g=n,this.b=s,Et.colorSpaceToWorking(this,o),this}setHSL(e,n,s,o=Et.workingColorSpace){if(e=ob(e,1),n=bt(n,0,1),s=bt(s,0,1),n===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+n):s+n-s*n,f=2*s-u;this.r=Df(f,u,e+1/3),this.g=Df(f,u,e),this.b=Df(f,u,e-1/3)}return Et.colorSpaceToWorking(this,o),this}setStyle(e,n=jn){function s(u){u!==void 0&&parseFloat(u)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const f=o[1],d=o[2];switch(f){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,n);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,n);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,n);break;default:et("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=o[1],f=u.length;if(f===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,n);if(f===6)return this.setHex(parseInt(u,16),n);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=jn){const s=s_[e.toLowerCase()];return s!==void 0?this.setHex(s,n):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}copyLinearToSRGB(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jn){return Et.workingToColorSpace(Nn.copy(this),e),Math.round(bt(Nn.r*255,0,255))*65536+Math.round(bt(Nn.g*255,0,255))*256+Math.round(bt(Nn.b*255,0,255))}getHexString(e=jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Et.workingColorSpace){Et.workingToColorSpace(Nn.copy(this),n);const s=Nn.r,o=Nn.g,u=Nn.b,f=Math.max(s,o,u),d=Math.min(s,o,u);let p,m;const g=(d+f)/2;if(d===f)p=0,m=0;else{const _=f-d;switch(m=g<=.5?_/(f+d):_/(2-f-d),f){case s:p=(o-u)/_+(o<u?6:0);break;case o:p=(u-s)/_+2;break;case u:p=(s-o)/_+4;break}p/=6}return e.h=p,e.s=m,e.l=g,e}getRGB(e,n=Et.workingColorSpace){return Et.workingToColorSpace(Nn.copy(this),n),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=jn){Et.workingToColorSpace(Nn.copy(this),e);const n=Nn.r,s=Nn.g,o=Nn.b;return e!==jn?`color(${e} ${n.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(e,n,s){return this.getHSL(qr),this.setHSL(qr.h+e,qr.s+n,qr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,s){return this.r=e.r+(n.r-e.r)*s,this.g=e.g+(n.g-e.g)*s,this.b=e.b+(n.b-e.b)*s,this}lerpHSL(e,n){this.getHSL(qr),e.getHSL(Wl);const s=mf(qr.h,Wl.h,n),o=mf(qr.s,Wl.s,n),u=mf(qr.l,Wl.l,n);return this.setHSL(s,o,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,s=this.g,o=this.b,u=e.elements;return this.r=u[0]*n+u[3]*s+u[6]*o,this.g=u[1]*n+u[4]*s+u[7]*o,this.b=u[2]*n+u[5]*s+u[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new Ot;Ot.NAMES=s_;let bb=0;class Tu extends La{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bb++}),this.uuid=Io(),this.name="",this.type="Material",this.blending=Ea,this.side=Zr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rd,this.blendDst=sd,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oa,this.stencilZFail=oa,this.stencilZPass=oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const s=e[n];if(s===void 0){et(`Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){et(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(s):o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[n]=s}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Ea&&(s.blending=this.blending),this.side!==Zr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==rd&&(s.blendSrc=this.blendSrc),this.blendDst!==sd&&(s.blendDst=this.blendDst),this.blendEquation!==Es&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==wa&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bg&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==oa&&(s.stencilFail=this.stencilFail),this.stencilZFail!==oa&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==oa&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.allowOverride===!1&&(s.allowOverride=!1),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(u){const f=[];for(const d in u){const p=u[d];delete p.metadata,f.push(p)}return f}if(n){const u=o(e.textures),f=o(e.images);u.length>0&&(s.textures=u),f.length>0&&(s.images=f)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let s=null;if(n!==null){const o=n.length;s=new Array(o);for(let u=0;u!==o;++u)s[u]=n[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class a_ extends Tu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.combine=V0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const un=new Q,Xl=new kt;let yb=0;class er{constructor(e,n,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yb++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=s,this.usage=yg,this.updateRanges=[],this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,s){e*=this.itemSize,s*=n.itemSize;for(let o=0,u=this.itemSize;o<u;o++)this.array[e+o]=n.array[s+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,s=this.count;n<s;n++)Xl.fromBufferAttribute(this,n),Xl.applyMatrix3(e),this.setXY(n,Xl.x,Xl.y);else if(this.itemSize===3)for(let n=0,s=this.count;n<s;n++)un.fromBufferAttribute(this,n),un.applyMatrix3(e),this.setXYZ(n,un.x,un.y,un.z);return this}applyMatrix4(e){for(let n=0,s=this.count;n<s;n++)un.fromBufferAttribute(this,n),un.applyMatrix4(e),this.setXYZ(n,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let n=0,s=this.count;n<s;n++)un.fromBufferAttribute(this,n),un.applyNormalMatrix(e),this.setXYZ(n,un.x,un.y,un.z);return this}transformDirection(e){for(let n=0,s=this.count;n<s;n++)un.fromBufferAttribute(this,n),un.transformDirection(e),this.setXYZ(n,un.x,un.y,un.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let s=this.array[e*this.itemSize+n];return this.normalized&&(s=co(s,this.array)),s}setComponent(e,n,s){return this.normalized&&(s=qn(s,this.array)),this.array[e*this.itemSize+n]=s,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=co(n,this.array)),n}setX(e,n){return this.normalized&&(n=qn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=co(n,this.array)),n}setY(e,n){return this.normalized&&(n=qn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=co(n,this.array)),n}setZ(e,n){return this.normalized&&(n=qn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=co(n,this.array)),n}setW(e,n){return this.normalized&&(n=qn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,s){return e*=this.itemSize,this.normalized&&(n=qn(n,this.array),s=qn(s,this.array)),this.array[e+0]=n,this.array[e+1]=s,this}setXYZ(e,n,s,o){return e*=this.itemSize,this.normalized&&(n=qn(n,this.array),s=qn(s,this.array),o=qn(o,this.array)),this.array[e+0]=n,this.array[e+1]=s,this.array[e+2]=o,this}setXYZW(e,n,s,o,u){return e*=this.itemSize,this.normalized&&(n=qn(n,this.array),s=qn(s,this.array),o=qn(o,this.array),u=qn(u,this.array)),this.array[e+0]=n,this.array[e+1]=s,this.array[e+2]=o,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yg&&(e.usage=this.usage),e}}class o_ extends er{constructor(e,n,s){super(new Uint16Array(e),n,s)}}class l_ extends er{constructor(e,n,s){super(new Uint32Array(e),n,s)}}class Ni extends er{constructor(e,n,s){super(new Float32Array(e),n,s)}}let Mb=0;const vi=new rn,Nf=new ci,_a=new Q,li=new No,mo=new No,xn=new Q;class ir extends La{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mb++}),this.uuid=Io(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(n_(e)?l_:o_)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,s=0){this.groups.push({start:e,count:n,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new at().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,n,s){return vi.makeTranslation(e,n,s),this.applyMatrix4(vi),this}scale(e,n,s){return vi.makeScale(e,n,s),this.applyMatrix4(vi),this}lookAt(e){return Nf.lookAt(e),Nf.updateMatrix(),this.applyMatrix4(Nf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_a).negate(),this.translate(_a.x,_a.y,_a.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const s=[];for(let o=0,u=e.length;o<u;o++){const f=e[o];s.push(f.x,f.y,f.z||0)}this.setAttribute("position",new Ni(s,3))}else{const s=Math.min(e.length,n.count);for(let o=0;o<s;o++){const u=e[o];n.setXYZ(o,u.x,u.y,u.z||0)}e.length>n.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new No);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const u=n[s];li.setFromBufferAttribute(u),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&At('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _h);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){const s=this.boundingSphere.center;if(li.setFromBufferAttribute(e),n)for(let u=0,f=n.length;u<f;u++){const d=n[u];mo.setFromBufferAttribute(d),this.morphTargetsRelative?(xn.addVectors(li.min,mo.min),li.expandByPoint(xn),xn.addVectors(li.max,mo.max),li.expandByPoint(xn)):(li.expandByPoint(mo.min),li.expandByPoint(mo.max))}li.getCenter(s);let o=0;for(let u=0,f=e.count;u<f;u++)xn.fromBufferAttribute(e,u),o=Math.max(o,s.distanceToSquared(xn));if(n)for(let u=0,f=n.length;u<f;u++){const d=n[u],p=this.morphTargetsRelative;for(let m=0,g=d.count;m<g;m++)xn.fromBufferAttribute(d,m),p&&(_a.fromBufferAttribute(e,m),xn.add(_a)),o=Math.max(o,s.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&At('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){At("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=n.position,o=n.normal,u=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new er(new Float32Array(4*s.count),4));const f=this.getAttribute("tangent"),d=[],p=[];for(let Y=0;Y<s.count;Y++)d[Y]=new Q,p[Y]=new Q;const m=new Q,g=new Q,_=new Q,x=new kt,S=new kt,M=new kt,T=new Q,b=new Q;function v(Y,w,C){m.fromBufferAttribute(s,Y),g.fromBufferAttribute(s,w),_.fromBufferAttribute(s,C),x.fromBufferAttribute(u,Y),S.fromBufferAttribute(u,w),M.fromBufferAttribute(u,C),g.sub(m),_.sub(m),S.sub(x),M.sub(x);const O=1/(S.x*M.y-M.x*S.y);isFinite(O)&&(T.copy(g).multiplyScalar(M.y).addScaledVector(_,-S.y).multiplyScalar(O),b.copy(_).multiplyScalar(S.x).addScaledVector(g,-M.x).multiplyScalar(O),d[Y].add(T),d[w].add(T),d[C].add(T),p[Y].add(b),p[w].add(b),p[C].add(b))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let Y=0,w=R.length;Y<w;++Y){const C=R[Y],O=C.start,$=C.count;for(let X=O,ne=O+$;X<ne;X+=3)v(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const I=new Q,P=new Q,D=new Q,N=new Q;function F(Y){D.fromBufferAttribute(o,Y),N.copy(D);const w=d[Y];I.copy(w),I.sub(D.multiplyScalar(D.dot(w))).normalize(),P.crossVectors(N,w);const O=P.dot(p[Y])<0?-1:1;f.setXYZW(Y,I.x,I.y,I.z,O)}for(let Y=0,w=R.length;Y<w;++Y){const C=R[Y],O=C.start,$=C.count;for(let X=O,ne=O+$;X<ne;X+=3)F(e.getX(X+0)),F(e.getX(X+1)),F(e.getX(X+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new er(new Float32Array(n.count*3),3),this.setAttribute("normal",s);else for(let x=0,S=s.count;x<S;x++)s.setXYZ(x,0,0,0);const o=new Q,u=new Q,f=new Q,d=new Q,p=new Q,m=new Q,g=new Q,_=new Q;if(e)for(let x=0,S=e.count;x<S;x+=3){const M=e.getX(x+0),T=e.getX(x+1),b=e.getX(x+2);o.fromBufferAttribute(n,M),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,b),g.subVectors(f,u),_.subVectors(o,u),g.cross(_),d.fromBufferAttribute(s,M),p.fromBufferAttribute(s,T),m.fromBufferAttribute(s,b),d.add(g),p.add(g),m.add(g),s.setXYZ(M,d.x,d.y,d.z),s.setXYZ(T,p.x,p.y,p.z),s.setXYZ(b,m.x,m.y,m.z)}else for(let x=0,S=n.count;x<S;x+=3)o.fromBufferAttribute(n,x+0),u.fromBufferAttribute(n,x+1),f.fromBufferAttribute(n,x+2),g.subVectors(f,u),_.subVectors(o,u),g.cross(_),s.setXYZ(x+0,g.x,g.y,g.z),s.setXYZ(x+1,g.x,g.y,g.z),s.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,s=e.count;n<s;n++)xn.fromBufferAttribute(e,n),xn.normalize(),e.setXYZ(n,xn.x,xn.y,xn.z)}toNonIndexed(){function e(d,p){const m=d.array,g=d.itemSize,_=d.normalized,x=new m.constructor(p.length*g);let S=0,M=0;for(let T=0,b=p.length;T<b;T++){d.isInterleavedBufferAttribute?S=p[T]*d.data.stride+d.offset:S=p[T]*g;for(let v=0;v<g;v++)x[M++]=m[S++]}return new er(x,g,_)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new ir,s=this.index.array,o=this.attributes;for(const d in o){const p=o[d],m=e(p,s);n.setAttribute(d,m)}const u=this.morphAttributes;for(const d in u){const p=[],m=u[d];for(let g=0,_=m.length;g<_;g++){const x=m[g],S=e(x,s);p.push(S)}n.morphAttributes[d]=p}n.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let d=0,p=f.length;d<p;d++){const m=f[d];n.addGroup(m.start,m.count,m.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const s=this.attributes;for(const p in s){const m=s[p];e.data.attributes[p]=m.toJSON(e.data)}const o={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let _=0,x=m.length;_<x;_++){const S=m[_];g.push(S.toJSON(e.data))}g.length>0&&(o[p]=g,u=!0)}u&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(e.data.groups=JSON.parse(JSON.stringify(f)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const o=e.attributes;for(const m in o){const g=o[m];this.setAttribute(m,g.clone(n))}const u=e.morphAttributes;for(const m in u){const g=[],_=u[m];for(let x=0,S=_.length;x<S;x++)g.push(_[x].clone(n));this.morphAttributes[m]=g}this.morphTargetsRelative=e.morphTargetsRelative;const f=e.groups;for(let m=0,g=f.length;m<g;m++){const _=f[m];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Og=new rn,xs=new r_,ql=new _h,zg=new Q,Yl=new Q,jl=new Q,$l=new Q,Uf=new Q,Kl=new Q,Bg=new Q,Zl=new Q;class nr extends ci{constructor(e=new ir,n=new a_){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){const o=n[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,f=o.length;u<f;u++){const d=o[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(e,n){const s=this.geometry,o=s.attributes.position,u=s.morphAttributes.position,f=s.morphTargetsRelative;n.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(u&&d){Kl.set(0,0,0);for(let p=0,m=u.length;p<m;p++){const g=d[p],_=u[p];g!==0&&(Uf.fromBufferAttribute(_,e),f?Kl.addScaledVector(Uf,g):Kl.addScaledVector(Uf.sub(n),g))}n.add(Kl)}return n}raycast(e,n){const s=this.geometry,o=this.material,u=this.matrixWorld;o!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),ql.copy(s.boundingSphere),ql.applyMatrix4(u),xs.copy(e.ray).recast(e.near),!(ql.containsPoint(xs.origin)===!1&&(xs.intersectSphere(ql,zg)===null||xs.origin.distanceToSquared(zg)>(e.far-e.near)**2))&&(Og.copy(u).invert(),xs.copy(e.ray).applyMatrix4(Og),!(s.boundingBox!==null&&xs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,n,xs)))}_computeIntersections(e,n,s){let o;const u=this.geometry,f=this.material,d=u.index,p=u.attributes.position,m=u.attributes.uv,g=u.attributes.uv1,_=u.attributes.normal,x=u.groups,S=u.drawRange;if(d!==null)if(Array.isArray(f))for(let M=0,T=x.length;M<T;M++){const b=x[M],v=f[b.materialIndex],R=Math.max(b.start,S.start),I=Math.min(d.count,Math.min(b.start+b.count,S.start+S.count));for(let P=R,D=I;P<D;P+=3){const N=d.getX(P),F=d.getX(P+1),Y=d.getX(P+2);o=Ql(this,v,e,s,m,g,_,N,F,Y),o&&(o.faceIndex=Math.floor(P/3),o.face.materialIndex=b.materialIndex,n.push(o))}}else{const M=Math.max(0,S.start),T=Math.min(d.count,S.start+S.count);for(let b=M,v=T;b<v;b+=3){const R=d.getX(b),I=d.getX(b+1),P=d.getX(b+2);o=Ql(this,f,e,s,m,g,_,R,I,P),o&&(o.faceIndex=Math.floor(b/3),n.push(o))}}else if(p!==void 0)if(Array.isArray(f))for(let M=0,T=x.length;M<T;M++){const b=x[M],v=f[b.materialIndex],R=Math.max(b.start,S.start),I=Math.min(p.count,Math.min(b.start+b.count,S.start+S.count));for(let P=R,D=I;P<D;P+=3){const N=P,F=P+1,Y=P+2;o=Ql(this,v,e,s,m,g,_,N,F,Y),o&&(o.faceIndex=Math.floor(P/3),o.face.materialIndex=b.materialIndex,n.push(o))}}else{const M=Math.max(0,S.start),T=Math.min(p.count,S.start+S.count);for(let b=M,v=T;b<v;b+=3){const R=b,I=b+1,P=b+2;o=Ql(this,f,e,s,m,g,_,R,I,P),o&&(o.faceIndex=Math.floor(b/3),n.push(o))}}}}function Eb(r,e,n,s,o,u,f,d){let p;if(e.side===$n?p=s.intersectTriangle(f,u,o,!0,d):p=s.intersectTriangle(o,u,f,e.side===Zr,d),p===null)return null;Zl.copy(d),Zl.applyMatrix4(r.matrixWorld);const m=n.ray.origin.distanceTo(Zl);return m<n.near||m>n.far?null:{distance:m,point:Zl.clone(),object:r}}function Ql(r,e,n,s,o,u,f,d,p,m){r.getVertexPosition(d,Yl),r.getVertexPosition(p,jl),r.getVertexPosition(m,$l);const g=Eb(r,e,n,s,Yl,jl,$l,Bg);if(g){const _=new Q;Ii.getBarycoord(Bg,Yl,jl,$l,_),o&&(g.uv=Ii.getInterpolatedAttribute(o,d,p,m,_,new kt)),u&&(g.uv1=Ii.getInterpolatedAttribute(u,d,p,m,_,new kt)),f&&(g.normal=Ii.getInterpolatedAttribute(f,d,p,m,_,new Q),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const x={a:d,b:p,c:m,normal:new Q,materialIndex:0};Ii.getNormal(Yl,jl,$l,x.normal),g.face=x,g.barycoord=_}return g}class Uo extends ir{constructor(e=1,n=1,s=1,o=1,u=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:s,widthSegments:o,heightSegments:u,depthSegments:f};const d=this;o=Math.floor(o),u=Math.floor(u),f=Math.floor(f);const p=[],m=[],g=[],_=[];let x=0,S=0;M("z","y","x",-1,-1,s,n,e,f,u,0),M("z","y","x",1,-1,s,n,-e,f,u,1),M("x","z","y",1,1,e,s,n,o,f,2),M("x","z","y",1,-1,e,s,-n,o,f,3),M("x","y","z",1,-1,e,n,s,o,u,4),M("x","y","z",-1,-1,e,n,-s,o,u,5),this.setIndex(p),this.setAttribute("position",new Ni(m,3)),this.setAttribute("normal",new Ni(g,3)),this.setAttribute("uv",new Ni(_,2));function M(T,b,v,R,I,P,D,N,F,Y,w){const C=P/F,O=D/Y,$=P/2,X=D/2,ne=N/2,re=F+1,B=Y+1;let G=0,te=0;const fe=new Q;for(let de=0;de<B;de++){const Te=de*O-X;for(let je=0;je<re;je++){const He=je*C-$;fe[T]=He*R,fe[b]=Te*I,fe[v]=ne,m.push(fe.x,fe.y,fe.z),fe[T]=0,fe[b]=0,fe[v]=N>0?1:-1,g.push(fe.x,fe.y,fe.z),_.push(je/F),_.push(1-de/Y),G+=1}}for(let de=0;de<Y;de++)for(let Te=0;Te<F;Te++){const je=x+Te+re*de,He=x+Te+re*(de+1),st=x+(Te+1)+re*(de+1),Tt=x+(Te+1)+re*de;p.push(je,He,Tt),p.push(He,st,Tt),te+=6}d.addGroup(S,te,w),S+=te,x+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ra(r){const e={};for(const n in r){e[n]={};for(const s in r[n]){const o=r[n][s];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][s]=null):e[n][s]=o.clone():Array.isArray(o)?e[n][s]=o.slice():e[n][s]=o}}return e}function Bn(r){const e={};for(let n=0;n<r.length;n++){const s=Ra(r[n]);for(const o in s)e[o]=s[o]}return e}function Tb(r){const e=[];for(let n=0;n<r.length;n++)e.push(r[n].clone());return e}function u_(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}const wb={clone:Ra,merge:Bn};var Ab=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bi extends Tu{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ab,this.fragmentShader=Cb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ra(e.uniforms),this.uniformsGroups=Tb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const f=this.uniforms[o].value;f&&f.isTexture?n.uniforms[o]={type:"t",value:f.toJSON(e).uuid}:f&&f.isColor?n.uniforms[o]={type:"c",value:f.getHex()}:f&&f.isVector2?n.uniforms[o]={type:"v2",value:f.toArray()}:f&&f.isVector3?n.uniforms[o]={type:"v3",value:f.toArray()}:f&&f.isVector4?n.uniforms[o]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?n.uniforms[o]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?n.uniforms[o]={type:"m4",value:f.toArray()}:n.uniforms[o]={value:f}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const s={};for(const o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(n.extensions=s),n}}class c_ extends ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yr=new Q,kg=new kt,Vg=new kt;class xi extends c_{constructor(e=50,n=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=$d*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(pf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $d*2*Math.atan(Math.tan(pf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,s){Yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yr.x,Yr.y).multiplyScalar(-e/Yr.z),Yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Yr.x,Yr.y).multiplyScalar(-e/Yr.z)}getViewSize(e,n){return this.getViewBounds(e,kg,Vg),n.subVectors(Vg,kg)}setViewOffset(e,n,s,o,u,f){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=o,this.view.width=u,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(pf*.5*this.fov)/this.zoom,s=2*n,o=this.aspect*s,u=-.5*o;const f=this.view;if(this.view!==null&&this.view.enabled){const p=f.fullWidth,m=f.fullHeight;u+=f.offsetX*o/p,n-=f.offsetY*s/m,o*=f.width/p,s*=f.height/m}const d=this.filmOffset;d!==0&&(u+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+o,n,n-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const va=-90,xa=1;class Rb extends ci{constructor(e,n,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new xi(va,xa,e,n);o.layers=this.layers,this.add(o);const u=new xi(va,xa,e,n);u.layers=this.layers,this.add(u);const f=new xi(va,xa,e,n);f.layers=this.layers,this.add(f);const d=new xi(va,xa,e,n);d.layers=this.layers,this.add(d);const p=new xi(va,xa,e,n);p.layers=this.layers,this.add(p);const m=new xi(va,xa,e,n);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[s,o,u,f,d,p]=n;for(const m of n)this.remove(m);if(e===Qi)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===hu)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of n)this.add(m),m.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,f,d,p,m,g]=this.children,_=e.getRenderTarget(),x=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,o),e.render(n,u),e.setRenderTarget(s,1,o),e.render(n,f),e.setRenderTarget(s,2,o),e.render(n,d),e.setRenderTarget(s,3,o),e.render(n,p),e.setRenderTarget(s,4,o),e.render(n,m),s.texture.generateMipmaps=T,e.setRenderTarget(s,5,o),e.render(n,g),e.setRenderTarget(_,x,S),e.xr.enabled=M,s.texture.needsPMREMUpdate=!0}}class f_ extends Fn{constructor(e=[],n=Rs,s,o,u,f,d,p,m,g){super(e,n,s,o,u,f,d,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class d_ extends Ji{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},o=[s,s,s,s,s,s];this.texture=new f_(o),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Uo(5,5,5),u=new bi({name:"CubemapFromEquirect",uniforms:Ra(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:$n,blending:br});u.uniforms.tEquirect.value=n;const f=new nr(o,u),d=n.minFilter;return n.minFilter===ws&&(n.minFilter=Un),new Rb(1,10,this).update(e,f),n.minFilter=d,f.geometry.dispose(),f.material.dispose(),this}clear(e,n=!0,s=!0,o=!0){const u=e.getRenderTarget();for(let f=0;f<6;f++)e.setRenderTarget(this,f),e.clear(n,s,o);e.setRenderTarget(u)}}class Jl extends ci{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Pb={type:"move"};class Ff{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const s of e.hand.values())this._getHandJoint(n,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,s){let o=null,u=null,f=null;const d=this._targetRay,p=this._grip,m=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(m&&e.hand){f=!0;for(const T of e.hand.values()){const b=n.getJointPose(T,s),v=this._getHandJoint(m,T);b!==null&&(v.matrix.fromArray(b.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=b.radius),v.visible=b!==null}const g=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],x=g.position.distanceTo(_.position),S=.02,M=.005;m.inputState.pinching&&x>S+M?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&x<=S-M&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(u=n.getPose(e.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(o=n.getPose(e.targetRaySpace,s),o===null&&u!==null&&(o=u),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Pb)))}return d!==null&&(d.visible=o!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=f!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const s=new Jl;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[n.jointName]=s,e.add(s)}return e.joints[n.jointName]}}let Lb=class extends ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tr,this.environmentIntensity=1,this.environmentRotation=new Tr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};class Ib extends Fn{constructor(e=null,n=1,s=1,o,u,f,d,p,m=Rn,g=Rn,_,x){super(null,f,d,p,m,g,o,u,_,x),this.isDataTexture=!0,this.image={data:e,width:n,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Of=new Q,Db=new Q,Nb=new at;class Ms{constructor(e=new Q(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,s,o){return this.normal.set(e,n,s),this.constant=o,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,s){const o=Of.subVectors(s,n).cross(Db.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const s=e.delta(Of),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/o;return u<0||u>1?null:n.copy(e.start).addScaledVector(s,u)}intersectsLine(e){const n=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return n<0&&s>0||s<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const s=n||Nb.getNormalMatrix(e),o=this.coplanarPoint(Of).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ss=new _h,Ub=new kt(.5,.5),eu=new Q;class h_{constructor(e=new Ms,n=new Ms,s=new Ms,o=new Ms,u=new Ms,f=new Ms){this.planes=[e,n,s,o,u,f]}set(e,n,s,o,u,f){const d=this.planes;return d[0].copy(e),d[1].copy(n),d[2].copy(s),d[3].copy(o),d[4].copy(u),d[5].copy(f),this}copy(e){const n=this.planes;for(let s=0;s<6;s++)n[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,n=Qi,s=!1){const o=this.planes,u=e.elements,f=u[0],d=u[1],p=u[2],m=u[3],g=u[4],_=u[5],x=u[6],S=u[7],M=u[8],T=u[9],b=u[10],v=u[11],R=u[12],I=u[13],P=u[14],D=u[15];if(o[0].setComponents(m-f,S-g,v-M,D-R).normalize(),o[1].setComponents(m+f,S+g,v+M,D+R).normalize(),o[2].setComponents(m+d,S+_,v+T,D+I).normalize(),o[3].setComponents(m-d,S-_,v-T,D-I).normalize(),s)o[4].setComponents(p,x,b,P).normalize(),o[5].setComponents(m-p,S-x,v-b,D-P).normalize();else if(o[4].setComponents(m-p,S-x,v-b,D-P).normalize(),n===Qi)o[5].setComponents(m+p,S+x,v+b,D+P).normalize();else if(n===hu)o[5].setComponents(p,x,b,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ss.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){Ss.center.set(0,0,0);const n=Ub.distanceTo(e.center);return Ss.radius=.7071067811865476+n,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){const n=this.planes,s=e.center,o=-e.radius;for(let u=0;u<6;u++)if(n[u].distanceToPoint(s)<o)return!1;return!0}intersectsBox(e){const n=this.planes;for(let s=0;s<6;s++){const o=n[s];if(eu.x=o.normal.x>0?e.max.x:e.min.x,eu.y=o.normal.y>0?e.max.y:e.min.y,eu.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(eu)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let s=0;s<6;s++)if(n[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Fb extends Fn{constructor(e,n,s,o,u,f,d,p,m){super(e,n,s,o,u,f,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Co extends Fn{constructor(e,n,s=tr,o,u,f,d=Rn,p=Rn,m,g=Er,_=1){if(g!==Er&&g!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:n,depth:_};super(x,o,u,f,d,p,g,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class Ob extends Co{constructor(e,n=tr,s=Rs,o,u,f=Rn,d=Rn,p,m=Er){const g={width:e,height:e,depth:1},_=[g,g,g,g,g,g];super(e,e,n,s,o,u,f,d,p,m),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class p_ extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Fo extends ir{constructor(e=1,n=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:s,heightSegments:o};const u=e/2,f=n/2,d=Math.floor(s),p=Math.floor(o),m=d+1,g=p+1,_=e/d,x=n/p,S=[],M=[],T=[],b=[];for(let v=0;v<g;v++){const R=v*x-f;for(let I=0;I<m;I++){const P=I*_-u;M.push(P,-R,0),T.push(0,0,1),b.push(I/d),b.push(1-v/p)}}for(let v=0;v<p;v++)for(let R=0;R<d;R++){const I=R+m*v,P=R+m*(v+1),D=R+1+m*(v+1),N=R+1+m*v;S.push(I,P,N),S.push(P,D,N)}this.setIndex(S),this.setAttribute("position",new Ni(M,3)),this.setAttribute("normal",new Ni(T,3)),this.setAttribute("uv",new Ni(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fo(e.width,e.height,e.widthSegments,e.heightSegments)}}class zb extends bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Bb extends Tu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=KS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kb extends Tu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class vh extends c_{constructor(e=-1,n=1,s=1,o=-1,u=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=s,this.bottom=o,this.near=u,this.far=f,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,s,o,u,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=o,this.view.width=u,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let u=s-e,f=s+e,d=o+n,p=o-n;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,f=u+m*this.view.width,d-=g*this.view.offsetY,p=d-g*this.view.height}this.projectionMatrix.makeOrthographic(u,f,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class Vb extends xi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Hb{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}const Hg=new rn;class Gb{constructor(e,n,s=0,o=1/0){this.ray=new r_(e,n),this.near=s,this.far=o,this.camera=null,this.layers=new Ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):At("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Hg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hg),this}intersectObject(e,n=!0,s=[]){return Kd(e,this,s,n),s.sort(Gg),s}intersectObjects(e,n=!0,s=[]){for(let o=0,u=e.length;o<u;o++)Kd(e[o],this,s,n);return s.sort(Gg),s}}function Gg(r,e){return r.distance-e.distance}function Kd(r,e,n,s){let o=!0;if(r.layers.test(e.layers)&&r.raycast(e,n)===!1&&(o=!1),o===!0&&s===!0){const u=r.children;for(let f=0,d=u.length;f<d;f++)Kd(u[f],e,n,!0)}}function Wg(r,e,n,s){const o=Wb(s);switch(n){case J0:return r*e;case t_:return r*e/o.components*o.byteLength;case fh:return r*e/o.components*o.byteLength;case Ca:return r*e*2/o.components*o.byteLength;case dh:return r*e*2/o.components*o.byteLength;case e_:return r*e*3/o.components*o.byteLength;case Si:return r*e*4/o.components*o.byteLength;case hh:return r*e*4/o.components*o.byteLength;case su:case au:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ou:case lu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case vd:case Sd:return Math.max(r,16)*Math.max(e,8)/4;case _d:case xd:return Math.max(r,8)*Math.max(e,8)/2;case bd:case yd:case Ed:case Td:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Md:case wd:case Ad:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Cd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Rd:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Pd:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Ld:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Id:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Dd:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Nd:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Ud:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Fd:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Od:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case zd:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Bd:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case kd:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Vd:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Hd:case Gd:case Wd:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Xd:case qd:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Yd:case jd:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Wb(r){switch(r){case ui:case $0:return{byteLength:1,components:1};case Eo:case K0:case Mr:return{byteLength:2,components:1};case uh:case ch:return{byteLength:2,components:4};case tr:case lh:case Zi:return{byteLength:4,components:1};case Z0:case Q0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ah}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ah);function m_(){let r=null,e=!1,n=null,s=null;function o(u,f){n(u,f),s=r.requestAnimationFrame(o)}return{start:function(){e!==!0&&n!==null&&(s=r.requestAnimationFrame(o),e=!0)},stop:function(){r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){n=u},setContext:function(u){r=u}}}function Xb(r){const e=new WeakMap;function n(d,p){const m=d.array,g=d.usage,_=m.byteLength,x=r.createBuffer();r.bindBuffer(p,x),r.bufferData(p,m,g),d.onUploadCallback();let S;if(m instanceof Float32Array)S=r.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)S=r.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?S=r.HALF_FLOAT:S=r.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=r.SHORT;else if(m instanceof Uint32Array)S=r.UNSIGNED_INT;else if(m instanceof Int32Array)S=r.INT;else if(m instanceof Int8Array)S=r.BYTE;else if(m instanceof Uint8Array)S=r.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:_}}function s(d,p,m){const g=p.array,_=p.updateRanges;if(r.bindBuffer(m,d),_.length===0)r.bufferSubData(m,0,g);else{_.sort((S,M)=>S.start-M.start);let x=0;for(let S=1;S<_.length;S++){const M=_[x],T=_[S];T.start<=M.start+M.count+1?M.count=Math.max(M.count,T.start+T.count-M.start):(++x,_[x]=T)}_.length=x+1;for(let S=0,M=_.length;S<M;S++){const T=_[S];r.bufferSubData(m,T.start*g.BYTES_PER_ELEMENT,g,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(r.deleteBuffer(p.buffer),e.delete(d))}function f(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=e.get(d);(!g||g.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,n(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:o,remove:u,update:f}}var qb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yb=`#ifdef USE_ALPHAHASH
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
#endif`,jb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$b=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qb=`#ifdef USE_AOMAP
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
#endif`,Jb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ey=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ty=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ny=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ry=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sy=`#ifdef USE_IRIDESCENCE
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
#endif`,ay=`#ifdef USE_BUMPMAP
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
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,py=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,my=`#define PI 3.141592653589793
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
} // validated`,gy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_y=`vec3 transformedNormal = objectNormal;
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
#endif`,vy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,by=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yy="gl_FragColor = linearToOutputTexel( gl_FragColor );",My=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ey=`#ifdef USE_ENVMAP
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
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ty=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,wy=`#ifdef USE_ENVMAP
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
#endif`,Ay=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cy=`#ifdef USE_ENVMAP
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
#endif`,Ry=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Py=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ly=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Iy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dy=`#ifdef USE_GRADIENTMAP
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
}`,Ny=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Oy=`uniform bool receiveShadow;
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
#endif`,zy=`#ifdef USE_ENVMAP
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
#endif`,By=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gy=`PhysicalMaterial material;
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
#endif`,Wy=`uniform sampler2D dfgLUT;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
}`,Xy=`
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
#endif`,qy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Yy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$y=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ky=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tM=`#if defined( USE_POINTS_UV )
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
#endif`,nM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,aM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oM=`#ifdef USE_MORPHTARGETS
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
#endif`,lM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pM=`#ifdef USE_NORMALMAP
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
#endif`,mM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_M=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,SM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,bM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,MM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,EM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,TM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,AM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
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
			shadowCoord.z += shadowBias;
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
			shadowCoord.z += shadowBias;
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
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,CM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,PM=`float getShadowMask() {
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
}`,LM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,IM=`#ifdef USE_SKINNING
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
#endif`,DM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NM=`#ifdef USE_SKINNING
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
#endif`,UM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,FM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,OM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,BM=`#ifdef USE_TRANSMISSION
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
#endif`,kM=`#ifdef USE_TRANSMISSION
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
#endif`,VM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const XM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qM=`uniform sampler2D t2D;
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
}`,YM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZM=`#include <common>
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
}`,QM=`#if DEPTH_PACKING == 3200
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
}`,JM=`#define DISTANCE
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
}`,eE=`#define DISTANCE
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
}`,tE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iE=`uniform float scale;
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
}`,rE=`uniform vec3 diffuse;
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
}`,sE=`#include <common>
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
}`,aE=`uniform vec3 diffuse;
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
}`,oE=`#define LAMBERT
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
}`,lE=`#define LAMBERT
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,uE=`#define MATCAP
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
}`,cE=`#define MATCAP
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
}`,fE=`#define NORMAL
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
}`,dE=`#define NORMAL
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
}`,hE=`#define PHONG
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
}`,pE=`#define PHONG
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,mE=`#define STANDARD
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
}`,gE=`#define STANDARD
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
}`,_E=`#define TOON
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
}`,vE=`#define TOON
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
}`,xE=`uniform float size;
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
}`,SE=`uniform vec3 diffuse;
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
}`,bE=`#include <common>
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
}`,yE=`uniform vec3 color;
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
}`,ME=`uniform float rotation;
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
}`,EE=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:qb,alphahash_pars_fragment:Yb,alphamap_fragment:jb,alphamap_pars_fragment:$b,alphatest_fragment:Kb,alphatest_pars_fragment:Zb,aomap_fragment:Qb,aomap_pars_fragment:Jb,batching_pars_vertex:ey,batching_vertex:ty,begin_vertex:ny,beginnormal_vertex:iy,bsdfs:ry,iridescence_fragment:sy,bumpmap_pars_fragment:ay,clipping_planes_fragment:oy,clipping_planes_pars_fragment:ly,clipping_planes_pars_vertex:uy,clipping_planes_vertex:cy,color_fragment:fy,color_pars_fragment:dy,color_pars_vertex:hy,color_vertex:py,common:my,cube_uv_reflection_fragment:gy,defaultnormal_vertex:_y,displacementmap_pars_vertex:vy,displacementmap_vertex:xy,emissivemap_fragment:Sy,emissivemap_pars_fragment:by,colorspace_fragment:yy,colorspace_pars_fragment:My,envmap_fragment:Ey,envmap_common_pars_fragment:Ty,envmap_pars_fragment:wy,envmap_pars_vertex:Ay,envmap_physical_pars_fragment:zy,envmap_vertex:Cy,fog_vertex:Ry,fog_pars_vertex:Py,fog_fragment:Ly,fog_pars_fragment:Iy,gradientmap_pars_fragment:Dy,lightmap_pars_fragment:Ny,lights_lambert_fragment:Uy,lights_lambert_pars_fragment:Fy,lights_pars_begin:Oy,lights_toon_fragment:By,lights_toon_pars_fragment:ky,lights_phong_fragment:Vy,lights_phong_pars_fragment:Hy,lights_physical_fragment:Gy,lights_physical_pars_fragment:Wy,lights_fragment_begin:Xy,lights_fragment_maps:qy,lights_fragment_end:Yy,logdepthbuf_fragment:jy,logdepthbuf_pars_fragment:$y,logdepthbuf_pars_vertex:Ky,logdepthbuf_vertex:Zy,map_fragment:Qy,map_pars_fragment:Jy,map_particle_fragment:eM,map_particle_pars_fragment:tM,metalnessmap_fragment:nM,metalnessmap_pars_fragment:iM,morphinstance_vertex:rM,morphcolor_vertex:sM,morphnormal_vertex:aM,morphtarget_pars_vertex:oM,morphtarget_vertex:lM,normal_fragment_begin:uM,normal_fragment_maps:cM,normal_pars_fragment:fM,normal_pars_vertex:dM,normal_vertex:hM,normalmap_pars_fragment:pM,clearcoat_normal_fragment_begin:mM,clearcoat_normal_fragment_maps:gM,clearcoat_pars_fragment:_M,iridescence_pars_fragment:vM,opaque_fragment:xM,packing:SM,premultiplied_alpha_fragment:bM,project_vertex:yM,dithering_fragment:MM,dithering_pars_fragment:EM,roughnessmap_fragment:TM,roughnessmap_pars_fragment:wM,shadowmap_pars_fragment:AM,shadowmap_pars_vertex:CM,shadowmap_vertex:RM,shadowmask_pars_fragment:PM,skinbase_vertex:LM,skinning_pars_vertex:IM,skinning_vertex:DM,skinnormal_vertex:NM,specularmap_fragment:UM,specularmap_pars_fragment:FM,tonemapping_fragment:OM,tonemapping_pars_fragment:zM,transmission_fragment:BM,transmission_pars_fragment:kM,uv_pars_fragment:VM,uv_pars_vertex:HM,uv_vertex:GM,worldpos_vertex:WM,background_vert:XM,background_frag:qM,backgroundCube_vert:YM,backgroundCube_frag:jM,cube_vert:$M,cube_frag:KM,depth_vert:ZM,depth_frag:QM,distance_vert:JM,distance_frag:eE,equirect_vert:tE,equirect_frag:nE,linedashed_vert:iE,linedashed_frag:rE,meshbasic_vert:sE,meshbasic_frag:aE,meshlambert_vert:oE,meshlambert_frag:lE,meshmatcap_vert:uE,meshmatcap_frag:cE,meshnormal_vert:fE,meshnormal_frag:dE,meshphong_vert:hE,meshphong_frag:pE,meshphysical_vert:mE,meshphysical_frag:gE,meshtoon_vert:_E,meshtoon_frag:vE,points_vert:xE,points_frag:SE,shadow_vert:bE,shadow_frag:yE,sprite_vert:ME,sprite_frag:EE},Ae={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Ki={basic:{uniforms:Bn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Bn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ot(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Bn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Bn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Bn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ot(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Bn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Bn([Ae.points,Ae.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Bn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Bn([Ae.common,Ae.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Bn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Bn([Ae.sprite,Ae.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Bn([Ae.common,Ae.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Bn([Ae.lights,Ae.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Ki.physical={uniforms:Bn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const tu={r:0,b:0,g:0},bs=new Tr,TE=new rn;function wE(r,e,n,s,o,u,f){const d=new Ot(0);let p=u===!0?0:1,m,g,_=null,x=0,S=null;function M(I){let P=I.isScene===!0?I.background:null;return P&&P.isTexture&&(P=(I.backgroundBlurriness>0?n:e).get(P)),P}function T(I){let P=!1;const D=M(I);D===null?v(d,p):D&&D.isColor&&(v(D,1),P=!0);const N=r.xr.getEnvironmentBlendMode();N==="additive"?s.buffers.color.setClear(0,0,0,1,f):N==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,f),(r.autoClear||P)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function b(I,P){const D=M(P);D&&(D.isCubeTexture||D.mapping===Eu)?(g===void 0&&(g=new nr(new Uo(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Ra(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(N,F,Y){this.matrixWorld.copyPosition(Y.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(g)),bs.copy(P.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),g.material.uniforms.envMap.value=D,g.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(TE.makeRotationFromEuler(bs)),g.material.toneMapped=Et.getTransfer(D.colorSpace)!==Bt,(_!==D||x!==D.version||S!==r.toneMapping)&&(g.material.needsUpdate=!0,_=D,x=D.version,S=r.toneMapping),g.layers.enableAll(),I.unshift(g,g.geometry,g.material,0,0,null)):D&&D.isTexture&&(m===void 0&&(m=new nr(new Fo(2,2),new bi({name:"BackgroundMaterial",uniforms:Ra(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Zr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(m)),m.material.uniforms.t2D.value=D,m.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,m.material.toneMapped=Et.getTransfer(D.colorSpace)!==Bt,D.matrixAutoUpdate===!0&&D.updateMatrix(),m.material.uniforms.uvTransform.value.copy(D.matrix),(_!==D||x!==D.version||S!==r.toneMapping)&&(m.material.needsUpdate=!0,_=D,x=D.version,S=r.toneMapping),m.layers.enableAll(),I.unshift(m,m.geometry,m.material,0,0,null))}function v(I,P){I.getRGB(tu,u_(r)),s.buffers.color.setClear(tu.r,tu.g,tu.b,P,f)}function R(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(I,P=1){d.set(I),p=P,v(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(I){p=I,v(d,p)},render:T,addToRenderList:b,dispose:R}}function AE(r,e){const n=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},o=x(null);let u=o,f=!1;function d(C,O,$,X,ne){let re=!1;const B=_(X,$,O);u!==B&&(u=B,m(u.object)),re=S(C,X,$,ne),re&&M(C,X,$,ne),ne!==null&&e.update(ne,r.ELEMENT_ARRAY_BUFFER),(re||f)&&(f=!1,P(C,O,$,X),ne!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function p(){return r.createVertexArray()}function m(C){return r.bindVertexArray(C)}function g(C){return r.deleteVertexArray(C)}function _(C,O,$){const X=$.wireframe===!0;let ne=s[C.id];ne===void 0&&(ne={},s[C.id]=ne);let re=ne[O.id];re===void 0&&(re={},ne[O.id]=re);let B=re[X];return B===void 0&&(B=x(p()),re[X]=B),B}function x(C){const O=[],$=[],X=[];for(let ne=0;ne<n;ne++)O[ne]=0,$[ne]=0,X[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:$,attributeDivisors:X,object:C,attributes:{},index:null}}function S(C,O,$,X){const ne=u.attributes,re=O.attributes;let B=0;const G=$.getAttributes();for(const te in G)if(G[te].location>=0){const de=ne[te];let Te=re[te];if(Te===void 0&&(te==="instanceMatrix"&&C.instanceMatrix&&(Te=C.instanceMatrix),te==="instanceColor"&&C.instanceColor&&(Te=C.instanceColor)),de===void 0||de.attribute!==Te||Te&&de.data!==Te.data)return!0;B++}return u.attributesNum!==B||u.index!==X}function M(C,O,$,X){const ne={},re=O.attributes;let B=0;const G=$.getAttributes();for(const te in G)if(G[te].location>=0){let de=re[te];de===void 0&&(te==="instanceMatrix"&&C.instanceMatrix&&(de=C.instanceMatrix),te==="instanceColor"&&C.instanceColor&&(de=C.instanceColor));const Te={};Te.attribute=de,de&&de.data&&(Te.data=de.data),ne[te]=Te,B++}u.attributes=ne,u.attributesNum=B,u.index=X}function T(){const C=u.newAttributes;for(let O=0,$=C.length;O<$;O++)C[O]=0}function b(C){v(C,0)}function v(C,O){const $=u.newAttributes,X=u.enabledAttributes,ne=u.attributeDivisors;$[C]=1,X[C]===0&&(r.enableVertexAttribArray(C),X[C]=1),ne[C]!==O&&(r.vertexAttribDivisor(C,O),ne[C]=O)}function R(){const C=u.newAttributes,O=u.enabledAttributes;for(let $=0,X=O.length;$<X;$++)O[$]!==C[$]&&(r.disableVertexAttribArray($),O[$]=0)}function I(C,O,$,X,ne,re,B){B===!0?r.vertexAttribIPointer(C,O,$,ne,re):r.vertexAttribPointer(C,O,$,X,ne,re)}function P(C,O,$,X){T();const ne=X.attributes,re=$.getAttributes(),B=O.defaultAttributeValues;for(const G in re){const te=re[G];if(te.location>=0){let fe=ne[G];if(fe===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(fe=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(fe=C.instanceColor)),fe!==void 0){const de=fe.normalized,Te=fe.itemSize,je=e.get(fe);if(je===void 0)continue;const He=je.buffer,st=je.type,Tt=je.bytesPerElement,oe=st===r.INT||st===r.UNSIGNED_INT||fe.gpuType===lh;if(fe.isInterleavedBufferAttribute){const ce=fe.data,Ne=ce.stride,$e=fe.offset;if(ce.isInstancedInterleavedBuffer){for(let Ie=0;Ie<te.locationSize;Ie++)v(te.location+Ie,ce.meshPerAttribute);C.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ie=0;Ie<te.locationSize;Ie++)b(te.location+Ie);r.bindBuffer(r.ARRAY_BUFFER,He);for(let Ie=0;Ie<te.locationSize;Ie++)I(te.location+Ie,Te/te.locationSize,st,de,Ne*Tt,($e+Te/te.locationSize*Ie)*Tt,oe)}else{if(fe.isInstancedBufferAttribute){for(let ce=0;ce<te.locationSize;ce++)v(te.location+ce,fe.meshPerAttribute);C.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ce=0;ce<te.locationSize;ce++)b(te.location+ce);r.bindBuffer(r.ARRAY_BUFFER,He);for(let ce=0;ce<te.locationSize;ce++)I(te.location+ce,Te/te.locationSize,st,de,Te*Tt,Te/te.locationSize*ce*Tt,oe)}}else if(B!==void 0){const de=B[G];if(de!==void 0)switch(de.length){case 2:r.vertexAttrib2fv(te.location,de);break;case 3:r.vertexAttrib3fv(te.location,de);break;case 4:r.vertexAttrib4fv(te.location,de);break;default:r.vertexAttrib1fv(te.location,de)}}}}R()}function D(){Y();for(const C in s){const O=s[C];for(const $ in O){const X=O[$];for(const ne in X)g(X[ne].object),delete X[ne];delete O[$]}delete s[C]}}function N(C){if(s[C.id]===void 0)return;const O=s[C.id];for(const $ in O){const X=O[$];for(const ne in X)g(X[ne].object),delete X[ne];delete O[$]}delete s[C.id]}function F(C){for(const O in s){const $=s[O];if($[C.id]===void 0)continue;const X=$[C.id];for(const ne in X)g(X[ne].object),delete X[ne];delete $[C.id]}}function Y(){w(),f=!0,u!==o&&(u=o,m(u.object))}function w(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:Y,resetDefaultState:w,dispose:D,releaseStatesOfGeometry:N,releaseStatesOfProgram:F,initAttributes:T,enableAttribute:b,disableUnusedAttributes:R}}function CE(r,e,n){let s;function o(m){s=m}function u(m,g){r.drawArrays(s,m,g),n.update(g,s,1)}function f(m,g,_){_!==0&&(r.drawArraysInstanced(s,m,g,_),n.update(g,s,_))}function d(m,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,g,0,_);let S=0;for(let M=0;M<_;M++)S+=g[M];n.update(S,s,1)}function p(m,g,_,x){if(_===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let M=0;M<m.length;M++)f(m[M],g[M],x[M]);else{S.multiDrawArraysInstancedWEBGL(s,m,0,g,0,x,0,_);let M=0;for(let T=0;T<_;T++)M+=g[T]*x[T];n.update(M,s,1)}}this.setMode=o,this.render=u,this.renderInstances=f,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function RE(r,e,n,s){let o;function u(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const F=e.get("EXT_texture_filter_anisotropic");o=r.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function f(F){return!(F!==Si&&s.convert(F)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(F){const Y=F===Mr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==ui&&s.convert(F)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Zi&&!Y)}function p(F){if(F==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=n.precision!==void 0?n.precision:"highp";const g=p(m);g!==m&&(et("WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const _=n.logarithmicDepthBuffer===!0,x=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),M=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_TEXTURE_SIZE),b=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),v=r.getParameter(r.MAX_VERTEX_ATTRIBS),R=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),I=r.getParameter(r.MAX_VARYING_VECTORS),P=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),D=r.getParameter(r.MAX_SAMPLES),N=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:f,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:_,reversedDepthBuffer:x,maxTextures:S,maxVertexTextures:M,maxTextureSize:T,maxCubemapSize:b,maxAttributes:v,maxVertexUniforms:R,maxVaryings:I,maxFragmentUniforms:P,maxSamples:D,samples:N}}function PE(r){const e=this;let n=null,s=0,o=!1,u=!1;const f=new Ms,d=new at,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,x){const S=_.length!==0||x||s!==0||o;return o=x,s=_.length,S},this.beginShadows=function(){u=!0,g(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(_,x){n=g(_,x,0)},this.setState=function(_,x,S){const M=_.clippingPlanes,T=_.clipIntersection,b=_.clipShadows,v=r.get(_);if(!o||M===null||M.length===0||u&&!b)u?g(null):m();else{const R=u?0:s,I=R*4;let P=v.clippingState||null;p.value=P,P=g(M,x,I,S);for(let D=0;D!==I;++D)P[D]=n[D];v.clippingState=P,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=R}};function m(){p.value!==n&&(p.value=n,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function g(_,x,S,M){const T=_!==null?_.length:0;let b=null;if(T!==0){if(b=p.value,M!==!0||b===null){const v=S+T*4,R=x.matrixWorldInverse;d.getNormalMatrix(R),(b===null||b.length<v)&&(b=new Float32Array(v));for(let I=0,P=S;I!==T;++I,P+=4)f.copy(_[I]).applyMatrix4(R,d),f.normal.toArray(b,P),b[P+3]=f.constant}p.value=b,p.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,b}}function LE(r){let e=new WeakMap;function n(f,d){return d===hd?f.mapping=Rs:d===pd&&(f.mapping=Aa),f}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===hd||d===pd)if(e.has(f)){const p=e.get(f).texture;return n(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const m=new d_(p.height);return m.fromEquirectangularTexture(r,f),e.set(f,m),f.addEventListener("dispose",o),n(m.texture,f.mapping)}else return null}}return f}function o(f){const d=f.target;d.removeEventListener("dispose",o);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){e=new WeakMap}return{get:s,dispose:u}}const $r=4,Xg=[.125,.215,.35,.446,.526,.582],Ts=20,IE=256,go=new vh,qg=new Ot;let zf=null,Bf=0,kf=0,Vf=!1;const DE=new Q;class Yg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,n=0,s=.1,o=100,u={}){const{size:f=256,position:d=DE}=u;zf=this._renderer.getRenderTarget(),Bf=this._renderer.getActiveCubeFace(),kf=this._renderer.getActiveMipmapLevel(),Vf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,s,o,p,d),n>0&&this._blur(p,0,0,n),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$g(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(zf,Bf,kf),this._renderer.xr.enabled=Vf,e.scissorTest=!1,Sa(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Rs||e.mapping===Aa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zf=this._renderer.getRenderTarget(),Bf=this._renderer.getActiveCubeFace(),kf=this._renderer.getActiveMipmapLevel(),Vf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=n||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,s={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Mr,format:Si,colorSpace:Ps,depthBuffer:!1},o=jg(e,n,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jg(e,n,s);const{_lodMax:u}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=NE(u)),this._blurMaterial=FE(u,e,n),this._ggxMaterial=UE(u,e,n)}return o}_compileMaterial(e){const n=new nr(new ir,e);this._renderer.compile(n,go)}_sceneToCubeUV(e,n,s,o,u){const p=new xi(90,1,n,s),m=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],_=this._renderer,x=_.autoClear,S=_.toneMapping;_.getClearColor(qg),_.toneMapping=Di,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(o),_.clearDepth(),_.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new nr(new Uo,new a_({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1})));const T=this._backgroundBox,b=T.material;let v=!1;const R=e.background;R?R.isColor&&(b.color.copy(R),e.background=null,v=!0):(b.color.copy(qg),v=!0);for(let I=0;I<6;I++){const P=I%3;P===0?(p.up.set(0,m[I],0),p.position.set(u.x,u.y,u.z),p.lookAt(u.x+g[I],u.y,u.z)):P===1?(p.up.set(0,0,m[I]),p.position.set(u.x,u.y,u.z),p.lookAt(u.x,u.y+g[I],u.z)):(p.up.set(0,m[I],0),p.position.set(u.x,u.y,u.z),p.lookAt(u.x,u.y,u.z+g[I]));const D=this._cubeSize;Sa(o,P*D,I>2?D:0,D,D),_.setRenderTarget(o),v&&_.render(T,p),_.render(e,p)}_.toneMapping=S,_.autoClear=x,e.background=R}_textureToCubeUV(e,n){const s=this._renderer,o=e.mapping===Rs||e.mapping===Aa;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$g());const u=o?this._cubemapMaterial:this._equirectMaterial,f=this._lodMeshes[0];f.material=u;const d=u.uniforms;d.envMap.value=e;const p=this._cubeSize;Sa(n,0,0,3*p,2*p),s.setRenderTarget(n),s.render(f,go)}_applyPMREM(e){const n=this._renderer,s=n.autoClear;n.autoClear=!1;const o=this._lodMeshes.length;for(let u=1;u<o;u++)this._applyGGXFilter(e,u-1,u);n.autoClear=s}_applyGGXFilter(e,n,s){const o=this._renderer,u=this._pingPongRenderTarget,f=this._ggxMaterial,d=this._lodMeshes[s];d.material=f;const p=f.uniforms,m=s/(this._lodMeshes.length-1),g=n/(this._lodMeshes.length-1),_=Math.sqrt(m*m-g*g),x=0+m*1.25,S=_*x,{_lodMax:M}=this,T=this._sizeLods[s],b=3*T*(s>M-$r?s-M+$r:0),v=4*(this._cubeSize-T);p.envMap.value=e.texture,p.roughness.value=S,p.mipInt.value=M-n,Sa(u,b,v,3*T,2*T),o.setRenderTarget(u),o.render(d,go),p.envMap.value=u.texture,p.roughness.value=0,p.mipInt.value=M-s,Sa(e,b,v,3*T,2*T),o.setRenderTarget(e),o.render(d,go)}_blur(e,n,s,o,u){const f=this._pingPongRenderTarget;this._halfBlur(e,f,n,s,o,"latitudinal",u),this._halfBlur(f,e,s,s,o,"longitudinal",u)}_halfBlur(e,n,s,o,u,f,d){const p=this._renderer,m=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&At("blur direction must be either latitudinal or longitudinal!");const g=3,_=this._lodMeshes[o];_.material=m;const x=m.uniforms,S=this._sizeLods[s]-1,M=isFinite(u)?Math.PI/(2*S):2*Math.PI/(2*Ts-1),T=u/M,b=isFinite(u)?1+Math.floor(g*T):Ts;b>Ts&&et(`sigmaRadians, ${u}, is too large and will clip, as it requested ${b} samples when the maximum is set to ${Ts}`);const v=[];let R=0;for(let F=0;F<Ts;++F){const Y=F/T,w=Math.exp(-Y*Y/2);v.push(w),F===0?R+=w:F<b&&(R+=2*w)}for(let F=0;F<v.length;F++)v[F]=v[F]/R;x.envMap.value=e.texture,x.samples.value=b,x.weights.value=v,x.latitudinal.value=f==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:I}=this;x.dTheta.value=M,x.mipInt.value=I-s;const P=this._sizeLods[o],D=3*P*(o>I-$r?o-I+$r:0),N=4*(this._cubeSize-P);Sa(n,D,N,3*P,2*P),p.setRenderTarget(n),p.render(_,go)}}function NE(r){const e=[],n=[],s=[];let o=r;const u=r-$r+1+Xg.length;for(let f=0;f<u;f++){const d=Math.pow(2,o);e.push(d);let p=1/d;f>r-$r?p=Xg[f-r+$r-1]:f===0&&(p=0),n.push(p);const m=1/(d-2),g=-m,_=1+m,x=[g,g,_,g,_,_,g,g,_,_,g,_],S=6,M=6,T=3,b=2,v=1,R=new Float32Array(T*M*S),I=new Float32Array(b*M*S),P=new Float32Array(v*M*S);for(let N=0;N<S;N++){const F=N%3*2/3-1,Y=N>2?0:-1,w=[F,Y,0,F+2/3,Y,0,F+2/3,Y+1,0,F,Y,0,F+2/3,Y+1,0,F,Y+1,0];R.set(w,T*M*N),I.set(x,b*M*N);const C=[N,N,N,N,N,N];P.set(C,v*M*N)}const D=new ir;D.setAttribute("position",new er(R,T)),D.setAttribute("uv",new er(I,b)),D.setAttribute("faceIndex",new er(P,v)),s.push(new nr(D,null)),o>$r&&o--}return{lodMeshes:s,sizeLods:e,sigmas:n}}function jg(r,e,n){const s=new Ji(r,e,n);return s.texture.mapping=Eu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Sa(r,e,n,s,o){r.viewport.set(e,n,s,o),r.scissor.set(e,n,s,o)}function UE(r,e,n){return new bi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:IE,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:wu(),fragmentShader:`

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

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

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
		`,blending:br,depthTest:!1,depthWrite:!1})}function FE(r,e,n){const s=new Float32Array(Ts),o=new Q(0,1,0);return new bi({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:wu(),fragmentShader:`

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
		`,blending:br,depthTest:!1,depthWrite:!1})}function $g(){return new bi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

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
		`,blending:br,depthTest:!1,depthWrite:!1})}function Kg(){return new bi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:br,depthTest:!1,depthWrite:!1})}function wu(){return`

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
	`}function OE(r){let e=new WeakMap,n=null;function s(d){if(d&&d.isTexture){const p=d.mapping,m=p===hd||p===pd,g=p===Rs||p===Aa;if(m||g){let _=e.get(d);const x=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Yg(r)),_=m?n.fromEquirectangular(d,_):n.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{const S=d.image;return m&&S&&S.height>0||g&&S&&o(S)?(n===null&&(n=new Yg(r)),_=m?n.fromEquirectangular(d):n.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",u),_.texture):null}}}return d}function o(d){let p=0;const m=6;for(let g=0;g<m;g++)d[g]!==void 0&&p++;return p===m}function u(d){const p=d.target;p.removeEventListener("dispose",u);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function zE(r){const e={};function n(s){if(e[s]!==void 0)return e[s];const o=r.getExtension(s);return e[s]=o,o}return{has:function(s){return n(s)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(s){const o=n(s);return o===null&&wo("WebGLRenderer: "+s+" extension not supported."),o}}}function BE(r,e,n,s){const o={},u=new WeakMap;function f(_){const x=_.target;x.index!==null&&e.remove(x.index);for(const M in x.attributes)e.remove(x.attributes[M]);x.removeEventListener("dispose",f),delete o[x.id];const S=u.get(x);S&&(e.remove(S),u.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function d(_,x){return o[x.id]===!0||(x.addEventListener("dispose",f),o[x.id]=!0,n.memory.geometries++),x}function p(_){const x=_.attributes;for(const S in x)e.update(x[S],r.ARRAY_BUFFER)}function m(_){const x=[],S=_.index,M=_.attributes.position;let T=0;if(S!==null){const R=S.array;T=S.version;for(let I=0,P=R.length;I<P;I+=3){const D=R[I+0],N=R[I+1],F=R[I+2];x.push(D,N,N,F,F,D)}}else if(M!==void 0){const R=M.array;T=M.version;for(let I=0,P=R.length/3-1;I<P;I+=3){const D=I+0,N=I+1,F=I+2;x.push(D,N,N,F,F,D)}}else return;const b=new(n_(x)?l_:o_)(x,1);b.version=T;const v=u.get(_);v&&e.remove(v),u.set(_,b)}function g(_){const x=u.get(_);if(x){const S=_.index;S!==null&&x.version<S.version&&m(_)}else m(_);return u.get(_)}return{get:d,update:p,getWireframeAttribute:g}}function kE(r,e,n){let s;function o(x){s=x}let u,f;function d(x){u=x.type,f=x.bytesPerElement}function p(x,S){r.drawElements(s,S,u,x*f),n.update(S,s,1)}function m(x,S,M){M!==0&&(r.drawElementsInstanced(s,S,u,x*f,M),n.update(S,s,M))}function g(x,S,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,u,x,0,M);let b=0;for(let v=0;v<M;v++)b+=S[v];n.update(b,s,1)}function _(x,S,M,T){if(M===0)return;const b=e.get("WEBGL_multi_draw");if(b===null)for(let v=0;v<x.length;v++)m(x[v]/f,S[v],T[v]);else{b.multiDrawElementsInstancedWEBGL(s,S,0,u,x,0,T,0,M);let v=0;for(let R=0;R<M;R++)v+=S[R]*T[R];n.update(v,s,1)}}this.setMode=o,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=_}function VE(r){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,f,d){switch(n.calls++,f){case r.TRIANGLES:n.triangles+=d*(u/3);break;case r.LINES:n.lines+=d*(u/2);break;case r.LINE_STRIP:n.lines+=d*(u-1);break;case r.LINE_LOOP:n.lines+=d*u;break;case r.POINTS:n.points+=d*u;break;default:At("WebGLInfo: Unknown draw mode:",f);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:o,update:s}}function HE(r,e,n){const s=new WeakMap,o=new nn;function u(f,d,p){const m=f.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=g!==void 0?g.length:0;let x=s.get(d);if(x===void 0||x.count!==_){let w=function(){F.dispose(),s.delete(d),d.removeEventListener("dispose",w)};x!==void 0&&x.texture.dispose();const S=d.morphAttributes.position!==void 0,M=d.morphAttributes.normal!==void 0,T=d.morphAttributes.color!==void 0,b=d.morphAttributes.position||[],v=d.morphAttributes.normal||[],R=d.morphAttributes.color||[];let I=0;S===!0&&(I=1),M===!0&&(I=2),T===!0&&(I=3);let P=d.attributes.position.count*I,D=1;P>e.maxTextureSize&&(D=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const N=new Float32Array(P*D*4*_),F=new i_(N,P,D,_);F.type=Zi,F.needsUpdate=!0;const Y=I*4;for(let C=0;C<_;C++){const O=b[C],$=v[C],X=R[C],ne=P*D*4*C;for(let re=0;re<O.count;re++){const B=re*Y;S===!0&&(o.fromBufferAttribute(O,re),N[ne+B+0]=o.x,N[ne+B+1]=o.y,N[ne+B+2]=o.z,N[ne+B+3]=0),M===!0&&(o.fromBufferAttribute($,re),N[ne+B+4]=o.x,N[ne+B+5]=o.y,N[ne+B+6]=o.z,N[ne+B+7]=0),T===!0&&(o.fromBufferAttribute(X,re),N[ne+B+8]=o.x,N[ne+B+9]=o.y,N[ne+B+10]=o.z,N[ne+B+11]=X.itemSize===4?o.w:1)}}x={count:_,texture:F,size:new kt(P,D)},s.set(d,x),d.addEventListener("dispose",w)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)p.getUniforms().setValue(r,"morphTexture",f.morphTexture,n);else{let S=0;for(let T=0;T<m.length;T++)S+=m[T];const M=d.morphTargetsRelative?1:1-S;p.getUniforms().setValue(r,"morphTargetBaseInfluence",M),p.getUniforms().setValue(r,"morphTargetInfluences",m)}p.getUniforms().setValue(r,"morphTargetsTexture",x.texture,n),p.getUniforms().setValue(r,"morphTargetsTextureSize",x.size)}return{update:u}}function GE(r,e,n,s){let o=new WeakMap;function u(p){const m=s.render.frame,g=p.geometry,_=e.get(p,g);if(o.get(_)!==m&&(e.update(_),o.set(_,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),o.get(p)!==m&&(n.update(p.instanceMatrix,r.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,r.ARRAY_BUFFER),o.set(p,m))),p.isSkinnedMesh){const x=p.skeleton;o.get(x)!==m&&(x.update(),o.set(x,m))}return _}function f(){o=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),n.remove(m.instanceMatrix),m.instanceColor!==null&&n.remove(m.instanceColor)}return{update:u,dispose:f}}const WE={[H0]:"LINEAR_TONE_MAPPING",[G0]:"REINHARD_TONE_MAPPING",[W0]:"CINEON_TONE_MAPPING",[oh]:"ACES_FILMIC_TONE_MAPPING",[q0]:"AGX_TONE_MAPPING",[Y0]:"NEUTRAL_TONE_MAPPING",[X0]:"CUSTOM_TONE_MAPPING"};function XE(r,e,n,s,o){const u=new Ji(e,n,{type:r,depthBuffer:s,stencilBuffer:o}),f=new Ji(e,n,{type:Mr,depthBuffer:!1,stencilBuffer:!1}),d=new ir;d.setAttribute("position",new Ni([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Ni([0,2,0,0,2,0],2));const p=new zb({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new nr(d,p),g=new vh(-1,1,1,-1,0,1);let _=null,x=null,S=!1,M,T=null,b=[],v=!1;this.setSize=function(R,I){u.setSize(R,I),f.setSize(R,I);for(let P=0;P<b.length;P++){const D=b[P];D.setSize&&D.setSize(R,I)}},this.setEffects=function(R){b=R,v=b.length>0&&b[0].isRenderPass===!0;const I=u.width,P=u.height;for(let D=0;D<b.length;D++){const N=b[D];N.setSize&&N.setSize(I,P)}},this.begin=function(R,I){if(S||R.toneMapping===Di&&b.length===0)return!1;if(T=I,I!==null){const P=I.width,D=I.height;(u.width!==P||u.height!==D)&&this.setSize(P,D)}return v===!1&&R.setRenderTarget(u),M=R.toneMapping,R.toneMapping=Di,!0},this.hasRenderPass=function(){return v},this.end=function(R,I){R.toneMapping=M,S=!0;let P=u,D=f;for(let N=0;N<b.length;N++){const F=b[N];if(F.enabled!==!1&&(F.render(R,D,P,I),F.needsSwap!==!1)){const Y=P;P=D,D=Y}}if(_!==R.outputColorSpace||x!==R.toneMapping){_=R.outputColorSpace,x=R.toneMapping,p.defines={},Et.getTransfer(_)===Bt&&(p.defines.SRGB_TRANSFER="");const N=WE[x];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=P.texture,R.setRenderTarget(T),R.render(m,g),T=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){u.dispose(),f.dispose(),d.dispose(),p.dispose()}}const g_=new Fn,Zd=new Co(1,1),__=new i_,v_=new hb,x_=new f_,Zg=[],Qg=[],Jg=new Float32Array(16),e0=new Float32Array(9),t0=new Float32Array(4);function Ia(r,e,n){const s=r[0];if(s<=0||s>0)return r;const o=e*n;let u=Zg[o];if(u===void 0&&(u=new Float32Array(o),Zg[o]=u),e!==0){s.toArray(u,0);for(let f=1,d=0;f!==e;++f)d+=n,r[f].toArray(u,d)}return u}function hn(r,e){if(r.length!==e.length)return!1;for(let n=0,s=r.length;n<s;n++)if(r[n]!==e[n])return!1;return!0}function pn(r,e){for(let n=0,s=e.length;n<s;n++)r[n]=e[n]}function Au(r,e){let n=Qg[e];n===void 0&&(n=new Int32Array(e),Qg[e]=n);for(let s=0;s!==e;++s)n[s]=r.allocateTextureUnit();return n}function qE(r,e){const n=this.cache;n[0]!==e&&(r.uniform1f(this.addr,e),n[0]=e)}function YE(r,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(hn(n,e))return;r.uniform2fv(this.addr,e),pn(n,e)}}function jE(r,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(hn(n,e))return;r.uniform3fv(this.addr,e),pn(n,e)}}function $E(r,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(hn(n,e))return;r.uniform4fv(this.addr,e),pn(n,e)}}function KE(r,e){const n=this.cache,s=e.elements;if(s===void 0){if(hn(n,e))return;r.uniformMatrix2fv(this.addr,!1,e),pn(n,e)}else{if(hn(n,s))return;t0.set(s),r.uniformMatrix2fv(this.addr,!1,t0),pn(n,s)}}function ZE(r,e){const n=this.cache,s=e.elements;if(s===void 0){if(hn(n,e))return;r.uniformMatrix3fv(this.addr,!1,e),pn(n,e)}else{if(hn(n,s))return;e0.set(s),r.uniformMatrix3fv(this.addr,!1,e0),pn(n,s)}}function QE(r,e){const n=this.cache,s=e.elements;if(s===void 0){if(hn(n,e))return;r.uniformMatrix4fv(this.addr,!1,e),pn(n,e)}else{if(hn(n,s))return;Jg.set(s),r.uniformMatrix4fv(this.addr,!1,Jg),pn(n,s)}}function JE(r,e){const n=this.cache;n[0]!==e&&(r.uniform1i(this.addr,e),n[0]=e)}function eT(r,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(hn(n,e))return;r.uniform2iv(this.addr,e),pn(n,e)}}function tT(r,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(hn(n,e))return;r.uniform3iv(this.addr,e),pn(n,e)}}function nT(r,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(hn(n,e))return;r.uniform4iv(this.addr,e),pn(n,e)}}function iT(r,e){const n=this.cache;n[0]!==e&&(r.uniform1ui(this.addr,e),n[0]=e)}function rT(r,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(hn(n,e))return;r.uniform2uiv(this.addr,e),pn(n,e)}}function sT(r,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(hn(n,e))return;r.uniform3uiv(this.addr,e),pn(n,e)}}function aT(r,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(hn(n,e))return;r.uniform4uiv(this.addr,e),pn(n,e)}}function oT(r,e,n){const s=this.cache,o=n.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o);let u;this.type===r.SAMPLER_2D_SHADOW?(Zd.compareFunction=n.isReversedDepthBuffer()?mh:ph,u=Zd):u=g_,n.setTexture2D(e||u,o)}function lT(r,e,n){const s=this.cache,o=n.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),n.setTexture3D(e||v_,o)}function uT(r,e,n){const s=this.cache,o=n.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),n.setTextureCube(e||x_,o)}function cT(r,e,n){const s=this.cache,o=n.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),n.setTexture2DArray(e||__,o)}function fT(r){switch(r){case 5126:return qE;case 35664:return YE;case 35665:return jE;case 35666:return $E;case 35674:return KE;case 35675:return ZE;case 35676:return QE;case 5124:case 35670:return JE;case 35667:case 35671:return eT;case 35668:case 35672:return tT;case 35669:case 35673:return nT;case 5125:return iT;case 36294:return rT;case 36295:return sT;case 36296:return aT;case 35678:case 36198:case 36298:case 36306:case 35682:return oT;case 35679:case 36299:case 36307:return lT;case 35680:case 36300:case 36308:case 36293:return uT;case 36289:case 36303:case 36311:case 36292:return cT}}function dT(r,e){r.uniform1fv(this.addr,e)}function hT(r,e){const n=Ia(e,this.size,2);r.uniform2fv(this.addr,n)}function pT(r,e){const n=Ia(e,this.size,3);r.uniform3fv(this.addr,n)}function mT(r,e){const n=Ia(e,this.size,4);r.uniform4fv(this.addr,n)}function gT(r,e){const n=Ia(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,n)}function _T(r,e){const n=Ia(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,n)}function vT(r,e){const n=Ia(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,n)}function xT(r,e){r.uniform1iv(this.addr,e)}function ST(r,e){r.uniform2iv(this.addr,e)}function bT(r,e){r.uniform3iv(this.addr,e)}function yT(r,e){r.uniform4iv(this.addr,e)}function MT(r,e){r.uniform1uiv(this.addr,e)}function ET(r,e){r.uniform2uiv(this.addr,e)}function TT(r,e){r.uniform3uiv(this.addr,e)}function wT(r,e){r.uniform4uiv(this.addr,e)}function AT(r,e,n){const s=this.cache,o=e.length,u=Au(n,o);hn(s,u)||(r.uniform1iv(this.addr,u),pn(s,u));let f;this.type===r.SAMPLER_2D_SHADOW?f=Zd:f=g_;for(let d=0;d!==o;++d)n.setTexture2D(e[d]||f,u[d])}function CT(r,e,n){const s=this.cache,o=e.length,u=Au(n,o);hn(s,u)||(r.uniform1iv(this.addr,u),pn(s,u));for(let f=0;f!==o;++f)n.setTexture3D(e[f]||v_,u[f])}function RT(r,e,n){const s=this.cache,o=e.length,u=Au(n,o);hn(s,u)||(r.uniform1iv(this.addr,u),pn(s,u));for(let f=0;f!==o;++f)n.setTextureCube(e[f]||x_,u[f])}function PT(r,e,n){const s=this.cache,o=e.length,u=Au(n,o);hn(s,u)||(r.uniform1iv(this.addr,u),pn(s,u));for(let f=0;f!==o;++f)n.setTexture2DArray(e[f]||__,u[f])}function LT(r){switch(r){case 5126:return dT;case 35664:return hT;case 35665:return pT;case 35666:return mT;case 35674:return gT;case 35675:return _T;case 35676:return vT;case 5124:case 35670:return xT;case 35667:case 35671:return ST;case 35668:case 35672:return bT;case 35669:case 35673:return yT;case 5125:return MT;case 36294:return ET;case 36295:return TT;case 36296:return wT;case 35678:case 36198:case 36298:case 36306:case 35682:return AT;case 35679:case 36299:case 36307:return CT;case 35680:case 36300:case 36308:case 36293:return RT;case 36289:case 36303:case 36311:case 36292:return PT}}class IT{constructor(e,n,s){this.id=e,this.addr=s,this.cache=[],this.type=n.type,this.setValue=fT(n.type)}}class DT{constructor(e,n,s){this.id=e,this.addr=s,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=LT(n.type)}}class NT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,s){const o=this.seq;for(let u=0,f=o.length;u!==f;++u){const d=o[u];d.setValue(e,n[d.id],s)}}}const Hf=/(\w+)(\])?(\[|\.)?/g;function n0(r,e){r.seq.push(e),r.map[e.id]=e}function UT(r,e,n){const s=r.name,o=s.length;for(Hf.lastIndex=0;;){const u=Hf.exec(s),f=Hf.lastIndex;let d=u[1];const p=u[2]==="]",m=u[3];if(p&&(d=d|0),m===void 0||m==="["&&f+2===o){n0(n,m===void 0?new IT(d,r,e):new DT(d,r,e));break}else{let _=n.map[d];_===void 0&&(_=new NT(d),n0(n,_)),n=_}}}class uu{constructor(e,n){this.seq=[],this.map={};const s=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let f=0;f<s;++f){const d=e.getActiveUniform(n,f),p=e.getUniformLocation(n,d.name);UT(d,p,this)}const o=[],u=[];for(const f of this.seq)f.type===e.SAMPLER_2D_SHADOW||f.type===e.SAMPLER_CUBE_SHADOW||f.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(f):u.push(f);o.length>0&&(this.seq=o.concat(u))}setValue(e,n,s,o){const u=this.map[n];u!==void 0&&u.setValue(e,s,o)}setOptional(e,n,s){const o=n[s];o!==void 0&&this.setValue(e,s,o)}static upload(e,n,s,o){for(let u=0,f=n.length;u!==f;++u){const d=n[u],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,o)}}static seqWithValue(e,n){const s=[];for(let o=0,u=e.length;o!==u;++o){const f=e[o];f.id in n&&s.push(f)}return s}}function i0(r,e,n){const s=r.createShader(e);return r.shaderSource(s,n),r.compileShader(s),s}const FT=37297;let OT=0;function zT(r,e){const n=r.split(`
`),s=[],o=Math.max(e-6,0),u=Math.min(e+6,n.length);for(let f=o;f<u;f++){const d=f+1;s.push(`${d===e?">":" "} ${d}: ${n[f]}`)}return s.join(`
`)}const r0=new at;function BT(r){Et._getMatrix(r0,Et.workingColorSpace,r);const e=`mat3( ${r0.elements.map(n=>n.toFixed(4))} )`;switch(Et.getTransfer(r)){case du:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function s0(r,e,n){const s=r.getShaderParameter(e,r.COMPILE_STATUS),u=(r.getShaderInfoLog(e)||"").trim();if(s&&u==="")return"";const f=/ERROR: 0:(\d+)/.exec(u);if(f){const d=parseInt(f[1]);return n.toUpperCase()+`

`+u+`

`+zT(r.getShaderSource(e),d)}else return u}function kT(r,e){const n=BT(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}const VT={[H0]:"Linear",[G0]:"Reinhard",[W0]:"Cineon",[oh]:"ACESFilmic",[q0]:"AgX",[Y0]:"Neutral",[X0]:"Custom"};function HT(r,e){const n=VT[e];return n===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const nu=new Q;function GT(){Et.getLuminanceCoefficients(nu);const r=nu.x.toFixed(4),e=nu.y.toFixed(4),n=nu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function WT(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function XT(r){const e=[];for(const n in r){const s=r[n];s!==!1&&e.push("#define "+n+" "+s)}return e.join(`
`)}function qT(r,e){const n={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){const u=r.getActiveAttrib(e,o),f=u.name;let d=1;u.type===r.FLOAT_MAT2&&(d=2),u.type===r.FLOAT_MAT3&&(d=3),u.type===r.FLOAT_MAT4&&(d=4),n[f]={type:u.type,location:r.getAttribLocation(e,f),locationSize:d}}return n}function xo(r){return r!==""}function a0(r,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function o0(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const YT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qd(r){return r.replace(YT,$T)}const jT=new Map;function $T(r,e){let n=ot[e];if(n===void 0){const s=jT.get(e);if(s!==void 0)n=ot[s],et('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Qd(n)}const KT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l0(r){return r.replace(KT,ZT)}function ZT(r,e,n,s){let o="";for(let u=parseInt(e);u<parseInt(n);u++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return o}function u0(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const QT={[So]:"SHADOWMAP_TYPE_PCF",[ya]:"SHADOWMAP_TYPE_VSM"};function JT(r){return QT[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const e1={[Rs]:"ENVMAP_TYPE_CUBE",[Aa]:"ENVMAP_TYPE_CUBE",[Eu]:"ENVMAP_TYPE_CUBE_UV"};function t1(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":e1[r.envMapMode]||"ENVMAP_TYPE_CUBE"}const n1={[Aa]:"ENVMAP_MODE_REFRACTION"};function i1(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":n1[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const r1={[V0]:"ENVMAP_BLENDING_MULTIPLY",[YS]:"ENVMAP_BLENDING_MIX",[jS]:"ENVMAP_BLENDING_ADD"};function s1(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":r1[r.combine]||"ENVMAP_BLENDING_NONE"}function a1(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:s,maxMip:n}}function o1(r,e,n,s){const o=r.getContext(),u=n.defines;let f=n.vertexShader,d=n.fragmentShader;const p=JT(n),m=t1(n),g=i1(n),_=s1(n),x=a1(n),S=WT(n),M=XT(u),T=o.createProgram();let b,v,R=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(b=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M].filter(xo).join(`
`),b.length>0&&(b+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M].filter(xo).join(`
`),v.length>0&&(v+=`
`)):(b=[u0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),v=[u0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.envMap?"#define "+g:"",n.envMap?"#define "+_:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Di?"#define TONE_MAPPING":"",n.toneMapping!==Di?ot.tonemapping_pars_fragment:"",n.toneMapping!==Di?HT("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,kT("linearToOutputTexel",n.outputColorSpace),GT(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(xo).join(`
`)),f=Qd(f),f=a0(f,n),f=o0(f,n),d=Qd(d),d=a0(d,n),d=o0(d,n),f=l0(f),d=l0(d),n.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,b=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,v=["#define varying in",n.glslVersion===Mg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Mg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const I=R+b+f,P=R+v+d,D=i0(o,o.VERTEX_SHADER,I),N=i0(o,o.FRAGMENT_SHADER,P);o.attachShader(T,D),o.attachShader(T,N),n.index0AttributeName!==void 0?o.bindAttribLocation(T,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function F(O){if(r.debug.checkShaderErrors){const $=o.getProgramInfoLog(T)||"",X=o.getShaderInfoLog(D)||"",ne=o.getShaderInfoLog(N)||"",re=$.trim(),B=X.trim(),G=ne.trim();let te=!0,fe=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(te=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(o,T,D,N);else{const de=s0(o,D,"vertex"),Te=s0(o,N,"fragment");At("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+re+`
`+de+`
`+Te)}else re!==""?et("WebGLProgram: Program Info Log:",re):(B===""||G==="")&&(fe=!1);fe&&(O.diagnostics={runnable:te,programLog:re,vertexShader:{log:B,prefix:b},fragmentShader:{log:G,prefix:v}})}o.deleteShader(D),o.deleteShader(N),Y=new uu(o,T),w=qT(o,T)}let Y;this.getUniforms=function(){return Y===void 0&&F(this),Y};let w;this.getAttributes=function(){return w===void 0&&F(this),w};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=o.getProgramParameter(T,FT)),C},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=OT++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=D,this.fragmentShader=N,this}let l1=0;class u1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,s=e.fragmentShader,o=this._getShaderStage(n),u=this._getShaderStage(s),f=this._getShaderCacheForMaterial(e);return f.has(o)===!1&&(f.add(o),o.usedTimes++),f.has(u)===!1&&(f.add(u),u.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const s of n)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let s=n.get(e);return s===void 0&&(s=new Set,n.set(e,s)),s}_getShaderStage(e){const n=this.shaderCache;let s=n.get(e);return s===void 0&&(s=new c1(e),n.set(e,s)),s}}class c1{constructor(e){this.id=l1++,this.code=e,this.usedTimes=0}}function f1(r,e,n,s,o,u,f){const d=new Ao,p=new u1,m=new Set,g=[],_=new Map,x=o.logarithmicDepthBuffer;let S=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(w){return m.add(w),w===0?"uv":`uv${w}`}function b(w,C,O,$,X){const ne=$.fog,re=X.geometry,B=w.isMeshStandardMaterial?$.environment:null,G=(w.isMeshStandardMaterial?n:e).get(w.envMap||B),te=G&&G.mapping===Eu?G.image.height:null,fe=M[w.type];w.precision!==null&&(S=o.getMaxPrecision(w.precision),S!==w.precision&&et("WebGLProgram.getParameters:",w.precision,"not supported, using",S,"instead."));const de=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Te=de!==void 0?de.length:0;let je=0;re.morphAttributes.position!==void 0&&(je=1),re.morphAttributes.normal!==void 0&&(je=2),re.morphAttributes.color!==void 0&&(je=3);let He,st,Tt,oe;if(fe){const yt=Ki[fe];He=yt.vertexShader,st=yt.fragmentShader}else He=w.vertexShader,st=w.fragmentShader,p.update(w),Tt=p.getVertexShaderID(w),oe=p.getFragmentShaderID(w);const ce=r.getRenderTarget(),Ne=r.state.buffers.depth.getReversed(),$e=X.isInstancedMesh===!0,Ie=X.isBatchedMesh===!0,gt=!!w.map,jt=!!w.matcap,tt=!!G,Ct=!!w.aoMap,Rt=!!w.lightMap,Ke=!!w.bumpMap,Vt=!!w.normalMap,z=!!w.displacementMap,Xt=!!w.emissiveMap,lt=!!w.metalnessMap,_t=!!w.roughnessMap,ze=w.anisotropy>0,L=w.clearcoat>0,y=w.dispersion>0,V=w.iridescence>0,se=w.sheen>0,ae=w.transmission>0,ie=ze&&!!w.anisotropyMap,Be=L&&!!w.clearcoatMap,ve=L&&!!w.clearcoatNormalMap,Ue=L&&!!w.clearcoatRoughnessMap,qe=V&&!!w.iridescenceMap,me=V&&!!w.iridescenceThicknessMap,xe=se&&!!w.sheenColorMap,Ce=se&&!!w.sheenRoughnessMap,Fe=!!w.specularMap,ye=!!w.specularColorMap,nt=!!w.specularIntensityMap,k=ae&&!!w.transmissionMap,we=ae&&!!w.thicknessMap,_e=!!w.gradientMap,Re=!!w.alphaMap,he=w.alphaTest>0,ue=!!w.alphaHash,Se=!!w.extensions;let Ze=Di;w.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Ze=r.toneMapping);const Ut={shaderID:fe,shaderType:w.type,shaderName:w.name,vertexShader:He,fragmentShader:st,defines:w.defines,customVertexShaderID:Tt,customFragmentShaderID:oe,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:S,batching:Ie,batchingColor:Ie&&X._colorsTexture!==null,instancing:$e,instancingColor:$e&&X.instanceColor!==null,instancingMorph:$e&&X.morphTexture!==null,outputColorSpace:ce===null?r.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Ps,alphaToCoverage:!!w.alphaToCoverage,map:gt,matcap:jt,envMap:tt,envMapMode:tt&&G.mapping,envMapCubeUVHeight:te,aoMap:Ct,lightMap:Rt,bumpMap:Ke,normalMap:Vt,displacementMap:z,emissiveMap:Xt,normalMapObjectSpace:Vt&&w.normalMapType===QS,normalMapTangentSpace:Vt&&w.normalMapType===ZS,metalnessMap:lt,roughnessMap:_t,anisotropy:ze,anisotropyMap:ie,clearcoat:L,clearcoatMap:Be,clearcoatNormalMap:ve,clearcoatRoughnessMap:Ue,dispersion:y,iridescence:V,iridescenceMap:qe,iridescenceThicknessMap:me,sheen:se,sheenColorMap:xe,sheenRoughnessMap:Ce,specularMap:Fe,specularColorMap:ye,specularIntensityMap:nt,transmission:ae,transmissionMap:k,thicknessMap:we,gradientMap:_e,opaque:w.transparent===!1&&w.blending===Ea&&w.alphaToCoverage===!1,alphaMap:Re,alphaTest:he,alphaHash:ue,combine:w.combine,mapUv:gt&&T(w.map.channel),aoMapUv:Ct&&T(w.aoMap.channel),lightMapUv:Rt&&T(w.lightMap.channel),bumpMapUv:Ke&&T(w.bumpMap.channel),normalMapUv:Vt&&T(w.normalMap.channel),displacementMapUv:z&&T(w.displacementMap.channel),emissiveMapUv:Xt&&T(w.emissiveMap.channel),metalnessMapUv:lt&&T(w.metalnessMap.channel),roughnessMapUv:_t&&T(w.roughnessMap.channel),anisotropyMapUv:ie&&T(w.anisotropyMap.channel),clearcoatMapUv:Be&&T(w.clearcoatMap.channel),clearcoatNormalMapUv:ve&&T(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&T(w.clearcoatRoughnessMap.channel),iridescenceMapUv:qe&&T(w.iridescenceMap.channel),iridescenceThicknessMapUv:me&&T(w.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&T(w.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&T(w.sheenRoughnessMap.channel),specularMapUv:Fe&&T(w.specularMap.channel),specularColorMapUv:ye&&T(w.specularColorMap.channel),specularIntensityMapUv:nt&&T(w.specularIntensityMap.channel),transmissionMapUv:k&&T(w.transmissionMap.channel),thicknessMapUv:we&&T(w.thicknessMap.channel),alphaMapUv:Re&&T(w.alphaMap.channel),vertexTangents:!!re.attributes.tangent&&(Vt||ze),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!re.attributes.uv&&(gt||Re),fog:!!ne,useFog:w.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:Ne,skinning:X.isSkinnedMesh===!0,morphTargets:re.morphAttributes.position!==void 0,morphNormals:re.morphAttributes.normal!==void 0,morphColors:re.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:je,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&O.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ze,decodeVideoTexture:gt&&w.map.isVideoTexture===!0&&Et.getTransfer(w.map.colorSpace)===Bt,decodeVideoTextureEmissive:Xt&&w.emissiveMap.isVideoTexture===!0&&Et.getTransfer(w.emissiveMap.colorSpace)===Bt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Li,flipSided:w.side===$n,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Se&&w.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&w.extensions.multiDraw===!0||Ie)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ut.vertexUv1s=m.has(1),Ut.vertexUv2s=m.has(2),Ut.vertexUv3s=m.has(3),m.clear(),Ut}function v(w){const C=[];if(w.shaderID?C.push(w.shaderID):(C.push(w.customVertexShaderID),C.push(w.customFragmentShaderID)),w.defines!==void 0)for(const O in w.defines)C.push(O),C.push(w.defines[O]);return w.isRawShaderMaterial===!1&&(R(C,w),I(C,w),C.push(r.outputColorSpace)),C.push(w.customProgramCacheKey),C.join()}function R(w,C){w.push(C.precision),w.push(C.outputColorSpace),w.push(C.envMapMode),w.push(C.envMapCubeUVHeight),w.push(C.mapUv),w.push(C.alphaMapUv),w.push(C.lightMapUv),w.push(C.aoMapUv),w.push(C.bumpMapUv),w.push(C.normalMapUv),w.push(C.displacementMapUv),w.push(C.emissiveMapUv),w.push(C.metalnessMapUv),w.push(C.roughnessMapUv),w.push(C.anisotropyMapUv),w.push(C.clearcoatMapUv),w.push(C.clearcoatNormalMapUv),w.push(C.clearcoatRoughnessMapUv),w.push(C.iridescenceMapUv),w.push(C.iridescenceThicknessMapUv),w.push(C.sheenColorMapUv),w.push(C.sheenRoughnessMapUv),w.push(C.specularMapUv),w.push(C.specularColorMapUv),w.push(C.specularIntensityMapUv),w.push(C.transmissionMapUv),w.push(C.thicknessMapUv),w.push(C.combine),w.push(C.fogExp2),w.push(C.sizeAttenuation),w.push(C.morphTargetsCount),w.push(C.morphAttributeCount),w.push(C.numDirLights),w.push(C.numPointLights),w.push(C.numSpotLights),w.push(C.numSpotLightMaps),w.push(C.numHemiLights),w.push(C.numRectAreaLights),w.push(C.numDirLightShadows),w.push(C.numPointLightShadows),w.push(C.numSpotLightShadows),w.push(C.numSpotLightShadowsWithMaps),w.push(C.numLightProbes),w.push(C.shadowMapType),w.push(C.toneMapping),w.push(C.numClippingPlanes),w.push(C.numClipIntersection),w.push(C.depthPacking)}function I(w,C){d.disableAll(),C.instancing&&d.enable(0),C.instancingColor&&d.enable(1),C.instancingMorph&&d.enable(2),C.matcap&&d.enable(3),C.envMap&&d.enable(4),C.normalMapObjectSpace&&d.enable(5),C.normalMapTangentSpace&&d.enable(6),C.clearcoat&&d.enable(7),C.iridescence&&d.enable(8),C.alphaTest&&d.enable(9),C.vertexColors&&d.enable(10),C.vertexAlphas&&d.enable(11),C.vertexUv1s&&d.enable(12),C.vertexUv2s&&d.enable(13),C.vertexUv3s&&d.enable(14),C.vertexTangents&&d.enable(15),C.anisotropy&&d.enable(16),C.alphaHash&&d.enable(17),C.batching&&d.enable(18),C.dispersion&&d.enable(19),C.batchingColor&&d.enable(20),C.gradientMap&&d.enable(21),w.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reversedDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),w.push(d.mask)}function P(w){const C=M[w.type];let O;if(C){const $=Ki[C];O=wb.clone($.uniforms)}else O=w.uniforms;return O}function D(w,C){let O=_.get(C);return O!==void 0?++O.usedTimes:(O=new o1(r,C,w,u),g.push(O),_.set(C,O)),O}function N(w){if(--w.usedTimes===0){const C=g.indexOf(w);g[C]=g[g.length-1],g.pop(),_.delete(w.cacheKey),w.destroy()}}function F(w){p.remove(w)}function Y(){p.dispose()}return{getParameters:b,getProgramCacheKey:v,getUniforms:P,acquireProgram:D,releaseProgram:N,releaseShaderCache:F,programs:g,dispose:Y}}function d1(){let r=new WeakMap;function e(f){return r.has(f)}function n(f){let d=r.get(f);return d===void 0&&(d={},r.set(f,d)),d}function s(f){r.delete(f)}function o(f,d,p){r.get(f)[d]=p}function u(){r=new WeakMap}return{has:e,get:n,remove:s,update:o,dispose:u}}function h1(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function c0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function f0(){const r=[];let e=0;const n=[],s=[],o=[];function u(){e=0,n.length=0,s.length=0,o.length=0}function f(_,x,S,M,T,b){let v=r[e];return v===void 0?(v={id:_.id,object:_,geometry:x,material:S,groupOrder:M,renderOrder:_.renderOrder,z:T,group:b},r[e]=v):(v.id=_.id,v.object=_,v.geometry=x,v.material=S,v.groupOrder=M,v.renderOrder=_.renderOrder,v.z=T,v.group=b),e++,v}function d(_,x,S,M,T,b){const v=f(_,x,S,M,T,b);S.transmission>0?s.push(v):S.transparent===!0?o.push(v):n.push(v)}function p(_,x,S,M,T,b){const v=f(_,x,S,M,T,b);S.transmission>0?s.unshift(v):S.transparent===!0?o.unshift(v):n.unshift(v)}function m(_,x){n.length>1&&n.sort(_||h1),s.length>1&&s.sort(x||c0),o.length>1&&o.sort(x||c0)}function g(){for(let _=e,x=r.length;_<x;_++){const S=r[_];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:n,transmissive:s,transparent:o,init:u,push:d,unshift:p,finish:g,sort:m}}function p1(){let r=new WeakMap;function e(s,o){const u=r.get(s);let f;return u===void 0?(f=new f0,r.set(s,[f])):o>=u.length?(f=new f0,u.push(f)):f=u[o],f}function n(){r=new WeakMap}return{get:e,dispose:n}}function m1(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new Q,color:new Ot};break;case"SpotLight":n={position:new Q,direction:new Q,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Q,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Q,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":n={color:new Ot,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return r[e.id]=n,n}}}function g1(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=n,n}}}let _1=0;function v1(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function x1(r){const e=new m1,n=g1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new Q);const o=new Q,u=new rn,f=new rn;function d(m){let g=0,_=0,x=0;for(let w=0;w<9;w++)s.probe[w].set(0,0,0);let S=0,M=0,T=0,b=0,v=0,R=0,I=0,P=0,D=0,N=0,F=0;m.sort(v1);for(let w=0,C=m.length;w<C;w++){const O=m[w],$=O.color,X=O.intensity,ne=O.distance;let re=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Ca?re=O.shadow.map.texture:re=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)g+=$.r*X,_+=$.g*X,x+=$.b*X;else if(O.isLightProbe){for(let B=0;B<9;B++)s.probe[B].addScaledVector(O.sh.coefficients[B],X);F++}else if(O.isDirectionalLight){const B=e.get(O);if(B.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const G=O.shadow,te=n.get(O);te.shadowIntensity=G.intensity,te.shadowBias=G.bias,te.shadowNormalBias=G.normalBias,te.shadowRadius=G.radius,te.shadowMapSize=G.mapSize,s.directionalShadow[S]=te,s.directionalShadowMap[S]=re,s.directionalShadowMatrix[S]=O.shadow.matrix,R++}s.directional[S]=B,S++}else if(O.isSpotLight){const B=e.get(O);B.position.setFromMatrixPosition(O.matrixWorld),B.color.copy($).multiplyScalar(X),B.distance=ne,B.coneCos=Math.cos(O.angle),B.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),B.decay=O.decay,s.spot[T]=B;const G=O.shadow;if(O.map&&(s.spotLightMap[D]=O.map,D++,G.updateMatrices(O),O.castShadow&&N++),s.spotLightMatrix[T]=G.matrix,O.castShadow){const te=n.get(O);te.shadowIntensity=G.intensity,te.shadowBias=G.bias,te.shadowNormalBias=G.normalBias,te.shadowRadius=G.radius,te.shadowMapSize=G.mapSize,s.spotShadow[T]=te,s.spotShadowMap[T]=re,P++}T++}else if(O.isRectAreaLight){const B=e.get(O);B.color.copy($).multiplyScalar(X),B.halfWidth.set(O.width*.5,0,0),B.halfHeight.set(0,O.height*.5,0),s.rectArea[b]=B,b++}else if(O.isPointLight){const B=e.get(O);if(B.color.copy(O.color).multiplyScalar(O.intensity),B.distance=O.distance,B.decay=O.decay,O.castShadow){const G=O.shadow,te=n.get(O);te.shadowIntensity=G.intensity,te.shadowBias=G.bias,te.shadowNormalBias=G.normalBias,te.shadowRadius=G.radius,te.shadowMapSize=G.mapSize,te.shadowCameraNear=G.camera.near,te.shadowCameraFar=G.camera.far,s.pointShadow[M]=te,s.pointShadowMap[M]=re,s.pointShadowMatrix[M]=O.shadow.matrix,I++}s.point[M]=B,M++}else if(O.isHemisphereLight){const B=e.get(O);B.skyColor.copy(O.color).multiplyScalar(X),B.groundColor.copy(O.groundColor).multiplyScalar(X),s.hemi[v]=B,v++}}b>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_FLOAT_1,s.rectAreaLTC2=Ae.LTC_FLOAT_2):(s.rectAreaLTC1=Ae.LTC_HALF_1,s.rectAreaLTC2=Ae.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=_,s.ambient[2]=x;const Y=s.hash;(Y.directionalLength!==S||Y.pointLength!==M||Y.spotLength!==T||Y.rectAreaLength!==b||Y.hemiLength!==v||Y.numDirectionalShadows!==R||Y.numPointShadows!==I||Y.numSpotShadows!==P||Y.numSpotMaps!==D||Y.numLightProbes!==F)&&(s.directional.length=S,s.spot.length=T,s.rectArea.length=b,s.point.length=M,s.hemi.length=v,s.directionalShadow.length=R,s.directionalShadowMap.length=R,s.pointShadow.length=I,s.pointShadowMap.length=I,s.spotShadow.length=P,s.spotShadowMap.length=P,s.directionalShadowMatrix.length=R,s.pointShadowMatrix.length=I,s.spotLightMatrix.length=P+D-N,s.spotLightMap.length=D,s.numSpotLightShadowsWithMaps=N,s.numLightProbes=F,Y.directionalLength=S,Y.pointLength=M,Y.spotLength=T,Y.rectAreaLength=b,Y.hemiLength=v,Y.numDirectionalShadows=R,Y.numPointShadows=I,Y.numSpotShadows=P,Y.numSpotMaps=D,Y.numLightProbes=F,s.version=_1++)}function p(m,g){let _=0,x=0,S=0,M=0,T=0;const b=g.matrixWorldInverse;for(let v=0,R=m.length;v<R;v++){const I=m[v];if(I.isDirectionalLight){const P=s.directional[_];P.direction.setFromMatrixPosition(I.matrixWorld),o.setFromMatrixPosition(I.target.matrixWorld),P.direction.sub(o),P.direction.transformDirection(b),_++}else if(I.isSpotLight){const P=s.spot[S];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(b),P.direction.setFromMatrixPosition(I.matrixWorld),o.setFromMatrixPosition(I.target.matrixWorld),P.direction.sub(o),P.direction.transformDirection(b),S++}else if(I.isRectAreaLight){const P=s.rectArea[M];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(b),f.identity(),u.copy(I.matrixWorld),u.premultiply(b),f.extractRotation(u),P.halfWidth.set(I.width*.5,0,0),P.halfHeight.set(0,I.height*.5,0),P.halfWidth.applyMatrix4(f),P.halfHeight.applyMatrix4(f),M++}else if(I.isPointLight){const P=s.point[x];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(b),x++}else if(I.isHemisphereLight){const P=s.hemi[T];P.direction.setFromMatrixPosition(I.matrixWorld),P.direction.transformDirection(b),T++}}}return{setup:d,setupView:p,state:s}}function d0(r){const e=new x1(r),n=[],s=[];function o(g){m.camera=g,n.length=0,s.length=0}function u(g){n.push(g)}function f(g){s.push(g)}function d(){e.setup(n)}function p(g){e.setupView(n,g)}const m={lightsArray:n,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:m,setupLights:d,setupLightsView:p,pushLight:u,pushShadow:f}}function S1(r){let e=new WeakMap;function n(o,u=0){const f=e.get(o);let d;return f===void 0?(d=new d0(r),e.set(o,[d])):u>=f.length?(d=new d0(r),f.push(d)):d=f[u],d}function s(){e=new WeakMap}return{get:n,dispose:s}}const b1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y1=`uniform sampler2D shadow_pass;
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
}`,M1=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],E1=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],h0=new rn,_o=new Q,Gf=new Q;function T1(r,e,n){let s=new h_;const o=new kt,u=new kt,f=new nn,d=new Bb,p=new kb,m={},g=n.maxTextureSize,_={[Zr]:$n,[$n]:Zr,[Li]:Li},x=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:b1,fragmentShader:y1}),S=x.clone();S.defines.HORIZONTAL_PASS=1;const M=new ir;M.setAttribute("position",new er(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new nr(M,x),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=So;let v=this.type;this.render=function(N,F,Y){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||N.length===0)return;N.type===ru&&(et("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),N.type=So);const w=r.getRenderTarget(),C=r.getActiveCubeFace(),O=r.getActiveMipmapLevel(),$=r.state;$.setBlending(br),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const X=v!==this.type;X&&F.traverse(function(ne){ne.material&&(Array.isArray(ne.material)?ne.material.forEach(re=>re.needsUpdate=!0):ne.material.needsUpdate=!0)});for(let ne=0,re=N.length;ne<re;ne++){const B=N[ne],G=B.shadow;if(G===void 0){et("WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;o.copy(G.mapSize);const te=G.getFrameExtents();if(o.multiply(te),u.copy(G.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(u.x=Math.floor(g/te.x),o.x=u.x*te.x,G.mapSize.x=u.x),o.y>g&&(u.y=Math.floor(g/te.y),o.y=u.y*te.y,G.mapSize.y=u.y)),G.map===null||X===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ya){if(B.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ji(o.x,o.y,{format:Ca,type:Mr,minFilter:Un,magFilter:Un,generateMipmaps:!1}),G.map.texture.name=B.name+".shadowMap",G.map.depthTexture=new Co(o.x,o.y,Zi),G.map.depthTexture.name=B.name+".shadowMapDepth",G.map.depthTexture.format=Er,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Rn,G.map.depthTexture.magFilter=Rn}else{B.isPointLight?(G.map=new d_(o.x),G.map.depthTexture=new Ob(o.x,tr)):(G.map=new Ji(o.x,o.y),G.map.depthTexture=new Co(o.x,o.y,tr)),G.map.depthTexture.name=B.name+".shadowMap",G.map.depthTexture.format=Er;const de=r.state.buffers.depth.getReversed();this.type===So?(G.map.depthTexture.compareFunction=de?mh:ph,G.map.depthTexture.minFilter=Un,G.map.depthTexture.magFilter=Un):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Rn,G.map.depthTexture.magFilter=Rn)}G.camera.updateProjectionMatrix()}const fe=G.map.isWebGLCubeRenderTarget?6:1;for(let de=0;de<fe;de++){if(G.map.isWebGLCubeRenderTarget)r.setRenderTarget(G.map,de),r.clear();else{de===0&&(r.setRenderTarget(G.map),r.clear());const Te=G.getViewport(de);f.set(u.x*Te.x,u.y*Te.y,u.x*Te.z,u.y*Te.w),$.viewport(f)}if(B.isPointLight){const Te=G.camera,je=G.matrix,He=B.distance||Te.far;He!==Te.far&&(Te.far=He,Te.updateProjectionMatrix()),_o.setFromMatrixPosition(B.matrixWorld),Te.position.copy(_o),Gf.copy(Te.position),Gf.add(M1[de]),Te.up.copy(E1[de]),Te.lookAt(Gf),Te.updateMatrixWorld(),je.makeTranslation(-_o.x,-_o.y,-_o.z),h0.multiplyMatrices(Te.projectionMatrix,Te.matrixWorldInverse),G._frustum.setFromProjectionMatrix(h0,Te.coordinateSystem,Te.reversedDepth)}else G.updateMatrices(B);s=G.getFrustum(),P(F,Y,G.camera,B,this.type)}G.isPointLightShadow!==!0&&this.type===ya&&R(G,Y),G.needsUpdate=!1}v=this.type,b.needsUpdate=!1,r.setRenderTarget(w,C,O)};function R(N,F){const Y=e.update(T);x.defines.VSM_SAMPLES!==N.blurSamples&&(x.defines.VSM_SAMPLES=N.blurSamples,S.defines.VSM_SAMPLES=N.blurSamples,x.needsUpdate=!0,S.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new Ji(o.x,o.y,{format:Ca,type:Mr})),x.uniforms.shadow_pass.value=N.map.depthTexture,x.uniforms.resolution.value=N.mapSize,x.uniforms.radius.value=N.radius,r.setRenderTarget(N.mapPass),r.clear(),r.renderBufferDirect(F,null,Y,x,T,null),S.uniforms.shadow_pass.value=N.mapPass.texture,S.uniforms.resolution.value=N.mapSize,S.uniforms.radius.value=N.radius,r.setRenderTarget(N.map),r.clear(),r.renderBufferDirect(F,null,Y,S,T,null)}function I(N,F,Y,w){let C=null;const O=Y.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(O!==void 0)C=O;else if(C=Y.isPointLight===!0?p:d,r.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){const $=C.uuid,X=F.uuid;let ne=m[$];ne===void 0&&(ne={},m[$]=ne);let re=ne[X];re===void 0&&(re=C.clone(),ne[X]=re,F.addEventListener("dispose",D)),C=re}if(C.visible=F.visible,C.wireframe=F.wireframe,w===ya?C.side=F.shadowSide!==null?F.shadowSide:F.side:C.side=F.shadowSide!==null?F.shadowSide:_[F.side],C.alphaMap=F.alphaMap,C.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,C.map=F.map,C.clipShadows=F.clipShadows,C.clippingPlanes=F.clippingPlanes,C.clipIntersection=F.clipIntersection,C.displacementMap=F.displacementMap,C.displacementScale=F.displacementScale,C.displacementBias=F.displacementBias,C.wireframeLinewidth=F.wireframeLinewidth,C.linewidth=F.linewidth,Y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const $=r.properties.get(C);$.light=Y}return C}function P(N,F,Y,w,C){if(N.visible===!1)return;if(N.layers.test(F.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&C===ya)&&(!N.frustumCulled||s.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,N.matrixWorld);const X=e.update(N),ne=N.material;if(Array.isArray(ne)){const re=X.groups;for(let B=0,G=re.length;B<G;B++){const te=re[B],fe=ne[te.materialIndex];if(fe&&fe.visible){const de=I(N,fe,w,C);N.onBeforeShadow(r,N,F,Y,X,de,te),r.renderBufferDirect(Y,null,X,de,N,te),N.onAfterShadow(r,N,F,Y,X,de,te)}}}else if(ne.visible){const re=I(N,ne,w,C);N.onBeforeShadow(r,N,F,Y,X,re,null),r.renderBufferDirect(Y,null,X,re,N,null),N.onAfterShadow(r,N,F,Y,X,re,null)}}const $=N.children;for(let X=0,ne=$.length;X<ne;X++)P($[X],F,Y,w,C)}function D(N){N.target.removeEventListener("dispose",D);for(const Y in m){const w=m[Y],C=N.target.uuid;C in w&&(w[C].dispose(),delete w[C])}}}const w1={[ad]:od,[ld]:fd,[ud]:dd,[wa]:cd,[od]:ad,[fd]:ld,[dd]:ud,[cd]:wa};function A1(r,e){function n(){let k=!1;const we=new nn;let _e=null;const Re=new nn(0,0,0,0);return{setMask:function(he){_e!==he&&!k&&(r.colorMask(he,he,he,he),_e=he)},setLocked:function(he){k=he},setClear:function(he,ue,Se,Ze,Ut){Ut===!0&&(he*=Ze,ue*=Ze,Se*=Ze),we.set(he,ue,Se,Ze),Re.equals(we)===!1&&(r.clearColor(he,ue,Se,Ze),Re.copy(we))},reset:function(){k=!1,_e=null,Re.set(-1,0,0,0)}}}function s(){let k=!1,we=!1,_e=null,Re=null,he=null;return{setReversed:function(ue){if(we!==ue){const Se=e.get("EXT_clip_control");ue?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),we=ue;const Ze=he;he=null,this.setClear(Ze)}},getReversed:function(){return we},setTest:function(ue){ue?ce(r.DEPTH_TEST):Ne(r.DEPTH_TEST)},setMask:function(ue){_e!==ue&&!k&&(r.depthMask(ue),_e=ue)},setFunc:function(ue){if(we&&(ue=w1[ue]),Re!==ue){switch(ue){case ad:r.depthFunc(r.NEVER);break;case od:r.depthFunc(r.ALWAYS);break;case ld:r.depthFunc(r.LESS);break;case wa:r.depthFunc(r.LEQUAL);break;case ud:r.depthFunc(r.EQUAL);break;case cd:r.depthFunc(r.GEQUAL);break;case fd:r.depthFunc(r.GREATER);break;case dd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Re=ue}},setLocked:function(ue){k=ue},setClear:function(ue){he!==ue&&(we&&(ue=1-ue),r.clearDepth(ue),he=ue)},reset:function(){k=!1,_e=null,Re=null,he=null,we=!1}}}function o(){let k=!1,we=null,_e=null,Re=null,he=null,ue=null,Se=null,Ze=null,Ut=null;return{setTest:function(yt){k||(yt?ce(r.STENCIL_TEST):Ne(r.STENCIL_TEST))},setMask:function(yt){we!==yt&&!k&&(r.stencilMask(yt),we=yt)},setFunc:function(yt,Kn,kn){(_e!==yt||Re!==Kn||he!==kn)&&(r.stencilFunc(yt,Kn,kn),_e=yt,Re=Kn,he=kn)},setOp:function(yt,Kn,kn){(ue!==yt||Se!==Kn||Ze!==kn)&&(r.stencilOp(yt,Kn,kn),ue=yt,Se=Kn,Ze=kn)},setLocked:function(yt){k=yt},setClear:function(yt){Ut!==yt&&(r.clearStencil(yt),Ut=yt)},reset:function(){k=!1,we=null,_e=null,Re=null,he=null,ue=null,Se=null,Ze=null,Ut=null}}}const u=new n,f=new s,d=new o,p=new WeakMap,m=new WeakMap;let g={},_={},x=new WeakMap,S=[],M=null,T=!1,b=null,v=null,R=null,I=null,P=null,D=null,N=null,F=new Ot(0,0,0),Y=0,w=!1,C=null,O=null,$=null,X=null,ne=null;const re=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,G=0;const te=r.getParameter(r.VERSION);te.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(te)[1]),B=G>=1):te.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),B=G>=2);let fe=null,de={};const Te=r.getParameter(r.SCISSOR_BOX),je=r.getParameter(r.VIEWPORT),He=new nn().fromArray(Te),st=new nn().fromArray(je);function Tt(k,we,_e,Re){const he=new Uint8Array(4),ue=r.createTexture();r.bindTexture(k,ue),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Se=0;Se<_e;Se++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(we,0,r.RGBA,1,1,Re,0,r.RGBA,r.UNSIGNED_BYTE,he):r.texImage2D(we+Se,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,he);return ue}const oe={};oe[r.TEXTURE_2D]=Tt(r.TEXTURE_2D,r.TEXTURE_2D,1),oe[r.TEXTURE_CUBE_MAP]=Tt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[r.TEXTURE_2D_ARRAY]=Tt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),oe[r.TEXTURE_3D]=Tt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),u.setClear(0,0,0,1),f.setClear(1),d.setClear(0),ce(r.DEPTH_TEST),f.setFunc(wa),Ke(!1),Vt(_g),ce(r.CULL_FACE),Ct(br);function ce(k){g[k]!==!0&&(r.enable(k),g[k]=!0)}function Ne(k){g[k]!==!1&&(r.disable(k),g[k]=!1)}function $e(k,we){return _[k]!==we?(r.bindFramebuffer(k,we),_[k]=we,k===r.DRAW_FRAMEBUFFER&&(_[r.FRAMEBUFFER]=we),k===r.FRAMEBUFFER&&(_[r.DRAW_FRAMEBUFFER]=we),!0):!1}function Ie(k,we){let _e=S,Re=!1;if(k){_e=x.get(we),_e===void 0&&(_e=[],x.set(we,_e));const he=k.textures;if(_e.length!==he.length||_e[0]!==r.COLOR_ATTACHMENT0){for(let ue=0,Se=he.length;ue<Se;ue++)_e[ue]=r.COLOR_ATTACHMENT0+ue;_e.length=he.length,Re=!0}}else _e[0]!==r.BACK&&(_e[0]=r.BACK,Re=!0);Re&&r.drawBuffers(_e)}function gt(k){return M!==k?(r.useProgram(k),M=k,!0):!1}const jt={[Es]:r.FUNC_ADD,[PS]:r.FUNC_SUBTRACT,[LS]:r.FUNC_REVERSE_SUBTRACT};jt[IS]=r.MIN,jt[DS]=r.MAX;const tt={[NS]:r.ZERO,[US]:r.ONE,[FS]:r.SRC_COLOR,[rd]:r.SRC_ALPHA,[HS]:r.SRC_ALPHA_SATURATE,[kS]:r.DST_COLOR,[zS]:r.DST_ALPHA,[OS]:r.ONE_MINUS_SRC_COLOR,[sd]:r.ONE_MINUS_SRC_ALPHA,[VS]:r.ONE_MINUS_DST_COLOR,[BS]:r.ONE_MINUS_DST_ALPHA,[GS]:r.CONSTANT_COLOR,[WS]:r.ONE_MINUS_CONSTANT_COLOR,[XS]:r.CONSTANT_ALPHA,[qS]:r.ONE_MINUS_CONSTANT_ALPHA};function Ct(k,we,_e,Re,he,ue,Se,Ze,Ut,yt){if(k===br){T===!0&&(Ne(r.BLEND),T=!1);return}if(T===!1&&(ce(r.BLEND),T=!0),k!==RS){if(k!==b||yt!==w){if((v!==Es||P!==Es)&&(r.blendEquation(r.FUNC_ADD),v=Es,P=Es),yt)switch(k){case Ea:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case vg:r.blendFunc(r.ONE,r.ONE);break;case xg:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Sg:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:At("WebGLState: Invalid blending: ",k);break}else switch(k){case Ea:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case vg:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case xg:At("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sg:At("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:At("WebGLState: Invalid blending: ",k);break}R=null,I=null,D=null,N=null,F.set(0,0,0),Y=0,b=k,w=yt}return}he=he||we,ue=ue||_e,Se=Se||Re,(we!==v||he!==P)&&(r.blendEquationSeparate(jt[we],jt[he]),v=we,P=he),(_e!==R||Re!==I||ue!==D||Se!==N)&&(r.blendFuncSeparate(tt[_e],tt[Re],tt[ue],tt[Se]),R=_e,I=Re,D=ue,N=Se),(Ze.equals(F)===!1||Ut!==Y)&&(r.blendColor(Ze.r,Ze.g,Ze.b,Ut),F.copy(Ze),Y=Ut),b=k,w=!1}function Rt(k,we){k.side===Li?Ne(r.CULL_FACE):ce(r.CULL_FACE);let _e=k.side===$n;we&&(_e=!_e),Ke(_e),k.blending===Ea&&k.transparent===!1?Ct(br):Ct(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),f.setFunc(k.depthFunc),f.setTest(k.depthTest),f.setMask(k.depthWrite),u.setMask(k.colorWrite);const Re=k.stencilWrite;d.setTest(Re),Re&&(d.setMask(k.stencilWriteMask),d.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),d.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Xt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ce(r.SAMPLE_ALPHA_TO_COVERAGE):Ne(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ke(k){C!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),C=k)}function Vt(k){k!==wS?(ce(r.CULL_FACE),k!==O&&(k===_g?r.cullFace(r.BACK):k===AS?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ne(r.CULL_FACE),O=k}function z(k){k!==$&&(B&&r.lineWidth(k),$=k)}function Xt(k,we,_e){k?(ce(r.POLYGON_OFFSET_FILL),(X!==we||ne!==_e)&&(r.polygonOffset(we,_e),X=we,ne=_e)):Ne(r.POLYGON_OFFSET_FILL)}function lt(k){k?ce(r.SCISSOR_TEST):Ne(r.SCISSOR_TEST)}function _t(k){k===void 0&&(k=r.TEXTURE0+re-1),fe!==k&&(r.activeTexture(k),fe=k)}function ze(k,we,_e){_e===void 0&&(fe===null?_e=r.TEXTURE0+re-1:_e=fe);let Re=de[_e];Re===void 0&&(Re={type:void 0,texture:void 0},de[_e]=Re),(Re.type!==k||Re.texture!==we)&&(fe!==_e&&(r.activeTexture(_e),fe=_e),r.bindTexture(k,we||oe[k]),Re.type=k,Re.texture=we)}function L(){const k=de[fe];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function y(){try{r.compressedTexImage2D(...arguments)}catch(k){At("WebGLState:",k)}}function V(){try{r.compressedTexImage3D(...arguments)}catch(k){At("WebGLState:",k)}}function se(){try{r.texSubImage2D(...arguments)}catch(k){At("WebGLState:",k)}}function ae(){try{r.texSubImage3D(...arguments)}catch(k){At("WebGLState:",k)}}function ie(){try{r.compressedTexSubImage2D(...arguments)}catch(k){At("WebGLState:",k)}}function Be(){try{r.compressedTexSubImage3D(...arguments)}catch(k){At("WebGLState:",k)}}function ve(){try{r.texStorage2D(...arguments)}catch(k){At("WebGLState:",k)}}function Ue(){try{r.texStorage3D(...arguments)}catch(k){At("WebGLState:",k)}}function qe(){try{r.texImage2D(...arguments)}catch(k){At("WebGLState:",k)}}function me(){try{r.texImage3D(...arguments)}catch(k){At("WebGLState:",k)}}function xe(k){He.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),He.copy(k))}function Ce(k){st.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),st.copy(k))}function Fe(k,we){let _e=m.get(we);_e===void 0&&(_e=new WeakMap,m.set(we,_e));let Re=_e.get(k);Re===void 0&&(Re=r.getUniformBlockIndex(we,k.name),_e.set(k,Re))}function ye(k,we){const Re=m.get(we).get(k);p.get(we)!==Re&&(r.uniformBlockBinding(we,Re,k.__bindingPointIndex),p.set(we,Re))}function nt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),f.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),g={},fe=null,de={},_={},x=new WeakMap,S=[],M=null,T=!1,b=null,v=null,R=null,I=null,P=null,D=null,N=null,F=new Ot(0,0,0),Y=0,w=!1,C=null,O=null,$=null,X=null,ne=null,He.set(0,0,r.canvas.width,r.canvas.height),st.set(0,0,r.canvas.width,r.canvas.height),u.reset(),f.reset(),d.reset()}return{buffers:{color:u,depth:f,stencil:d},enable:ce,disable:Ne,bindFramebuffer:$e,drawBuffers:Ie,useProgram:gt,setBlending:Ct,setMaterial:Rt,setFlipSided:Ke,setCullFace:Vt,setLineWidth:z,setPolygonOffset:Xt,setScissorTest:lt,activeTexture:_t,bindTexture:ze,unbindTexture:L,compressedTexImage2D:y,compressedTexImage3D:V,texImage2D:qe,texImage3D:me,updateUBOMapping:Fe,uniformBlockBinding:ye,texStorage2D:ve,texStorage3D:Ue,texSubImage2D:se,texSubImage3D:ae,compressedTexSubImage2D:ie,compressedTexSubImage3D:Be,scissor:xe,viewport:Ce,reset:nt}}function C1(r,e,n,s,o,u,f){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new kt,g=new WeakMap;let _;const x=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(L,y){return S?new OffscreenCanvas(L,y):pu("canvas")}function T(L,y,V){let se=1;const ae=ze(L);if((ae.width>V||ae.height>V)&&(se=V/Math.max(ae.width,ae.height)),se<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ie=Math.floor(se*ae.width),Be=Math.floor(se*ae.height);_===void 0&&(_=M(ie,Be));const ve=y?M(ie,Be):_;return ve.width=ie,ve.height=Be,ve.getContext("2d").drawImage(L,0,0,ie,Be),et("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ie+"x"+Be+")."),ve}else return"data"in L&&et("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),L;return L}function b(L){return L.generateMipmaps}function v(L){r.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function I(L,y,V,se,ae=!1){if(L!==null){if(r[L]!==void 0)return r[L];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ie=y;if(y===r.RED&&(V===r.FLOAT&&(ie=r.R32F),V===r.HALF_FLOAT&&(ie=r.R16F),V===r.UNSIGNED_BYTE&&(ie=r.R8)),y===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(ie=r.R8UI),V===r.UNSIGNED_SHORT&&(ie=r.R16UI),V===r.UNSIGNED_INT&&(ie=r.R32UI),V===r.BYTE&&(ie=r.R8I),V===r.SHORT&&(ie=r.R16I),V===r.INT&&(ie=r.R32I)),y===r.RG&&(V===r.FLOAT&&(ie=r.RG32F),V===r.HALF_FLOAT&&(ie=r.RG16F),V===r.UNSIGNED_BYTE&&(ie=r.RG8)),y===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(ie=r.RG8UI),V===r.UNSIGNED_SHORT&&(ie=r.RG16UI),V===r.UNSIGNED_INT&&(ie=r.RG32UI),V===r.BYTE&&(ie=r.RG8I),V===r.SHORT&&(ie=r.RG16I),V===r.INT&&(ie=r.RG32I)),y===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(ie=r.RGB8UI),V===r.UNSIGNED_SHORT&&(ie=r.RGB16UI),V===r.UNSIGNED_INT&&(ie=r.RGB32UI),V===r.BYTE&&(ie=r.RGB8I),V===r.SHORT&&(ie=r.RGB16I),V===r.INT&&(ie=r.RGB32I)),y===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(ie=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(ie=r.RGBA16UI),V===r.UNSIGNED_INT&&(ie=r.RGBA32UI),V===r.BYTE&&(ie=r.RGBA8I),V===r.SHORT&&(ie=r.RGBA16I),V===r.INT&&(ie=r.RGBA32I)),y===r.RGB&&(V===r.UNSIGNED_INT_5_9_9_9_REV&&(ie=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&(ie=r.R11F_G11F_B10F)),y===r.RGBA){const Be=ae?du:Et.getTransfer(se);V===r.FLOAT&&(ie=r.RGBA32F),V===r.HALF_FLOAT&&(ie=r.RGBA16F),V===r.UNSIGNED_BYTE&&(ie=Be===Bt?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(ie=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(ie=r.RGB5_A1)}return(ie===r.R16F||ie===r.R32F||ie===r.RG16F||ie===r.RG32F||ie===r.RGBA16F||ie===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function P(L,y){let V;return L?y===null||y===tr||y===To?V=r.DEPTH24_STENCIL8:y===Zi?V=r.DEPTH32F_STENCIL8:y===Eo&&(V=r.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===tr||y===To?V=r.DEPTH_COMPONENT24:y===Zi?V=r.DEPTH_COMPONENT32F:y===Eo&&(V=r.DEPTH_COMPONENT16),V}function D(L,y){return b(L)===!0||L.isFramebufferTexture&&L.minFilter!==Rn&&L.minFilter!==Un?Math.log2(Math.max(y.width,y.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?y.mipmaps.length:1}function N(L){const y=L.target;y.removeEventListener("dispose",N),Y(y),y.isVideoTexture&&g.delete(y)}function F(L){const y=L.target;y.removeEventListener("dispose",F),C(y)}function Y(L){const y=s.get(L);if(y.__webglInit===void 0)return;const V=L.source,se=x.get(V);if(se){const ae=se[y.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&w(L),Object.keys(se).length===0&&x.delete(V)}s.remove(L)}function w(L){const y=s.get(L);r.deleteTexture(y.__webglTexture);const V=L.source,se=x.get(V);delete se[y.__cacheKey],f.memory.textures--}function C(L){const y=s.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),s.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(y.__webglFramebuffer[se]))for(let ae=0;ae<y.__webglFramebuffer[se].length;ae++)r.deleteFramebuffer(y.__webglFramebuffer[se][ae]);else r.deleteFramebuffer(y.__webglFramebuffer[se]);y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer[se])}else{if(Array.isArray(y.__webglFramebuffer))for(let se=0;se<y.__webglFramebuffer.length;se++)r.deleteFramebuffer(y.__webglFramebuffer[se]);else r.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&r.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let se=0;se<y.__webglColorRenderbuffer.length;se++)y.__webglColorRenderbuffer[se]&&r.deleteRenderbuffer(y.__webglColorRenderbuffer[se]);y.__webglDepthRenderbuffer&&r.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const V=L.textures;for(let se=0,ae=V.length;se<ae;se++){const ie=s.get(V[se]);ie.__webglTexture&&(r.deleteTexture(ie.__webglTexture),f.memory.textures--),s.remove(V[se])}s.remove(L)}let O=0;function $(){O=0}function X(){const L=O;return L>=o.maxTextures&&et("WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+o.maxTextures),O+=1,L}function ne(L){const y=[];return y.push(L.wrapS),y.push(L.wrapT),y.push(L.wrapR||0),y.push(L.magFilter),y.push(L.minFilter),y.push(L.anisotropy),y.push(L.internalFormat),y.push(L.format),y.push(L.type),y.push(L.generateMipmaps),y.push(L.premultiplyAlpha),y.push(L.flipY),y.push(L.unpackAlignment),y.push(L.colorSpace),y.join()}function re(L,y){const V=s.get(L);if(L.isVideoTexture&&lt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){const se=L.image;if(se===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(V,L,y);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+y)}function B(L,y){const V=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){oe(V,L,y);return}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+y)}function G(L,y){const V=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){oe(V,L,y);return}n.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+y)}function te(L,y){const V=s.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&V.__version!==L.version){ce(V,L,y);return}n.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+y)}const fe={[md]:r.REPEAT,[Sr]:r.CLAMP_TO_EDGE,[gd]:r.MIRRORED_REPEAT},de={[Rn]:r.NEAREST,[$S]:r.NEAREST_MIPMAP_NEAREST,[Fl]:r.NEAREST_MIPMAP_LINEAR,[Un]:r.LINEAR,[hf]:r.LINEAR_MIPMAP_NEAREST,[ws]:r.LINEAR_MIPMAP_LINEAR},Te={[JS]:r.NEVER,[rb]:r.ALWAYS,[eb]:r.LESS,[ph]:r.LEQUAL,[tb]:r.EQUAL,[mh]:r.GEQUAL,[nb]:r.GREATER,[ib]:r.NOTEQUAL};function je(L,y){if(y.type===Zi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Un||y.magFilter===hf||y.magFilter===Fl||y.magFilter===ws||y.minFilter===Un||y.minFilter===hf||y.minFilter===Fl||y.minFilter===ws)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,fe[y.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,fe[y.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,fe[y.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,de[y.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,de[y.minFilter]),y.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,Te[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Rn||y.minFilter!==Fl&&y.minFilter!==ws||y.type===Zi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||s.get(y).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,o.getMaxAnisotropy())),s.get(y).__currentAnisotropy=y.anisotropy}}}function He(L,y){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,y.addEventListener("dispose",N));const se=y.source;let ae=x.get(se);ae===void 0&&(ae={},x.set(se,ae));const ie=ne(y);if(ie!==L.__cacheKey){ae[ie]===void 0&&(ae[ie]={texture:r.createTexture(),usedTimes:0},f.memory.textures++,V=!0),ae[ie].usedTimes++;const Be=ae[L.__cacheKey];Be!==void 0&&(ae[L.__cacheKey].usedTimes--,Be.usedTimes===0&&w(y)),L.__cacheKey=ie,L.__webglTexture=ae[ie].texture}return V}function st(L,y,V){return Math.floor(Math.floor(L/V)/y)}function Tt(L,y,V,se){const ie=L.updateRanges;if(ie.length===0)n.texSubImage2D(r.TEXTURE_2D,0,0,0,y.width,y.height,V,se,y.data);else{ie.sort((me,xe)=>me.start-xe.start);let Be=0;for(let me=1;me<ie.length;me++){const xe=ie[Be],Ce=ie[me],Fe=xe.start+xe.count,ye=st(Ce.start,y.width,4),nt=st(xe.start,y.width,4);Ce.start<=Fe+1&&ye===nt&&st(Ce.start+Ce.count-1,y.width,4)===ye?xe.count=Math.max(xe.count,Ce.start+Ce.count-xe.start):(++Be,ie[Be]=Ce)}ie.length=Be+1;const ve=r.getParameter(r.UNPACK_ROW_LENGTH),Ue=r.getParameter(r.UNPACK_SKIP_PIXELS),qe=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,y.width);for(let me=0,xe=ie.length;me<xe;me++){const Ce=ie[me],Fe=Math.floor(Ce.start/4),ye=Math.ceil(Ce.count/4),nt=Fe%y.width,k=Math.floor(Fe/y.width),we=ye,_e=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,nt),r.pixelStorei(r.UNPACK_SKIP_ROWS,k),n.texSubImage2D(r.TEXTURE_2D,0,nt,k,we,_e,V,se,y.data)}L.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,ve),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ue),r.pixelStorei(r.UNPACK_SKIP_ROWS,qe)}}function oe(L,y,V){let se=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(se=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&(se=r.TEXTURE_3D);const ae=He(L,y),ie=y.source;n.bindTexture(se,L.__webglTexture,r.TEXTURE0+V);const Be=s.get(ie);if(ie.version!==Be.__version||ae===!0){n.activeTexture(r.TEXTURE0+V);const ve=Et.getPrimaries(Et.workingColorSpace),Ue=y.colorSpace===jr?null:Et.getPrimaries(y.colorSpace),qe=y.colorSpace===jr||ve===Ue?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let me=T(y.image,!1,o.maxTextureSize);me=_t(y,me);const xe=u.convert(y.format,y.colorSpace),Ce=u.convert(y.type);let Fe=I(y.internalFormat,xe,Ce,y.colorSpace,y.isVideoTexture);je(se,y);let ye;const nt=y.mipmaps,k=y.isVideoTexture!==!0,we=Be.__version===void 0||ae===!0,_e=ie.dataReady,Re=D(y,me);if(y.isDepthTexture)Fe=P(y.format===As,y.type),we&&(k?n.texStorage2D(r.TEXTURE_2D,1,Fe,me.width,me.height):n.texImage2D(r.TEXTURE_2D,0,Fe,me.width,me.height,0,xe,Ce,null));else if(y.isDataTexture)if(nt.length>0){k&&we&&n.texStorage2D(r.TEXTURE_2D,Re,Fe,nt[0].width,nt[0].height);for(let he=0,ue=nt.length;he<ue;he++)ye=nt[he],k?_e&&n.texSubImage2D(r.TEXTURE_2D,he,0,0,ye.width,ye.height,xe,Ce,ye.data):n.texImage2D(r.TEXTURE_2D,he,Fe,ye.width,ye.height,0,xe,Ce,ye.data);y.generateMipmaps=!1}else k?(we&&n.texStorage2D(r.TEXTURE_2D,Re,Fe,me.width,me.height),_e&&Tt(y,me,xe,Ce)):n.texImage2D(r.TEXTURE_2D,0,Fe,me.width,me.height,0,xe,Ce,me.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){k&&we&&n.texStorage3D(r.TEXTURE_2D_ARRAY,Re,Fe,nt[0].width,nt[0].height,me.depth);for(let he=0,ue=nt.length;he<ue;he++)if(ye=nt[he],y.format!==Si)if(xe!==null)if(k){if(_e)if(y.layerUpdates.size>0){const Se=Wg(ye.width,ye.height,y.format,y.type);for(const Ze of y.layerUpdates){const Ut=ye.data.subarray(Ze*Se/ye.data.BYTES_PER_ELEMENT,(Ze+1)*Se/ye.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,he,0,0,Ze,ye.width,ye.height,1,xe,Ut)}y.clearLayerUpdates()}else n.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,he,0,0,0,ye.width,ye.height,me.depth,xe,ye.data)}else n.compressedTexImage3D(r.TEXTURE_2D_ARRAY,he,Fe,ye.width,ye.height,me.depth,0,ye.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?_e&&n.texSubImage3D(r.TEXTURE_2D_ARRAY,he,0,0,0,ye.width,ye.height,me.depth,xe,Ce,ye.data):n.texImage3D(r.TEXTURE_2D_ARRAY,he,Fe,ye.width,ye.height,me.depth,0,xe,Ce,ye.data)}else{k&&we&&n.texStorage2D(r.TEXTURE_2D,Re,Fe,nt[0].width,nt[0].height);for(let he=0,ue=nt.length;he<ue;he++)ye=nt[he],y.format!==Si?xe!==null?k?_e&&n.compressedTexSubImage2D(r.TEXTURE_2D,he,0,0,ye.width,ye.height,xe,ye.data):n.compressedTexImage2D(r.TEXTURE_2D,he,Fe,ye.width,ye.height,0,ye.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?_e&&n.texSubImage2D(r.TEXTURE_2D,he,0,0,ye.width,ye.height,xe,Ce,ye.data):n.texImage2D(r.TEXTURE_2D,he,Fe,ye.width,ye.height,0,xe,Ce,ye.data)}else if(y.isDataArrayTexture)if(k){if(we&&n.texStorage3D(r.TEXTURE_2D_ARRAY,Re,Fe,me.width,me.height,me.depth),_e)if(y.layerUpdates.size>0){const he=Wg(me.width,me.height,y.format,y.type);for(const ue of y.layerUpdates){const Se=me.data.subarray(ue*he/me.data.BYTES_PER_ELEMENT,(ue+1)*he/me.data.BYTES_PER_ELEMENT);n.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ue,me.width,me.height,1,xe,Ce,Se)}y.clearLayerUpdates()}else n.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,xe,Ce,me.data)}else n.texImage3D(r.TEXTURE_2D_ARRAY,0,Fe,me.width,me.height,me.depth,0,xe,Ce,me.data);else if(y.isData3DTexture)k?(we&&n.texStorage3D(r.TEXTURE_3D,Re,Fe,me.width,me.height,me.depth),_e&&n.texSubImage3D(r.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,xe,Ce,me.data)):n.texImage3D(r.TEXTURE_3D,0,Fe,me.width,me.height,me.depth,0,xe,Ce,me.data);else if(y.isFramebufferTexture){if(we)if(k)n.texStorage2D(r.TEXTURE_2D,Re,Fe,me.width,me.height);else{let he=me.width,ue=me.height;for(let Se=0;Se<Re;Se++)n.texImage2D(r.TEXTURE_2D,Se,Fe,he,ue,0,xe,Ce,null),he>>=1,ue>>=1}}else if(nt.length>0){if(k&&we){const he=ze(nt[0]);n.texStorage2D(r.TEXTURE_2D,Re,Fe,he.width,he.height)}for(let he=0,ue=nt.length;he<ue;he++)ye=nt[he],k?_e&&n.texSubImage2D(r.TEXTURE_2D,he,0,0,xe,Ce,ye):n.texImage2D(r.TEXTURE_2D,he,Fe,xe,Ce,ye);y.generateMipmaps=!1}else if(k){if(we){const he=ze(me);n.texStorage2D(r.TEXTURE_2D,Re,Fe,he.width,he.height)}_e&&n.texSubImage2D(r.TEXTURE_2D,0,0,0,xe,Ce,me)}else n.texImage2D(r.TEXTURE_2D,0,Fe,xe,Ce,me);b(y)&&v(se),Be.__version=ie.version,y.onUpdate&&y.onUpdate(y)}L.__version=y.version}function ce(L,y,V){if(y.image.length!==6)return;const se=He(L,y),ae=y.source;n.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+V);const ie=s.get(ae);if(ae.version!==ie.__version||se===!0){n.activeTexture(r.TEXTURE0+V);const Be=Et.getPrimaries(Et.workingColorSpace),ve=y.colorSpace===jr?null:Et.getPrimaries(y.colorSpace),Ue=y.colorSpace===jr||Be===ve?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const qe=y.isCompressedTexture||y.image[0].isCompressedTexture,me=y.image[0]&&y.image[0].isDataTexture,xe=[];for(let ue=0;ue<6;ue++)!qe&&!me?xe[ue]=T(y.image[ue],!0,o.maxCubemapSize):xe[ue]=me?y.image[ue].image:y.image[ue],xe[ue]=_t(y,xe[ue]);const Ce=xe[0],Fe=u.convert(y.format,y.colorSpace),ye=u.convert(y.type),nt=I(y.internalFormat,Fe,ye,y.colorSpace),k=y.isVideoTexture!==!0,we=ie.__version===void 0||se===!0,_e=ae.dataReady;let Re=D(y,Ce);je(r.TEXTURE_CUBE_MAP,y);let he;if(qe){k&&we&&n.texStorage2D(r.TEXTURE_CUBE_MAP,Re,nt,Ce.width,Ce.height);for(let ue=0;ue<6;ue++){he=xe[ue].mipmaps;for(let Se=0;Se<he.length;Se++){const Ze=he[Se];y.format!==Si?Fe!==null?k?_e&&n.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Se,0,0,Ze.width,Ze.height,Fe,Ze.data):n.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Se,nt,Ze.width,Ze.height,0,Ze.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?_e&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Se,0,0,Ze.width,Ze.height,Fe,ye,Ze.data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Se,nt,Ze.width,Ze.height,0,Fe,ye,Ze.data)}}}else{if(he=y.mipmaps,k&&we){he.length>0&&Re++;const ue=ze(xe[0]);n.texStorage2D(r.TEXTURE_CUBE_MAP,Re,nt,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(me){k?_e&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,xe[ue].width,xe[ue].height,Fe,ye,xe[ue].data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,nt,xe[ue].width,xe[ue].height,0,Fe,ye,xe[ue].data);for(let Se=0;Se<he.length;Se++){const Ut=he[Se].image[ue].image;k?_e&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Se+1,0,0,Ut.width,Ut.height,Fe,ye,Ut.data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Se+1,nt,Ut.width,Ut.height,0,Fe,ye,Ut.data)}}else{k?_e&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Fe,ye,xe[ue]):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,nt,Fe,ye,xe[ue]);for(let Se=0;Se<he.length;Se++){const Ze=he[Se];k?_e&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Se+1,0,0,Fe,ye,Ze.image[ue]):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Se+1,nt,Fe,ye,Ze.image[ue])}}}b(y)&&v(r.TEXTURE_CUBE_MAP),ie.__version=ae.version,y.onUpdate&&y.onUpdate(y)}L.__version=y.version}function Ne(L,y,V,se,ae,ie){const Be=u.convert(V.format,V.colorSpace),ve=u.convert(V.type),Ue=I(V.internalFormat,Be,ve,V.colorSpace),qe=s.get(y),me=s.get(V);if(me.__renderTarget=y,!qe.__hasExternalTextures){const xe=Math.max(1,y.width>>ie),Ce=Math.max(1,y.height>>ie);ae===r.TEXTURE_3D||ae===r.TEXTURE_2D_ARRAY?n.texImage3D(ae,ie,Ue,xe,Ce,y.depth,0,Be,ve,null):n.texImage2D(ae,ie,Ue,xe,Ce,0,Be,ve,null)}n.bindFramebuffer(r.FRAMEBUFFER,L),Xt(y)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,ae,me.__webglTexture,0,z(y)):(ae===r.TEXTURE_2D||ae>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,se,ae,me.__webglTexture,ie),n.bindFramebuffer(r.FRAMEBUFFER,null)}function $e(L,y,V){if(r.bindRenderbuffer(r.RENDERBUFFER,L),y.depthBuffer){const se=y.depthTexture,ae=se&&se.isDepthTexture?se.type:null,ie=P(y.stencilBuffer,ae),Be=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Xt(y)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,z(y),ie,y.width,y.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,z(y),ie,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,ie,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Be,r.RENDERBUFFER,L)}else{const se=y.textures;for(let ae=0;ae<se.length;ae++){const ie=se[ae],Be=u.convert(ie.format,ie.colorSpace),ve=u.convert(ie.type),Ue=I(ie.internalFormat,Be,ve,ie.colorSpace);Xt(y)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,z(y),Ue,y.width,y.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,z(y),Ue,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,Ue,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ie(L,y,V){const se=y.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(r.FRAMEBUFFER,L),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ae=s.get(y.depthTexture);if(ae.__renderTarget=y,(!ae.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),se){if(ae.__webglInit===void 0&&(ae.__webglInit=!0,y.depthTexture.addEventListener("dispose",N)),ae.__webglTexture===void 0){ae.__webglTexture=r.createTexture(),n.bindTexture(r.TEXTURE_CUBE_MAP,ae.__webglTexture),je(r.TEXTURE_CUBE_MAP,y.depthTexture);const qe=u.convert(y.depthTexture.format),me=u.convert(y.depthTexture.type);let xe;y.depthTexture.format===Er?xe=r.DEPTH_COMPONENT24:y.depthTexture.format===As&&(xe=r.DEPTH24_STENCIL8);for(let Ce=0;Ce<6;Ce++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,xe,y.width,y.height,0,qe,me,null)}}else re(y.depthTexture,0);const ie=ae.__webglTexture,Be=z(y),ve=se?r.TEXTURE_CUBE_MAP_POSITIVE_X+V:r.TEXTURE_2D,Ue=y.depthTexture.format===As?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(y.depthTexture.format===Er)Xt(y)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ue,ve,ie,0,Be):r.framebufferTexture2D(r.FRAMEBUFFER,Ue,ve,ie,0);else if(y.depthTexture.format===As)Xt(y)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ue,ve,ie,0,Be):r.framebufferTexture2D(r.FRAMEBUFFER,Ue,ve,ie,0);else throw new Error("Unknown depthTexture format")}function gt(L){const y=s.get(L),V=L.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==L.depthTexture){const se=L.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),se){const ae=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,se.removeEventListener("dispose",ae)};se.addEventListener("dispose",ae),y.__depthDisposeCallback=ae}y.__boundDepthTexture=se}if(L.depthTexture&&!y.__autoAllocateDepthBuffer)if(V)for(let se=0;se<6;se++)Ie(y.__webglFramebuffer[se],L,se);else{const se=L.texture.mipmaps;se&&se.length>0?Ie(y.__webglFramebuffer[0],L,0):Ie(y.__webglFramebuffer,L,0)}else if(V){y.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(n.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[se]),y.__webglDepthbuffer[se]===void 0)y.__webglDepthbuffer[se]=r.createRenderbuffer(),$e(y.__webglDepthbuffer[se],L,!1);else{const ae=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer[se];r.bindRenderbuffer(r.RENDERBUFFER,ie),r.framebufferRenderbuffer(r.FRAMEBUFFER,ae,r.RENDERBUFFER,ie)}}else{const se=L.texture.mipmaps;if(se&&se.length>0?n.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[0]):n.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=r.createRenderbuffer(),$e(y.__webglDepthbuffer,L,!1);else{const ae=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ie),r.framebufferRenderbuffer(r.FRAMEBUFFER,ae,r.RENDERBUFFER,ie)}}n.bindFramebuffer(r.FRAMEBUFFER,null)}function jt(L,y,V){const se=s.get(L);y!==void 0&&Ne(se.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&gt(L)}function tt(L){const y=L.texture,V=s.get(L),se=s.get(y);L.addEventListener("dispose",F);const ae=L.textures,ie=L.isWebGLCubeRenderTarget===!0,Be=ae.length>1;if(Be||(se.__webglTexture===void 0&&(se.__webglTexture=r.createTexture()),se.__version=y.version,f.memory.textures++),ie){V.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer[ve]=[];for(let Ue=0;Ue<y.mipmaps.length;Ue++)V.__webglFramebuffer[ve][Ue]=r.createFramebuffer()}else V.__webglFramebuffer[ve]=r.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer=[];for(let ve=0;ve<y.mipmaps.length;ve++)V.__webglFramebuffer[ve]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(Be)for(let ve=0,Ue=ae.length;ve<Ue;ve++){const qe=s.get(ae[ve]);qe.__webglTexture===void 0&&(qe.__webglTexture=r.createTexture(),f.memory.textures++)}if(L.samples>0&&Xt(L)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ve=0;ve<ae.length;ve++){const Ue=ae[ve];V.__webglColorRenderbuffer[ve]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[ve]);const qe=u.convert(Ue.format,Ue.colorSpace),me=u.convert(Ue.type),xe=I(Ue.internalFormat,qe,me,Ue.colorSpace,L.isXRRenderTarget===!0),Ce=z(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ce,xe,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.RENDERBUFFER,V.__webglColorRenderbuffer[ve])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),$e(V.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ie){n.bindTexture(r.TEXTURE_CUBE_MAP,se.__webglTexture),je(r.TEXTURE_CUBE_MAP,y);for(let ve=0;ve<6;ve++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ue=0;Ue<y.mipmaps.length;Ue++)Ne(V.__webglFramebuffer[ve][Ue],L,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue);else Ne(V.__webglFramebuffer[ve],L,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);b(y)&&v(r.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Be){for(let ve=0,Ue=ae.length;ve<Ue;ve++){const qe=ae[ve],me=s.get(qe);let xe=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(xe=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),n.bindTexture(xe,me.__webglTexture),je(xe,qe),Ne(V.__webglFramebuffer,L,qe,r.COLOR_ATTACHMENT0+ve,xe,0),b(qe)&&v(xe)}n.unbindTexture()}else{let ve=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ve=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),n.bindTexture(ve,se.__webglTexture),je(ve,y),y.mipmaps&&y.mipmaps.length>0)for(let Ue=0;Ue<y.mipmaps.length;Ue++)Ne(V.__webglFramebuffer[Ue],L,y,r.COLOR_ATTACHMENT0,ve,Ue);else Ne(V.__webglFramebuffer,L,y,r.COLOR_ATTACHMENT0,ve,0);b(y)&&v(ve),n.unbindTexture()}L.depthBuffer&&gt(L)}function Ct(L){const y=L.textures;for(let V=0,se=y.length;V<se;V++){const ae=y[V];if(b(ae)){const ie=R(L),Be=s.get(ae).__webglTexture;n.bindTexture(ie,Be),v(ie),n.unbindTexture()}}}const Rt=[],Ke=[];function Vt(L){if(L.samples>0){if(Xt(L)===!1){const y=L.textures,V=L.width,se=L.height;let ae=r.COLOR_BUFFER_BIT;const ie=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Be=s.get(L),ve=y.length>1;if(ve)for(let qe=0;qe<y.length;qe++)n.bindFramebuffer(r.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+qe,r.RENDERBUFFER,null),n.bindFramebuffer(r.FRAMEBUFFER,Be.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+qe,r.TEXTURE_2D,null,0);n.bindFramebuffer(r.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer);const Ue=L.texture.mipmaps;Ue&&Ue.length>0?n.bindFramebuffer(r.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):n.bindFramebuffer(r.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let qe=0;qe<y.length;qe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ae|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ae|=r.STENCIL_BUFFER_BIT)),ve){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Be.__webglColorRenderbuffer[qe]);const me=s.get(y[qe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,me,0)}r.blitFramebuffer(0,0,V,se,0,0,V,se,ae,r.NEAREST),p===!0&&(Rt.length=0,Ke.length=0,Rt.push(r.COLOR_ATTACHMENT0+qe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Rt.push(ie),Ke.push(ie),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Ke)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Rt))}if(n.bindFramebuffer(r.READ_FRAMEBUFFER,null),n.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ve)for(let qe=0;qe<y.length;qe++){n.bindFramebuffer(r.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+qe,r.RENDERBUFFER,Be.__webglColorRenderbuffer[qe]);const me=s.get(y[qe]).__webglTexture;n.bindFramebuffer(r.FRAMEBUFFER,Be.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+qe,r.TEXTURE_2D,me,0)}n.bindFramebuffer(r.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&p){const y=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[y])}}}function z(L){return Math.min(o.maxSamples,L.samples)}function Xt(L){const y=s.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function lt(L){const y=f.render.frame;g.get(L)!==y&&(g.set(L,y),L.update())}function _t(L,y){const V=L.colorSpace,se=L.format,ae=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Ps&&V!==jr&&(Et.getTransfer(V)===Bt?(se!==Si||ae!==ui)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):At("WebGLTextures: Unsupported texture color space:",V)),y}function ze(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(m.width=L.naturalWidth||L.width,m.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(m.width=L.displayWidth,m.height=L.displayHeight):(m.width=L.width,m.height=L.height),m}this.allocateTextureUnit=X,this.resetTextureUnits=$,this.setTexture2D=re,this.setTexture2DArray=B,this.setTexture3D=G,this.setTextureCube=te,this.rebindTextures=jt,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=Xt,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function R1(r,e){function n(s,o=jr){let u;const f=Et.getTransfer(o);if(s===ui)return r.UNSIGNED_BYTE;if(s===uh)return r.UNSIGNED_SHORT_4_4_4_4;if(s===ch)return r.UNSIGNED_SHORT_5_5_5_1;if(s===Z0)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===Q0)return r.UNSIGNED_INT_10F_11F_11F_REV;if(s===$0)return r.BYTE;if(s===K0)return r.SHORT;if(s===Eo)return r.UNSIGNED_SHORT;if(s===lh)return r.INT;if(s===tr)return r.UNSIGNED_INT;if(s===Zi)return r.FLOAT;if(s===Mr)return r.HALF_FLOAT;if(s===J0)return r.ALPHA;if(s===e_)return r.RGB;if(s===Si)return r.RGBA;if(s===Er)return r.DEPTH_COMPONENT;if(s===As)return r.DEPTH_STENCIL;if(s===t_)return r.RED;if(s===fh)return r.RED_INTEGER;if(s===Ca)return r.RG;if(s===dh)return r.RG_INTEGER;if(s===hh)return r.RGBA_INTEGER;if(s===su||s===au||s===ou||s===lu)if(f===Bt)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===su)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===au)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===ou)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===lu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===su)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===au)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===ou)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===lu)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===_d||s===vd||s===xd||s===Sd)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===_d)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===vd)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===xd)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Sd)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===bd||s===yd||s===Md||s===Ed||s===Td||s===wd||s===Ad)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===bd||s===yd)return f===Bt?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Md)return f===Bt?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(s===Ed)return u.COMPRESSED_R11_EAC;if(s===Td)return u.COMPRESSED_SIGNED_R11_EAC;if(s===wd)return u.COMPRESSED_RG11_EAC;if(s===Ad)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Cd||s===Rd||s===Pd||s===Ld||s===Id||s===Dd||s===Nd||s===Ud||s===Fd||s===Od||s===zd||s===Bd||s===kd||s===Vd)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===Cd)return f===Bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Rd)return f===Bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Pd)return f===Bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Ld)return f===Bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Id)return f===Bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Dd)return f===Bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Nd)return f===Bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Ud)return f===Bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Fd)return f===Bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Od)return f===Bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===zd)return f===Bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Bd)return f===Bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===kd)return f===Bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Vd)return f===Bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Hd||s===Gd||s===Wd)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===Hd)return f===Bt?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Gd)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Wd)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Xd||s===qd||s===Yd||s===jd)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===Xd)return u.COMPRESSED_RED_RGTC1_EXT;if(s===qd)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Yd)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===jd)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===To?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:n}}const P1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L1=`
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

}`;class I1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const s=new p_(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,s=new bi({vertexShader:P1,fragmentShader:L1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new nr(new Fo(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class D1 extends La{constructor(e,n){super();const s=this;let o=null,u=1,f=null,d="local-floor",p=1,m=null,g=null,_=null,x=null,S=null,M=null;const T=typeof XRWebGLBinding<"u",b=new I1,v={},R=n.getContextAttributes();let I=null,P=null;const D=[],N=[],F=new kt;let Y=null;const w=new xi;w.viewport=new nn;const C=new xi;C.viewport=new nn;const O=[w,C],$=new Vb;let X=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let ce=D[oe];return ce===void 0&&(ce=new Ff,D[oe]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(oe){let ce=D[oe];return ce===void 0&&(ce=new Ff,D[oe]=ce),ce.getGripSpace()},this.getHand=function(oe){let ce=D[oe];return ce===void 0&&(ce=new Ff,D[oe]=ce),ce.getHandSpace()};function re(oe){const ce=N.indexOf(oe.inputSource);if(ce===-1)return;const Ne=D[ce];Ne!==void 0&&(Ne.update(oe.inputSource,oe.frame,m||f),Ne.dispatchEvent({type:oe.type,data:oe.inputSource}))}function B(){o.removeEventListener("select",re),o.removeEventListener("selectstart",re),o.removeEventListener("selectend",re),o.removeEventListener("squeeze",re),o.removeEventListener("squeezestart",re),o.removeEventListener("squeezeend",re),o.removeEventListener("end",B),o.removeEventListener("inputsourceschange",G);for(let oe=0;oe<D.length;oe++){const ce=N[oe];ce!==null&&(N[oe]=null,D[oe].disconnect(ce))}X=null,ne=null,b.reset();for(const oe in v)delete v[oe];e.setRenderTarget(I),S=null,x=null,_=null,o=null,P=null,Tt.stop(),s.isPresenting=!1,e.setPixelRatio(Y),e.setSize(F.width,F.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){u=oe,s.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){d=oe,s.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||f},this.setReferenceSpace=function(oe){m=oe},this.getBaseLayer=function(){return x!==null?x:S},this.getBinding=function(){return _===null&&T&&(_=new XRWebGLBinding(o,n)),_},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(oe){if(o=oe,o!==null){if(I=e.getRenderTarget(),o.addEventListener("select",re),o.addEventListener("selectstart",re),o.addEventListener("selectend",re),o.addEventListener("squeeze",re),o.addEventListener("squeezestart",re),o.addEventListener("squeezeend",re),o.addEventListener("end",B),o.addEventListener("inputsourceschange",G),R.xrCompatible!==!0&&await n.makeXRCompatible(),Y=e.getPixelRatio(),e.getSize(F),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,$e=null,Ie=null;R.depth&&(Ie=R.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Ne=R.stencil?As:Er,$e=R.stencil?To:tr);const gt={colorFormat:n.RGBA8,depthFormat:Ie,scaleFactor:u};_=this.getBinding(),x=_.createProjectionLayer(gt),o.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),P=new Ji(x.textureWidth,x.textureHeight,{format:Si,type:ui,depthTexture:new Co(x.textureWidth,x.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:R.stencil,colorSpace:e.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const Ne={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:u};S=new XRWebGLLayer(o,n,Ne),o.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),P=new Ji(S.framebufferWidth,S.framebufferHeight,{format:Si,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(p),m=null,f=await o.requestReferenceSpace(d),Tt.setContext(o),Tt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function G(oe){for(let ce=0;ce<oe.removed.length;ce++){const Ne=oe.removed[ce],$e=N.indexOf(Ne);$e>=0&&(N[$e]=null,D[$e].disconnect(Ne))}for(let ce=0;ce<oe.added.length;ce++){const Ne=oe.added[ce];let $e=N.indexOf(Ne);if($e===-1){for(let gt=0;gt<D.length;gt++)if(gt>=N.length){N.push(Ne),$e=gt;break}else if(N[gt]===null){N[gt]=Ne,$e=gt;break}if($e===-1)break}const Ie=D[$e];Ie&&Ie.connect(Ne)}}const te=new Q,fe=new Q;function de(oe,ce,Ne){te.setFromMatrixPosition(ce.matrixWorld),fe.setFromMatrixPosition(Ne.matrixWorld);const $e=te.distanceTo(fe),Ie=ce.projectionMatrix.elements,gt=Ne.projectionMatrix.elements,jt=Ie[14]/(Ie[10]-1),tt=Ie[14]/(Ie[10]+1),Ct=(Ie[9]+1)/Ie[5],Rt=(Ie[9]-1)/Ie[5],Ke=(Ie[8]-1)/Ie[0],Vt=(gt[8]+1)/gt[0],z=jt*Ke,Xt=jt*Vt,lt=$e/(-Ke+Vt),_t=lt*-Ke;if(ce.matrixWorld.decompose(oe.position,oe.quaternion,oe.scale),oe.translateX(_t),oe.translateZ(lt),oe.matrixWorld.compose(oe.position,oe.quaternion,oe.scale),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),Ie[10]===-1)oe.projectionMatrix.copy(ce.projectionMatrix),oe.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const ze=jt+lt,L=tt+lt,y=z-_t,V=Xt+($e-_t),se=Ct*tt/L*ze,ae=Rt*tt/L*ze;oe.projectionMatrix.makePerspective(y,V,se,ae,ze,L),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert()}}function Te(oe,ce){ce===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(ce.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(o===null)return;let ce=oe.near,Ne=oe.far;b.texture!==null&&(b.depthNear>0&&(ce=b.depthNear),b.depthFar>0&&(Ne=b.depthFar)),$.near=C.near=w.near=ce,$.far=C.far=w.far=Ne,(X!==$.near||ne!==$.far)&&(o.updateRenderState({depthNear:$.near,depthFar:$.far}),X=$.near,ne=$.far),$.layers.mask=oe.layers.mask|6,w.layers.mask=$.layers.mask&3,C.layers.mask=$.layers.mask&5;const $e=oe.parent,Ie=$.cameras;Te($,$e);for(let gt=0;gt<Ie.length;gt++)Te(Ie[gt],$e);Ie.length===2?de($,w,C):$.projectionMatrix.copy(w.projectionMatrix),je(oe,$,$e)};function je(oe,ce,Ne){Ne===null?oe.matrix.copy(ce.matrixWorld):(oe.matrix.copy(Ne.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(ce.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(ce.projectionMatrix),oe.projectionMatrixInverse.copy(ce.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=$d*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(x===null&&S===null))return p},this.setFoveation=function(oe){p=oe,x!==null&&(x.fixedFoveation=oe),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=oe)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh($)},this.getCameraTexture=function(oe){return v[oe]};let He=null;function st(oe,ce){if(g=ce.getViewerPose(m||f),M=ce,g!==null){const Ne=g.views;S!==null&&(e.setRenderTargetFramebuffer(P,S.framebuffer),e.setRenderTarget(P));let $e=!1;Ne.length!==$.cameras.length&&($.cameras.length=0,$e=!0);for(let tt=0;tt<Ne.length;tt++){const Ct=Ne[tt];let Rt=null;if(S!==null)Rt=S.getViewport(Ct);else{const Vt=_.getViewSubImage(x,Ct);Rt=Vt.viewport,tt===0&&(e.setRenderTargetTextures(P,Vt.colorTexture,Vt.depthStencilTexture),e.setRenderTarget(P))}let Ke=O[tt];Ke===void 0&&(Ke=new xi,Ke.layers.enable(tt),Ke.viewport=new nn,O[tt]=Ke),Ke.matrix.fromArray(Ct.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(Ct.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),tt===0&&($.matrix.copy(Ke.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),$e===!0&&$.cameras.push(Ke)}const Ie=o.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&T){_=s.getBinding();const tt=_.getDepthInformation(Ne[0]);tt&&tt.isValid&&tt.texture&&b.init(tt,o.renderState)}if(Ie&&Ie.includes("camera-access")&&T){e.state.unbindTexture(),_=s.getBinding();for(let tt=0;tt<Ne.length;tt++){const Ct=Ne[tt].camera;if(Ct){let Rt=v[Ct];Rt||(Rt=new p_,v[Ct]=Rt);const Ke=_.getCameraImage(Ct);Rt.sourceTexture=Ke}}}}for(let Ne=0;Ne<D.length;Ne++){const $e=N[Ne],Ie=D[Ne];$e!==null&&Ie!==void 0&&Ie.update($e,ce,m||f)}He&&He(oe,ce),ce.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ce}),M=null}const Tt=new m_;Tt.setAnimationLoop(st),this.setAnimationLoop=function(oe){He=oe},this.dispose=function(){}}}const ys=new Tr,N1=new rn;function U1(r,e){function n(b,v){b.matrixAutoUpdate===!0&&b.updateMatrix(),v.value.copy(b.matrix)}function s(b,v){v.color.getRGB(b.fogColor.value,u_(r)),v.isFog?(b.fogNear.value=v.near,b.fogFar.value=v.far):v.isFogExp2&&(b.fogDensity.value=v.density)}function o(b,v,R,I,P){v.isMeshBasicMaterial||v.isMeshLambertMaterial?u(b,v):v.isMeshToonMaterial?(u(b,v),_(b,v)):v.isMeshPhongMaterial?(u(b,v),g(b,v)):v.isMeshStandardMaterial?(u(b,v),x(b,v),v.isMeshPhysicalMaterial&&S(b,v,P)):v.isMeshMatcapMaterial?(u(b,v),M(b,v)):v.isMeshDepthMaterial?u(b,v):v.isMeshDistanceMaterial?(u(b,v),T(b,v)):v.isMeshNormalMaterial?u(b,v):v.isLineBasicMaterial?(f(b,v),v.isLineDashedMaterial&&d(b,v)):v.isPointsMaterial?p(b,v,R,I):v.isSpriteMaterial?m(b,v):v.isShadowMaterial?(b.color.value.copy(v.color),b.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function u(b,v){b.opacity.value=v.opacity,v.color&&b.diffuse.value.copy(v.color),v.emissive&&b.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(b.map.value=v.map,n(v.map,b.mapTransform)),v.alphaMap&&(b.alphaMap.value=v.alphaMap,n(v.alphaMap,b.alphaMapTransform)),v.bumpMap&&(b.bumpMap.value=v.bumpMap,n(v.bumpMap,b.bumpMapTransform),b.bumpScale.value=v.bumpScale,v.side===$n&&(b.bumpScale.value*=-1)),v.normalMap&&(b.normalMap.value=v.normalMap,n(v.normalMap,b.normalMapTransform),b.normalScale.value.copy(v.normalScale),v.side===$n&&b.normalScale.value.negate()),v.displacementMap&&(b.displacementMap.value=v.displacementMap,n(v.displacementMap,b.displacementMapTransform),b.displacementScale.value=v.displacementScale,b.displacementBias.value=v.displacementBias),v.emissiveMap&&(b.emissiveMap.value=v.emissiveMap,n(v.emissiveMap,b.emissiveMapTransform)),v.specularMap&&(b.specularMap.value=v.specularMap,n(v.specularMap,b.specularMapTransform)),v.alphaTest>0&&(b.alphaTest.value=v.alphaTest);const R=e.get(v),I=R.envMap,P=R.envMapRotation;I&&(b.envMap.value=I,ys.copy(P),ys.x*=-1,ys.y*=-1,ys.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),b.envMapRotation.value.setFromMatrix4(N1.makeRotationFromEuler(ys)),b.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,b.reflectivity.value=v.reflectivity,b.ior.value=v.ior,b.refractionRatio.value=v.refractionRatio),v.lightMap&&(b.lightMap.value=v.lightMap,b.lightMapIntensity.value=v.lightMapIntensity,n(v.lightMap,b.lightMapTransform)),v.aoMap&&(b.aoMap.value=v.aoMap,b.aoMapIntensity.value=v.aoMapIntensity,n(v.aoMap,b.aoMapTransform))}function f(b,v){b.diffuse.value.copy(v.color),b.opacity.value=v.opacity,v.map&&(b.map.value=v.map,n(v.map,b.mapTransform))}function d(b,v){b.dashSize.value=v.dashSize,b.totalSize.value=v.dashSize+v.gapSize,b.scale.value=v.scale}function p(b,v,R,I){b.diffuse.value.copy(v.color),b.opacity.value=v.opacity,b.size.value=v.size*R,b.scale.value=I*.5,v.map&&(b.map.value=v.map,n(v.map,b.uvTransform)),v.alphaMap&&(b.alphaMap.value=v.alphaMap,n(v.alphaMap,b.alphaMapTransform)),v.alphaTest>0&&(b.alphaTest.value=v.alphaTest)}function m(b,v){b.diffuse.value.copy(v.color),b.opacity.value=v.opacity,b.rotation.value=v.rotation,v.map&&(b.map.value=v.map,n(v.map,b.mapTransform)),v.alphaMap&&(b.alphaMap.value=v.alphaMap,n(v.alphaMap,b.alphaMapTransform)),v.alphaTest>0&&(b.alphaTest.value=v.alphaTest)}function g(b,v){b.specular.value.copy(v.specular),b.shininess.value=Math.max(v.shininess,1e-4)}function _(b,v){v.gradientMap&&(b.gradientMap.value=v.gradientMap)}function x(b,v){b.metalness.value=v.metalness,v.metalnessMap&&(b.metalnessMap.value=v.metalnessMap,n(v.metalnessMap,b.metalnessMapTransform)),b.roughness.value=v.roughness,v.roughnessMap&&(b.roughnessMap.value=v.roughnessMap,n(v.roughnessMap,b.roughnessMapTransform)),v.envMap&&(b.envMapIntensity.value=v.envMapIntensity)}function S(b,v,R){b.ior.value=v.ior,v.sheen>0&&(b.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),b.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(b.sheenColorMap.value=v.sheenColorMap,n(v.sheenColorMap,b.sheenColorMapTransform)),v.sheenRoughnessMap&&(b.sheenRoughnessMap.value=v.sheenRoughnessMap,n(v.sheenRoughnessMap,b.sheenRoughnessMapTransform))),v.clearcoat>0&&(b.clearcoat.value=v.clearcoat,b.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(b.clearcoatMap.value=v.clearcoatMap,n(v.clearcoatMap,b.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,n(v.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(b.clearcoatNormalMap.value=v.clearcoatNormalMap,n(v.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===$n&&b.clearcoatNormalScale.value.negate())),v.dispersion>0&&(b.dispersion.value=v.dispersion),v.iridescence>0&&(b.iridescence.value=v.iridescence,b.iridescenceIOR.value=v.iridescenceIOR,b.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],b.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(b.iridescenceMap.value=v.iridescenceMap,n(v.iridescenceMap,b.iridescenceMapTransform)),v.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=v.iridescenceThicknessMap,n(v.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),v.transmission>0&&(b.transmission.value=v.transmission,b.transmissionSamplerMap.value=R.texture,b.transmissionSamplerSize.value.set(R.width,R.height),v.transmissionMap&&(b.transmissionMap.value=v.transmissionMap,n(v.transmissionMap,b.transmissionMapTransform)),b.thickness.value=v.thickness,v.thicknessMap&&(b.thicknessMap.value=v.thicknessMap,n(v.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=v.attenuationDistance,b.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(b.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(b.anisotropyMap.value=v.anisotropyMap,n(v.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=v.specularIntensity,b.specularColor.value.copy(v.specularColor),v.specularColorMap&&(b.specularColorMap.value=v.specularColorMap,n(v.specularColorMap,b.specularColorMapTransform)),v.specularIntensityMap&&(b.specularIntensityMap.value=v.specularIntensityMap,n(v.specularIntensityMap,b.specularIntensityMapTransform))}function M(b,v){v.matcap&&(b.matcap.value=v.matcap)}function T(b,v){const R=e.get(v).light;b.referencePosition.value.setFromMatrixPosition(R.matrixWorld),b.nearDistance.value=R.shadow.camera.near,b.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function F1(r,e,n,s){let o={},u={},f=[];const d=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function p(R,I){const P=I.program;s.uniformBlockBinding(R,P)}function m(R,I){let P=o[R.id];P===void 0&&(M(R),P=g(R),o[R.id]=P,R.addEventListener("dispose",b));const D=I.program;s.updateUBOMapping(R,D);const N=e.render.frame;u[R.id]!==N&&(x(R),u[R.id]=N)}function g(R){const I=_();R.__bindingPointIndex=I;const P=r.createBuffer(),D=R.__size,N=R.usage;return r.bindBuffer(r.UNIFORM_BUFFER,P),r.bufferData(r.UNIFORM_BUFFER,D,N),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,I,P),P}function _(){for(let R=0;R<d;R++)if(f.indexOf(R)===-1)return f.push(R),R;return At("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(R){const I=o[R.id],P=R.uniforms,D=R.__cache;r.bindBuffer(r.UNIFORM_BUFFER,I);for(let N=0,F=P.length;N<F;N++){const Y=Array.isArray(P[N])?P[N]:[P[N]];for(let w=0,C=Y.length;w<C;w++){const O=Y[w];if(S(O,N,w,D)===!0){const $=O.__offset,X=Array.isArray(O.value)?O.value:[O.value];let ne=0;for(let re=0;re<X.length;re++){const B=X[re],G=T(B);typeof B=="number"||typeof B=="boolean"?(O.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,$+ne,O.__data)):B.isMatrix3?(O.__data[0]=B.elements[0],O.__data[1]=B.elements[1],O.__data[2]=B.elements[2],O.__data[3]=0,O.__data[4]=B.elements[3],O.__data[5]=B.elements[4],O.__data[6]=B.elements[5],O.__data[7]=0,O.__data[8]=B.elements[6],O.__data[9]=B.elements[7],O.__data[10]=B.elements[8],O.__data[11]=0):(B.toArray(O.__data,ne),ne+=G.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,$,O.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function S(R,I,P,D){const N=R.value,F=I+"_"+P;if(D[F]===void 0)return typeof N=="number"||typeof N=="boolean"?D[F]=N:D[F]=N.clone(),!0;{const Y=D[F];if(typeof N=="number"||typeof N=="boolean"){if(Y!==N)return D[F]=N,!0}else if(Y.equals(N)===!1)return Y.copy(N),!0}return!1}function M(R){const I=R.uniforms;let P=0;const D=16;for(let F=0,Y=I.length;F<Y;F++){const w=Array.isArray(I[F])?I[F]:[I[F]];for(let C=0,O=w.length;C<O;C++){const $=w[C],X=Array.isArray($.value)?$.value:[$.value];for(let ne=0,re=X.length;ne<re;ne++){const B=X[ne],G=T(B),te=P%D,fe=te%G.boundary,de=te+fe;P+=fe,de!==0&&D-de<G.storage&&(P+=D-de),$.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=P,P+=G.storage}}}const N=P%D;return N>0&&(P+=D-N),R.__size=P,R.__cache={},this}function T(R){const I={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(I.boundary=4,I.storage=4):R.isVector2?(I.boundary=8,I.storage=8):R.isVector3||R.isColor?(I.boundary=16,I.storage=12):R.isVector4?(I.boundary=16,I.storage=16):R.isMatrix3?(I.boundary=48,I.storage=48):R.isMatrix4?(I.boundary=64,I.storage=64):R.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):et("WebGLRenderer: Unsupported uniform value type.",R),I}function b(R){const I=R.target;I.removeEventListener("dispose",b);const P=f.indexOf(I.__bindingPointIndex);f.splice(P,1),r.deleteBuffer(o[I.id]),delete o[I.id],delete u[I.id]}function v(){for(const R in o)r.deleteBuffer(o[R]);f=[],o={},u={}}return{bind:p,update:m,dispose:v}}const O1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let $i=null;function z1(){return $i===null&&($i=new Ib(O1,16,16,Ca,Mr),$i.name="DFG_LUT",$i.minFilter=Un,$i.magFilter=Un,$i.wrapS=Sr,$i.wrapT=Sr,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}class B1{constructor(e={}){const{canvas:n=sb(),context:s=null,depth:o=!0,stencil:u=!1,alpha:f=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:x=!1,outputBufferType:S=ui}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=f;const T=S,b=new Set([hh,dh,fh]),v=new Set([ui,tr,Eo,To,uh,ch]),R=new Uint32Array(4),I=new Int32Array(4);let P=null,D=null;const N=[],F=[];let Y=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let C=!1;this._outputColorSpace=jn;let O=0,$=0,X=null,ne=-1,re=null;const B=new nn,G=new nn;let te=null;const fe=new Ot(0);let de=0,Te=n.width,je=n.height,He=1,st=null,Tt=null;const oe=new nn(0,0,Te,je),ce=new nn(0,0,Te,je);let Ne=!1;const $e=new h_;let Ie=!1,gt=!1;const jt=new rn,tt=new Q,Ct=new nn,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function Vt(){return X===null?He:1}let z=s;function Xt(A,H){return n.getContext(A,H)}try{const A={alpha:!0,depth:o,stencil:u,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${ah}`),n.addEventListener("webglcontextlost",Ze,!1),n.addEventListener("webglcontextrestored",Ut,!1),n.addEventListener("webglcontextcreationerror",yt,!1),z===null){const H="webgl2";if(z=Xt(H,A),z===null)throw Xt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw At("WebGLRenderer: "+A.message),A}let lt,_t,ze,L,y,V,se,ae,ie,Be,ve,Ue,qe,me,xe,Ce,Fe,ye,nt,k,we,_e,Re,he;function ue(){lt=new zE(z),lt.init(),_e=new R1(z,lt),_t=new RE(z,lt,e,_e),ze=new A1(z,lt),_t.reversedDepthBuffer&&x&&ze.buffers.depth.setReversed(!0),L=new VE(z),y=new d1,V=new C1(z,lt,ze,y,_t,_e,L),se=new LE(w),ae=new OE(w),ie=new Xb(z),Re=new AE(z,ie),Be=new BE(z,ie,L,Re),ve=new GE(z,Be,ie,L),nt=new HE(z,_t,V),Ce=new PE(y),Ue=new f1(w,se,ae,lt,_t,Re,Ce),qe=new U1(w,y),me=new p1,xe=new S1(lt),ye=new wE(w,se,ae,ze,ve,M,p),Fe=new T1(w,ve,_t),he=new F1(z,L,_t,ze),k=new CE(z,lt,L),we=new kE(z,lt,L),L.programs=Ue.programs,w.capabilities=_t,w.extensions=lt,w.properties=y,w.renderLists=me,w.shadowMap=Fe,w.state=ze,w.info=L}ue(),T!==ui&&(Y=new XE(T,n.width,n.height,o,u));const Se=new D1(w,z);this.xr=Se,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const A=lt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=lt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return He},this.setPixelRatio=function(A){A!==void 0&&(He=A,this.setSize(Te,je,!1))},this.getSize=function(A){return A.set(Te,je)},this.setSize=function(A,H,ee=!0){if(Se.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=A,je=H,n.width=Math.floor(A*He),n.height=Math.floor(H*He),ee===!0&&(n.style.width=A+"px",n.style.height=H+"px"),Y!==null&&Y.setSize(n.width,n.height),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(Te*He,je*He).floor()},this.setDrawingBufferSize=function(A,H,ee){Te=A,je=H,He=ee,n.width=Math.floor(A*ee),n.height=Math.floor(H*ee),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(T===ui){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Y.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(B)},this.getViewport=function(A){return A.copy(oe)},this.setViewport=function(A,H,ee,Z){A.isVector4?oe.set(A.x,A.y,A.z,A.w):oe.set(A,H,ee,Z),ze.viewport(B.copy(oe).multiplyScalar(He).round())},this.getScissor=function(A){return A.copy(ce)},this.setScissor=function(A,H,ee,Z){A.isVector4?ce.set(A.x,A.y,A.z,A.w):ce.set(A,H,ee,Z),ze.scissor(G.copy(ce).multiplyScalar(He).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(A){ze.setScissorTest(Ne=A)},this.setOpaqueSort=function(A){st=A},this.setTransparentSort=function(A){Tt=A},this.getClearColor=function(A){return A.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,ee=!0){let Z=0;if(A){let q=!1;if(X!==null){const Ee=X.texture.format;q=b.has(Ee)}if(q){const Ee=X.texture.type,Pe=v.has(Ee),be=ye.getClearColor(),De=ye.getClearAlpha(),ke=be.r,Ve=be.g,Oe=be.b;Pe?(R[0]=ke,R[1]=Ve,R[2]=Oe,R[3]=De,z.clearBufferuiv(z.COLOR,0,R)):(I[0]=ke,I[1]=Ve,I[2]=Oe,I[3]=De,z.clearBufferiv(z.COLOR,0,I))}else Z|=z.COLOR_BUFFER_BIT}H&&(Z|=z.DEPTH_BUFFER_BIT),ee&&(Z|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Ze,!1),n.removeEventListener("webglcontextrestored",Ut,!1),n.removeEventListener("webglcontextcreationerror",yt,!1),ye.dispose(),me.dispose(),xe.dispose(),y.dispose(),se.dispose(),ae.dispose(),ve.dispose(),Re.dispose(),he.dispose(),Ue.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Na),Se.removeEventListener("sessionend",Qr),Pn.stop()};function Ze(A){A.preventDefault(),Tg("WebGLRenderer: Context Lost."),C=!0}function Ut(){Tg("WebGLRenderer: Context Restored."),C=!1;const A=L.autoReset,H=Fe.enabled,ee=Fe.autoUpdate,Z=Fe.needsUpdate,q=Fe.type;ue(),L.autoReset=A,Fe.enabled=H,Fe.autoUpdate=ee,Fe.needsUpdate=Z,Fe.type=q}function yt(A){At("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Kn(A){const H=A.target;H.removeEventListener("dispose",Kn),kn(H)}function kn(A){zo(A),y.remove(A)}function zo(A){const H=y.get(A).programs;H!==void 0&&(H.forEach(function(ee){Ue.releaseProgram(ee)}),A.isShaderMaterial&&Ue.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,ee,Z,q,Ee){H===null&&(H=Rt);const Pe=q.isMesh&&q.matrixWorld.determinant()<0,be=Oa(A,H,ee,Z,q);ze.setMaterial(Z,Pe);let De=ee.index,ke=1;if(Z.wireframe===!0){if(De=Be.getWireframeAttribute(ee),De===void 0)return;ke=2}const Ve=ee.drawRange,Oe=ee.attributes.position;let Je=Ve.start*ke,Pt=(Ve.start+Ve.count)*ke;Ee!==null&&(Je=Math.max(Je,Ee.start*ke),Pt=Math.min(Pt,(Ee.start+Ee.count)*ke)),De!==null?(Je=Math.max(Je,0),Pt=Math.min(Pt,De.count)):Oe!=null&&(Je=Math.max(Je,0),Pt=Math.min(Pt,Oe.count));const Gt=Pt-Je;if(Gt<0||Gt===1/0)return;Re.setup(q,Z,be,ee,De);let Qe,Nt=k;if(De!==null&&(Qe=ie.get(De),Nt=we,Nt.setIndex(Qe)),q.isMesh)Z.wireframe===!0?(ze.setLineWidth(Z.wireframeLinewidth*Vt()),Nt.setMode(z.LINES)):Nt.setMode(z.TRIANGLES);else if(q.isLine){let Ge=Z.linewidth;Ge===void 0&&(Ge=1),ze.setLineWidth(Ge*Vt()),q.isLineSegments?Nt.setMode(z.LINES):q.isLineLoop?Nt.setMode(z.LINE_LOOP):Nt.setMode(z.LINE_STRIP)}else q.isPoints?Nt.setMode(z.POINTS):q.isSprite&&Nt.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)wo("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Nt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))Nt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ge=q._multiDrawStarts,Lt=q._multiDrawCounts,St=q._multiDrawCount,On=De?ie.get(De).bytesPerElement:1,Oi=y.get(Z).currentProgram.getUniforms();for(let Sn=0;Sn<St;Sn++)Oi.setValue(z,"_gl_DrawID",Sn),Nt.render(Ge[Sn]/On,Lt[Sn])}else if(q.isInstancedMesh)Nt.renderInstances(Je,Gt,q.count);else if(ee.isInstancedBufferGeometry){const Ge=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Lt=Math.min(ee.instanceCount,Ge);Nt.renderInstances(Je,Gt,Lt)}else Nt.render(Je,Gt)};function Da(A,H,ee){A.transparent===!0&&A.side===Li&&A.forceSinglePass===!1?(A.side=$n,A.needsUpdate=!0,fi(A,H,ee),A.side=Zr,A.needsUpdate=!0,fi(A,H,ee),A.side=Li):fi(A,H,ee)}this.compile=function(A,H,ee=null){ee===null&&(ee=A),D=xe.get(ee),D.init(H),F.push(D),ee.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(D.pushLight(q),q.castShadow&&D.pushShadow(q))}),A!==ee&&A.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(D.pushLight(q),q.castShadow&&D.pushShadow(q))}),D.setupLights();const Z=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Ee=q.material;if(Ee)if(Array.isArray(Ee))for(let Pe=0;Pe<Ee.length;Pe++){const be=Ee[Pe];Da(be,ee,q),Z.add(be)}else Da(Ee,ee,q),Z.add(Ee)}),D=F.pop(),Z},this.compileAsync=function(A,H,ee=null){const Z=this.compile(A,H,ee);return new Promise(q=>{function Ee(){if(Z.forEach(function(Pe){y.get(Pe).currentProgram.isReady()&&Z.delete(Pe)}),Z.size===0){q(A);return}setTimeout(Ee,10)}lt.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let yi=null;function Bo(A){yi&&yi(A)}function Na(){Pn.stop()}function Qr(){Pn.start()}const Pn=new m_;Pn.setAnimationLoop(Bo),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(A){yi=A,Se.setAnimationLoop(A),A===null?Pn.stop():Pn.start()},Se.addEventListener("sessionstart",Na),Se.addEventListener("sessionend",Qr),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){At("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;const ee=Se.enabled===!0&&Se.isPresenting===!0,Z=Y!==null&&(X===null||ee)&&Y.begin(w,X);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(Y===null||Y.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(H),H=Se.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,H,X),D=xe.get(A,F.length),D.init(H),F.push(D),jt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),$e.setFromProjectionMatrix(jt,Qi,H.reversedDepth),gt=this.localClippingEnabled,Ie=Ce.init(this.clippingPlanes,gt),P=me.get(A,N.length),P.init(),N.push(P),Se.enabled===!0&&Se.isPresenting===!0){const Pe=w.xr.getDepthSensingMesh();Pe!==null&&wr(Pe,H,-1/0,w.sortObjects)}wr(A,H,0,w.sortObjects),P.finish(),w.sortObjects===!0&&P.sort(st,Tt),Ke=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,Ke&&ye.addToRenderList(P,A),this.info.render.frame++,Ie===!0&&Ce.beginShadows();const q=D.state.shadowsArray;if(Fe.render(q,A,H),Ie===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Z&&Y.hasRenderPass())===!1){const Pe=P.opaque,be=P.transmissive;if(D.setupLights(),H.isArrayCamera){const De=H.cameras;if(be.length>0)for(let ke=0,Ve=De.length;ke<Ve;ke++){const Oe=De[ke];Jr(Pe,be,A,Oe)}Ke&&ye.render(A);for(let ke=0,Ve=De.length;ke<Ve;ke++){const Oe=De[ke];Ua(P,A,Oe,Oe.viewport)}}else be.length>0&&Jr(Pe,be,A,H),Ke&&ye.render(A),Ua(P,A,H)}X!==null&&$===0&&(V.updateMultisampleRenderTarget(X),V.updateRenderTargetMipmap(X)),Z&&Y.end(w),A.isScene===!0&&A.onAfterRender(w,A,H),Re.resetDefaultState(),ne=-1,re=null,F.pop(),F.length>0?(D=F[F.length-1],Ie===!0&&Ce.setGlobalState(w.clippingPlanes,D.state.camera)):D=null,N.pop(),N.length>0?P=N[N.length-1]:P=null};function wr(A,H,ee,Z){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)D.pushLight(A),A.castShadow&&D.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||$e.intersectsSprite(A)){Z&&Ct.setFromMatrixPosition(A.matrixWorld).applyMatrix4(jt);const Pe=ve.update(A),be=A.material;be.visible&&P.push(A,Pe,be,ee,Ct.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||$e.intersectsObject(A))){const Pe=ve.update(A),be=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ct.copy(A.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Ct.copy(Pe.boundingSphere.center)),Ct.applyMatrix4(A.matrixWorld).applyMatrix4(jt)),Array.isArray(be)){const De=Pe.groups;for(let ke=0,Ve=De.length;ke<Ve;ke++){const Oe=De[ke],Je=be[Oe.materialIndex];Je&&Je.visible&&P.push(A,Pe,Je,ee,Ct.z,Oe)}}else be.visible&&P.push(A,Pe,be,ee,Ct.z,null)}}const Ee=A.children;for(let Pe=0,be=Ee.length;Pe<be;Pe++)wr(Ee[Pe],H,ee,Z)}function Ua(A,H,ee,Z){const{opaque:q,transmissive:Ee,transparent:Pe}=A;D.setupLightsView(ee),Ie===!0&&Ce.setGlobalState(w.clippingPlanes,ee),Z&&ze.viewport(B.copy(Z)),q.length>0&&rr(q,H,ee),Ee.length>0&&rr(Ee,H,ee),Pe.length>0&&rr(Pe,H,ee),ze.buffers.depth.setTest(!0),ze.buffers.depth.setMask(!0),ze.buffers.color.setMask(!0),ze.setPolygonOffset(!1)}function Jr(A,H,ee,Z){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[Z.id]===void 0){const Je=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[Z.id]=new Ji(1,1,{generateMipmaps:!0,type:Je?Mr:ui,minFilter:ws,samples:_t.samples,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Et.workingColorSpace})}const Ee=D.state.transmissionRenderTarget[Z.id],Pe=Z.viewport||B;Ee.setSize(Pe.z*w.transmissionResolutionScale,Pe.w*w.transmissionResolutionScale);const be=w.getRenderTarget(),De=w.getActiveCubeFace(),ke=w.getActiveMipmapLevel();w.setRenderTarget(Ee),w.getClearColor(fe),de=w.getClearAlpha(),de<1&&w.setClearColor(16777215,.5),w.clear(),Ke&&ye.render(ee);const Ve=w.toneMapping;w.toneMapping=Di;const Oe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),D.setupLightsView(Z),Ie===!0&&Ce.setGlobalState(w.clippingPlanes,Z),rr(A,ee,Z),V.updateMultisampleRenderTarget(Ee),V.updateRenderTargetMipmap(Ee),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Pt=0,Gt=H.length;Pt<Gt;Pt++){const Qe=H[Pt],{object:Nt,geometry:Ge,material:Lt,group:St}=Qe;if(Lt.side===Li&&Nt.layers.test(Z.layers)){const On=Lt.side;Lt.side=$n,Lt.needsUpdate=!0,Ls(Nt,ee,Z,Ge,Lt,St),Lt.side=On,Lt.needsUpdate=!0,Je=!0}}Je===!0&&(V.updateMultisampleRenderTarget(Ee),V.updateRenderTargetMipmap(Ee))}w.setRenderTarget(be,De,ke),w.setClearColor(fe,de),Oe!==void 0&&(Z.viewport=Oe),w.toneMapping=Ve}function rr(A,H,ee){const Z=H.isScene===!0?H.overrideMaterial:null;for(let q=0,Ee=A.length;q<Ee;q++){const Pe=A[q],{object:be,geometry:De,group:ke}=Pe;let Ve=Pe.material;Ve.allowOverride===!0&&Z!==null&&(Ve=Z),be.layers.test(ee.layers)&&Ls(be,H,ee,De,Ve,ke)}}function Ls(A,H,ee,Z,q,Ee){A.onBeforeRender(w,H,ee,Z,q,Ee),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(w,H,ee,Z,A,Ee),q.transparent===!0&&q.side===Li&&q.forceSinglePass===!1?(q.side=$n,q.needsUpdate=!0,w.renderBufferDirect(ee,H,Z,q,A,Ee),q.side=Zr,q.needsUpdate=!0,w.renderBufferDirect(ee,H,Z,q,A,Ee),q.side=Li):w.renderBufferDirect(ee,H,Z,q,A,Ee),A.onAfterRender(w,H,ee,Z,q,Ee)}function fi(A,H,ee){H.isScene!==!0&&(H=Rt);const Z=y.get(A),q=D.state.lights,Ee=D.state.shadowsArray,Pe=q.state.version,be=Ue.getParameters(A,q.state,Ee,H,ee),De=Ue.getProgramCacheKey(be);let ke=Z.programs;Z.environment=A.isMeshStandardMaterial?H.environment:null,Z.fog=H.fog,Z.envMap=(A.isMeshStandardMaterial?ae:se).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,ke===void 0&&(A.addEventListener("dispose",Kn),ke=new Map,Z.programs=ke);let Ve=ke.get(De);if(Ve!==void 0){if(Z.currentProgram===Ve&&Z.lightsStateVersion===Pe)return es(A,be),Ve}else be.uniforms=Ue.getUniforms(A),A.onBeforeCompile(be,w),Ve=Ue.acquireProgram(be,De),ke.set(De,Ve),Z.uniforms=be.uniforms;const Oe=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Oe.clippingPlanes=Ce.uniform),es(A,be),Z.needsLights=Ui(A),Z.lightsStateVersion=Pe,Z.needsLights&&(Oe.ambientLightColor.value=q.state.ambient,Oe.lightProbe.value=q.state.probe,Oe.directionalLights.value=q.state.directional,Oe.directionalLightShadows.value=q.state.directionalShadow,Oe.spotLights.value=q.state.spot,Oe.spotLightShadows.value=q.state.spotShadow,Oe.rectAreaLights.value=q.state.rectArea,Oe.ltc_1.value=q.state.rectAreaLTC1,Oe.ltc_2.value=q.state.rectAreaLTC2,Oe.pointLights.value=q.state.point,Oe.pointLightShadows.value=q.state.pointShadow,Oe.hemisphereLights.value=q.state.hemi,Oe.directionalShadowMap.value=q.state.directionalShadowMap,Oe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Oe.spotShadowMap.value=q.state.spotShadowMap,Oe.spotLightMatrix.value=q.state.spotLightMatrix,Oe.spotLightMap.value=q.state.spotLightMap,Oe.pointShadowMap.value=q.state.pointShadowMap,Oe.pointShadowMatrix.value=q.state.pointShadowMatrix),Z.currentProgram=Ve,Z.uniformsList=null,Ve}function Fa(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=uu.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function es(A,H){const ee=y.get(A);ee.outputColorSpace=H.outputColorSpace,ee.batching=H.batching,ee.batchingColor=H.batchingColor,ee.instancing=H.instancing,ee.instancingColor=H.instancingColor,ee.instancingMorph=H.instancingMorph,ee.skinning=H.skinning,ee.morphTargets=H.morphTargets,ee.morphNormals=H.morphNormals,ee.morphColors=H.morphColors,ee.morphTargetsCount=H.morphTargetsCount,ee.numClippingPlanes=H.numClippingPlanes,ee.numIntersection=H.numClipIntersection,ee.vertexAlphas=H.vertexAlphas,ee.vertexTangents=H.vertexTangents,ee.toneMapping=H.toneMapping}function Oa(A,H,ee,Z,q){H.isScene!==!0&&(H=Rt),V.resetTextureUnits();const Ee=H.fog,Pe=Z.isMeshStandardMaterial?H.environment:null,be=X===null?w.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Ps,De=(Z.isMeshStandardMaterial?ae:se).get(Z.envMap||Pe),ke=Z.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Ve=!!ee.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Oe=!!ee.morphAttributes.position,Je=!!ee.morphAttributes.normal,Pt=!!ee.morphAttributes.color;let Gt=Di;Z.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Gt=w.toneMapping);const Qe=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Nt=Qe!==void 0?Qe.length:0,Ge=y.get(Z),Lt=D.state.lights;if(Ie===!0&&(gt===!0||A!==re)){const tn=A===re&&Z.id===ne;Ce.setState(Z,A,tn)}let St=!1;Z.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Lt.state.version||Ge.outputColorSpace!==be||q.isBatchedMesh&&Ge.batching===!1||!q.isBatchedMesh&&Ge.batching===!0||q.isBatchedMesh&&Ge.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ge.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ge.instancing===!1||!q.isInstancedMesh&&Ge.instancing===!0||q.isSkinnedMesh&&Ge.skinning===!1||!q.isSkinnedMesh&&Ge.skinning===!0||q.isInstancedMesh&&Ge.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ge.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ge.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ge.instancingMorph===!1&&q.morphTexture!==null||Ge.envMap!==De||Z.fog===!0&&Ge.fog!==Ee||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==Ce.numPlanes||Ge.numIntersection!==Ce.numIntersection)||Ge.vertexAlphas!==ke||Ge.vertexTangents!==Ve||Ge.morphTargets!==Oe||Ge.morphNormals!==Je||Ge.morphColors!==Pt||Ge.toneMapping!==Gt||Ge.morphTargetsCount!==Nt)&&(St=!0):(St=!0,Ge.__version=Z.version);let On=Ge.currentProgram;St===!0&&(On=fi(Z,H,q));let Oi=!1,Sn=!1,sr=!1;const it=On.getUniforms(),vt=Ge.uniforms;if(ze.useProgram(On.program)&&(Oi=!0,Sn=!0,sr=!0),Z.id!==ne&&(ne=Z.id,Sn=!0),Oi||re!==A){ze.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),it.setValue(z,"projectionMatrix",A.projectionMatrix),it.setValue(z,"viewMatrix",A.matrixWorldInverse);const fn=it.map.cameraPosition;fn!==void 0&&fn.setValue(z,tt.setFromMatrixPosition(A.matrixWorld)),_t.logarithmicDepthBuffer&&it.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&it.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),re!==A&&(re=A,Sn=!0,sr=!0)}if(Ge.needsLights&&(Lt.state.directionalShadowMap.length>0&&it.setValue(z,"directionalShadowMap",Lt.state.directionalShadowMap,V),Lt.state.spotShadowMap.length>0&&it.setValue(z,"spotShadowMap",Lt.state.spotShadowMap,V),Lt.state.pointShadowMap.length>0&&it.setValue(z,"pointShadowMap",Lt.state.pointShadowMap,V)),q.isSkinnedMesh){it.setOptional(z,q,"bindMatrix"),it.setOptional(z,q,"bindMatrixInverse");const tn=q.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),it.setValue(z,"boneTexture",tn.boneTexture,V))}q.isBatchedMesh&&(it.setOptional(z,q,"batchingTexture"),it.setValue(z,"batchingTexture",q._matricesTexture,V),it.setOptional(z,q,"batchingIdTexture"),it.setValue(z,"batchingIdTexture",q._indirectTexture,V),it.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&it.setValue(z,"batchingColorTexture",q._colorsTexture,V));const bn=ee.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&nt.update(q,ee,On),(Sn||Ge.receiveShadow!==q.receiveShadow)&&(Ge.receiveShadow=q.receiveShadow,it.setValue(z,"receiveShadow",q.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(vt.envMap.value=De,vt.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&H.environment!==null&&(vt.envMapIntensity.value=H.environmentIntensity),vt.dfgLUT!==void 0&&(vt.dfgLUT.value=z1()),Sn&&(it.setValue(z,"toneMappingExposure",w.toneMappingExposure),Ge.needsLights&&za(vt,sr),Ee&&Z.fog===!0&&qe.refreshFogUniforms(vt,Ee),qe.refreshMaterialUniforms(vt,Z,He,je,D.state.transmissionRenderTarget[A.id]),uu.upload(z,Fa(Ge),vt,V)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(uu.upload(z,Fa(Ge),vt,V),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&it.setValue(z,"center",q.center),it.setValue(z,"modelViewMatrix",q.modelViewMatrix),it.setValue(z,"normalMatrix",q.normalMatrix),it.setValue(z,"modelMatrix",q.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const tn=Z.uniformsGroups;for(let fn=0,ns=tn.length;fn<ns;fn++){const yn=tn[fn];he.update(yn,On),he.bind(yn,On)}}return On}function za(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Ui(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(A,H,ee){const Z=y.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),y.get(A.texture).__webglTexture=H,y.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ee,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){const ee=y.get(A);ee.__webglFramebuffer=H,ee.__useDefaultFramebuffer=H===void 0};const Fi=z.createFramebuffer();this.setRenderTarget=function(A,H=0,ee=0){X=A,O=H,$=ee;let Z=null,q=!1,Ee=!1;if(A){const be=y.get(A);if(be.__useDefaultFramebuffer!==void 0){ze.bindFramebuffer(z.FRAMEBUFFER,be.__webglFramebuffer),B.copy(A.viewport),G.copy(A.scissor),te=A.scissorTest,ze.viewport(B),ze.scissor(G),ze.setScissorTest(te),ne=-1;return}else if(be.__webglFramebuffer===void 0)V.setupRenderTarget(A);else if(be.__hasExternalTextures)V.rebindTextures(A,y.get(A.texture).__webglTexture,y.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ve=A.depthTexture;if(be.__boundDepthTexture!==Ve){if(Ve!==null&&y.has(Ve)&&(A.width!==Ve.image.width||A.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");V.setupDepthRenderbuffer(A)}}const De=A.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ee=!0);const ke=y.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ke[H])?Z=ke[H][ee]:Z=ke[H],q=!0):A.samples>0&&V.useMultisampledRTT(A)===!1?Z=y.get(A).__webglMultisampledFramebuffer:Array.isArray(ke)?Z=ke[ee]:Z=ke,B.copy(A.viewport),G.copy(A.scissor),te=A.scissorTest}else B.copy(oe).multiplyScalar(He).floor(),G.copy(ce).multiplyScalar(He).floor(),te=Ne;if(ee!==0&&(Z=Fi),ze.bindFramebuffer(z.FRAMEBUFFER,Z)&&ze.drawBuffers(A,Z),ze.viewport(B),ze.scissor(G),ze.setScissorTest(te),q){const be=y.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+H,be.__webglTexture,ee)}else if(Ee){const be=H;for(let De=0;De<A.textures.length;De++){const ke=y.get(A.textures[De]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+De,ke.__webglTexture,ee,be)}}else if(A!==null&&ee!==0){const be=y.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,be.__webglTexture,ee)}ne=-1},this.readRenderTargetPixels=function(A,H,ee,Z,q,Ee,Pe,be=0){if(!(A&&A.isWebGLRenderTarget)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=y.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(De=De[Pe]),De){ze.bindFramebuffer(z.FRAMEBUFFER,De);try{const ke=A.textures[be],Ve=ke.format,Oe=ke.type;if(!_t.textureFormatReadable(Ve)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(Oe)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-Z&&ee>=0&&ee<=A.height-q&&(A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be),z.readPixels(H,ee,Z,q,_e.convert(Ve),_e.convert(Oe),Ee))}finally{const ke=X!==null?y.get(X).__webglFramebuffer:null;ze.bindFramebuffer(z.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(A,H,ee,Z,q,Ee,Pe,be=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=y.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(De=De[Pe]),De)if(H>=0&&H<=A.width-Z&&ee>=0&&ee<=A.height-q){ze.bindFramebuffer(z.FRAMEBUFFER,De);const ke=A.textures[be],Ve=ke.format,Oe=ke.type;if(!_t.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Je),z.bufferData(z.PIXEL_PACK_BUFFER,Ee.byteLength,z.STREAM_READ),A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be),z.readPixels(H,ee,Z,q,_e.convert(Ve),_e.convert(Oe),0);const Pt=X!==null?y.get(X).__webglFramebuffer:null;ze.bindFramebuffer(z.FRAMEBUFFER,Pt);const Gt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ab(z,Gt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Je),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ee),z.deleteBuffer(Je),z.deleteSync(Gt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,ee=0){const Z=Math.pow(2,-ee),q=Math.floor(A.image.width*Z),Ee=Math.floor(A.image.height*Z),Pe=H!==null?H.x:0,be=H!==null?H.y:0;V.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,ee,0,0,Pe,be,q,Ee),ze.unbindTexture()};const ts=z.createFramebuffer(),Ba=z.createFramebuffer();this.copyTextureToTexture=function(A,H,ee=null,Z=null,q=0,Ee=null){Ee===null&&(q!==0?(wo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=q,q=0):Ee=0);let Pe,be,De,ke,Ve,Oe,Je,Pt,Gt;const Qe=A.isCompressedTexture?A.mipmaps[Ee]:A.image;if(ee!==null)Pe=ee.max.x-ee.min.x,be=ee.max.y-ee.min.y,De=ee.isBox3?ee.max.z-ee.min.z:1,ke=ee.min.x,Ve=ee.min.y,Oe=ee.isBox3?ee.min.z:0;else{const bn=Math.pow(2,-q);Pe=Math.floor(Qe.width*bn),be=Math.floor(Qe.height*bn),A.isDataArrayTexture?De=Qe.depth:A.isData3DTexture?De=Math.floor(Qe.depth*bn):De=1,ke=0,Ve=0,Oe=0}Z!==null?(Je=Z.x,Pt=Z.y,Gt=Z.z):(Je=0,Pt=0,Gt=0);const Nt=_e.convert(H.format),Ge=_e.convert(H.type);let Lt;H.isData3DTexture?(V.setTexture3D(H,0),Lt=z.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(V.setTexture2DArray(H,0),Lt=z.TEXTURE_2D_ARRAY):(V.setTexture2D(H,0),Lt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,H.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,H.unpackAlignment);const St=z.getParameter(z.UNPACK_ROW_LENGTH),On=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Oi=z.getParameter(z.UNPACK_SKIP_PIXELS),Sn=z.getParameter(z.UNPACK_SKIP_ROWS),sr=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Qe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Qe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ke),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ve),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Oe);const it=A.isDataArrayTexture||A.isData3DTexture,vt=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){const bn=y.get(A),tn=y.get(H),fn=y.get(bn.__renderTarget),ns=y.get(tn.__renderTarget);ze.bindFramebuffer(z.READ_FRAMEBUFFER,fn.__webglFramebuffer),ze.bindFramebuffer(z.DRAW_FRAMEBUFFER,ns.__webglFramebuffer);for(let yn=0;yn<De;yn++)it&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,y.get(A).__webglTexture,q,Oe+yn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,y.get(H).__webglTexture,Ee,Gt+yn)),z.blitFramebuffer(ke,Ve,Pe,be,Je,Pt,Pe,be,z.DEPTH_BUFFER_BIT,z.NEAREST);ze.bindFramebuffer(z.READ_FRAMEBUFFER,null),ze.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||y.has(A)){const bn=y.get(A),tn=y.get(H);ze.bindFramebuffer(z.READ_FRAMEBUFFER,ts),ze.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ba);for(let fn=0;fn<De;fn++)it?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,bn.__webglTexture,q,Oe+fn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,bn.__webglTexture,q),vt?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,tn.__webglTexture,Ee,Gt+fn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,tn.__webglTexture,Ee),q!==0?z.blitFramebuffer(ke,Ve,Pe,be,Je,Pt,Pe,be,z.COLOR_BUFFER_BIT,z.NEAREST):vt?z.copyTexSubImage3D(Lt,Ee,Je,Pt,Gt+fn,ke,Ve,Pe,be):z.copyTexSubImage2D(Lt,Ee,Je,Pt,ke,Ve,Pe,be);ze.bindFramebuffer(z.READ_FRAMEBUFFER,null),ze.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else vt?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Lt,Ee,Je,Pt,Gt,Pe,be,De,Nt,Ge,Qe.data):H.isCompressedArrayTexture?z.compressedTexSubImage3D(Lt,Ee,Je,Pt,Gt,Pe,be,De,Nt,Qe.data):z.texSubImage3D(Lt,Ee,Je,Pt,Gt,Pe,be,De,Nt,Ge,Qe):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ee,Je,Pt,Pe,be,Nt,Ge,Qe.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ee,Je,Pt,Qe.width,Qe.height,Nt,Qe.data):z.texSubImage2D(z.TEXTURE_2D,Ee,Je,Pt,Pe,be,Nt,Ge,Qe);z.pixelStorei(z.UNPACK_ROW_LENGTH,St),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,On),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Oi),z.pixelStorei(z.UNPACK_SKIP_ROWS,Sn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,sr),Ee===0&&H.generateMipmaps&&z.generateMipmap(Lt),ze.unbindTexture()},this.initRenderTarget=function(A){y.get(A).__webglFramebuffer===void 0&&V.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?V.setTextureCube(A,0):A.isData3DTexture?V.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?V.setTexture2DArray(A,0):V.setTexture2D(A,0),ze.unbindTexture()},this.resetState=function(){O=0,$=0,X=null,ze.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),n.unpackColorSpace=Et._getUnpackColorSpace()}}var Wf={exports:{}},Xf={},qf={exports:{}},Yf={};var p0;function k1(){if(p0)return Yf;p0=1;var r=F0();function e(_,x){return _===x&&(_!==0||1/_===1/x)||_!==_&&x!==x}var n=typeof Object.is=="function"?Object.is:e,s=r.useState,o=r.useEffect,u=r.useLayoutEffect,f=r.useDebugValue;function d(_,x){var S=x(),M=s({inst:{value:S,getSnapshot:x}}),T=M[0].inst,b=M[1];return u(function(){T.value=S,T.getSnapshot=x,p(T)&&b({inst:T})},[_,S,x]),o(function(){return p(T)&&b({inst:T}),_(function(){p(T)&&b({inst:T})})},[_]),f(S),S}function p(_){var x=_.getSnapshot;_=_.value;try{var S=x();return!n(_,S)}catch{return!0}}function m(_,x){return x()}var g=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?m:d;return Yf.useSyncExternalStore=r.useSyncExternalStore!==void 0?r.useSyncExternalStore:g,Yf}var m0;function V1(){return m0||(m0=1,qf.exports=k1()),qf.exports}var g0;function H1(){if(g0)return Xf;g0=1;var r=F0(),e=V1();function n(m,g){return m===g&&(m!==0||1/m===1/g)||m!==m&&g!==g}var s=typeof Object.is=="function"?Object.is:n,o=e.useSyncExternalStore,u=r.useRef,f=r.useEffect,d=r.useMemo,p=r.useDebugValue;return Xf.useSyncExternalStoreWithSelector=function(m,g,_,x,S){var M=u(null);if(M.current===null){var T={hasValue:!1,value:null};M.current=T}else T=M.current;M=d(function(){function v(N){if(!R){if(R=!0,I=N,N=x(N),S!==void 0&&T.hasValue){var F=T.value;if(S(F,N))return P=F}return P=N}if(F=P,s(I,N))return F;var Y=x(N);return S!==void 0&&S(F,Y)?(I=N,F):(I=N,P=Y)}var R=!1,I,P,D=_===void 0?null:_;return[function(){return v(g())},D===null?void 0:function(){return v(D())}]},[g,_,x,S]);var b=o(m,M[0],M[1]);return f(function(){T.hasValue=!0,T.value=b},[b]),p(b),b},Xf}var _0;function G1(){return _0||(_0=1,Wf.exports=H1()),Wf.exports}var W1=G1();const X1=O0(W1),v0=r=>{let e;const n=new Set,s=(m,g)=>{const _=typeof m=="function"?m(e):m;if(!Object.is(_,e)){const x=e;e=g??(typeof _!="object"||_===null)?_:Object.assign({},e,_),n.forEach(S=>S(e,x))}},o=()=>e,d={setState:s,getState:o,getInitialState:()=>p,subscribe:m=>(n.add(m),()=>n.delete(m))},p=e=r(s,o,d);return d},q1=(r=>r?v0(r):v0),{useSyncExternalStoreWithSelector:Y1}=X1,j1=r=>r;function $1(r,e=j1,n){const s=Y1(r.subscribe,r.getState,r.getInitialState,e,n);return z0.useDebugValue(s),s}const x0=(r,e)=>{const n=q1(r),s=(o,u=e)=>$1(n,o,u);return Object.assign(s,n),s},K1=((r,e)=>r?x0(r,e):x0);var jf={exports:{}},$f={};var S0;function Z1(){return S0||(S0=1,(function(r){function e(B,G){var te=B.length;B.push(G);e:for(;0<te;){var fe=te-1>>>1,de=B[fe];if(0<o(de,G))B[fe]=G,B[te]=de,te=fe;else break e}}function n(B){return B.length===0?null:B[0]}function s(B){if(B.length===0)return null;var G=B[0],te=B.pop();if(te!==G){B[0]=te;e:for(var fe=0,de=B.length,Te=de>>>1;fe<Te;){var je=2*(fe+1)-1,He=B[je],st=je+1,Tt=B[st];if(0>o(He,te))st<de&&0>o(Tt,He)?(B[fe]=Tt,B[st]=te,fe=st):(B[fe]=He,B[je]=te,fe=je);else if(st<de&&0>o(Tt,te))B[fe]=Tt,B[st]=te,fe=st;else break e}}return G}function o(B,G){var te=B.sortIndex-G.sortIndex;return te!==0?te:B.id-G.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;r.unstable_now=function(){return u.now()}}else{var f=Date,d=f.now();r.unstable_now=function(){return f.now()-d}}var p=[],m=[],g=1,_=null,x=3,S=!1,M=!1,T=!1,b=!1,v=typeof setTimeout=="function"?setTimeout:null,R=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;function P(B){for(var G=n(m);G!==null;){if(G.callback===null)s(m);else if(G.startTime<=B)s(m),G.sortIndex=G.expirationTime,e(p,G);else break;G=n(m)}}function D(B){if(T=!1,P(B),!M)if(n(p)!==null)M=!0,N||(N=!0,$());else{var G=n(m);G!==null&&re(D,G.startTime-B)}}var N=!1,F=-1,Y=5,w=-1;function C(){return b?!0:!(r.unstable_now()-w<Y)}function O(){if(b=!1,N){var B=r.unstable_now();w=B;var G=!0;try{e:{M=!1,T&&(T=!1,R(F),F=-1),S=!0;var te=x;try{t:{for(P(B),_=n(p);_!==null&&!(_.expirationTime>B&&C());){var fe=_.callback;if(typeof fe=="function"){_.callback=null,x=_.priorityLevel;var de=fe(_.expirationTime<=B);if(B=r.unstable_now(),typeof de=="function"){_.callback=de,P(B),G=!0;break t}_===n(p)&&s(p),P(B)}else s(p);_=n(p)}if(_!==null)G=!0;else{var Te=n(m);Te!==null&&re(D,Te.startTime-B),G=!1}}break e}finally{_=null,x=te,S=!1}G=void 0}}finally{G?$():N=!1}}}var $;if(typeof I=="function")$=function(){I(O)};else if(typeof MessageChannel<"u"){var X=new MessageChannel,ne=X.port2;X.port1.onmessage=O,$=function(){ne.postMessage(null)}}else $=function(){v(O,0)};function re(B,G){F=v(function(){B(r.unstable_now())},G)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(B){B.callback=null},r.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Y=0<B?Math.floor(1e3/B):5},r.unstable_getCurrentPriorityLevel=function(){return x},r.unstable_next=function(B){switch(x){case 1:case 2:case 3:var G=3;break;default:G=x}var te=x;x=G;try{return B()}finally{x=te}},r.unstable_requestPaint=function(){b=!0},r.unstable_runWithPriority=function(B,G){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var te=x;x=B;try{return G()}finally{x=te}},r.unstable_scheduleCallback=function(B,G,te){var fe=r.unstable_now();switch(typeof te=="object"&&te!==null?(te=te.delay,te=typeof te=="number"&&0<te?fe+te:fe):te=fe,B){case 1:var de=-1;break;case 2:de=250;break;case 5:de=1073741823;break;case 4:de=1e4;break;default:de=5e3}return de=te+de,B={id:g++,callback:G,priorityLevel:B,startTime:te,expirationTime:de,sortIndex:-1},te>fe?(B.sortIndex=te,e(m,B),n(p)===null&&B===n(m)&&(T?(R(F),F=-1):T=!0,re(D,te-fe))):(B.sortIndex=de,e(p,B),M||S||(M=!0,N||(N=!0,$()))),B},r.unstable_shouldYield=C,r.unstable_wrapCallback=function(B){var G=x;return function(){var te=x;x=G;try{return B.apply(this,arguments)}finally{x=te}}}})($f)),$f}var b0;function Q1(){return b0||(b0=1,jf.exports=Z1()),jf.exports}var xr=Q1();const J1=O0(xr),xh=((r,e)=>typeof window<"u"&&(((r=window.document)==null?void 0:r.createElement)||((e=window.navigator)==null?void 0:e.product)==="ReactNative"))()?ct.useLayoutEffect:ct.useEffect;function ew(r){const e=ct.useRef(r);return xh(()=>{e.current=r},[r]),e}function Sh(r){let e=r.root;for(;e.getState().previousRoot;)e=e.getState().previousRoot;return e}const S_=r=>r&&r.isOrthographicCamera,tw=r=>r!=null&&(typeof r=="string"||typeof r=="number"||r.isColor),y0=()=>{};function bh(r){var e;const n=typeof window<"u"?(e=window.devicePixelRatio)!=null?e:2:1;return Array.isArray(r)?Math.min(Math.max(r[0],n),r[1]):r}function nw(r){if(typeof window>"u"||typeof window.matchMedia!="function"||!window.devicePixelRatio)return()=>{};let e;const n=()=>{try{var u,f;e=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),typeof((u=e)==null?void 0:u.addEventListener)=="function"?e.addEventListener("change",o):(f=e)==null||f.addListener==null||f.addListener(o)}catch{e=void 0}},s=()=>{var u,f;typeof((u=e)==null?void 0:u.removeEventListener)=="function"?e.removeEventListener("change",o):(f=e)==null||f.removeListener==null||f.removeListener(o),e=void 0},o=()=>{s(),n(),r()};return n(),s}const cn={obj:r=>r===Object(r)&&!cn.arr(r)&&typeof r!="function",fun:r=>typeof r=="function",str:r=>typeof r=="string",num:r=>typeof r=="number",boo:r=>typeof r=="boolean",und:r=>r===void 0,nul:r=>r===null,arr:r=>Array.isArray(r),equ(r,e,{arrays:n="shallow",objects:s="reference",strict:o=!0}={}){if(typeof r!=typeof e||!!r!=!!e)return!1;if(cn.str(r)||cn.num(r)||cn.boo(r))return r===e;const u=cn.obj(r);if(u&&s==="reference")return r===e;const f=cn.arr(r);if(f&&n==="reference")return r===e;if((f||u)&&r===e)return!0;let d;for(d in r)if(!(d in e))return!1;if(u&&n==="shallow"&&s==="shallow"){for(d in o?e:r)if(!cn.equ(r[d],e[d],{strict:o,objects:"reference"}))return!1}else for(d in o?e:r)if(r[d]!==e[d])return!1;if(cn.und(d)){if(f&&r.length===0&&e.length===0||u&&Object.keys(r).length===0&&Object.keys(e).length===0)return!0;if(r!==e)return!1}return!0}};function iw(r){r.type!=="Scene"&&(r.dispose==null||r.dispose());for(const e in r){const n=r[e];n?.type!=="Scene"&&(n==null||n.dispose==null||n.dispose())}}const b_=["children","key","ref"];function Jd(r){const e={};for(const n in r)b_.includes(n)||(e[n]=r[n]);return e}function mu(r,e,n,s){const o=r;let u=o?.__r3f;return u||(u={root:e,type:n,parent:null,children:[],props:Jd(s),object:o,eventCount:0,handlers:{},previousVisible:void 0,isHidden:!1},o&&(o.__r3f=u)),u}function Ro(r,e){if(!e.includes("-"))return{root:r,key:e,target:r[e]};if(e in r)return{root:r,key:e,target:r[e]};let n=r;const s=e.split("-");for(const o of s){if(typeof n!="object"||n===null){if(n!==void 0){const u=s.slice(s.indexOf(o)).join("-");return{root:n,key:u,target:void 0}}return{root:r,key:e,target:void 0}}e=o,r=n,n=n[e]}return{root:r,key:e,target:n}}const M0=/-\d+$/;function gu(r,e){if(cn.str(e.props.attach)){if(M0.test(e.props.attach)){const o=e.props.attach.replace(M0,""),{root:u,key:f}=Ro(r.object,o);Array.isArray(u[f])||(u[f]=[])}const{root:n,key:s}=Ro(r.object,e.props.attach);e.previousAttach=n[s],n[s]=e.object}else cn.fun(e.props.attach)&&(e.previousAttach=e.props.attach(r.object,e.object))}function _u(r,e){if(cn.str(e.props.attach)){const{root:n,key:s}=Ro(r.object,e.props.attach),o=e.previousAttach;o===void 0?delete n[s]:n[s]=o}else e.previousAttach==null||e.previousAttach(r.object,e.object);delete e.previousAttach}const eh=[...b_,"args","dispose","attach","object","onUpdate","dispose"],E0=new Map;function rw(r){let e=E0.get(r.constructor);try{e||(e=new r.constructor,E0.set(r.constructor,e))}catch{}return e}function sw(r,e){const n={};for(const s in e)if(!eh.includes(s)&&!cn.equ(e[s],r.props[s])){n[s]=e[s];for(const o in e)o.startsWith(`${s}-`)&&(n[o]=e[o])}for(const s in r.props){if(eh.includes(s)||e.hasOwnProperty(s))continue;const{root:o,key:u}=Ro(r.object,s);if(o.constructor&&o.constructor.length===0){const f=rw(o);cn.und(f)||(n[s]=f[u])}else n[s]=0}return n}const aw=["map","emissiveMap","sheenColorMap","specularColorMap","envMap"],ow=/^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/;function Cs(r,e){var n;const s=r.__r3f,o=s&&Sh(s).getState(),u=s?.eventCount;for(const d in e){let p=e[d];if(eh.includes(d))continue;if(s&&ow.test(d)){typeof p=="function"?s.handlers[d]=p:delete s.handlers[d],s.eventCount=Object.keys(s.handlers).length;continue}if(p===void 0)continue;if(d==="visible"&&s!=null&&s.isHidden&&s.previousVisible!==void 0){s.previousVisible=p;continue}let{root:m,key:g,target:_}=Ro(r,d);if(_===void 0&&(typeof m!="object"||m===null))throw Error(`R3F: Cannot set "${d}". Ensure it is an object before setting "${g}".`);if(_ instanceof Ao&&p instanceof Ao)_.mask=p.mask;else if(_ instanceof Ot&&tw(p))_.set(p);else if(_!==null&&typeof _=="object"&&typeof _.set=="function"&&typeof _.copy=="function"&&p!=null&&p.constructor&&_.constructor===p.constructor)_.copy(p);else if(_!==null&&typeof _=="object"&&typeof _.set=="function"&&Array.isArray(p))typeof _.fromArray=="function"?_.fromArray(p):_.set(...p);else if(_!==null&&typeof _=="object"&&typeof _.set=="function"&&typeof p=="number")typeof _.setScalar=="function"?_.setScalar(p):_.set(p);else if(m instanceof bi&&g==="uniforms"&&cn.obj(p)){cn.obj(m.uniforms)||(m.uniforms={});const x=m.uniforms,S=p;for(const M in S){const T=S[M],b=x[M];b?Object.assign(b,T):x[M]={...T}}}else{var f;m[g]=p,o&&!o.linear&&aw.includes(g)&&(f=m[g])!=null&&f.isTexture&&m[g].format===Si&&m[g].type===ui&&(m[g].colorSpace=jn)}}if(s!=null&&s.parent&&o!=null&&o.internal&&(n=s.object)!=null&&n.isObject3D&&u!==s.eventCount){const d=s.object,p=o.internal.interaction.indexOf(d);p>-1&&o.internal.interaction.splice(p,1),s.eventCount&&d.raycast!==null&&o.internal.interaction.push(d)}return s&&s.props.attach===void 0&&(s.object.isBufferGeometry?s.props.attach="geometry":s.object.isMaterial&&(s.props.attach="material")),s&&Oo(s),r}function Oo(r){var e;if(!r.parent)return;r.props.onUpdate==null||r.props.onUpdate(r.object);const n=(e=r.root)==null||e.getState==null?void 0:e.getState();n&&n.internal.frames===0&&n.invalidate()}function lw(r,e){r.manual||(S_(r)?(r.left=e.width/-2,r.right=e.width/2,r.top=e.height/2,r.bottom=e.height/-2):r.aspect=e.width/e.height,r.updateProjectionMatrix())}const Yn=r=>r?.isObject3D;function uw(r){return(r.eventObject||r.object).uuid+"/"+r.index+r.instanceId}function cw(r,e,n,s){const o=n.get(e);o&&(n.delete(e),n.size===0&&(r.delete(s),o.target.releasePointerCapture(s)))}function fw(r,e,n){const{internal:s}=r.getState();for(let o=0;o<s.interaction.length;o++)s.interaction[o]===e&&(s.interaction[o]=n);for(let o=0;o<s.initialHits.length;o++)s.initialHits[o]===e&&(s.initialHits[o]=n);s.hovered.forEach((o,u)=>{if(o.eventObject===e||o.object===e){s.hovered.delete(u);const f={...o,eventObject:o.eventObject===e?n:o.eventObject,object:o.object===e?n:o.object};s.hovered.set(uw(f),f)}}),s.capturedMap.forEach(o=>{for(const[u,f]of Array.from(o)){const{intersection:d}=f;u!==e&&d.object!==e&&d.eventObject!==e||(u===e&&o.delete(u),o.set(u===e?n:u,{...f,intersection:{...d,object:d.object===e?n:d.object,eventObject:d.eventObject===e?n:d.eventObject}}))}})}function dw(r,e){const{internal:n}=r.getState();n.interaction=n.interaction.filter(s=>s!==e),n.initialHits=n.initialHits.filter(s=>s!==e),n.hovered.forEach((s,o)=>{(s.eventObject===e||s.object===e)&&n.hovered.delete(o)}),n.capturedMap.forEach((s,o)=>{cw(n.capturedMap,e,s,o)})}const yh=r=>typeof r?.then=="function",hw=r=>Object.assign(Promise.resolve(r),{status:"fulfilled",value:r}),pw=r=>{const e=Promise.reject(r);return e.catch(()=>{}),Object.assign(e,{status:"rejected",reason:r})},mw=()=>{let r,e;const n=new Promise((s,o)=>{r=u=>{Object.assign(n,{status:"fulfilled",value:u}),s(u)},e=u=>{Object.assign(n,{status:"rejected",reason:u}),o(u)}});return n.status="pending",n.catch(()=>{}),{promise:n,resolve:r,reject:e}},Mh=r=>!!(r!=null&&r.render);function gw(r,e){const n={canvas:r,powerPreference:"high-performance",antialias:!0,alpha:!0};return typeof e=="function"?e(n):Mh(e)?e:new B1({...n,...e})}function _w(r){if((r.hasInitialized==null?void 0:r.hasInitialized())===!1)return;const e=bo(()=>{var n;return r.dispose?r.dispose():(n=r.renderLists)==null||n.dispose==null?void 0:n.dispose()});if(yh(e))return Promise.resolve(e).catch(n=>console.warn("[R3F] Error disposing renderer",n)).then(()=>bo(()=>r.forceContextLoss==null?void 0:r.forceContextLoss()));bo(()=>r.forceContextLoss==null?void 0:r.forceContextLoss())}function vw(r,e){if(r){if(e)return _w(r);bo(()=>{var n;return(n=r.renderLists)==null||n.dispose==null?void 0:n.dispose()}),bo(()=>r.forceContextLoss==null?void 0:r.forceContextLoss())}}function bo(r){try{return r()}catch(e){console.warn("[R3F] Error while unmounting root; teardown may be incomplete:",e)}}const y_=ct.createContext(null),xw=(r,e)=>{const n=K1((d,p)=>{const m=new Q,g=new Q,_=new Q;function x(v=p().camera,R=g,I=p().size){const{width:P,height:D,top:N,left:F}=I,Y=P/D;R.isVector3?_.copy(R):_.set(...R);const w=v.getWorldPosition(m).distanceTo(_);if(S_(v))return{width:P/v.zoom,height:D/v.zoom,top:N,left:F,factor:1,distance:w,aspect:Y};{const C=v.fov*Math.PI/180,O=2*Math.tan(C/2)*w,$=O*(P/D);return{width:$,height:O,top:N,left:F,factor:P/$,distance:w,aspect:Y}}}let S;const M=v=>d(R=>({performance:{...R.performance,current:v}})),T=new kt;return{set:d,get:p,gl:null,camera:null,raycaster:null,events:{priority:1,enabled:!0,connected:!1},scene:null,xr:null,invalidate:(v=1)=>r(p(),v),advance:(v,R)=>e(v,R,p()),legacy:!1,linear:!1,flat:!1,controls:null,clock:new Hb,pointer:T,mouse:T,frameloop:"always",onPointerMissed:void 0,performance:{current:1,min:.5,max:1,debounce:200,regress:()=>{const v=p();S&&clearTimeout(S),v.performance.current!==v.performance.min&&M(v.performance.min),S=setTimeout(()=>M(p().performance.max),v.performance.debounce)}},size:{width:0,height:0,top:0,left:0},viewport:{initialDpr:0,dpr:0,width:0,height:0,top:0,left:0,aspect:0,distance:0,factor:0,getCurrentViewport:x},setEvents:v=>d(R=>({...R,events:{...R.events,...v}})),setSize:(v,R,I=0,P=0)=>{const D=p().camera,N={width:v,height:R,top:I,left:P};d(F=>({size:N,viewport:{...F.viewport,...x(D,g,N)}}))},setDpr:v=>d(R=>{const I=bh(v);return{viewport:{...R.viewport,dpr:I,initialDpr:R.viewport.initialDpr||I}}}),setFrameloop:(v="always")=>{const R=p().clock;R.stop(),R.elapsedTime=0,v!=="never"&&(R.start(),R.elapsedTime=0),d(()=>({frameloop:v}))},previousRoot:void 0,internal:{interaction:[],hovered:new Map,subscribers:[],initialClick:[0,0],initialHits:[],capturedMap:new Map,lastEvent:ct.createRef(),active:!1,frames:0,priority:0,subscribe:(v,R,I)=>{const P=p().internal;return P.priority=P.priority+(R>0?1:0),P.subscribers.push({ref:v,priority:R,store:I}),P.subscribers=P.subscribers.sort((D,N)=>D.priority-N.priority),()=>{const D=p().internal;D!=null&&D.subscribers&&(D.priority=D.priority-(R>0?1:0),D.subscribers=D.subscribers.filter(N=>N.ref!==v))}}}}}),s=n.getState();let o=s.size,u=s.viewport.dpr,f=s.camera;return n.subscribe(()=>{const{camera:d,size:p,viewport:m,gl:g,set:_}=n.getState();if(p.width!==o.width||p.height!==o.height||m.dpr!==u){o=p,u=m.dpr,lw(d,p),m.dpr>0&&g.setPixelRatio(m.dpr);const x=typeof HTMLCanvasElement<"u"&&g.domElement instanceof HTMLCanvasElement;g.setSize(p.width,p.height,x)}d!==f&&(f=d,_(x=>({viewport:{...x.viewport,...x.viewport.getCurrentViewport(d)}})))}),n.subscribe(d=>r(d)),n};function M_(){const r=ct.useContext(y_);if(!r)throw new Error("R3F: Hooks can only be used within the Canvas component!");return r}function Pa(r=n=>n,e){return M_()(r,e)}function Po(r,e=0){const n=M_(),s=n.getState().internal.subscribe,o=ew(r);return xh(()=>s(o,e,n),[e,s,n]),null}const Sw=1,T0=8,cu=32,w0=2,bw=268435456,yw={objects:"shallow"};function Mw(r,e){if(!e&&typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement&&r.parentElement){const{width:n,height:s,top:o,left:u}=r.parentElement.getBoundingClientRect();return{width:n,height:s,top:o,left:u}}else if(!e&&typeof OffscreenCanvas<"u"&&r instanceof OffscreenCanvas)return{width:r.width,height:r.height,top:0,left:0};return{width:0,height:0,top:0,left:0,...e}}function Ew({store:r,configuration:e},n,s){const{gl:o,scene:u,camera:f,shadows:d=!1,linear:p=!1,flat:m=!1,legacy:g=!1,frameloop:_="always",dpr:x=[1,2],performance:S,onPointerMissed:M}=s,T=Mw(n,s.size),b={...s,shadows:d,linear:p,flat:m,legacy:g,frameloop:_,size:T},v=r.getState(),R=v.gl,I=e.previous,P=C=>!I||!cn.equ(b[C],I[C],yw);e.previous=void 0;let D=v.raycaster;if(D||v.set({raycaster:D=new Gb}),P("raycaster")){var N;const{params:C,...O}=(N=s.raycaster)!=null?N:{};Cs(D,{...O,params:{...D.params,...C}})}if(!v.camera||v.camera===e.camera&&P("camera")){e.camera=f;const C=f?.isCamera,O=C?f:s.orthographic?new vh(0,0,0,0,.1,1e3):new xi(75,0,.1,1e3);C||(O.position.z=5,f&&(Cs(O,f),O.manual||("aspect"in f||"left"in f||"right"in f||"bottom"in f||"top"in f)&&(O.manual=!0,O.updateProjectionMatrix())),!v.camera&&!(f!=null&&f.rotation)&&O.lookAt(0,0,0)),v.set({camera:O}),D.camera=O}if(!v.scene){let C;u!=null&&u.isScene?(C=u,mu(C,r,"",{})):(C=new Lb,mu(C,r,"",{}),u&&Cs(C,u)),v.set({scene:C})}if(s.events&&!v.events.handlers&&v.set({events:s.events(r)}),P("size")&&v.setSize(T.width,T.height,T.top,T.left),v.viewport.dpr!==bh(x)&&v.setDpr(x),P("frameloop")&&v.setFrameloop(_),P("onPointerMissed")&&v.set({onPointerMissed:M}),S&&P("performance")&&v.set(C=>({performance:{...C.performance,...S}})),!v.xr){var F;const C=(X,ne)=>{const re=r.getState();re.frameloop!=="never"&&R_(X,!0,re,ne)},O=()=>{const X=r.getState();X.gl.xr.enabled=X.gl.xr.isPresenting,X.gl.xr.setAnimationLoop(X.gl.xr.isPresenting?C:null),X.gl.xr.isPresenting||wh(X)},$={connect(){const X=r.getState().gl;X.xr.addEventListener("sessionstart",O),X.xr.addEventListener("sessionend",O)},disconnect(){const X=r.getState().gl;X.xr.removeEventListener("sessionstart",O),X.xr.removeEventListener("sessionend",O)}};typeof((F=R.xr)==null?void 0:F.addEventListener)=="function"&&$.connect(),v.set({xr:$})}if(R.shadowMap&&P("shadows")){const C=R.shadowMap.enabled,O=R.shadowMap.type;if(R.shadowMap.enabled=!!d,cn.boo(d))R.shadowMap.type=ru;else if(cn.str(d)){var Y;const $={basic:CS,percentage:So,soft:ru,variance:ya};R.shadowMap.type=(Y=$[d])!=null?Y:ru}else cn.obj(d)&&Object.assign(R.shadowMap,d);(C!==R.shadowMap.enabled||O!==R.shadowMap.type)&&(R.shadowMap.needsUpdate=!0)}const w=o&&!cn.fun(o)&&!Mh(o)?o:void 0;P("legacy")&&(Et.enabled=!g,v.set({legacy:g})),P("linear")&&(w?.outputColorSpace===void 0&&(R.outputColorSpace=p?Ps:jn),v.set({linear:p})),P("flat")&&(w?.toneMapping===void 0&&(R.toneMapping=m?Di:oh),v.set({flat:m})),w&&P("gl")&&Cs(R,w),e.previous=b}function Tw(r){const e=()=>{var o;return(o=r.store.getState().gl)==null?void 0:o.xr},n=()=>{var o,u,f,d;const p=r.store.getState();if((o=e())!=null&&o.isPresenting||(u=e())!=null&&u.getSession!=null&&u.getSession()){e().addEventListener("sessionend",n);return}(f=e())==null||f.removeEventListener==null||f.removeEventListener("sessionend",n);const m=r.configuration.previous;if(!m)return;const g=(d=m.dpr)!=null?d:[1,2];p.viewport.dpr!==bh(g)&&p.setDpr(g)},s=nw(n);return()=>{var o;s(),(o=e())==null||o.removeEventListener==null||o.removeEventListener("sessionend",n)}}var ww={version:"9.8.2"};function Aw(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var A0={exports:{}},C0={exports:{}},R0;function Cw(){return R0||(R0=1,(function(r){r.exports=function(e){function n(t,i,a,l){return new lv(t,i,a,l)}function s(){}function o(t){var i="https://react.dev/errors/"+t;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){for(var i=t,a=i;a&&!a.alternate;)i=a,(i.flags&4098)!==0&&(t=i.return),a=i.return;for(;i.return;)i=i.return;return i.tag===3?t:null}function f(t){if(u(t)!==t)throw Error(o(188))}function d(t){var i=t.alternate;if(!i){if(i=u(t),i===null)throw Error(o(188));return i!==t?null:t}for(var a=t,l=i;;){var c=a.return;if(c===null)break;var h=c.alternate;if(h===null){if(l=c.return,l!==null){a=l;continue}break}if(c.child===h.child){for(h=c.child;h;){if(h===a)return f(c),t;if(h===l)return f(c),i;h=h.sibling}throw Error(o(188))}if(a.return!==l.return)a=c,l=h;else{for(var E=!1,U=c.child;U;){if(U===a){E=!0,a=c,l=h;break}if(U===l){E=!0,l=c,a=h;break}U=U.sibling}if(!E){for(U=h.child;U;){if(U===a){E=!0,a=h,l=c;break}if(U===l){E=!0,l=h,a=c;break}U=U.sibling}if(!E)throw Error(o(189))}}if(a.alternate!==l)throw Error(o(190))}if(a.tag!==3)throw Error(o(188));return a.stateNode.current===a?t:i}function p(t){var i=t.tag;if(i===5||i===26||i===27||i===6)return t;for(t=t.child;t!==null;){if(i=p(t),i!==null)return i;t=t.sibling}return null}function m(t){var i=t.tag;if(i===5||i===26||i===27||i===6)return t;for(t=t.child;t!==null;){if(t.tag!==4&&(i=m(t),i!==null))return i;t=t.sibling}return null}function g(t){return t===null||typeof t!="object"?null:(t=Lm&&t[Lm]||t["@@iterator"],typeof t=="function"?t:null)}function _(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===mv?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Vs:return"Fragment";case Rc:return"Profiler";case Rm:return"StrictMode";case Lc:return"Suspense";case Ic:return"SuspenseList";case Nc:return"Activity";case Uc:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case ks:return"Portal";case lr:return t.displayName||"Context";case Pm:return(t._context.displayName||"Context")+".Consumer";case Pc:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Dc:return i=t.displayName||null,i!==null?i:_(t.type)||"Memo";case Lr:i=t._payload,t=t._init;try{return _(t(i))}catch{}}return null}function x(t){return{current:t}}function S(t){0>Ws||(t.current=Gc[Ws],Gc[Ws]=null,Ws--)}function M(t,i){Ws++,Gc[Ws]=t.current,t.current=i}function T(t){return t>>>=0,t===0?32:31-(tS(t)/nS|0)|0}function b(t){var i=t&42;if(i!==0)return i;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function v(t,i,a){var l=t.pendingLanes;if(l===0)return 0;var c=0,h=t.suspendedLanes,E=t.pingedLanes;t=t.warmLanes;var U=l&134217727;return U!==0?(l=U&~h,l!==0?c=b(l):(E&=U,E!==0?c=b(E):a||(a=U&~t,a!==0&&(c=b(a))))):(U=l&~h,U!==0?c=b(U):E!==0?c=b(E):a||(a=l&~t,a!==0&&(c=b(a)))),c===0?0:i!==0&&i!==c&&(i&h)===0&&(h=c&-c,a=i&-i,h>=a||h===32&&(a&4194048)!==0)?i:c}function R(t,i){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&i)===0}function I(t,i){(i&8)!==0&&(i|=i&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=i;0<a;){var l=31-ei(a),c=1<<l;i|=t[l],a&=~c}return i}function P(t,i){switch(t){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function D(){var t=hl;return hl<<=1,(hl&62914560)===0&&(hl=4194304),t}function N(t){for(var i=[],a=0;31>a;a++)i.push(t);return i}function F(t,i){t.pendingLanes|=i,i!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Y(t,i,a,l,c,h){var E=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var U=t.entanglements,K=t.expirationTimes,le=t.hiddenUpdates;for(a=E&~a;0<a;){var pe=31-ei(a),Me=1<<pe;U[pe]=0,K[pe]=-1;var Le=le[pe];if(Le!==null)for(le[pe]=null,pe=0;pe<Le.length;pe++){var ft=Le[pe];ft!==null&&(ft.lane&=-536870913)}a&=~Me}l!==0&&w(t,l,0),h!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=h&~(E&~i))}function w(t,i,a){t.pendingLanes|=i,t.suspendedLanes&=~i;var l=31-ei(i);t.entangledLanes|=i,t.entanglements[l]=t.entanglements[l]|1073741824|a&261930}function C(t,i){var a=t.entangledLanes|=i;for(t=t.entanglements;a;){var l=31-ei(a),c=1<<l;c&i|t[l]&i&&(t[l]|=i),a&=~c}}function O(t,i){var a=i&-i;return a=(a&42)!==0?1:$(a),(a&(t.suspendedLanes|i))!==0?0:a}function $(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function X(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function ne(t){if(typeof oS=="function"&&lS(t),ti&&typeof ti.setStrictMode=="function")try{ti.setStrictMode(Qa,t)}catch{}}function re(t,i){if(t.name!=null&&t.name!=="auto")return t.name;if(i.autoName!==null)return i.autoName;t=wi.identifierPrefix;var a=uS++;return t="_"+t+"t_"+a.toString(32)+"_",i.autoName=t}function B(t){var i;if(t==null||typeof t=="string")return t;var a=null,l=aa;if(l!==null)for(var c=0;c<l.length;c++){var h=t[l[c]];if(h!=null){if(h==="none")return"none";a=a==null?h:a+(" "+h)}}return(i=a)!=null?i:t.default}function G(t,i){return t=B(t),i=B(i),i==null?t==="auto"?null:t:i==="auto"?null:i}function te(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}function fe(t){if(qc===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);qc=i&&i[1]||"",ag=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+qc+t+ag}function de(t,i){if(!t||Yc)return"";Yc=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(i){var Me=function(){throw Error()};if(Object.defineProperty(Me.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Me,[])}catch(wt){var Le=wt}Reflect.construct(t,[],Me)}else{try{Me.call()}catch(wt){Le=wt}Me=!1;try{var ft=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Me=!0,new t}finally{Me&&(ft!==void 0?Object.defineProperty(t.prototype,"props",ft):delete t.prototype.props)}}}else{try{throw Error()}catch(wt){Le=wt}(Me=t())&&typeof Me.catch=="function"&&Me.catch(function(){})}}catch(wt){if(wt&&Le&&typeof wt.stack=="string")return[wt.stack,Le.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=l.DetermineComponentFrameRoot(),E=h[0],U=h[1];if(E&&U){var K=E.split(`
`),le=U.split(`
`);for(c=l=0;l<K.length&&!K[l].includes("DetermineComponentFrameRoot");)l++;for(;c<le.length&&!le[c].includes("DetermineComponentFrameRoot");)c++;if(l===K.length||c===le.length)for(l=K.length-1,c=le.length-1;1<=l&&0<=c&&K[l]!==le[c];)c--;for(;1<=l&&0<=c;l--,c--)if(K[l]!==le[c]){if(l!==1||c!==1)do if(l--,c--,0>c||K[l]!==le[c]){var pe=`
`+K[l].replace(" at new "," at ");return t.displayName&&pe.includes("<anonymous>")&&(pe=pe.replace("<anonymous>",t.displayName)),pe}while(1<=l&&0<=c);break}}}finally{Yc=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?fe(a):""}function Te(t,i){switch(t.tag){case 26:case 27:case 5:return fe(t.type);case 16:return fe("Lazy");case 13:return t.child!==i&&i!==null?fe("Suspense Fallback"):fe("Suspense");case 19:return fe("SuspenseList");case 0:case 15:return de(t.type,!1);case 11:return de(t.type.render,!1);case 1:return de(t.type,!0);case 31:return fe("Activity");case 30:return fe("ViewTransition");default:return""}}function je(t){try{var i="",a=null;do i+=Te(t,a),a=t,t=t.return;while(t);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}function He(t,i){if(typeof t=="object"&&t!==null){var a=og.get(t);return a!==void 0?a:(i={value:t,source:i,stack:je(i)},og.set(t,i),i)}return{value:t,source:i,stack:je(i)}}function st(t,i){qs[Ys++]=Ja,qs[Ys++]=ml,ml=t,Ja=i}function Tt(t,i,a){pi[mi++]=Gi,pi[mi++]=Wi,pi[mi++]=Ir,Ir=t;var l=Gi;t=Wi;var c=32-ei(l)-1;l&=~(1<<c),a+=1;var h=32-ei(i)+c;if(30<h){var E=c-c%5;h=(l&(1<<E)-1).toString(32),l>>=E,c-=E,Gi=1<<32-ei(i)+c|a<<c|l,Wi=h+t}else Gi=1<<h|a<<c|l,Wi=t}function oe(t){t.return!==null&&(st(t,1),Tt(t,1,0))}function ce(t){for(;t===ml;)ml=qs[--Ys],qs[Ys]=null,Ja=qs[--Ys],qs[Ys]=null;for(;t===Ir;)Ir=pi[--mi],pi[mi]=null,Wi=pi[--mi],pi[mi]=null,Gi=pi[--mi],pi[mi]=null}function Ne(t,i){pi[mi++]=Gi,pi[mi++]=Wi,pi[mi++]=Ir,Gi=i.id,Wi=i.overflow,Ir=t}function $e(t,i){M(Dr,i),M(eo,t),M(wn,null),t=vv(i),S(wn),M(wn,t)}function Ie(){S(wn),S(eo),S(Dr)}function gt(t){var i=t.memoizedState;i!==null&&(i=i.memoizedState,Vi?cr._currentValue=i:cr._currentValue2=i,M(gl,t)),i=wn.current;var a=xv(i,t.type);i!==a&&(M(eo,t),M(wn,a))}function jt(t){eo.current===t&&(S(wn),S(eo)),gl.current===t&&(S(gl),Vi?cr._currentValue=Hs:cr._currentValue2=Hs)}function tt(t){var i=Error(o(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Xt(He(i,t)),jc}function Ct(t,i){if(!Tn)throw Error(o(175));Ix(t.stateNode,t.type,t.memoizedProps,i,t)||tt(t,!0)}function Rt(t){for(gn=t.return;gn;)switch(gn.tag){case 5:case 31:case 13:gi=!1;return;case 27:case 3:gi=!0;return;default:gn=gn.return}}function Ke(t){if(!Tn||t!==gn)return!1;if(!ut)return Rt(t),ut=!0,!1;var i=t.tag;if(Kt?i!==3&&i!==27&&(i!==5||jm(t.type)&&!ll(t.type,t.memoizedProps))&&Yt&&tt(t):i!==3&&(i!==5||jm(t.type)&&!ll(t.type,t.memoizedProps))&&Yt&&tt(t),Rt(t),i===13){if(!Tn)throw Error(o(316));if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(o(317));Yt=Ox(t)}else if(i===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(o(317));Yt=Fx(t)}else Yt=Kt&&i===27?yx(t.type,Yt):gn?Ym(t.stateNode):null;return!0}function Vt(){Tn&&(Yt=gn=null,ut=!1)}function z(){var t=Nr;return t!==null&&(Xn===null?Xn=t:Xn.push.apply(Xn,t),Nr=null),t}function Xt(t){Nr===null?Nr=[t]:Nr.push(t)}function lt(t,i,a){Vi?(M(_l,i._currentValue),i._currentValue=a):(M(_l,i._currentValue2),i._currentValue2=a)}function _t(t){var i=_l.current;Vi?t._currentValue=i:t._currentValue2=i,S(_l)}function ze(t,i,a){for(;t!==null;){var l=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),t===a)break;t=t.return}}function L(t,i,a,l){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var h=c.dependencies;if(h!==null){var E=c.child;h=h.firstContext;e:for(;h!==null;){var U=h;h=c;for(var K=0;K<i.length;K++)if(U.context===i[K]){h.lanes|=a,U=h.alternate,U!==null&&(U.lanes|=a),ze(h.return,a,t),l||(E=null);break e}h=U.next}}else if(c.tag===18){if(E=c.return,E===null)throw Error(o(341));E.lanes|=a,h=E.alternate,h!==null&&(h.lanes|=a),ze(E,a,t),E=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,E=c.alternate,E!==null&&(E.lanes|=a),ze(c.return,a,t),E=c.child,E=E!==null?E.sibling:null):E=c.child;if(E!==null)E.return=c;else for(E=c;E!==null;){if(E===t){E=null;break}if(c=E.sibling,c!==null){c.return=E.return,E=c;break}E=E.return}c=E}}function y(t,i,a,l){t=null;for(var c=i,h=!1;c!==null;){if(!h){if((c.flags&524288)!==0)h=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var E=c.alternate;if(E===null)throw Error(o(387));if(E=E.memoizedProps,E!==null){var U=c.type;ni(c.pendingProps.value,E.value)||(t!==null?t.push(U):t=[U])}}else if(c===gl.current){if(E=c.alternate,E===null)throw Error(o(387));E.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(cr):t=[cr])}c=c.return}return t!==null&&L(i,t,a,l),i.flags|=262144,t!==null}function V(t){for(t=t.firstContext;t!==null;){var i=t.context;if(!ni(Vi?i._currentValue:i._currentValue2,t.memoizedValue))return!0;t=t.next}return!1}function se(t){as=t,fr=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function ae(t){return Be(as,t)}function ie(t,i){return as===null&&se(t),Be(t,i)}function Be(t,i){var a=Vi?i._currentValue:i._currentValue2;if(i={context:i,memoizedValue:a,next:null},fr===null){if(t===null)throw Error(o(308));fr=i,t.dependencies={lanes:0,firstContext:i},t.flags|=524288}else fr=fr.next=i;return a}function ve(){return{controller:new fS,data:new Map,refCount:0}}function Ue(t){t.refCount--,t.refCount===0&&dS(hS,function(){t.controller.abort()})}function qe(t,i){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<i.length;t++){var l=i[t];a.indexOf(l)===-1&&a.push(l)}}}function me(t){var i=t.transitionTypes;return t.transitionTypes=null,i}function xe(){}function Ce(t){t!==$s&&t.next===null&&($s===null?js=$s=t:$s=$s.next=t),vl=!0,$c||($c=!0,Re())}function Fe(t,i){if(!Kc&&vl){Kc=!0;do for(var a=!1,l=js;l!==null;){if(t!==0){var c=l.pendingLanes;if(c===0)var h=0;else{var E=l.suspendedLanes,U=l.pingedLanes;h=(1<<31-ei(42|t)+1)-1,h&=c&~(E&~U),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(a=!0,_e(l,h))}else h=xt,h=v(l,l===Wt?h:0,l.cancelPendingCommit!==null||l.timeoutHandle!==ss),(h&3)===0||R(l,h)||(a=!0,_e(l,h));l=l.next}while(a);Kc=!1}}function ye(){nt()}function nt(){vl=$c=!1;var t=0;os!==0&&Cv()&&(t=os);for(var i=Hn(),a=null,l=js;l!==null;){var c=l.next,h=k(l,i);h===0?(l.next=null,a===null?js=c:a.next=c,c===null&&($s=a)):(a=l,(t!==0||(h&3)!==0)&&(vl=!0)),l=c}Qt!==0&&Qt!==5||Fe(t),os!==0&&(os=0)}function k(t,i){for(var a=t.suspendedLanes,l=t.pingedLanes,c=t.expirationTimes,h=t.pendingLanes&-62914561;0<h;){var E=31-ei(h),U=1<<E,K=c[E];K===-1?((U&a)===0||(U&l)!==0)&&(c[E]=P(U,i)):K<=i&&(t.expiredLanes|=U),h&=~U}if(i=Wt,a=xt,a=v(t,t===i?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==ss),l=t.callbackNode,a===0||t===i&&(zt===2||zt===9)||t.cancelPendingCommit!==null)return l!==null&&l!==null&&Wc(l),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||R(t,a)){if(i=a&-a,i===t.callbackPriority)return i;switch(l!==null&&Wc(l),X(a)){case 2:case 8:a=sS;break;case 32:a=Xc;break;case 268435456:a=aS;break;default:a=Xc}return l=we.bind(null,t),a=pl(a,l),t.callbackPriority=i,t.callbackNode=a,i}return l!==null&&l!==null&&Wc(l),t.callbackPriority=2,t.callbackNode=null,2}function we(t,i){if(Qt!==0&&Qt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(ja()&&t.callbackNode!==a)return null;var l=xt;return l=v(t,t===Wt?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==ss),l===0?null:(lm(t,l,i),k(t,Hn()),t.callbackNode!=null&&t.callbackNode===a?we.bind(null,t):null)}function _e(t,i){if(ja())return null;lm(t,i,!0)}function Re(){Fv?Ov(function(){(ht&6)!==0?pl(rg,ye):nt()}):pl(rg,ye)}function he(){if(os===0){var t=ls;t===0&&(t=fl,fl<<=1,(fl&261888)===0&&(fl=256)),os=t}return os}function ue(t,i){if(no===null){var a=no=[];Zc=0,ls=he(),Ks={status:"pending",value:void 0,then:function(l){a.push(l)}}}return Zc++,i.then(Se,Se),i}function Se(){if(--Zc===0&&(to=null,no!==null)){Ks!==null&&(Ks.status="fulfilled");var t=no;no=null,ls=0,Ks=null;for(var i=0;i<t.length;i++)(0,t[i])()}}function Ze(t,i){var a=[],l={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){l.status="fulfilled",l.value=i;for(var c=0;c<a.length;c++)(0,a[c])(i)},function(c){for(l.status="rejected",l.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),l}function Ut(){var t=us.current;return t!==null?t:Wt.pooledCache}function yt(t,i){i===null?M(us,us.current):M(us,i.pool)}function Kn(){var t=Ut();return t===null?null:{parent:Vi?Zt._currentValue:Zt._currentValue2,pool:t}}function kn(t,i){if(ni(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var a=Object.keys(t),l=Object.keys(i);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var c=a[l];if(!cS.call(i,c)||!ni(t[c],i[c]))return!1}return!0}function zo(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Da(t,i,a){switch(a=t[a],a===void 0?t.push(i):a!==i&&(i.then(xe,xe),i=a),i.status){case"fulfilled":return i.value;case"rejected":throw t=i.reason,Na(t),t===void 0&&!("reason"in i)?Error(o(600)):t;default:if(typeof i.status=="string")i.then(xe,xe);else{if(t=Wt,t!==null&&100<t.shellSuspendCounter)throw Error(o(482));t=i,t.status="pending",t.then(function(l){if(i.status==="pending"){var c=i;c.status="fulfilled",c.value=l}},function(l){if(i.status==="pending"){var c=i;c.status="rejected",c.reason=l}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw t=i.reason,Na(t),t}throw cs=i,Zs}}function yi(t){try{var i=t._init;return i(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(cs=a,Zs):a}}function Bo(){if(cs===null)throw Error(o(459));var t=cs;return cs=null,t}function Na(t){if(t===Zs||t===xl)throw Error(o(483))}function Qr(t){var i=io;return io+=1,Qs===null&&(Qs=[]),Da(Qs,t,i)}function Pn(t,i){i=i.props.ref,t.ref=i!==void 0?i:null}function wr(t,i){throw i.$$typeof===fv?Error(o(525)):(t=Object.prototype.toString.call(i),Error(o(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t)))}function Ua(t){function i(j,W){if(t){var J=j.deletions;J===null?(j.deletions=[W],j.flags|=16):J.push(W)}}function a(j,W){if(!t)return null;for(;W!==null;)i(j,W),W=W.sibling;return null}function l(j){for(var W=new Map;j!==null;)j.key===null?W.set(j.index,j):W.set(j.key,j),j=j.sibling;return W}function c(j,W){return j=or(j,W),j.index=0,j.sibling=null,j}function h(j,W,J){return j.index=J,t?(J=j.alternate,J!==null?(J=J.index,J<W?(j.flags|=2,W):J):(j.flags|=134217730,W)):(j.flags|=1048576,W)}function E(j){return t&&j.alternate===null&&(j.flags|=134217730),j}function U(j,W,J,ge){return W===null||W.tag!==6?(W=Tc(J,j.mode,ge),W.return=j,W):(W=c(W,J),W.return=j,W)}function K(j,W,J,ge){var Xe=J.type;return Xe===Vs?(j=pe(j,W,J.props.children,ge,J.key),Pn(j,J),j):W!==null&&(W.elementType===Xe||typeof Xe=="object"&&Xe!==null&&Xe.$$typeof===Lr&&yi(Xe)===W.type)?(W=c(W,J.props),Pn(W,J),W.return=j,W):(W=sl(J.type,J.key,J.props,null,j.mode,ge),Pn(W,J),W.return=j,W)}function le(j,W,J,ge){return W===null||W.tag!==4||W.stateNode.containerInfo!==J.containerInfo||W.stateNode.implementation!==J.implementation?(W=wc(J,j.mode,ge),W.return=j,W):(W=c(W,J.children||[]),W.return=j,W)}function pe(j,W,J,ge,Xe){return W===null||W.tag!==7?(W=rs(J,j.mode,ge,Xe),W.return=j,W):(W=c(W,J),W.return=j,W)}function Me(j,W,J){if(typeof W=="string"&&W!==""||typeof W=="number"||typeof W=="bigint")return W=Tc(""+W,j.mode,J),W.return=j,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case al:return J=sl(W.type,W.key,W.props,null,j.mode,J),Pn(J,W),J.return=j,J;case ks:return W=wc(W,j.mode,J),W.return=j,W;case Lr:return W=yi(W),Me(j,W,J)}if(ol(W)||g(W))return W=rs(W,j.mode,J,null),W.return=j,W;if(typeof W.then=="function")return Me(j,Qr(W),J);if(W.$$typeof===lr)return Me(j,ie(j,W),J);wr(j,W)}return null}function Le(j,W,J,ge){var Xe=W!==null?W.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Xe!==null?null:U(j,W,""+J,ge);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case al:return J.key===Xe?K(j,W,J,ge):null;case ks:return J.key===Xe?le(j,W,J,ge):null;case Lr:return J=yi(J),Le(j,W,J,ge)}if(ol(J)||g(J))return Xe!==null?null:pe(j,W,J,ge,null);if(typeof J.then=="function")return Le(j,W,Qr(J),ge);if(J.$$typeof===lr)return Le(j,W,ie(j,J),ge);wr(j,J)}return null}function ft(j,W,J,ge,Xe){if(typeof ge=="string"&&ge!==""||typeof ge=="number"||typeof ge=="bigint")return j=j.get(J)||null,U(W,j,""+ge,Xe);if(typeof ge=="object"&&ge!==null){switch(ge.$$typeof){case al:return j=j.get(ge.key===null?J:ge.key)||null,K(W,j,ge,Xe);case ks:return j=j.get(ge.key===null?J:ge.key)||null,le(W,j,ge,Xe);case Lr:return ge=yi(ge),ft(j,W,J,ge,Xe)}if(ol(ge)||g(ge))return j=j.get(J)||null,pe(W,j,ge,Xe,null);if(typeof ge.then=="function")return ft(j,W,J,Qr(ge),Xe);if(ge.$$typeof===lr)return ft(j,W,J,ie(W,ge),Xe);wr(W,ge)}return null}function wt(j,W,J,ge){for(var Xe=null,Jt=null,Ye=W,Dt=W=0,ln=null;Ye!==null&&Dt<J.length;Dt++){Ye.index>Dt?(ln=Ye,Ye=null):ln=Ye.sibling;var Mt=Le(j,Ye,J[Dt],ge);if(Mt===null){Ye===null&&(Ye=ln);break}t&&Ye&&Mt.alternate===null&&i(j,Ye),W=h(Mt,W,Dt),Jt===null?Xe=Mt:Jt.sibling=Mt,Jt=Mt,Ye=ln}if(Dt===J.length)return a(j,Ye),ut&&st(j,Dt),Xe;if(Ye===null){for(;Dt<J.length;Dt++)Ye=Me(j,J[Dt],ge),Ye!==null&&(W=h(Ye,W,Dt),Jt===null?Xe=Ye:Jt.sibling=Ye,Jt=Ye);return ut&&st(j,Dt),Xe}for(Ye=l(Ye);Dt<J.length;Dt++)ln=ft(Ye,j,Dt,J[Dt],ge),ln!==null&&(t&&(Mt=ln.alternate,Mt!==null&&Ye.delete(Mt.key===null?Dt:Mt.key)),W=h(ln,W,Dt),Jt===null?Xe=ln:Jt.sibling=ln,Jt=ln);return t&&Ye.forEach(function(Vr){return i(j,Vr)}),ut&&st(j,Dt),Xe}function kr(j,W,J,ge){if(J==null)throw Error(o(151));for(var Xe=null,Jt=null,Ye=W,Dt=W=0,ln=null,Mt=J.next();Ye!==null&&!Mt.done;Dt++,Mt=J.next()){Ye.index>Dt?(ln=Ye,Ye=null):ln=Ye.sibling;var Vr=Le(j,Ye,Mt.value,ge);if(Vr===null){Ye===null&&(Ye=ln);break}t&&Ye&&Vr.alternate===null&&i(j,Ye),W=h(Vr,W,Dt),Jt===null?Xe=Vr:Jt.sibling=Vr,Jt=Vr,Ye=ln}if(Mt.done)return a(j,Ye),ut&&st(j,Dt),Xe;if(Ye===null){for(;!Mt.done;Dt++,Mt=J.next())Mt=Me(j,Mt.value,ge),Mt!==null&&(W=h(Mt,W,Dt),Jt===null?Xe=Mt:Jt.sibling=Mt,Jt=Mt);return ut&&st(j,Dt),Xe}for(Ye=l(Ye);!Mt.done;Dt++,Mt=J.next())Mt=ft(Ye,j,Dt,Mt.value,ge),Mt!==null&&(t&&(ln=Mt.alternate,ln!==null&&Ye.delete(ln.key===null?Dt:ln.key)),W=h(Mt,W,Dt),Jt===null?Xe=Mt:Jt.sibling=Mt,Jt=Mt);return t&&Ye.forEach(function(vS){return i(j,vS)}),ut&&st(j,Dt),Xe}function gs(j,W,J,ge){if(typeof J=="object"&&J!==null&&J.type===Vs&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case al:e:{for(var Xe=J.key;W!==null;){if(W.key===Xe){if(Xe=J.type,Xe===Vs){if(W.tag===7){a(j,W.sibling),ge=c(W,J.props.children),Pn(ge,J),ge.return=j,j=ge;break e}}else if(W.elementType===Xe||typeof Xe=="object"&&Xe!==null&&Xe.$$typeof===Lr&&yi(Xe)===W.type){a(j,W.sibling),ge=c(W,J.props),Pn(ge,J),ge.return=j,j=ge;break e}a(j,W);break}else i(j,W);W=W.sibling}J.type===Vs?(ge=rs(J.props.children,j.mode,ge,J.key),Pn(ge,J),ge.return=j,j=ge):(ge=sl(J.type,J.key,J.props,null,j.mode,ge),Pn(ge,J),ge.return=j,j=ge)}return E(j);case ks:e:{for(Xe=J.key;W!==null;){if(W.key===Xe)if(W.tag===4&&W.stateNode.containerInfo===J.containerInfo&&W.stateNode.implementation===J.implementation){a(j,W.sibling),ge=c(W,J.children||[]),ge.return=j,j=ge;break e}else{a(j,W);break}else i(j,W);W=W.sibling}ge=wc(J,j.mode,ge),ge.return=j,j=ge}return E(j);case Lr:return J=yi(J),gs(j,W,J,ge)}if(ol(J))return wt(j,W,J,ge);if(g(J)){if(Xe=g(J),typeof Xe!="function")throw Error(o(150));return J=Xe.call(J),kr(j,W,J,ge)}if(typeof J.then=="function")return gs(j,W,Qr(J),ge);if(J.$$typeof===lr)return gs(j,W,ie(j,J),ge);wr(j,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,W!==null&&W.tag===6?(a(j,W.sibling),ge=c(W,J),ge.return=j,j=ge):(a(j,W),ge=Tc(J,j.mode,ge),ge.return=j,j=ge),E(j)):a(j,W)}return function(j,W,J,ge){try{io=0;var Xe=gs(j,W,J,ge);return Qs=null,Xe}catch(Ye){if(Ye===Zs||Ye===xl)throw Ye;var Jt=n(29,Ye,null,j.mode);return Jt.lanes=ge,Jt.return=j,Jt}}}function Jr(){for(var t=Js,i=Jc=Js=0;i<t;){var a=_i[i];_i[i++]=null;var l=_i[i];_i[i++]=null;var c=_i[i];_i[i++]=null;var h=_i[i];if(_i[i++]=null,l!==null&&c!==null){var E=l.pending;E===null?c.next=c:(c.next=E.next,E.next=c),l.pending=c}h!==0&&Fa(a,c,h)}}function rr(t,i,a,l){_i[Js++]=t,_i[Js++]=i,_i[Js++]=a,_i[Js++]=l,Jc|=l,t.lanes|=l,t=t.alternate,t!==null&&(t.lanes|=l)}function Ls(t,i,a,l){return rr(t,i,a,l),es(t)}function fi(t,i){return rr(t,null,null,i),es(t)}function Fa(t,i,a){t.lanes|=a;var l=t.alternate;l!==null&&(l.lanes|=a);for(var c=!1,h=t.return;h!==null;)h.childLanes|=a,l=h.alternate,l!==null&&(l.childLanes|=a),h.tag===22&&(t=h.stateNode,t===null||t._visibility&1||(c=!0)),t=h,h=h.return;return t.tag===3?(h=t.stateNode,c&&i!==null&&(c=31-ei(a),t=h.hiddenUpdates,l=t[c],l===null?t[c]=[i]:l.push(i),i.lane=a|536870912),h):null}function es(t){if(50<uo)throw uo=0,Nl=null,Error(o(185));for(var i=t.return;i!==null;)t=i,i=t.return;return t.tag===3?t.stateNode:null}function Oa(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function za(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ui(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Fi(t,i,a){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(ht&2)!==0){var c=l.pending;return c===null?i.next=i:(i.next=c.next,c.next=i),l.pending=i,i=es(t),Fa(t,null,a),i}return rr(t,l,i,a),es(t)}function ts(t,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194048)!==0)){var l=i.lanes;l&=t.pendingLanes,a|=l,i.lanes=a,C(t,a)}}function Ba(t,i){var a=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var c=null,h=null;if(a=a.firstBaseUpdate,a!==null){do{var E={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};h===null?c=h=E:h=h.next=E,a=a.next}while(a!==null);h===null?c=h=i:h=h.next=i}else c=h=i;a={baseState:l.baseState,firstBaseUpdate:c,lastBaseUpdate:h,shared:l.shared,callbacks:l.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=i:t.next=i,a.lastBaseUpdate=i}function A(){if(ef){var t=Ks;if(t!==null)throw t}}function H(t,i,a,l){ef=!1;var c=t.updateQueue;Ur=!1;var h=c.firstBaseUpdate,E=c.lastBaseUpdate,U=c.shared.pending;if(U!==null){c.shared.pending=null;var K=U,le=K.next;K.next=null,E===null?h=le:E.next=le,E=K;var pe=t.alternate;pe!==null&&(pe=pe.updateQueue,U=pe.lastBaseUpdate,U!==E&&(U===null?pe.firstBaseUpdate=le:U.next=le,pe.lastBaseUpdate=K))}if(h!==null){var Me=c.baseState;E=0,pe=le=K=null,U=h;do{var Le=U.lane&-536870913,ft=Le!==U.lane;if(ft?(xt&Le)===Le:(l&Le)===Le){Le!==0&&Le===ls&&(ef=!0),pe!==null&&(pe=pe.next={lane:0,tag:U.tag,payload:U.payload,callback:null,next:null});e:{var wt=t,kr=U;Le=i;var gs=a;switch(kr.tag){case 1:if(wt=kr.payload,typeof wt=="function"){Me=wt.call(gs,Me,Le);break e}Me=wt;break e;case 3:wt.flags=wt.flags&-65537|128;case 0:if(wt=kr.payload,Le=typeof wt=="function"?wt.call(gs,Me,Le):wt,Le==null)break e;Me=Cc({},Me,Le);break e;case 2:Ur=!0}}Le=U.callback,Le!==null&&(t.flags|=64,ft&&(t.flags|=8192),ft=c.callbacks,ft===null?c.callbacks=[Le]:ft.push(Le))}else ft={lane:Le,tag:U.tag,payload:U.payload,callback:U.callback,next:null},pe===null?(le=pe=ft,K=Me):pe=pe.next=ft,E|=Le;if(U=U.next,U===null){if(U=c.shared.pending,U===null)break;ft=U,U=ft.next,ft.next=null,c.lastBaseUpdate=ft,c.shared.pending=null}}while(!0);pe===null&&(K=Me),c.baseState=K,c.firstBaseUpdate=le,c.lastBaseUpdate=pe,h===null&&(c.shared.lanes=0),zr|=E,t.lanes=E,t.memoizedState=Me}}function ee(t,i){if(typeof t!="function")throw Error(o(191,t));t.call(i)}function Z(t,i){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)ee(a[t],i)}function q(t,i){t=hr,M(bl,t),M(Fr,i),hr=t|i.baseLanes}function Ee(){M(bl,hr),M(Fr,Fr.current)}function Pe(){hr=bl.current,S(Fr),S(bl)}function be(t){var i=t.alternate;M(Cn,Cn.current&1),M(An,t),zn===null&&(i===null||Fr.current!==null||i.memoizedState!==null)&&(zn=t)}function De(t){M(Cn,Cn.current),M(An,t),zn===null&&(zn=t)}function ke(t){t.tag===22?(M(Cn,Cn.current),M(An,t),zn===null&&(zn=t)):Ve()}function Ve(){M(Cn,Cn.current),M(An,An.current)}function Oe(t){S(An),zn===t&&(zn=null),S(Cn)}function Je(t,i){M(An,An.current),M(Cn,i)}function Pt(t){S(Cn),S(An),zn===t&&(zn=null)}function Gt(t){for(var i=t;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Bc(a)||kc(a)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!=="independent"){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}function Qe(){throw Error(o(321))}function Nt(t,i){if(i===null)return!1;for(var a=0;a<i.length&&a<t.length;a++)if(!ni(t[a],i[a]))return!1;return!0}function Ge(t,i,a,l,c,h){return dr=h,rt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,We.H=t===null||t.memoizedState===null?cg:fg,ds=!1,h=a(l,c),ds=!1,ea&&(h=St(i,a,l,c)),Lt(t),h}function Lt(t){We.H=El;var i=Ht!==null&&Ht.next!==null;if(dr=0,sn=Ht=rt=null,yl=!1,ro=0,ta=null,i)throw Error(o(300));t===null||an||(t=t.dependencies,t!==null&&V(t)&&(an=!0))}function St(t,i,a,l){rt=t;var c=0;do{if(ea&&(ta=null),ro=0,ea=!1,25<=c)throw Error(o(301));if(c+=1,sn=Ht=null,t.updateQueue!=null){var h=t.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}We.H=mS,h=i(a,l)}while(ea);return h}function On(){var t=We.H,i=t.useState()[0];return i=typeof i.then=="function"?tn(i):i,t=t.useState()[0],(Ht!==null?Ht.memoizedState:null)!==t&&(rt.flags|=1024),i}function Oi(){var t=Ml!==0;return Ml=0,t}function Sn(t,i,a){i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~a}function sr(t){if(yl){for(t=t.memoizedState;t!==null;){var i=t.queue;i!==null&&(i.pending=null),t=t.next}yl=!1}dr=0,sn=Ht=rt=null,ea=!1,ro=Ml=0,ta=null}function it(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?rt.memoizedState=sn=t:sn=sn.next=t,sn}function vt(){if(Ht===null){var t=rt.alternate;t=t!==null?t.memoizedState:null}else t=Ht.next;var i=sn===null?rt.memoizedState:sn.next;if(i!==null)sn=i,Ht=t;else{if(t===null)throw rt.alternate===null?Error(o(467)):Error(o(310));Ht=t,t={memoizedState:Ht.memoizedState,baseState:Ht.baseState,baseQueue:Ht.baseQueue,queue:Ht.queue,next:null},sn===null?rt.memoizedState=sn=t:sn=sn.next=t}return sn}function bn(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function tn(t){var i=ro;return ro+=1,ta===null&&(ta=[]),t=Da(ta,t,i),i=rt,(sn===null?i.memoizedState:sn.next)===null&&(i=i.alternate,We.H=i===null||i.memoizedState===null?cg:fg),t}function fn(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return tn(t);if(t.$$typeof===pv)return;if(t.$$typeof===lr)return ae(t)}throw Error(o(438,String(t)))}function ns(t){var i=null,a=rt.updateQueue;if(a!==null&&(i=a.memoCache),i==null){var l=rt.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(i={data:l.data.map(function(c){return c.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),a===null&&(a=bn(),rt.updateQueue=a),a.memoCache=i,a=i.data[i.index],a===void 0)for(a=i.data[i.index]=Array(t),l=0;l<t;l++)a[l]=hv;return i.index++,a}function yn(t,i){return typeof i=="function"?i(t):i}function ko(t){var i=vt();return Ru(i,Ht,t)}function Ru(t,i,a){var l=t.queue;if(l===null)throw Error(o(311));l.lastRenderedReducer=a;var c=t.baseQueue,h=l.pending;if(h!==null){if(c!==null){var E=c.next;c.next=h.next,h.next=E}i.baseQueue=c=h,l.pending=null}if(h=t.baseState,c===null)t.memoizedState=h;else{i=c.next;var U=E=null,K=null,le=i,pe=!1;do{var Me=le.lane&-536870913;if(Me!==le.lane?(xt&Me)===Me:(dr&Me)===Me){var Le=le.revertLane;if(Le===0)K!==null&&(K=K.next={lane:0,revertLane:0,gesture:null,action:le.action,hasEagerState:le.hasEagerState,eagerState:le.eagerState,next:null}),Me===ls&&(pe=!0);else if((dr&Le)===Le){le=le.next,Le===ls&&(pe=!0);continue}else Me={lane:0,revertLane:le.revertLane,gesture:null,action:le.action,hasEagerState:le.hasEagerState,eagerState:le.eagerState,next:null},K===null?(U=K=Me,E=h):K=K.next=Me,rt.lanes|=Le,zr|=Le;Me=le.action,ds&&a(h,Me),h=le.hasEagerState?le.eagerState:a(h,Me)}else Le={lane:Me,revertLane:le.revertLane,gesture:le.gesture,action:le.action,hasEagerState:le.hasEagerState,eagerState:le.eagerState,next:null},K===null?(U=K=Le,E=h):K=K.next=Le,rt.lanes|=Me,zr|=Me;le=le.next}while(le!==null&&le!==i);if(K===null?E=h:K.next=U,!ni(h,t.memoizedState)&&(an=!0,pe&&(a=Ks,a!==null)))throw a;t.memoizedState=h,t.baseState=E,t.baseQueue=K,l.lastRenderedState=h}return c===null&&(l.lanes=0),[t.memoizedState,l.dispatch]}function Pu(t){var i=vt(),a=i.queue;if(a===null)throw Error(o(311));a.lastRenderedReducer=t;var l=a.dispatch,c=a.pending,h=i.memoizedState;if(c!==null){a.pending=null;var E=c=c.next;do h=t(h,E.action),E=E.next;while(E!==c);ni(h,i.memoizedState)||(an=!0),i.memoizedState=h,i.baseQueue===null&&(i.baseState=h),a.lastRenderedState=h}return[h,l]}function Lh(t,i,a){var l=rt,c=vt(),h=ut;if(h){if(a===void 0)throw Error(o(407));a=a()}else a=i();var E=!ni((Ht||c).memoizedState,a);if(E&&(c.memoizedState=a,an=!0),c=c.queue,Du(Nh.bind(null,l,c,t),[t]),t=c.getSnapshot!==i||E||sn!==null&&(sn.memoizedState.tag&1)!==0,Is(t?9:8,{destroy:void 0},Dh.bind(null,l,c,a,i),null),t){if(l.flags|=2048,Wt===null)throw Error(o(349));h||(dr&127)!==0||Ih(l,i,a)}return a}function Ih(t,i,a){t.flags|=16384,t={getSnapshot:i,value:a},i=rt.updateQueue,i===null?(i=bn(),rt.updateQueue=i,i.stores=[t]):(a=i.stores,a===null?i.stores=[t]:a.push(t))}function Dh(t,i,a,l){i.value=a,i.getSnapshot=l,Uh(i)&&Fh(t)}function Nh(t,i,a){return a(function(){Uh(i)&&Fh(t)})}function Uh(t){var i=t.getSnapshot;t=t.value;try{var a=i();return!ni(t,a)}catch{return!0}}function Fh(t){var i=fi(t,2);i!==null&&Vn(i,t,2)}function Lu(t){var i=it();if(typeof t=="function"){var a=t;if(t=a(),ds){ne(!0);try{a()}finally{ne(!1)}}}return i.memoizedState=i.baseState=t,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:yn,lastRenderedState:t},i}function Oh(t,i,a,l){return t.baseState=a,Ru(t,Ht,typeof l=="function"?l:yn)}function z_(t,i,a,l,c){if(Go(t))throw Error(o(485));if(t=i.action,t!==null){var h={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(E){h.listeners.push(E)}};We.T!==null?a(!0):h.isTransition=!1,l(h),a=i.pending,a===null?(h.next=i.pending=h,zh(i,h)):(h.next=a.next,i.pending=a.next=h)}}function zh(t,i){var a=i.action,l=i.payload,c=t.state;if(i.isTransition){var h=We.T,E={};E.types=h!==null?h.types:null,We.T=E;try{var U=a(c,l),K=We.S;K!==null&&K(E,U),Bh(t,i,U)}catch(le){Iu(t,i,le)}finally{h!==null&&E.types!==null&&(h.types=E.types),We.T=h}}else try{h=a(c,l),Bh(t,i,h)}catch(le){Iu(t,i,le)}}function Bh(t,i,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){kh(t,i,l)},function(l){return Iu(t,i,l)}):kh(t,i,a)}function kh(t,i,a){i.status="fulfilled",i.value=a,Vh(i),t.state=a,i=t.pending,i!==null&&(a=i.next,a===i?t.pending=null:(a=a.next,i.next=a,zh(t,a)))}function Iu(t,i,a){var l=t.pending;if(t.pending=null,l!==null){l=l.next;do i.status="rejected",i.reason=a,Vh(i),i=i.next;while(i!==l)}t.action=null}function Vh(t){t=t.listeners;for(var i=0;i<t.length;i++)(0,t[i])()}function Hh(t,i){return i}function Gh(t,i){if(ut){var a=Wt.formState;if(a!==null){e:{var l=rt;if(ut){if(Yt){var c=Sx(Yt,gi);if(c){Yt=Ym(c),l=bx(c);break e}}tt(l)}l=!1}l&&(i=a[0])}}a=it(),a.memoizedState=a.baseState=i,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Hh,lastRenderedState:i},a.queue=l,a=op.bind(null,rt,l),l.dispatch=a,l=Lu(!1);var h=Ou.bind(null,rt,!1,l.queue);return l=it(),c={state:i,dispatch:null,action:t,pending:null},l.queue=c,a=z_.bind(null,rt,c,h,a),c.dispatch=a,l.memoizedState=t,[i,a,!1]}function Wh(t){var i=vt();return Xh(i,Ht,t)}function Xh(t,i,a){if(i=Ru(t,i,Hh)[0],t=ko(yn)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var l=tn(i)}catch(E){throw E===Zs?xl:E}else l=i;i=vt();var c=i.queue,h=c.dispatch;return a!==i.memoizedState&&(rt.flags|=2048,Is(9,{destroy:void 0},B_.bind(null,c,a),null)),[l,h,t]}function B_(t,i){t.action=i}function qh(t){var i=vt(),a=Ht;if(a!==null)return Xh(i,a,t);vt(),i=i.memoizedState,a=vt();var l=a.queue.dispatch;return a.memoizedState=t,[i,l,!1]}function Is(t,i,a,l){return t={tag:t,create:a,deps:l,inst:i,next:null},i=rt.updateQueue,i===null&&(i=bn(),rt.updateQueue=i),a=i.lastEffect,a===null?i.lastEffect=t.next=t:(l=a.next,a.next=t,t.next=l,i.lastEffect=t),t}function Yh(){return vt().memoizedState}function Vo(t,i,a,l){var c=it();rt.flags|=t,c.memoizedState=Is(1|i,{destroy:void 0},a,l===void 0?null:l)}function Ho(t,i,a,l){var c=vt();l=l===void 0?null:l;var h=c.memoizedState.inst;Ht!==null&&l!==null&&Nt(l,Ht.memoizedState.deps)?c.memoizedState=Is(i,h,a,l):(rt.flags|=t,c.memoizedState=Is(1|i,h,a,l))}function jh(t,i){Vo(8390656,8,t,i)}function Du(t,i){Ho(2048,8,t,i)}function k_(t){rt.flags|=4;var i=rt.updateQueue;if(i===null)i=bn(),rt.updateQueue=i,i.events=[t];else{var a=i.events;a===null?i.events=[t]:a.push(t)}}function $h(t){var i=vt().memoizedState;return k_({ref:i,nextImpl:t}),function(){if((ht&2)!==0)throw Error(o(440));return i.impl.apply(void 0,arguments)}}function Kh(t,i){return Ho(4,2,t,i)}function Zh(t,i){return Ho(4,4,t,i)}function Qh(t,i){if(typeof i=="function"){t=t();var a=i(t);return function(){typeof a=="function"?a():i(null)}}if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Jh(t,i,a){a=a!=null?a.concat([t]):null,Ho(4,4,Qh.bind(null,i,t),a)}function Nu(){}function ep(t,i){var a=vt();i=i===void 0?null:i;var l=a.memoizedState;return i!==null&&Nt(i,l[1])?l[0]:(a.memoizedState=[t,i],t)}function tp(t,i){var a=vt();i=i===void 0?null:i;var l=a.memoizedState;if(i!==null&&Nt(i,l[1]))return l[0];if(l=t(),ds){ne(!0);try{t()}finally{ne(!1)}}return a.memoizedState=[l,i],l}function Uu(t,i,a){return a===void 0||(dr&1073741824)!==0&&(xt&261930)===0?t.memoizedState=i:(t.memoizedState=a,t=om(),rt.lanes|=t,zr|=t,a)}function np(t,i,a,l){return ni(a,i)?a:Fr.current!==null?(t=Uu(t,a,l),ni(t,i)||(an=!0),t):(dr&106)===0||(dr&1073741824)!==0&&(xt&261930)===0?(an=!0,t.memoizedState=a):(t=om(),rt.lanes|=t,zr|=t,i)}function ip(t,i,a,l,c){var h=ur();mn(h!==0&&8>h?h:8);var E=We.T,U={};U.types=E!==null?E.types:null,We.T=U,Ou(t,!1,i,a);try{var K=c(),le=We.S;if(le!==null&&le(U,K),K!==null&&typeof K=="object"&&typeof K.then=="function"){var pe=Ze(K,l);ka(t,i,pe,Qn(t))}else ka(t,i,l,Qn(t))}catch(Me){ka(t,i,{then:function(){},status:"rejected",reason:Me},Qn())}finally{mn(h),E!==null&&U.types!==null&&(E.types=U.types),We.T=E}}function rp(t){var i=t.memoizedState;if(i!==null)return i;i={memoizedState:Hs,baseState:Hs,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:yn,lastRenderedState:Hs},next:null};var a={};return i.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:yn,lastRenderedState:a},next:null},t.memoizedState=i,t=t.alternate,t!==null&&(t.memoizedState=i),i}function Fu(){return ae(cr)}function sp(){return vt().memoizedState}function ap(){return vt().memoizedState}function V_(t){for(var i=t.return;i!==null;){switch(i.tag){case 24:case 3:var a=Qn();t=Ui(a);var l=Fi(i,t,a);l!==null&&(Vn(l,i,a),ts(l,i,a)),i={cache:ve()},t.payload=i;return}i=i.return}}function H_(t,i,a){var l=Qn();a={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Go(t)?lp(i,a):(a=Ls(t,i,a,l),a!==null&&(Vn(a,t,l),up(a,i,l)))}function op(t,i,a){var l=Qn();ka(t,i,a,l)}function ka(t,i,a,l){var c={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Go(t))lp(i,c);else{var h=t.alternate;if(t.lanes===0&&(h===null||h.lanes===0)&&(h=i.lastRenderedReducer,h!==null))try{var E=i.lastRenderedState,U=h(E,a);if(c.hasEagerState=!0,c.eagerState=U,ni(U,E))return rr(t,i,c,0),Wt===null&&Jr(),!1}catch{}if(a=Ls(t,i,c,l),a!==null)return Vn(a,t,l),up(a,i,l),!0}return!1}function Ou(t,i,a,l){if(l={lane:2,revertLane:he(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Go(t)){if(i)throw Error(o(479))}else i=Ls(t,a,l,2),i!==null&&Vn(i,t,2)}function Go(t){var i=t.alternate;return t===rt||i!==null&&i===rt}function lp(t,i){ea=yl=!0;var a=t.pending;a===null?i.next=i:(i.next=a.next,a.next=i),t.pending=i}function up(t,i,a){if((a&4194048)!==0){var l=i.lanes;l&=t.pendingLanes,a|=l,i.lanes=a,C(t,a)}}function zu(t,i,a,l){i=t.memoizedState,a=a(l,i),a=a==null?i:Cc({},i,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}function cp(t,i,a,l,c,h,E){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,h,E):i.prototype&&i.prototype.isPureReactComponent?!kn(a,l)||!kn(c,h):!0}function fp(t,i,a,l){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,l),i.state!==t&&tf.enqueueReplaceState(i,i.state,null)}function is(t,i){var a=i;if("ref"in i){a={};for(var l in i)l!=="ref"&&(a[l]=i[l])}if(t=t.defaultProps){a===i&&(a=Cc({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function Wo(t,i){try{var a=t.onUncaughtError;a(i.value,{componentStack:i.stack})}catch(l){setTimeout(function(){throw l})}}function dp(t,i,a){try{var l=t.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Bu(t,i,a){return a=Ui(a),a.tag=3,a.payload={element:null},a.callback=function(){Wo(t,i)},a}function hp(t){return t=Ui(t),t.tag=3,t}function pp(t,i,a,l){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var h=l.value;t.payload=function(){return c(h)},t.callback=function(){dp(i,a,l)}}var E=a.stateNode;E!==null&&typeof E.componentDidCatch=="function"&&(t.callback=function(){dp(i,a,l),typeof c!="function"&&(Br===null?Br=new Set([this]):Br.add(this));var U=l.stack;this.componentDidCatch(l.value,{componentStack:U!==null?U:""})})}function G_(t,i,a,l,c){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(i=a.alternate,i!==null&&y(i,a,c,!0),a=An.current,a!==null){switch(a.tag){case 31:case 13:case 19:return zn===null?il():a.alternate===null&&en===0&&(en=3),a.flags&=-257,a.flags|=65536,a.lanes=c,l===Sl?a.flags|=16384:(i=a.updateQueue,i===null?a.updateQueue=new Set([l]):i.add(l),Mc(t,l,c)),!1;case 22:return a.flags|=65536,l===Sl?a.flags|=16384:(i=a.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=i):(a=i.retryQueue,a===null?i.retryQueue=new Set([l]):a.add(l)),Mc(t,l,c)),!1}throw Error(o(435,a.tag))}return Mc(t,l,c),il(),!1}if(ut)return i=An.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=c,l!==jc&&(t=Error(o(422),{cause:l}),Xt(He(t,a)))):(l!==jc&&(i=Error(o(423),{cause:l}),Xt(He(i,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,l=He(l,a),c=Bu(t.stateNode,l,c),Ba(t,c),en!==4&&(en=2)),!1;var h=Error(o(520),{cause:l});if(h=He(h,a),oo===null?oo=[h]:oo.push(h),en!==4&&(en=2),i===null)return!0;l=He(l,a),a=i;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=Bu(a.stateNode,l,t),Ba(a,t),!1;case 1:if(i=a.type,h=a.stateNode,(a.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Br===null||!Br.has(h))))return a.flags|=65536,c&=-c,a.lanes|=c,c=hp(c),pp(c,t,a,l),Ba(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}function dn(t,i,a,l){i.child=t===null?ug(i,null,a,l):fs(i,t.child,a,l)}function mp(t,i,a,l,c){a=a.render;var h=i.ref;if("ref"in l){var E={};for(var U in l)U!=="ref"&&(E[U]=l[U])}else E=l;return se(i),l=Ge(t,i,a,E,h,c),U=Oi(),t!==null&&!an?(Sn(t,i,c),ar(t,i,c)):(ut&&U&&oe(i),i.flags|=1,dn(t,i,l,c),i.child)}function gp(t,i,a,l,c){if(t===null){var h=a.type;return typeof h=="function"&&!Ec(h)&&h.defaultProps===void 0&&a.compare===null?(i.tag=15,i.type=h,_p(t,i,h,l,c)):(t=sl(a.type,null,l,i,i.mode,c),t.ref=i.ref,t.return=i,i.child=t)}if(h=t.child,!qu(t,c)){var E=h.memoizedProps;if(a=a.compare,a=a!==null?a:kn,a(E,l)&&t.ref===i.ref)return ar(t,i,c)}return i.flags|=1,t=or(h,l),t.ref=i.ref,t.return=i,i.child=t}function _p(t,i,a,l,c){if(t!==null){var h=t.memoizedProps;if(kn(h,l)&&t.ref===i.ref)if(an=!1,i.pendingProps=l=h,qu(t,c))(t.flags&131072)!==0&&(an=!0);else return i.lanes=t.lanes,ar(t,i,c)}return ku(t,i,a,l,c)}function vp(t,i,a,l){var c=l.children,h=t!==null?t.memoizedState:null;if(t===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((i.flags&128)!==0){if(h=h!==null?h.baseLanes|a:a,t!==null){for(l=i.child=t.child,c=0;l!==null;)c=c|l.lanes|l.childLanes,l=l.sibling;l=c&~h}else l=0,i.child=null;return xp(t,i,h,a,l)}if((a&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},t!==null&&yt(i,h!==null?h.cachePool:null),h!==null?q(i,h):Ee(),ke(i);else return l=i.lanes=536870912,xp(t,i,h!==null?h.baseLanes|a:a,a,l)}else h!==null?(yt(i,h.cachePool),q(i,h),Ve(),i.memoizedState=null):(t!==null&&yt(i,null),Ee(),Ve());return dn(t,i,c,a),i.child}function Va(t,i){return t!==null&&t.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function xp(t,i,a,l,c){var h=Ut();return h=h===null?null:{parent:Vi?Zt._currentValue:Zt._currentValue2,pool:h},i.memoizedState={baseLanes:a,cachePool:h},t!==null&&yt(i,null),Ee(),ke(i),t!==null&&y(t,i,l,!0),i.childLanes=c,null}function Xo(t,i){return i=qo({mode:i.mode,children:i.children},t.mode),i.ref=t.ref,t.child=i,i.return=t,i}function Sp(t,i,a){return fs(i,t.child,null,a),t=Xo(i,i.pendingProps),t.flags|=2,Oe(i),i.memoizedState=null,t}function W_(t,i,a){var l=i.pendingProps,c=(i.flags&128)!==0;if(i.flags&=-129,t===null){if(ut){if(l.mode==="hidden")return t=Xo(i,l),i.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Va(null,t);if(De(i),(t=Yt)?(t=Px(t,gi),t!==null&&(i.memoizedState={dehydrated:t,treeContext:Ir!==null?{id:Gi,overflow:Wi}:null,retryLane:536870912,hydrationErrors:null},a=Mm(t),a.return=i,i.child=a,gn=i,Yt=null)):t=null,t===null)throw tt(i);return i.lanes=536870912,null}return Xo(i,l)}var h=t.memoizedState;if(h!==null){var E=h.dehydrated;if(De(i),c)if(i.flags&256)i.flags&=-257,i=Sp(t,i,a);else if(i.memoizedState!==null)i.child=t.child,i.flags|=128,i=null;else throw Error(o(558));else if(an||y(t,i,a,!1),c=(a&t.childLanes)!==0,an||c){if(Fr.current===null){if(l=Wt,l!==null&&(E=O(l,a),E!==0&&E!==h.retryLane))throw h.retryLane=E,fi(t,E),Vn(l,t,E),nf;il()}i=Sp(t,i,a)}else t=h.treeContext,Tn&&(Yt=Tx(E),gn=i,ut=!0,Nr=null,gi=!1,t!==null&&Ne(i,t)),i=Xo(i,l),i.flags|=134221824;return i}return t=or(t.child,{mode:l.mode,children:l.children}),t.ref=i.ref,i.child=t,t.return=i,t}function Ds(t,i){var a=i.ref;if(a===null)t!==null&&t.ref!==null&&(i.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(o(284));(t===null||t.ref!==a)&&(i.flags|=4194816)}}function ku(t,i,a,l,c){return se(i),a=Ge(t,i,a,l,void 0,c),l=Oi(),t!==null&&!an?(Sn(t,i,c),ar(t,i,c)):(ut&&l&&oe(i),i.flags|=1,dn(t,i,a,c),i.child)}function bp(t,i,a,l,c,h){return se(i),i.updateQueue=null,a=St(i,l,a,c),Lt(t),l=Oi(),t!==null&&!an?(Sn(t,i,h),ar(t,i,h)):(ut&&l&&oe(i),i.flags|=1,dn(t,i,a,h),i.child)}function yp(t,i,a,l,c){if(se(i),i.stateNode===null){var h=Xs,E=a.contextType;typeof E=="object"&&E!==null&&(h=ae(E)),h=new a(l,h),i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=tf,i.stateNode=h,h._reactInternals=i,h=i.stateNode,h.props=l,h.state=i.memoizedState,h.refs={},Oa(i),E=a.contextType,h.context=typeof E=="object"&&E!==null?ae(E):Xs,h.state=i.memoizedState,E=a.getDerivedStateFromProps,typeof E=="function"&&(zu(i,a,E,l),h.state=i.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(E=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),E!==h.state&&tf.enqueueReplaceState(h,h.state,null),H(i,l,h,c),A(),h.state=i.memoizedState),typeof h.componentDidMount=="function"&&(i.flags|=4194308),l=!0}else if(t===null){h=i.stateNode;var U=i.memoizedProps,K=is(a,U);h.props=K;var le=h.context,pe=a.contextType;E=Xs,typeof pe=="object"&&pe!==null&&(E=ae(pe));var Me=a.getDerivedStateFromProps;pe=typeof Me=="function"||typeof h.getSnapshotBeforeUpdate=="function",U=i.pendingProps!==U,pe||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(U||le!==E)&&fp(i,h,l,E),Ur=!1;var Le=i.memoizedState;h.state=Le,H(i,l,h,c),A(),le=i.memoizedState,U||Le!==le||Ur?(typeof Me=="function"&&(zu(i,a,Me,l),le=i.memoizedState),(K=Ur||cp(i,a,K,l,Le,le,E))?(pe||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(i.flags|=4194308)):(typeof h.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=le),h.props=l,h.state=le,h.context=E,l=K):(typeof h.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{h=i.stateNode,za(t,i),E=i.memoizedProps,pe=is(a,E),h.props=pe,Me=i.pendingProps,Le=h.context,le=a.contextType,K=Xs,typeof le=="object"&&le!==null&&(K=ae(le)),U=a.getDerivedStateFromProps,(le=typeof U=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(E!==Me||Le!==K)&&fp(i,h,l,K),Ur=!1,Le=i.memoizedState,h.state=Le,H(i,l,h,c),A();var ft=i.memoizedState;E!==Me||Le!==ft||Ur||t!==null&&t.dependencies!==null&&V(t.dependencies)?(typeof U=="function"&&(zu(i,a,U,l),ft=i.memoizedState),(pe=Ur||cp(i,a,pe,l,Le,ft,K)||t!==null&&t.dependencies!==null&&V(t.dependencies))?(le||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(l,ft,K),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(l,ft,K)),typeof h.componentDidUpdate=="function"&&(i.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof h.componentDidUpdate!="function"||E===t.memoizedProps&&Le===t.memoizedState||(i.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||E===t.memoizedProps&&Le===t.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=ft),h.props=l,h.state=ft,h.context=K,l=pe):(typeof h.componentDidUpdate!="function"||E===t.memoizedProps&&Le===t.memoizedState||(i.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||E===t.memoizedProps&&Le===t.memoizedState||(i.flags|=1024),l=!1)}return h=l,Ds(t,i),l=(i.flags&128)!==0,h||l?(h=i.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:h.render(),i.flags|=1,t!==null&&l?(i.child=fs(i,t.child,null,c),i.child=fs(i,null,a,c)):dn(t,i,a,c),i.memoizedState=h.state,t=i.child):t=ar(t,i,c),t}function Mp(t,i,a,l){return Vt(),i.flags|=256,dn(t,i,a,l),i.child}function Vu(t){return{baseLanes:t,cachePool:Kn()}}function Hu(t,i,a){return t=t!==null?t.childLanes&~a:0,i&&(t|=si),t}function Ep(t,i,a){var l=i.pendingProps,c=!1,h=(i.flags&128)!==0,E;if((E=h)||(E=t!==null&&t.memoizedState===null?!1:(Cn.current&2)!==0),E&&(c=!0,i.flags&=-129),E=(i.flags&32)!==0,i.flags&=-33,t===null){if(ut){if(c?be(i):Ve(),(t=Yt)?(t=Lx(t,gi),t!==null&&(i.memoizedState={dehydrated:t,treeContext:Ir!==null?{id:Gi,overflow:Wi}:null,retryLane:536870912,hydrationErrors:null},a=Mm(t),a.return=i,i.child=a,gn=i,Yt=null)):t=null,t===null)throw tt(i);return kc(t)?i.lanes=32:i.lanes=536870912,null}return h=l.children,l=l.fallback,c?(Ve(),c=i.mode,h=qo({mode:"hidden",children:h},c),l=rs(l,c,a,null),h.return=i,l.return=i,h.sibling=l,i.child=h,l=i.child,l.memoizedState=Vu(a),l.childLanes=Hu(t,E,a),i.memoizedState=rf,Va(null,l)):(be(i),Gu(i,h))}var U=t.memoizedState;if(U!==null){var K=U.dehydrated;if(K!==null)return X_(t,i,h,E,l,K,U,a)}return c?(Ve(),c=l.fallback,h=i.mode,U=t.child,K=U.sibling,l=or(U,{mode:"hidden",children:l.children}),l.subtreeFlags=U.subtreeFlags&1206910976,K!==null?c=or(K,c):(c=rs(c,h,a,null),c.flags|=2),c.return=i,l.return=i,l.sibling=c,i.child=l,Va(null,l),l=i.child,c=t.child.memoizedState,c===null?c=Vu(a):(h=c.cachePool,h!==null?(U=Vi?Zt._currentValue:Zt._currentValue2,h=h.parent!==U?{parent:U,pool:U}:h):h=Kn(),c={baseLanes:c.baseLanes|a,cachePool:h}),l.memoizedState=c,l.childLanes=Hu(t,E,a),i.memoizedState=rf,Va(t.child,l)):(be(i),a=t.child,t=a.sibling,a=or(a,{mode:"visible",children:l.children}),a.return=i,a.sibling=null,t!==null&&(E=i.deletions,E===null?(i.deletions=[t],i.flags|=16):E.push(t)),i.child=a,i.memoizedState=null,a)}function Gu(t,i){return i=qo({mode:"visible",children:i},t.mode),i.return=t,t.child=i}function qo(t,i){return t=n(22,t,null,i),t.lanes=0,t}function Yo(t,i,a){return fs(i,t.child,null,a),t=Gu(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function X_(t,i,a,l,c,h,E,U){if(a)return i.flags&256?(be(i),i.flags&=-257,Yo(t,i,U)):i.memoizedState!==null?(Ve(),i.child=t.child,i.flags|=128,null):(Ve(),h=c.fallback,E=i.mode,c=qo({mode:"visible",children:c.children},E),h=rs(h,E,U,null),h.flags|=2,c.return=i,h.return=i,c.sibling=h,i.child=c,fs(i,t.child,null,U),c=i.child,c.memoizedState=Vu(U),c.childLanes=Hu(t,l,U),i.memoizedState=rf,Va(null,c));if(be(i),kc(h))return l=vx(h).digest,l!==""&&(c=Error(o(419)),c.stack="",c.digest=l,Xt({value:c,source:null,stack:null})),Yo(t,i,U);if(an||y(t,i,U,!1),l=(U&t.childLanes)!==0,an||l){if(Fr.current!==null)return Yo(t,i,U);if(l=Wt,l!==null&&(c=O(l,U),c!==0&&c!==E.retryLane))throw E.retryLane=c,fi(t,c),Vn(l,t,c),nf;return Bc(h)||il(),Yo(t,i,U)}return Bc(h)?(i.flags|=192,i.child=t.child,null):(t=E.treeContext,Tn&&(Yt=wx(h),gn=i,ut=!0,Nr=null,gi=!1,t!==null&&Ne(i,t)),i=Gu(i,c.children),i.flags|=134221824,i)}function Tp(t,i,a){t.lanes|=i;var l=t.alternate;l!==null&&(l.lanes|=i),ze(t.return,i,a)}function wp(t){for(var i=null;t!==null;){var a=t.alternate;a!==null&&Gt(a)===null&&(i=t),t=t.sibling}return i}function jo(t,i,a,l,c,h){var E=t.memoizedState;E===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:c,treeForkCount:h}:(E.isBackwards=i,E.rendering=null,E.renderingStartTime=0,E.last=l,E.tail=a,E.tailMode=c,E.treeForkCount=h)}function Wu(t){var i=t.child;for(t.child=null;i!==null;){var a=i.sibling;i.sibling=t.child,t.child=i,i=a}}function Xu(t,i,a){var l=i.pendingProps,c=l.revealOrder,h=l.tail;l=l.children;var E=Cn.current;if(i.flags&128)return Je(i,E),null;var U=(E&2)!==0;if(U?(E=E&1|2,i.flags|=128):E&=1,Je(i,E),c==="backwards"&&t!==null?(Wu(t),dn(t,i,l,a),Wu(t)):dn(t,i,l,a),l=ut?Ja:0,!U&&t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Tp(t,a,i);else if(t.tag===19)Tp(t,a,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=wp(i.child),a===null?(c=i.child,i.child=null):(c=a.sibling,a.sibling=null,Wu(i)),jo(i,!0,c,null,h,l);break;case"unstable_legacy-backwards":for(a=null,c=i.child,i.child=null;c!==null;){if(t=c.alternate,t!==null&&Gt(t)===null){i.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}jo(i,!0,a,null,h,l);break;case"together":jo(i,!1,null,null,void 0,l);break;case"independent":i.memoizedState=null;break;default:a=wp(i.child),a===null?(c=i.child,i.child=null):(c=a.sibling,a.sibling=null),jo(i,!1,c,a,h,l)}return i.child}function Ap(t,i,a){var l=i.pendingProps;return lt(i,i.type,l.value),dn(t,i,l.children,a),i.child}function ar(t,i,a){if(t!==null&&(i.dependencies=t.dependencies),zr|=i.lanes,(a&i.childLanes)===0)if(t!==null){if(y(t,i,a,!1),(a&i.childLanes)===0)return null}else return null;if(t!==null&&i.child!==t.child)throw Error(o(153));if(i.child!==null){for(t=i.child,a=or(t,t.pendingProps),i.child=a,a.return=i;t.sibling!==null;)t=t.sibling,a=a.sibling=or(t,t.pendingProps),a.return=i;a.sibling=null}return i.child}function qu(t,i){return(t.lanes&i)!==0?!0:(t=t.dependencies,!!(t!==null&&V(t)))}function q_(t,i,a){switch(i.tag){case 3:$e(i,i.stateNode.containerInfo),lt(i,Zt,t.memoizedState.cache),Vt();break;case 27:case 5:gt(i);break;case 4:$e(i,i.stateNode.containerInfo);break;case 10:lt(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,De(i),null;break;case 13:var l=i.memoizedState;if(l!==null){if(l.dehydrated!==null)return be(i),i.flags|=128,null;l=y(t,i,a,!1);var c=i.child.childLanes;return l||(a&c)!==0?Ep(t,i,a):(be(i),t=ar(t,i,a),t!==null?t.sibling:null)}be(i);break;case 19:if(i.flags&128)return Xu(t,i,a);if(c=(t.flags&128)!==0,l=(a&i.childLanes)!==0,l||(y(t,i,a,!1),l=(a&i.childLanes)!==0),c){if(l)return Xu(t,i,a);i.flags|=128}if(c=i.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Je(i,Cn.current),l)break;return null;case 22:return i.lanes=0,vp(t,i,a,i.pendingProps);case 24:lt(i,Zt,t.memoizedState.cache)}return ar(t,i,a)}function Cp(t,i,a){if(t!==null)if(t.memoizedProps!==i.pendingProps)an=!0;else{if(!qu(t,a)&&(i.flags&128)===0)return an=!1,q_(t,i,a);an=(t.flags&131072)!==0}else an=!1,ut&&(i.flags&1048576)!==0&&Tt(i,Ja,i.index);switch(i.lanes=0,i.tag){case 16:e:{var l=i.pendingProps;if(t=yi(i.elementType),i.type=t,typeof t=="function")Ec(t)?(l=is(t,l),i.tag=1,i=yp(null,i,t,l,a)):(i.tag=0,i=ku(null,i,t,l,a));else{if(t!=null){var c=t.$$typeof;if(c===Pc){i.tag=11,i=mp(null,i,t,l,a);break e}else if(c===Dc){i.tag=14,i=gp(null,i,t,l,a);break e}else if(c===lr){i.tag=10,i.type=t,i=Ap(null,i,a);break e}}throw i=_(t)||t,Error(o(306,i,""))}}return i;case 0:return ku(t,i,i.type,i.pendingProps,a);case 1:return l=i.type,c=is(l,i.pendingProps),yp(t,i,l,c,a);case 3:e:{if($e(i,i.stateNode.containerInfo),t===null)throw Error(o(387));var h=i.pendingProps;c=i.memoizedState,l=c.element,za(t,i),H(i,h,null,a);var E=i.memoizedState;if(h=E.cache,lt(i,Zt,h),h!==c.cache&&L(i,[Zt],a,!0),A(),h=E.element,Tn&&c.isDehydrated)if(c={element:h,isDehydrated:!1,cache:E.cache},i.updateQueue.baseState=c,i.memoizedState=c,i.flags&256){i=Mp(t,i,h,a);break e}else if(h!==l){l=He(Error(o(424)),i),Xt(l),i=Mp(t,i,h,a);break e}else for(Tn&&(Yt=Ex(i.stateNode.containerInfo),gn=i,ut=!0,Nr=null,gi=!0),a=ug(i,null,h,a),i.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Vt(),h===l){i=ar(t,i,a);break e}dn(t,i,h,a)}i=i.child}return i;case 26:if(hi)return Ds(t,i),t===null?(a=Km(i.type,null,i.pendingProps,null))?i.memoizedState=a:ut||(i.stateNode=Jm(i.type,i.pendingProps,Dr.current,i)):i.memoizedState=Km(i.type,t.memoizedProps,i.pendingProps,t.memoizedState),null;case 27:if(Kt)return gt(i),t===null&&Kt&&ut&&(l=i.stateNode=tg(i.type,i.pendingProps,Dr.current,wn.current,!1),gn=i,gi=!0,Yt=Ax(i.type,l,Yt)),dn(t,i,i.pendingProps.children,a),Ds(t,i),t===null&&(i.flags|=4194304),i.child;case 5:return t===null&&ut&&(jx(i.type,i.pendingProps,wn.current),(c=l=Yt)&&(l=Cx(l,i.type,i.pendingProps,gi),l!==null?(i.stateNode=l,gn=i,Yt=Mx(l),gi=!1,c=!0):c=!1),c||tt(i)),gt(i),c=i.type,h=i.pendingProps,E=t!==null?t.memoizedProps:null,l=h.children,ll(c,h)?l=null:E!==null&&ll(c,E)&&(i.flags|=32),i.memoizedState!==null&&(c=Ge(t,i,On,null,null,a),Vi?cr._currentValue=c:cr._currentValue2=c),Ds(t,i),dn(t,i,l,a),i.child;case 6:return t===null&&ut&&($x(i.pendingProps,wn.current),(t=a=Yt)&&(a=Rx(a,i.pendingProps,gi),a!==null?(i.stateNode=a,gn=i,Yt=null,t=!0):t=!1),t||tt(i)),null;case 13:return Ep(t,i,a);case 4:return $e(i,i.stateNode.containerInfo),l=i.pendingProps,t===null?i.child=fs(i,null,l,a):dn(t,i,l,a),i.child;case 11:return mp(t,i,i.type,i.pendingProps,a);case 7:return l=i.pendingProps,Ds(t,i),dn(t,i,l,a),i.child;case 8:return dn(t,i,i.pendingProps.children,a),i.child;case 12:return dn(t,i,i.pendingProps.children,a),i.child;case 10:return Ap(t,i,a);case 9:return c=i.type._context,l=i.pendingProps.children,se(i),c=ae(c),l=l(c),i.flags|=1,dn(t,i,l,a),i.child;case 14:return gp(t,i,i.type,i.pendingProps,a);case 15:return _p(t,i,i.type,i.pendingProps,a);case 19:return Xu(t,i,a);case 31:return W_(t,i,a);case 22:return vp(t,i,a,i.pendingProps);case 24:return se(i),l=ae(Zt),t===null?(c=Ut(),c===null&&(c=Wt,h=ve(),c.pooledCache=h,h.refCount++,h!==null&&(c.pooledCacheLanes|=a),c=h),i.memoizedState={parent:l,cache:c},Oa(i),lt(i,Zt,c)):((t.lanes&a)!==0&&(za(t,i),H(i,null,null,a),A()),c=t.memoizedState,h=i.memoizedState,c.parent!==l?(c={parent:l,cache:l},i.memoizedState=c,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=c),lt(i,Zt,l)):(l=h.cache,lt(i,Zt,l),l!==c.cache&&L(i,[Zt],a,!0))),dn(t,i,i.pendingProps.children,a),i.child;case 30:return i.stateNode===null&&(i.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=i.pendingProps,l.name!=null&&l.name!=="auto"?i.flags|=t===null?18882560:18874368:ut&&oe(i),t!==null&&t.memoizedProps.name!==l.name?i.flags|=4194816:Ds(t,i),dn(t,i,l.children,a),i.child;case 29:throw i.pendingProps}throw Error(o(156,i.tag))}function Mi(t){t.flags|=4}function $o(t){Hi&&(t.flags|=8)}function Rp(t,i){if(t!==null&&t.child===i.child)return!1;if((i.flags&16)!==0)return!0;for(t=i.child;t!==null;){if((t.flags&8218)!==0||(t.subtreeFlags&8218)!==0)return!0;t=t.sibling}return!1}function Yu(t,i,a,l){if($t)for(a=i.child;a!==null;){if(a.tag===5||a.tag===6)Fc(t,a.stateNode);else if(!(a.tag===4||Kt&&a.tag===27)&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}else if(Hi)for(var c=i.child;c!==null;){if(c.tag===5){var h=c.stateNode;a&&l&&(h=Xm(h,c.type,c.memoizedProps)),Fc(t,h)}else if(c.tag===6)h=c.stateNode,a&&l&&(h=qm(h,c.memoizedProps)),Fc(t,h);else if(c.tag!==4){if(c.tag===22&&c.memoizedState!==null)h=c.child,h!==null&&(h.return=c),Yu(t,c,!0,!0);else if(c.child!==null){c.child.return=c,c=c.child;continue}}if(c===i)break;for(;c.sibling===null;){if(c.return===null||c.return===i)return;c=c.return}c.sibling.return=c.return,c=c.sibling}}function Pp(t,i,a,l){var c=!1;if(Hi)for(var h=i.child;h!==null;){if(h.tag===5){var E=h.stateNode;a&&l&&(E=Xm(E,h.type,h.memoizedProps)),Gm(t,E)}else if(h.tag===6)E=h.stateNode,a&&l&&(E=qm(E,h.memoizedProps)),Gm(t,E);else if(h.tag!==4){if(h.tag===22&&h.memoizedState!==null)c=h.child,c!==null&&(c.return=h),Pp(t,h,!0,!0),c=!0;else if(h.child!==null){h.child.return=h,h=h.child;continue}}if(h===i)break;for(;h.sibling===null;){if(h.return===null||h.return===i)return c;h=h.return}h.sibling.return=h.return,h=h.sibling}return c}function Lp(t,i){if(Hi&&Rp(t,i)){t=i.stateNode;var a=t.containerInfo,l=Hm();Pp(l,i,!1,!1),t.pendingChildren=l,Mi(i),_x(a,l)}}function ju(t,i,a,l){if($t)t.memoizedProps!==l&&Mi(i);else if(Hi){var c=t.stateNode,h=t.memoizedProps;if((t=Rp(t,i))||h!==l){var E=wn.current;h=gx(c,a,h,l,!t,null),h===c?i.stateNode=c:($o(i),Nm(h,a,l,E)&&Mi(i),i.stateNode=h,t&&Yu(h,i,!1,!1))}else i.stateNode=c}}function $u(t,i,a,l,c){if((t.mode&32)!==0&&(a===null?Pv(i,l):Lv(i,a,l))){if(t.flags|=16777216,(c&335544128)===c||Oc(i,l))if(Fm(t.stateNode,i,l))t.flags|=8192;else if(dm())t.flags|=8192;else throw cs=Sl,Qc}else t.flags&=-16777217}function Ip(t,i){if(Qx(i)){if(t.flags|=16777216,!eg(i))if(dm())t.flags|=8192;else throw cs=Sl,Qc}else t.flags&=-16777217}function Ko(t,i){i!==null&&(t.flags|=4),t.flags&16384&&(i=t.tag!==22?D():536870912,t.lanes|=i,ia|=i)}function Ha(t,i){if(!ut)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null;break;default:for(i=t.tail,a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?t.tail=null:a.sibling=null}}function qt(t){var i=t.alternate!==null&&t.alternate.child===t.child,a=0,l=0;if(i)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,l|=c.subtreeFlags&1206910976,l|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,l|=c.subtreeFlags,l|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=l,t.childLanes=a,i}function Y_(t,i,a){var l=i.pendingProps;switch(ce(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qt(i),null;case 1:return qt(i),null;case 3:return a=i.stateNode,l=null,t!==null&&(l=t.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),_t(Zt),Ie(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Ke(i)?Mi(i):t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,z())),Lp(t,i),qt(i),null;case 26:if(hi){var c=i.type,h=i.memoizedState;return t===null?(Mi(i),h!==null?(qt(i),Ip(i,h)):(qt(i),$u(i,c,null,l,a))):h?h!==t.memoizedState?(Mi(i),qt(i),Ip(i,h)):(qt(i),i.flags&=-16777217):(h=t.memoizedProps,$t?h!==l&&Mi(i):ju(t,i,c,l),qt(i),$u(i,c,h,l,a)),null}case 27:if(Kt){if(jt(i),a=Dr.current,c=i.type,t!==null&&i.stateNode!=null)$t?t.memoizedProps!==l&&Mi(i):ju(t,i,c,l);else{if(!l){if(i.stateNode===null)throw Error(o(166));return qt(i),i.subtreeFlags&=-33554433,null}t=wn.current,Ke(i)?Ct(i,t):(t=tg(c,l,a,t,!0),i.stateNode=t,Mi(i))}return qt(i),i.subtreeFlags&=-33554433,null}case 5:if(jt(i),c=i.type,t!==null&&i.stateNode!=null)ju(t,i,c,l);else{if(!l){if(i.stateNode===null)throw Error(o(166));return qt(i),i.subtreeFlags&=-33554433,null}if(h=wn.current,Ke(i))Ct(i,h),Hx(i.stateNode,c,l,h)&&(i.flags|=64);else{var E=yv(c,l,Dr.current,h,i);$o(i),Yu(E,i,!1,!1),i.stateNode=E,Nm(E,c,l,h)&&Mi(i)}}return qt(i),i.subtreeFlags&=-33554433,$u(i,i.type,t===null?null:t.memoizedProps,i.pendingProps,a),null;case 6:if(t&&i.stateNode!=null)a=t.memoizedProps,$t?a!==l&&Mi(i):Hi&&(a!==l?(t=Dr.current,a=wn.current,$o(i),i.stateNode=Um(l,t,a,i)):i.stateNode=t.stateNode);else{if(typeof l!="string"&&i.stateNode===null)throw Error(o(166));if(t=Dr.current,a=wn.current,Ke(i)){if(!Tn)throw Error(o(176));if(t=i.stateNode,a=i.memoizedProps,l=null,c=gn,c!==null)switch(c.tag){case 27:case 5:l=c.memoizedProps}Dx(t,a,i,l)||tt(i,!0)}else $o(i),i.stateNode=Um(l,t,a,i)}return qt(i),null;case 31:if(a=i.memoizedState,t===null||t.memoizedState!==null){if(l=Ke(i),a!==null){if(t===null){if(!l)throw Error(o(318));if(!Tn)throw Error(o(556));if(t=i.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(o(557));Nx(t,i)}else Vt(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;qt(i),t=!1}else a=z(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return i.flags&256?(Oe(i),i):(Oe(i),null);if((i.flags&128)!==0)throw Error(o(558))}return qt(i),null;case 13:if(l=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=Ke(i),l!==null&&l.dehydrated!==null){if(t===null){if(!c)throw Error(o(318));if(!Tn)throw Error(o(344));if(c=i.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(o(317));Ux(c,i)}else Vt(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;qt(i),c=!1}else c=z(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return i.flags&256?(Oe(i),i):(Oe(i),null)}return Oe(i),(i.flags&128)!==0?(i.lanes=a,i):(a=l!==null,t=t!==null&&t.memoizedState!==null,a&&(l=i.child,c=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(c=l.alternate.memoizedState.cachePool.pool),h=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(h=l.memoizedState.cachePool.pool),h!==c&&(l.flags|=2048)),a!==t&&a&&(i.child.flags|=8192),Ko(i,i.updateQueue),qt(i),null);case 4:return Ie(),Lp(t,i),t===null&&wv(i.stateNode.containerInfo),i.flags|=67108864,qt(i),null;case 10:return _t(i.type),qt(i),null;case 19:if(Pt(i),l=i.memoizedState,l===null)return qt(i),null;if(c=(i.flags&128)!==0,h=l.rendering,h===null)if(c)Ha(l,!1);else{if(en!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(h=Gt(t),h!==null){for(i.flags|=128,Ha(l,!1),t=h.updateQueue,i.updateQueue=t,Ko(i,t),i.subtreeFlags=0,t=a,a=i.child;a!==null;)ym(a,t),a=a.sibling;return Je(i,Cn.current&1|2),ut&&st(i,l.treeForkCount),i.child}t=t.sibling}l.tail!==null&&Hn()>lo&&(i.flags|=128,c=!0,Ha(l,!1),i.lanes=4194304)}else{if(!c)if(t=Gt(h),t!==null){if(i.flags|=128,c=!0,t=t.updateQueue,i.updateQueue=t,Ko(i,t),Ha(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!h.alternate&&!ut)return qt(i),null}else 2*Hn()-l.renderingStartTime>lo&&a!==536870912&&(i.flags|=128,c=!0,Ha(l,!1),i.lanes=4194304);l.isBackwards?(h.sibling=i.child,i.child=h):(t=l.last,t!==null?t.sibling=h:i.child=h,l.last=h)}if(l.tail!==null){t=l.tail;e:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return l.rendering=t,l.tail=t.sibling,l.renderingStartTime=Hn(),t.sibling=null,h=Cn.current,h=c?h&1|2:h&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!a||ut?Je(i,h):(a=h,M(An,i),M(Cn,a),zn===null&&(zn=i)),ut&&st(i,l.treeForkCount),t}return qt(i),null;case 22:case 23:return Oe(i),Pe(),l=i.memoizedState!==null,t!==null?t.memoizedState!==null!==l&&(i.flags|=8192):l&&(i.flags|=8192),l?(a&536870912)!==0&&(i.flags&128)===0&&(qt(i),i.subtreeFlags&6&&(i.flags|=8192)):qt(i),a=i.updateQueue,a!==null&&Ko(i,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),l=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),l!==a&&(i.flags|=2048),t!==null&&S(us),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),i.memoizedState.cache!==a&&(i.flags|=2048),_t(Zt),qt(i),null;case 25:return null;case 30:return i.flags|=33554432,qt(i),null}throw Error(o(156,i.tag))}function j_(t,i){switch(ce(i),i.tag){case 1:return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return _t(Zt),Ie(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 26:case 27:case 5:return jt(i),null;case 31:if(i.memoizedState!==null){if(Oe(i),i.alternate===null)throw Error(o(340));Vt()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 13:if(Oe(i),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(o(340));Vt()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return Pt(i),t=i.flags,t&65536?(i.flags=t&-65537|128,t=i.memoizedState,t!==null&&(t.rendering=null,t.tail=null),i.flags|=4,i):null;case 4:return Ie(),null;case 10:return _t(i.type),null;case 22:case 23:return Oe(i),Pe(),t!==null&&S(us),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 24:return _t(Zt),null;case 25:return null;default:return null}}function Dp(t,i){switch(ce(i),i.tag){case 3:_t(Zt),Ie();break;case 26:case 27:case 5:jt(i);break;case 4:Ie();break;case 31:i.memoizedState!==null&&Oe(i);break;case 13:Oe(i);break;case 19:Pt(i);break;case 10:_t(i.type);break;case 22:case 23:Oe(i),Pe(),t!==null&&S(us);break;case 24:_t(Zt)}}function Ga(t,i){try{var a=i.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var c=l.next;a=c;do{if((a.tag&t)===t){l=void 0;var h=a.create,E=a.inst;l=h(),E.destroy=l}a=a.next}while(a!==c)}}catch(U){It(i,i.return,U)}}function Ar(t,i,a){try{var l=i.updateQueue,c=l!==null?l.lastEffect:null;if(c!==null){var h=c.next;l=h;do{if((l.tag&t)===t){var E=l.inst,U=E.destroy;if(U!==void 0){E.destroy=void 0,c=i;var K=a,le=U;try{le()}catch(pe){It(c,K,pe)}}}l=l.next}while(l!==h)}}catch(pe){It(i,i.return,pe)}}function Np(t){var i=t.updateQueue;if(i!==null){var a=t.stateNode;try{Z(i,a)}catch(l){It(t,t.return,l)}}}function Up(t,i,a){a.props=is(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(l){It(t,i,l)}}function zi(t,i){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var l=$a(t.stateNode);break;case 30:var c=t.stateNode,h=re(t.memoizedProps,c);(c.ref===null||c.ref.name!==h)&&(c.ref=km(h)),l=c.ref;break;case 7:t.stateNode===null&&(t.stateNode=hx(t)),l=t.stateNode;break;default:l=t.stateNode}typeof a=="function"?t.refCleanup=a(l):a.current=l}}catch(E){It(t,i,E)}}function Mn(t,i){var a=t.ref,l=t.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(c){It(t,i,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){It(t,i,c)}else a.current=null}function Fp(){var t=In;return In=!1,t}function Wa(t,i){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&i!==null)for(var a=0;a<i.length;a++)Vm(t.stateNode,i[a])}function Op(t){for(var i=t.return;i!==null&&(Zu(i)&&Vm(t.stateNode,i.stateNode),!Ku(i));)i=i.return}function Xa(t){for(var i=t.return;i!==null&&(Zu(i)&&mx(t.stateNode,i.stateNode),!Ku(i));)i=i.return}function Ku(t){return t.tag===5||t.tag===3||(Kt?t.tag===27:!1)}function Zu(t){return t&&t.tag===7&&t.stateNode!==null}function Qu(t){var i=t.type,a=t.memoizedProps,l=t.stateNode;try{Yv(l,i,a,t)}catch(c){It(t,t.return,c)}}function Ju(t,i,a){try{jv(t.stateNode,t.type,a,i,t)}catch(l){It(t,t.return,l)}}function zp(t){return t.tag===5||t.tag===3||(hi?t.tag===26:!1)||(Kt?t.tag===27&&Gs(t.type):!1)||t.tag===4}function ec(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||zp(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(Kt&&t.tag===27&&Gs(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function tc(t,i,a,l){var c=t.tag;if(c===5||c===6)c=t.stateNode,i?Kv(a,c,i):Xv(a,c),Wa(t,l),In=!0;else if(c!==4&&(Kt&&c===27&&(Wa(t,l),l=null,Gs(t.type)&&(a=t.stateNode,i=null)),t=t.child,t!==null))for(tc(t,i,a,l),t=t.sibling;t!==null;)tc(t,i,a,l),t=t.sibling}function Zo(t,i,a,l){var c=t.tag;if(c===5||c===6)c=t.stateNode,i?$v(a,c,i):Wv(a,c),Wa(t,l),In=!0;else if(c!==4&&(Kt&&c===27&&(Wa(t,l),l=null,Gs(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Zo(t,i,a,l),t=t.sibling;t!==null;)Zo(t,i,a,l),t=t.sibling}function nc(t,i){if(t.tag===5||Kt&&t.tag===27)Wa(t,i);else if(t.tag!==4&&(t=t.child,t!==null))for(nc(t,i),t=t.sibling;t!==null;)nc(t,i),t=t.sibling}function Bp(t,i,a){t=t.containerInfo;try{Wm(t,a)}catch(l){It(i,i.return,l)}}function kp(t){var i=t.stateNode,a=t.memoizedProps;try{eS(t.type,a,i,t)}catch(l){It(t,t.return,l)}}function Vp(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Tl=!0)}function Hp(){var t=Xi;return Xi=null,t}function Ns(t,i,a,l,c){return Gn=0,Gp(t.child,i,a,l,c)}function Gp(t,i,a,l,c){if(!$t)return!1;for(var h=!1;t!==null;){if(t.tag===5){var E=t.stateNode;if(l!==null){var U=zc(E);l.push(U),ul(U)&&(h=!0)}else h||ul(zc(E))&&(h=!0);Tl=!0,Bm(E,Gn===0?i:i+"_"+Gn,a),Gn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||Gp(t.child,i,a,l,c)&&(h=!0));t=t.sibling}return h}function Bi(t,i){if($t)for(;t!==null;)t.tag===5?ix(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i||Bi(t.child,i)),t=t.sibling}function Qo(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Qo(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var i=t.memoizedProps;if(i.name==null||i.name==="auto")throw Error(o(544));var a=i.name;i=G(i.default,i.share),i!=="none"&&(Ns(t,a,i,null,!1)||Bi(t.child,!1))}t=t.sibling}}function ic(t,i){if(t.tag===30){var a=t.stateNode,l=t.memoizedProps,c=re(l,a),h=G(l.default,a.paired?l.share:l.enter);h!=="none"?Ns(t,c,h,null,!1)?(Qo(t),a.paired||i||Os(t,l.onEnter)):Bi(t.child,!1):Qo(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ic(t,i),t=t.sibling;else Qo(t)}function rc(t){if(ii!==null&&ii.size!==0){var i=ii;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,l=a.name;if(l!=null&&l!=="auto"){var c=i.get(l);if(c!==void 0){var h=G(a.default,a.share);if(h!=="none"&&(Ns(t,l,h,null,!1)?(h=t.stateNode,c.paired=h,h.paired=c,Os(t,a.onShare)):Bi(t.child,!1)),i.delete(l),i.size===0)break}}}rc(t)}t=t.sibling}}}function sc(t){if(t.tag===30){var i=t.memoizedProps,a=re(i,t.stateNode),l=ii!==null?ii.get(a):void 0,c=G(i.default,l!==void 0?i.share:i.exit);c!=="none"&&(Ns(t,a,c,null,!1)?l!==void 0?(c=t.stateNode,l.paired=c,c.paired=l,ii.delete(a),Os(t,i.onShare)):Os(t,i.onExit):Bi(t.child,!1)),ii!==null&&rc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)sc(t),t=t.sibling;else ii!==null&&rc(t)}function Wp(t){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,a=re(i,t.stateNode);i=G(i.default,i.update),t.flags&=-5,i!=="none"&&Ns(t,a,i,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Wp(t);t=t.sibling}}function ac(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.stateNode;i.paired!==null&&(i.paired=null,Bi(t.child,!1))}ac(t)}t=t.sibling}}function Jo(t){if(t.tag===30)t.stateNode.paired=null,Bi(t.child,!1),ac(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Jo(t),t=t.sibling;else ac(t)}function Xp(t){for(t=t.child;t!==null;)t.tag===30?Bi(t.child,!1):(t.subtreeFlags&33554432)!==0&&Xp(t),t=t.sibling}function oc(t,i,a,l,c,h,E){if(!$t)return!1;for(var U=!1;i!==null;){if(i.tag===5){var K=i.stateNode;if(h!==null&&Gn<h.length){var le=h[Gn],pe=zc(K);(ul(le)||ul(pe))&&(U=!0),(t.flags&4)===0&&ox(le,pe)&&(t.flags|=4),lx(le,pe)&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Bm(K,Gn===0?a:a+"_"+Gn,c),U&&(t.flags&4)!==0||(Xi===null&&(Xi=[]),Xi.push(K,Gn===0?l:l+"_"+Gn,i.memoizedProps)),Gn++}else(i.tag!==22||i.memoizedState===null)&&(i.tag===30&&E?t.flags|=i.flags&32:oc(t,i.child,a,l,c,h,E)&&(U=!0));i=i.sibling}return U}function qp(t,i){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,l=t.stateNode,c=re(a,l),h=G(a.default,a.update),E;E=t.memoizedState,t.memoizedState=null,l=t;var U=t.child;Gn=0,c=oc(l,U,c,c,h,E,!1),(t.flags&4)!==0&&c&&Os(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&qp(t);t=t.sibling}}function $_(t,i,a){for(Sv(t.containerInfo),t=(a&335544064)===a,vn=i,i=t?9270:1024;vn!==null;){if(a=vn,t){var l=a.deletions;if(l!==null)for(var c=0;c<l.length;c++)t&&sc(l[c])}if(a.alternate===null&&(a.flags&2)!==0)t&&Vp(a),el(t);else{if(a.tag===22){if(l=a.alternate,a.memoizedState!==null){l!==null&&l.memoizedState===null&&t&&sc(l),el(t);continue}else if(l!==null&&l.memoizedState!==null){t&&Vp(a),el(t);continue}}l=a.child,(a.subtreeFlags&i)!==0&&l!==null?(l.return=a,vn=l):(t&&Wp(a),el(t))}}ii=null}function el(t){for(;vn!==null;){var i=vn,a=t,l=i.alternate,c=i.flags;switch(i.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&l!==null){a=void 0,c=l.memoizedProps,l=l.memoizedState;var h=i.stateNode;try{var E=is(i.type,c);a=h.getSnapshotBeforeUpdate(E,l),h.__reactInternalSnapshotBeforeUpdate=a}catch(U){It(i,i.return,U)}}break;case 3:(c&1024)!==0&&$t&&dx(i.stateNode.containerInfo);break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&l!==null&&(a=re(l.memoizedProps,l.stateNode),c=i.memoizedProps,c=G(c.default,c.update),c!=="none"&&Ns(l,a,c,l.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(o(163))}if(l=i.sibling,l!==null){l.return=i.return,vn=l;break}vn=i.return}}function Yp(t,i,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:ki(t,a),l&4&&Ga(5,a);break;case 1:if(ki(t,a),l&4)if(t=a.stateNode,i===null)try{t.componentDidMount()}catch(E){It(a,a.return,E)}else{var c=is(a.type,i.memoizedProps);i=i.memoizedState;try{t.componentDidUpdate(c,i,t.__reactInternalSnapshotBeforeUpdate)}catch(E){It(a,a.return,E)}}l&64&&Np(a),l&512&&zi(a,a.return);break;case 3:if(ki(t,a),l&64&&(l=a.updateQueue,l!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=$a(a.child.stateNode);break;case 1:t=a.child.stateNode}try{Z(l,t)}catch(E){It(a,a.return,E)}}break;case 27:Kt&&i===null&&l&4&&kp(a);case 26:case 5:if(ki(t,a),i===null){if(l&4)Qu(a);else if(l&64){t=a.type,i=a.memoizedProps,c=a.stateNode;try{zx(c,t,i,a)}catch(E){It(a,a.return,E)}}}l&512&&zi(a,a.return);break;case 12:ki(t,a);break;case 31:ki(t,a),l&4&&Kp(t,a);break;case 13:ki(t,a),l&4&&Zp(t,a),l&64&&(l=a.memoizedState,l!==null&&(l=l.dehydrated,l!==null&&(a=sv.bind(null,a),xx(l,a))));break;case 22:if(l=a.memoizedState!==null||_n,!l){var h=i!==null&&i.memoizedState!==null||Ft;i=_n,c=Ft,_n=l,(Ft=h)&&!c?(l=Kt?2:0,(a.subtreeFlags&8772)!==0&&(l|=1),Ei(t,a,l)):ki(t,a),_n=i,Ft=c}break;case 30:ki(t,a),l&512&&zi(a,a.return);break;case 7:l&512&&zi(a,a.return);default:ki(t,a)}}function lc(t,i){if($t)for(t=t.child;t!==null;)jp(t,i),t=t.sibling}function jp(t,i){if($t)switch(t.tag){case 5:case 26:try{var a=t.stateNode;i?Jv(a):tx(t.stateNode,t.memoizedProps)}catch(h){It(t,t.return,h)}uc(t,i);break;case 6:try{var l=t.stateNode;i?ex(l):nx(l,t.memoizedProps),In=!0}catch(h){It(t,t.return,h)}break;case 18:try{var c=t.stateNode;i?qx(c):Yx(t.stateNode)}catch(h){It(t,t.return,h)}break;case 22:case 23:t.memoizedState===null&&lc(t,i);break;default:lc(t,i)}}function uc(t,i){if($t&&t.subtreeFlags&67108864)for(t=t.child;t!==null;){var a=t,l=i;if($t)switch(a.tag){case 4:jp(a,l);break;case 22:a.memoizedState===null&&uc(a,l);break;default:uc(a,l)}t=t.sibling}}function $p(t){var i=t.alternate;i!==null&&(t.alternate=null,$p(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&Rv(i)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Zn(t,i,a){for(a=a.child;a!==null;)cc(t,i,a),a=a.sibling}function cc(t,i,a){if(ti&&typeof ti.onCommitFiberUnmount=="function")try{ti.onCommitFiberUnmount(Qa,a)}catch{}switch(a.tag){case 26:if(hi){Ft||Mn(a,i),Zn(t,i,a),a.memoizedState?Qm(a.memoizedState):a.stateNode&&(Ft||Hc(a.stateNode));break}case 27:if(Kt){Ft||Mn(a,i),Xa(a);var l=on,c=Wn;Gs(a.type)&&(on=a.stateNode,Wn=!1),Zn(t,i,a),ng(a.stateNode,a.type,a.memoizedProps),on=l,Wn=c;break}case 5:Ft||Mn(a,i),Xa(a);case 6:if(a.tag===6&&Xa(a),$t){if(l=on,c=Wn,on=null,Zn(t,i,a),on=l,Wn=c,on!==null)if(Wn)try{Qv(on,a.stateNode),In=!0}catch(h){It(a,i,h)}else try{Zv(on,a.stateNode),In=!0}catch(h){It(a,i,h)}}else Zn(t,i,a);break;case 18:$t&&on!==null&&(Wn?Xx(on,a.stateNode):Wx(on,a.stateNode));break;case 4:$t?(l=on,c=Wn,on=a.stateNode.containerInfo,Wn=!0,Zn(t,i,a),on=l,Wn=c):(Hi&&Bp(a.stateNode,a,Hm()),Zn(t,i,a));break;case 0:case 11:case 14:case 15:Ar(2,a,i),Ft||Ar(4,a,i),Zn(t,i,a);break;case 1:Ft||(Mn(a,i),l=a.stateNode,typeof l.componentWillUnmount=="function"&&Up(a,i,l)),Zn(t,i,a);break;case 21:Zn(t,i,a);break;case 22:Ft=(l=Ft)||a.memoizedState!==null,Zn(t,i,a),Ft=l;break;case 30:Mn(a,i),Zn(t,i,a);break;case 7:Ft||Mn(a,i),Zn(t,i,a);break;default:Zn(t,i,a)}}function Kp(t,i){if(Tn&&i.memoizedState===null&&(t=i.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{kx(t)}catch(a){It(i,i.return,a)}}}function Zp(t,i){if(Tn&&i.memoizedState===null&&(t=i.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Vx(t)}catch(a){It(i,i.return,a)}}function K_(t){switch(t.tag){case 31:case 13:case 19:var i=t.stateNode;return i===null&&(i=t.stateNode=new dg),i;case 22:return t=t.stateNode,i=t._retryCache,i===null&&(i=t._retryCache=new dg),i;default:throw Error(o(435,t.tag))}}function tl(t,i){var a=K_(t);i.forEach(function(l){if(!a.has(l)){a.add(l);var c=av.bind(null,t,l);l.then(c,c)}})}function En(t,i,a){var l=i.deletions;if(l!==null)for(var c=0;c<l.length;c++){var h=l[c],E=t,U=i;if($t){var K=U;e:for(;K!==null;){switch(K.tag){case 27:if(Kt){if(Gs(K.type)){on=K.stateNode,Wn=!1;break e}break}case 5:on=K.stateNode,Wn=!1;break e;case 3:case 4:on=K.stateNode.containerInfo,Wn=!0;break e}K=K.return}if(on===null)throw Error(o(160));cc(E,U,h),on=null,Wn=!1}else cc(E,U,h);E=h.alternate,E!==null&&(E.return=null),h.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)Qp(i,t,a),i=i.sibling}function Qp(t,i,a){var l=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(l=t.updateQueue,l=l!==null?l.events:null,l!==null))for(var h=0;h<l.length;h++){var E=l[h];E.ref.impl=E.nextImpl}En(i,t,a),Ln(t),c&4&&(Ar(3,t,t.return),Ga(3,t),Ar(5,t,t.return));break;case 1:En(i,t,a),Ln(t),c&512&&(Ft||l===null||Mn(l,l.return)),c&64&&_n&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(c=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=c===null?i:c.concat(i))));break;case 26:if(hi){h=Ti,En(i,t,a),Ln(t),c&512&&(Ft||l===null||Mn(l,l.return)),c&4&&(a=l!==null?l.memoizedState:null,c=t.memoizedState,l===null?c===null?t.stateNode===null?t.stateNode=_n?Jm(t.type,t.memoizedProps,i.containerInfo,t):Kx(h,t.type,t.memoizedProps,t):_n||Vc(h,t.type,t.stateNode):t.stateNode=Zm(h,c,t.memoizedProps):a!==c?(a===null?(i=l.stateNode,i===null||Ft||Hc(i)):Qm(a),c===null?_n||Vc(h,t.type,t.stateNode):Zm(h,c,t.memoizedProps)):c===null&&t.stateNode!==null&&Ju(t,t.memoizedProps,l.memoizedProps));break}case 27:if(Kt){En(i,t,a),Ln(t),c&512&&(Ft||l===null||Mn(l,l.return)),l!==null&&c&4&&Ju(t,t.memoizedProps,l.memoizedProps);break}case 5:if(h=qi,qi=!1,En(i,t,a),qi=h,Ln(t),c&512&&(Ft||l===null||Mn(l,l.return)),$t){if(t.flags&32){i=t.stateNode;try{zm(i),In=!0}catch(pe){It(t,t.return,pe)}}c&4&&t.stateNode!=null&&(i=t.memoizedProps,Ju(t,i,l!==null?l.memoizedProps:i)),c&1024&&(sf=!0)}else Hi&&t.alternate!==null&&(t.alternate.stateNode=t.stateNode);break;case 6:if(En(i,t,a),Ln(t),c&4&&$t){if(t.stateNode===null)throw Error(o(162));i=t.memoizedProps,c=l!==null?l.memoizedProps:i,a=t.stateNode;try{qv(a,c,i),In=!0}catch(pe){It(t,t.return,pe)}}break;case 3:if(In=!1,hi?(Zx(),h=Ti,Ti=cl(i.containerInfo),En(i,t,a),Ti=h):En(i,t,a),Ln(t),c&4){if($t&&Tn&&l!==null&&l.memoizedState.isDehydrated)try{Bx(i.containerInfo)}catch(pe){It(t,t.return,pe)}if(Hi){c=i.containerInfo,i=i.pendingChildren;try{Wm(c,i),In=!0}catch(pe){It(t,t.return,pe)}}}sf&&(sf=!1,Jp(t)),In=!1;break;case 4:l=qi,qi=_n,h=Fp(),hi?(E=Ti,Ti=cl(t.stateNode.containerInfo),En(i,t,a),Ln(t),Ti=E):(En(i,t,a),Ln(t)),In&&so&&(wl=!0),In=h,qi=l,c&4&&Hi&&Bp(t.stateNode,t,t.stateNode.pendingChildren);break;case 12:En(i,t,a),Ln(t);break;case 31:En(i,t,a),Ln(t),c&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,tl(t,i)));break;case 13:En(i,t,a),Ln(t),t.child.flags&8192&&t.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Il=Hn()),c&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,tl(t,i)));break;case 22:h=t.memoizedState!==null,E=l!==null&&l.memoizedState!==null;var U=_n,K=Ft,le=qi;_n=U||h,qi=le||h,Ft=K||E,En(i,t,a),Ft=K,qi=le,_n=U,Ln(t),c&8192&&(i=t.stateNode,i._visibility=h?i._visibility&-2:i._visibility|1,!h||l===null||E||_n||Ft||(i=Kt?2:0,a=E||Ft,l=_n,E=Ft,_n=h||_n,Ft=a,Cr(t,i),_n=l,Ft=E),$t&&(h||!qi)&&lc(t,h)),c&4&&(i=t.updateQueue,i!==null&&(c=i.retryQueue,c!==null&&(i.retryQueue=null,tl(t,c))));break;case 19:En(i,t,a),Ln(t),c&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,tl(t,i)));break;case 30:c&512&&(Ft||l===null||Mn(l,l.return)),c=Fp(),h=so,E=(a&335544064)===a,U=t.memoizedProps,so=E&&G(U.default,U.update)!=="none",En(i,t,a),Ln(t),E&&l!==null&&In&&(t.flags|=4),so=h,In=c;break;case 21:break;case 7:c&512&&(Ft||l===null||Mn(l,l.return)),l&&l.stateNode!==null&&px(t,l.stateNode);default:En(i,t,a),Ln(t)}}function Ln(t){var i=t.flags;if(i&2){try{for(var a,l=t.return;l!==null;){if(zp(l)){a=l;break}l=l.return}l=null;for(var c=t.return;c!==null;){if(Zu(c)){var h=c.stateNode;l===null?l=[h]:l.push(h)}if(Ku(c))break;c=c.return}var E=l;if($t){if(a==null)throw Error(o(160));switch(a.tag){case 27:if(Kt){var U=a.stateNode,K=ec(t);Zo(t,K,U,E);break}case 5:var le=a.stateNode;a.flags&32&&(zm(le),a.flags&=-33);var pe=ec(t);Zo(t,pe,le,E);break;case 3:case 4:var Me=a.stateNode.containerInfo,Le=ec(t);tc(t,Le,Me,E);break;default:throw Error(o(161))}}else nc(t,E)}catch(ft){It(t,t.return,ft)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function Jp(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var i=t;Jp(i),i.tag===5&&i.flags&1024&&Uv(i.stateNode),t=t.sibling}}function Us(t,i){if(i.subtreeFlags&9270)for(i=i.child;i!==null;)em(i,t),i=i.sibling;else qp(i)}function em(t,i){var a=t.alternate;if(a===null)ic(t,!1);else switch(t.tag){case 3:if(af=Yi=!1,Hp(),Us(i,t),!Yi&&!wl){if(t=Xi,t!==null)for(var l=0;l<t.length;l+=3)rx(t[l],t[l+1],t[l+2]);sx(i.containerInfo),af=!0}Xi=null;break;case 5:Us(i,t);break;case 4:l=Yi,Yi=!1,Us(i,t),Yi&&(wl=!0),Yi=l;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?ic(t,!1):Us(i,t));break;case 30:l=Yi;var c=Hp();Yi=!1,Us(i,t),Yi&&(t.flags|=4);var h=t.memoizedProps,E=t.stateNode;i=re(h,E),E=re(a.memoizedProps,E);var U=G(h.default,h.update);U==="none"?a=!1:(h=a.memoizedState,a.memoizedState=null,a=t.child,Gn=0,a=oc(t,a,i,E,U,h,!0),Gn!==(h===null?0:h.length)&&(t.flags|=32)),(t.flags&4)!==0&&a?(Os(t,t.memoizedProps.onUpdate),Xi=c):c!==null&&(c.push.apply(c,Xi),Xi=c),Yi=(t.flags&32)!==0?!0:l;break;default:Us(i,t)}}function ki(t,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)Yp(t,i.alternate,i),i=i.sibling}function Cr(t,i){for(t=t.child;t!==null;){var a=t,l=i;switch(a.tag){case 0:case 11:case 14:case 15:Ar(4,a,a.return),Cr(a,l);break;case 1:Mn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Up(a,a.return,c),Cr(a,l);break;case 27:Kt&&(l&2)!==0&&ng(a.stateNode,a.type,a.memoizedProps);case 5:Mn(a,a.return),a.tag!==5&&a.tag!==27||Xa(a),Cr(a,l);break;case 6:Xa(a);break;case 26:Mn(a,a.return),hi&&(c=a.stateNode,a.memoizedState!==null||c===null||Ft||Hc(c)),Cr(a,l);break;case 22:a.memoizedState===null&&Cr(a,l);break;case 30:Mn(a,a.return),Cr(a,l);break;case 7:Mn(a,a.return);default:Cr(a,l)}t=t.sibling}}function Ei(t,i,a){for(a=(i.subtreeFlags&8772)!==0?a:a&-2,i=i.child;i!==null;){var l=i.alternate,c=t,h=i,E=h.flags,U=(a&1)!==0;switch(h.tag){case 0:case 11:case 15:Ei(c,h,a),Ga(4,h);break;case 1:if(Ei(c,h,a),l=h,c=l.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(pe){It(l,l.return,pe)}if(l=h,c=l.updateQueue,c!==null){var K=l.stateNode;try{var le=c.shared.hiddenCallbacks;if(le!==null)for(c.shared.hiddenCallbacks=null,c=0;c<le.length;c++)ee(le[c],K)}catch(pe){It(l,l.return,pe)}}U&&E&64&&Np(h),zi(h,h.return);break;case 27:Kt&&(a&2)!==0&&kp(h);case 5:h.tag!==5&&h.tag!==27||Op(h),Ei(c,h,a),U&&l===null&&E&4&&Qu(h),zi(h,h.return);break;case 6:Op(h);break;case 26:hi&&(K=h.stateNode,h.memoizedState!==null||K===null||_n||Vc(cl(K.ownerDocument),h.type,K)),Ei(c,h,a),U&&l===null&&E&4&&Qu(h),zi(h,h.return);break;case 12:Ei(c,h,a);break;case 31:Ei(c,h,a),U&&E&4&&Kp(c,h);break;case 13:Ei(c,h,a),U&&E&4&&Zp(c,h);break;case 22:h.memoizedState===null&&Ei(c,h,a),zi(h,h.return);break;case 30:Ei(c,h,a),zi(h,h.return);break;case 7:zi(h,h.return);default:Ei(c,h,a)}i=i.sibling}}function fc(t,i){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(t=i.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Ue(a))}function dc(t,i){t=null,i.alternate!==null&&(t=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==t&&(i.refCount++,t!=null&&Ue(t))}function di(t,i,a,l){var c=(a&335544064)===a;if(i.subtreeFlags&(c?10262:10256))for(i=i.child;i!==null;)tm(t,i,a,l),i=i.sibling;else c&&Xp(i)}function tm(t,i,a,l){var c=(a&335544064)===a;c&&i.alternate===null&&i.return!==null&&i.return.alternate!==null&&Jo(i);var h=i.flags;switch(i.tag){case 0:case 11:case 15:di(t,i,a,l),h&2048&&Ga(9,i);break;case 1:di(t,i,a,l);break;case 3:di(t,i,a,l),c&&$t&&af&&ax(t.containerInfo),h&2048&&(t=null,i.alternate!==null&&(t=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==t&&(i.refCount++,t!=null&&Ue(t)));break;case 12:if(h&2048){di(t,i,a,l),t=i.stateNode;try{var E=i.memoizedProps,U=E.id,K=E.onPostCommit;typeof K=="function"&&K(U,i.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(le){It(i,i.return,le)}}else di(t,i,a,l);break;case 31:di(t,i,a,l);break;case 13:di(t,i,a,l);break;case 23:break;case 22:E=i.stateNode,U=i.alternate,i.memoizedState!==null?(c&&U!==null&&U.memoizedState===null&&Jo(U),E._visibility&2?di(t,i,a,l):qa(t,i)):(c&&U!==null&&U.memoizedState!==null&&Jo(i),E._visibility&2?di(t,i,a,l):(E._visibility|=2,Fs(t,i,a,l,(i.subtreeFlags&10256)!==0||!1))),h&2048&&fc(U,i);break;case 24:di(t,i,a,l),h&2048&&dc(i.alternate,i);break;case 30:c&&(c=i.alternate,c!==null&&(Bi(c.child,!0),Bi(i.child,!0))),di(t,i,a,l);break;default:di(t,i,a,l)}}function Fs(t,i,a,l,c){for(c=c&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var h=t,E=i,U=a,K=l,le=E.flags;switch(E.tag){case 0:case 11:case 15:Fs(h,E,U,K,c),Ga(8,E);break;case 23:break;case 22:var pe=E.stateNode;E.memoizedState!==null?pe._visibility&2?Fs(h,E,U,K,c):qa(h,E):(pe._visibility|=2,Fs(h,E,U,K,c)),c&&le&2048&&fc(E.alternate,E);break;case 24:Fs(h,E,U,K,c),c&&le&2048&&dc(E.alternate,E);break;default:Fs(h,E,U,K,c)}i=i.sibling}}function qa(t,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var a=t,l=i,c=l.flags;switch(l.tag){case 22:qa(a,l),c&2048&&fc(l.alternate,l);break;case 24:qa(a,l),c&2048&&dc(l.alternate,l);break;default:qa(a,l)}i=i.sibling}}function Rr(t,i,a){if(t.subtreeFlags&hs)for(t=t.child;t!==null;)nm(t,i,a),t=t.sibling}function nm(t,i,a){switch(t.tag){case 26:if(Rr(t,i,a),t.flags&hs)if(t.memoizedState!==null)Jx(a,Ti,t.memoizedState,t.memoizedProps);else{var l=t.stateNode,c=t.type;t=t.memoizedProps,((i&335544128)===i||Oc(c,t))&&Om(a,l,c,t)}break;case 5:Rr(t,i,a),t.flags&hs&&(l=t.stateNode,c=t.type,t=t.memoizedProps,((i&335544128)===i||Oc(c,t))&&Om(a,l,c,t));break;case 3:case 4:hi?(l=Ti,Ti=cl(t.stateNode.containerInfo),Rr(t,i,a),Ti=l):Rr(t,i,a);break;case 22:t.memoizedState===null&&(l=t.alternate,l!==null&&l.memoizedState!==null?(l=hs,hs=16777216,Rr(t,i,a),hs=l):Rr(t,i,a));break;case 30:(t.flags&hs)!==0&&(l=t.memoizedProps.name,l!=null&&l!=="auto"&&(c=t.stateNode,c.paired=null,ii===null&&(ii=new Map),ii.set(l,c))),Rr(t,i,a);break;default:Rr(t,i,a)}}function im(t){var i=t.alternate;if(i!==null&&(t=i.child,t!==null)){i.child=null;do i=t.sibling,t.sibling=null,t=i;while(t!==null)}}function Ya(t){var i=t.deletions;if((t.flags&16)!==0){if(i!==null)for(var a=0;a<i.length;a++){var l=i[a];vn=l,sm(l,t)}im(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)rm(t),t=t.sibling}function rm(t){switch(t.tag){case 0:case 11:case 15:Ya(t),t.flags&2048&&Ar(9,t,t.return);break;case 3:Ya(t);break;case 12:Ya(t);break;case 22:var i=t.stateNode;t.memoizedState!==null&&i._visibility&2&&(t.return===null||t.return.tag!==13)?(i._visibility&=-3,nl(t)):Ya(t);break;default:Ya(t)}}function nl(t){var i=t.deletions;if((t.flags&16)!==0){if(i!==null)for(var a=0;a<i.length;a++){var l=i[a];vn=l,sm(l,t)}im(t)}for(t=t.child;t!==null;){switch(i=t,i.tag){case 0:case 11:case 15:Ar(8,i,i.return),nl(i);break;case 22:a=i.stateNode,a._visibility&2&&(a._visibility&=-3,nl(i));break;default:nl(i)}t=t.sibling}}function sm(t,i){for(;vn!==null;){var a=vn;switch(a.tag){case 0:case 11:case 15:Ar(8,a,i);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Ue(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,vn=l;else e:for(a=t;vn!==null;){l=vn;var c=l.sibling,h=l.return;if($p(l),l===a){vn=null;break e}if(c!==null){c.return=h,vn=c;break e}vn=h}}}function hc(t){var i=Tv(t);if(i!=null){if(typeof i.memoizedProps["data-testname"]!="string")throw Error(o(364));return i}if(t=zv(t),t===null)throw Error(o(362));return t.stateNode.current}function pc(t,i){var a=t.tag;switch(i.$$typeof){case Al:if(t.type===i.value)return!0;break;case Cl:e:{for(i=i.value,t=[t,0],a=0;a<t.length;){var l=t[a++],c=l.tag,h=t[a++],E=i[h];if(c!==5&&c!==26&&c!==27||!Za(l)){for(;E!=null&&pc(l,E);)h++,E=i[h];if(h===i.length){i=!0;break e}else for(l=l.child;l!==null;)t.push(l,h),l=l.sibling}}i=!1}return i;case Rl:if((a===5||a===26||a===27)&&Vv(t.stateNode,i.value))return!0;break;case Ll:if((a===5||a===6||a===26||a===27)&&(t=kv(t),t!==null&&0<=t.indexOf(i.value)))return!0;break;case Pl:if((a===5||a===26||a===27)&&(t=t.memoizedProps["data-testname"],typeof t=="string"&&t.toLowerCase()===i.value.toLowerCase()))return!0;break;default:throw Error(o(365))}return!1}function mc(t){switch(t.$$typeof){case Al:return"<"+(_(t.value)||"Unknown")+">";case Cl:return":has("+(mc(t)||"")+")";case Rl:return'[role="'+t.value+'"]';case Ll:return'"'+t.value+'"';case Pl:return'[data-testname="'+t.value+'"]';default:throw Error(o(365))}}function am(t,i){var a=[];t=[t,0];for(var l=0;l<t.length;){var c=t[l++],h=c.tag,E=t[l++],U=i[E];if(h!==5&&h!==26&&h!==27||!Za(c)){for(;U!=null&&pc(c,U);)E++,U=i[E];if(E===i.length)a.push(c);else for(c=c.child;c!==null;)t.push(c,E),c=c.sibling}}return a}function gc(t,i){if(!Ka)throw Error(o(363));t=hc(t),t=am(t,i),i=[],t=Array.from(t);for(var a=0;a<t.length;){var l=t[a++],c=l.tag;if(c===5||c===26||c===27)Za(l)||i.push(l.stateNode);else for(l=l.child;l!==null;)t.push(l),l=l.sibling}return i}function Qn(){return(ht&2)!==0&&xt!==0?xt&-xt:We.T!==null?he():Av()}function om(){if(si===0)if((xt&536870912)===0||ut){var t=dl;dl<<=1,(dl&3932160)===0&&(dl=262144),si=t}else si=536870912;return t=An.current,t!==null&&(t.flags|=32),si}function Os(t,i){if(i!=null){var a=t.stateNode,l=a.ref;l===null&&(l=a.ref=km(re(t.memoizedProps,a))),sa===null&&(sa=[]),sa.push(i.bind(null,l))}}function Vn(t,i,a){(t===Wt&&(zt===2||zt===9)||t.cancelPendingCommit!==null)&&(zs(t,0),Pr(t,xt,si,!1)),F(t,a),((ht&2)===0||t!==Wt)&&(t===Wt&&((ht&2)===0&&(ps|=a),en===4&&Pr(t,xt,si,!1)),Ce(t))}function lm(t,i,a){if((ht&6)!==0)throw Error(o(327));var l=!a&&(i&127)===0&&(i&t.expiredLanes)===0||R(t,i),c=l?J_(t,i):vc(t,i,!0),h=l;do{if(c===0){na&&!l&&Pr(t,i,0,!1);break}else{if(a=t.current.alternate,h&&!Z_(a)){c=vc(t,i,!1),h=!1;continue}if(c===2){if(h=i,t.errorRecoveryDisabledLanes&h)var E=0;else E=t.pendingLanes&-536870913,E=E!==0?E:E&536870912?536870912:0;if(E!==0){i=E;e:{var U=t;c=oo;var K=Tn&&U.current.memoizedState.isDehydrated;if(K&&(zs(U,E).flags|=256),E=vc(U,E,!1),E!==2&&E!==6){if(of&&!K){U.errorRecoveryDisabledLanes|=h,ps|=h,c=4;break e}h=Xn,Xn=c,h!==null&&(Xn===null?Xn=h:Xn.push.apply(Xn,h))}c=E}if(h=!1,c!==2)continue}}if(c===1){zs(t,0),Pr(t,i,0,!0);break}e:{switch(l=t,h=c,h){case 0:case 1:throw Error(o(345));case 4:if((i&4194048)!==i&&(i&62914560)!==i)break;case 6:Pr(l,i,si,!Or);break e;case 2:Xn=null;break;case 3:case 5:break;default:throw Error(o(329))}if((i&62914560)===i&&(c=Il+300-Hn(),10<c)){if(Pr(l,i,si,!Or),v(l,0,!0)!==0)break e;ji=i,l.timeoutHandle=Mv(um.bind(null,l,a,Xn,Dl,uf,i,si,ps,ia,Or,h,"Throttled",-0,0),c);break e}um(l,a,Xn,Dl,uf,i,si,ps,ia,Or,h,null,-0,0)}}break}while(!0);Ce(t)}function um(t,i,a,l,c,h,E,U,K,le,pe,Me,Le,ft){t.timeoutHandle=ss;var wt=i.subtreeFlags,kr=(h&335544064)===h;if(Me=null,(kr||wt&8192||(wt&16785408)===16785408)&&(Me=Iv(),ii=null,nm(i,h,Me),kr&&Dv(Me,t.containerInfo),wt=(h&62914560)===h?Il-Hn():(h&4194048)===h?hg-Hn():0,wt=Nv(Me,wt),wt!==null)){ji=h,t.cancelPendingCommit=wt(vm.bind(null,t,i,h,a,l,c,E,U,K,le,pe,Me,null,Le,ft)),Pr(t,h,E,!le);return}vm(t,i,h,a,l,c,E,U,K,le,pe,Me)}function Z_(t){for(var i=t;;){var a=i.tag;if((a===0||a===11||a===15)&&i.flags&16384&&(a=i.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var c=a[l],h=c.getSnapshot;c=c.value;try{if(!ni(h(),c))return!1}catch{return!1}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Pr(t,i,a,l){i=I(t,i),i&=~lf,i&=~ps,t.suspendedLanes|=i,t.pingedLanes&=~i,l&&(t.warmLanes|=i),l=t.expirationTimes;for(var c=i;0<c;){var h=31-ei(c),E=1<<h;l[h]=-1,c&=~E}a!==0&&w(t,a,i)}function cm(){return(ht&6)===0?(Fe(0),!1):!0}function _c(){if(pt!==null){if(zt===0)var t=pt.return;else t=pt,fr=as=null,sr(t),Qs=null,io=0,t=pt;for(;t!==null;)Dp(t.alternate,t),t=t.return;pt=null}}function zs(t,i){var a=t.timeoutHandle;return a!==ss&&(t.timeoutHandle=ss,Ev(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ji=0,_c(),Wt=t,pt=a=or(t.current,null),xt=i,zt=0,ri=null,Or=!1,na=R(t,i),of=!1,ia=si=lf=ps=zr=en=0,Xn=oo=null,uf=!1,hr=I(t,i),Jr(),a}function fm(t,i){rt=null,We.H=El,i===Zs||i===xl?(i=Bo(),zt=3):i===Qc?(i=Bo(),zt=4):zt=i===nf?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,ri=i,pt===null&&(en=1,Wo(t,He(i,t.current)))}function dm(){var t=An.current;return t===null?!0:(xt&4194048)===xt?zn===null:(xt&62914560)===xt||(xt&536870912)!==0?t===zn:!1}function hm(){var t=We.H;return We.H=El,t===null?El:t}function pm(){var t=We.A;return We.A=gS,t}function il(){en=4,Or||(xt&4194048)!==xt&&An.current!==null||(na=!0),(zr&134217727)===0&&(ps&134217727)===0||Wt===null||Pr(Wt,xt,si,!1)}function vc(t,i,a){var l=ht;ht|=2;var c=hm(),h=pm();(Wt!==t||xt!==i)&&(Dl=null,zs(t,i)),i=!1;var E=en;e:do try{if(zt!==0&&pt!==null){var U=pt,K=ri;switch(zt){case 8:_c(),E=6;break e;case 3:case 2:case 9:case 6:An.current===null&&(i=!0);var le=zt;if(zt=0,ri=null,Bs(t,U,K,le),a&&na){E=0;break e}break;default:le=zt,zt=0,ri=null,Bs(t,U,K,le)}}Q_(),E=en;break}catch(pe){fm(t,pe)}while(!0);return i&&t.shellSuspendCounter++,fr=as=null,ht=l,We.H=c,We.A=h,pt===null&&(Wt=null,xt=0,Jr()),E}function Q_(){for(;pt!==null;)mm(pt)}function J_(t,i){var a=ht;ht|=2;var l=hm(),c=pm();Wt!==t||xt!==i?(Dl=null,lo=Hn()+500,zs(t,i)):na=R(t,i);e:do try{if(zt!==0&&pt!==null){i=pt;var h=ri;t:switch(zt){case 1:zt=0,ri=null,Bs(t,i,h,1);break;case 2:case 9:if(zo(h)){zt=0,ri=null,gm(i);break}i=function(){zt!==2&&zt!==9||Wt!==t||(zt=7),Ce(t)},h.then(i,i);break e;case 3:zt=7;break e;case 4:zt=5;break e;case 7:zo(h)?(zt=0,ri=null,gm(i)):(zt=0,ri=null,Bs(t,i,h,7));break;case 5:var E=null;switch(pt.tag){case 26:E=pt.memoizedState;case 5:case 27:var U=pt,K=U.type,le=U.pendingProps;if(E?eg(E):Fm(U.stateNode,K,le)){zt=0,ri=null;var pe=U.sibling;if(pe!==null)pt=pe;else{var Me=U.return;Me!==null?(pt=Me,rl(Me)):pt=null}break t}}zt=0,ri=null,Bs(t,i,h,5);break;case 6:zt=0,ri=null,Bs(t,i,h,6);break;case 8:_c(),en=6;break e;default:throw Error(o(462))}}ev();break}catch(Le){fm(t,Le)}while(!0);return fr=as=null,We.H=l,We.A=c,ht=a,pt!==null?0:(Wt=null,xt=0,Jr(),en)}function ev(){for(;pt!==null&&!iS();)mm(pt)}function mm(t){var i=Cp(t.alternate,t,hr);t.memoizedProps=t.pendingProps,i===null?rl(t):pt=i}function gm(t){var i=t,a=i.alternate;switch(i.tag){case 15:case 0:i=bp(a,i,i.pendingProps,i.type,void 0,xt);break;case 11:i=bp(a,i,i.pendingProps,i.type.render,i.ref,xt);break;case 5:sr(i);var l=i;Tn&&l===gn&&(ut?(Rt(l),l.tag===5&&l.stateNode!=null&&(Yt=l.stateNode)):(Rt(l),ut=!0));default:Dp(a,i),i=pt=ym(i,hr),i=Cp(a,i,hr)}t.memoizedProps=t.pendingProps,i===null?rl(t):pt=i}function Bs(t,i,a,l){fr=as=null,sr(i),Qs=null,io=0;var c=i.return;try{if(G_(t,c,i,a,xt)){en=1,Wo(t,He(a,t.current)),pt=null;return}}catch(h){if(c!==null)throw pt=c,h;en=1,Wo(t,He(a,t.current)),pt=null;return}i.flags&32768?(ut||l===1?t=!0:na||(xt&536870912)!==0?t=!1:(Or=t=!0,(l===2||l===9||l===3||l===6)&&(l=An.current,l!==null&&l.tag===13&&(l.flags|=16384))),_m(i,t)):rl(i)}function rl(t){var i=t;do{if((i.flags&32768)!==0){_m(i,Or);return}t=i.return;var a=Y_(i.alternate,i,hr);if(a!==null){pt=a;return}if(i=i.sibling,i!==null){pt=i;return}pt=i=t}while(i!==null);en===0&&(en=5)}function _m(t,i){do{var a=j_(t.alternate,t);if(a!==null){a.flags&=32767,pt=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!i&&(t=t.sibling,t!==null)){pt=t;return}pt=t=a}while(t!==null);en=6,pt=null}function vm(t,i,a,l,c,h,E,U,K,le,pe,Me){t.cancelPendingCommit=null;do ja();while(Qt!==0);if((ht&6)!==0)throw Error(o(327));if(i!==null){if(i===t.current)throw Error(o(177));t===Wt&&(pt=Wt=null,xt=0),ms=i,wi=t,ji=a,ff=c,pg=l,tv(t,i,a,E,U,K,Me)}}function tv(t,i,a,l,c,h,E){var U=i.lanes|i.childLanes;if(cf=U,U|=Jc,Y(t,a,U,l,c,h),sa=null,(a&335544064)===a?(aa=me(t),l=10262):(aa=null,l=10256),(i.subtreeFlags&l)!==0||(i.flags&l)!==0?(t.callbackNode=null,t.callbackPriority=0,ov(Xc,function(){return yc(),null})):(t.callbackNode=null,t.callbackPriority=0),Tl=!1,l=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||l){l=We.T,We.T=null,c=ur(),mn(2),h=ht,ht|=4;try{$_(t,i,a)}finally{ht=h,mn(c),We.T=l}}Qt=1,Tl?ra=ux(E,t.containerInfo,aa,xc,Sc,iv,bc,yc,nv,null,null):(xc(),Sc(),bc())}function nv(t){if(Qt!==0){var i=wi.onRecoverableError;i(t,{componentStack:null})}}function iv(){Qt===3&&(Qt=0,em(ms,wi),Qt=4)}function xc(){if(Qt===1){Qt=0;var t=wi,i=ms,a=ji,l=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||l){l=We.T,We.T=null;var c=ur();mn(2);var h=ht;ht|=4;try{so=wl=!1,Qp(i,t,a),bv(t.containerInfo)}finally{ht=h,mn(c),We.T=l}}t.current=i,Qt=2}}function Sc(){if(Qt===2){Qt=0;var t=wi,i=ms,a=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||a){a=We.T,We.T=null;var l=ur();mn(2);var c=ht;ht|=4;try{Yp(t,i.alternate,i)}finally{ht=c,mn(l),We.T=a}}Qt=3}}function bc(){if(Qt===4||Qt===3){Qt=0;var t=ra;ra=null,rS();var i=wi,a=ms,l=ji,c=pg,h=(l&335544064)===l?10262:10256;if((a.subtreeFlags&h)!==0||(a.flags&h)!==0?Qt=5:(Qt=0,ms=wi=null,xm(i,i.pendingLanes)),h=i.pendingLanes,h===0&&(Br=null),X(l),a=a.stateNode,ti&&typeof ti.onCommitFiberRoot=="function")try{ti.onCommitFiberRoot(Qa,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=We.T,h=ur(),mn(2),We.T=null;try{for(var E=i.onRecoverableError,U=0;U<c.length;U++){var K=c[U];E(K.value,{componentStack:K.stack})}}finally{We.T=a,mn(h)}}if(c=sa,E=aa,aa=null,c!==null&&(sa=null,E===null&&(E=[]),t!==null))for(K=0;K<c.length;K++)a=(0,c[K])(E),a!==void 0&&fx(t,a);(ji&3)!==0&&ja(),Ce(i),h=i.pendingLanes,(l&261930)!==0&&(h&42)!==0?i===Nl?uo++:(uo=0,Nl=i):(uo=0,Nl=null),Tn&&Gx(),Fe(0)}}function xm(t,i){(t.pooledCacheLanes&=i)===0&&(i=t.pooledCache,i!=null&&(t.pooledCache=null,Ue(i)))}function ja(){return ra!==null&&(cx(ra),ra=null),xc(),Sc(),bc(),yc()}function yc(){if(Qt!==5)return!1;var t=wi,i=cf;cf=0;var a=X(ji),l=32>a?32:a;a=We.T;var c=ur();try{mn(l),We.T=null,l=ff,ff=null;var h=wi,E=ji;if(Qt=0,ms=wi=null,ji=0,(ht&6)!==0)throw Error(o(331));var U=ht;if(ht|=4,rm(h.current),tm(h,h.current,E,l),ht=U,Fe(0,!1),ti&&typeof ti.onPostCommitFiberRoot=="function")try{ti.onPostCommitFiberRoot(Qa,h)}catch{}return!0}finally{mn(c),We.T=a,xm(t,i)}}function Sm(t,i,a){i=He(a,i),i=Bu(t.stateNode,i,2),t=Fi(t,i,2),t!==null&&(F(t,2),Ce(t))}function It(t,i,a){if(t.tag===3)Sm(t,t,a);else for(;i!==null;){if(i.tag===3){Sm(i,t,a);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Br===null||!Br.has(l))){t=He(a,t),a=hp(2),l=Fi(i,a,2),l!==null&&(pp(a,l,i,t),F(l,2),Ce(l));break}}i=i.return}}function Mc(t,i,a){var l=t.pingCache;if(l===null){l=t.pingCache=new _S;var c=new Set;l.set(i,c)}else c=l.get(i),c===void 0&&(c=new Set,l.set(i,c));c.has(a)||(of=!0,c.add(a),t=rv.bind(null,t,i,a),i.then(t,t))}function rv(t,i,a){var l=t.pingCache;l!==null&&l.delete(i),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Wt===t&&(xt&a)===a&&((en===4||en===3&&(xt&62914560)===xt&&300>Hn()-Il)&&(ht&2)===0?zs(t,0):lf|=a,ia===xt&&(ia=0)),Ce(t)}function bm(t,i){i===0&&(i=D()),t=fi(t,i),t!==null&&(F(t,i),Ce(t))}function sv(t){var i=t.memoizedState,a=0;i!==null&&(a=i.retryLane),bm(t,a)}function av(t,i){var a=0;switch(t.tag){case 31:case 13:var l=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:l=t.stateNode;break;case 22:l=t.stateNode._retryCache;break;default:throw Error(o(314))}l!==null&&l.delete(i),bm(t,a)}function ov(t,i){return pl(t,i)}function lv(t,i,a,l){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ec(t){return t=t.prototype,!(!t||!t.isReactComponent)}function or(t,i){var a=t.alternate;return a===null?(a=n(t.tag,i,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=i,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,i=t.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function ym(t,i){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=i,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,i=a.dependencies,t.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),t}function sl(t,i,a,l,c,h){var E=0;if(l=t,typeof l=="function")Ec(l)&&(E=1);else if(typeof l=="string")E=hi&&Kt?$m(t,a,wn.current)?26:ig(t)?27:5:hi?$m(t,a,wn.current)?26:5:Kt&&ig(t)?27:5;else e:switch(l){case Nc:return t=n(31,a,i,c),t.elementType=Nc,t.lanes=h,t;case Vs:return rs(a.children,c,h,i);case Rm:E=8,c|=24;break;case Rc:return t=n(12,a,i,c|2),t.elementType=Rc,t.lanes=h,t;case Lc:return t=n(13,a,i,c),t.elementType=Lc,t.lanes=h,t;case Ic:return t=n(19,a,i,c),t.elementType=Ic,t.lanes=h,t;case dv:case Uc:return t=c|32,t=n(30,a,i,t),t.elementType=Uc,t.lanes=h,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case lr:E=10;break e;case Pm:E=9;break e;case Pc:E=11;break e;case Dc:E=14;break e;case Lr:E=16,l=null;break e}E=29,a=Error(o(130,t===null?"null":typeof t,"")),l=null}return i=n(E,a,i,c),i.elementType=t,i.type=l,i.lanes=h,i}function rs(t,i,a,l){return t=n(7,t,l,i),t.lanes=a,t}function Tc(t,i,a){return t=n(6,t,null,i),t.lanes=a,t}function Mm(t){var i=n(18,null,null,0);return i.stateNode=t,i}function wc(t,i,a){return i=n(4,t.children!==null?t.children:[],t.key,i),i.lanes=a,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}function uv(t,i,a,l,c,h,E,U,K){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=ss,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=N(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=N(0),this.hiddenUpdates=N(null),this.identifierPrefix=l,this.onUncaughtError=c,this.onCaughtError=h,this.onRecoverableError=E,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=K,this.transitionTypes=null,this.incompleteTransitions=new Map}function Em(t,i,a,l,c,h,E,U,K,le,pe,Me){return t=new uv(t,i,a,E,K,le,pe,Me,U),i=1,h===!0&&(i|=24),h=n(3,null,null,i),t.current=h,h.stateNode=t,i=ve(),i.refCount++,t.pooledCache=i,i.refCount++,h.memoizedState={element:l,isDehydrated:a,cache:i},Oa(h),t}function Tm(t){return t?(t=Xs,t):Xs}function wm(t){var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(o(188)):(t=Object.keys(t).join(","),Error(o(268,t)));return t=d(i),t=t!==null?p(t):null,t===null?null:$a(t.stateNode)}function Am(t,i,a,l,c,h){c=Tm(c),l.context===null?l.context=c:l.pendingContext=c,l=Ui(i),l.payload={element:a},h=h===void 0?null:h,h!==null&&(l.callback=h),a=Fi(t,l,i),a!==null&&(Vn(a,t,i),ts(a,t,i))}function Cm(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<i?a:i}}function Ac(t,i){Cm(t,i),(t=t.alternate)&&Cm(t,i)}var dt={},cv=z0,Jn=J1,Cc=Object.assign,fv=Symbol.for("react.element"),al=Symbol.for("react.transitional.element"),ks=Symbol.for("react.portal"),Vs=Symbol.for("react.fragment"),Rm=Symbol.for("react.strict_mode"),Rc=Symbol.for("react.profiler"),Pm=Symbol.for("react.consumer"),lr=Symbol.for("react.context"),Pc=Symbol.for("react.forward_ref"),Lc=Symbol.for("react.suspense"),Ic=Symbol.for("react.suspense_list"),Dc=Symbol.for("react.memo"),Lr=Symbol.for("react.lazy"),Nc=Symbol.for("react.activity"),dv=Symbol.for("react.legacy_hidden"),hv=Symbol.for("react.memo_cache_sentinel"),Uc=Symbol.for("react.view_transition"),pv=Symbol.for("react.recoverable"),Lm=Symbol.iterator,Im=Symbol.for("react.optimistic_key"),mv=Symbol.for("react.client.reference"),ol=Array.isArray,We=cv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,gv=e.rendererVersion,_v=e.rendererPackageName,Dm=e.extraDevToolsConfig,$a=e.getPublicInstance,vv=e.getRootHostContext,xv=e.getChildHostContext,Sv=e.prepareForCommit,bv=e.resetAfterCommit,yv=e.createInstance;e.cloneMutableInstance;var Fc=e.appendInitialChild,Nm=e.finalizeInitialChildren,ll=e.shouldSetTextContent,Um=e.createTextInstance;e.cloneMutableTextInstance;var Mv=e.scheduleTimeout,Ev=e.cancelTimeout,ss=e.noTimeout,Vi=e.isPrimaryRenderer;e.warnsIfNotActing;var $t=e.supportsMutation,Hi=e.supportsPersistence,Tn=e.supportsHydration,Tv=e.getInstanceFromNode;e.beforeActiveInstanceBlur;var wv=e.preparePortalMount;e.prepareScopeUpdate,e.getInstanceFromScope;var mn=e.setCurrentUpdatePriority,ur=e.getCurrentUpdatePriority,Av=e.resolveUpdatePriority;e.trackSchedulerEvent,e.resolveEventType,e.resolveEventTimeStamp;var Cv=e.shouldAttemptEagerTransition,Rv=e.detachDeletedInstance;e.requestPostPaintCallback;var Pv=e.maySuspendCommit,Lv=e.maySuspendCommitOnUpdate,Oc=e.maySuspendCommitInSyncRender,Fm=e.preloadInstance,Iv=e.startSuspendingCommit,Om=e.suspendInstance,Dv=e.suspendOnActiveViewTransition,Nv=e.waitForCommitToBeReady;e.getSuspendedCommitReason;var Hs=e.NotPendingTransition,cr=e.HostTransitionContext,Uv=e.resetFormInstance;e.bindToConsole;var Fv=e.supportsMicrotasks,Ov=e.scheduleMicrotask,Ka=e.supportsTestSelectors,zv=e.findFiberRoot,Bv=e.getBoundingRect,kv=e.getTextContent,Za=e.isHiddenSubtree,Vv=e.matchAccessibilityRole,Hv=e.setFocusIfFocusable,Gv=e.setupIntersectionObserver,Wv=e.appendChild,Xv=e.appendChildToContainer,qv=e.commitTextUpdate,Yv=e.commitMount,jv=e.commitUpdate,$v=e.insertBefore,Kv=e.insertInContainerBefore,Zv=e.removeChild,Qv=e.removeChildFromContainer,zm=e.resetTextContent,Jv=e.hideInstance,ex=e.hideTextInstance,tx=e.unhideInstance,nx=e.unhideTextInstance,Bm=e.applyViewTransitionName,ix=e.restoreViewTransitionName,rx=e.cancelViewTransitionName,sx=e.cancelRootViewTransitionName,ax=e.restoreRootViewTransitionName;e.cloneRootViewTransitionContainer,e.removeRootViewTransitionClone;var zc=e.measureInstance;e.measureClonedInstance;var ul=e.wasInstanceInViewport,ox=e.hasInstanceChanged,lx=e.hasInstanceAffectedParent,ux=e.startViewTransition;e.startGestureTransition;var cx=e.stopViewTransition,fx=e.addViewTransitionFinishedListener;e.getCurrentGestureOffset;var km=e.createViewTransitionInstance,dx=e.clearContainer,hx=e.createFragmentInstance,px=e.updateFragmentInstanceFiber,Vm=e.commitNewChildToFragmentInstance,mx=e.deleteChildFromFragmentInstance,gx=e.cloneInstance,Hm=e.createContainerChildSet,Gm=e.appendChildToContainerChildSet,_x=e.finalizeContainerChildren,Wm=e.replaceContainerChildren,Xm=e.cloneHiddenInstance,qm=e.cloneHiddenTextInstance,Bc=e.isSuspenseInstancePending,kc=e.isSuspenseInstanceFallback,vx=e.getSuspenseInstanceFallbackErrorDetails,xx=e.registerSuspenseInstanceRetry,Sx=e.canHydrateFormStateMarker,bx=e.isFormStateMarkerMatching,Ym=e.getNextHydratableSibling,yx=e.getNextHydratableSiblingAfterSingleton,Mx=e.getFirstHydratableChild,Ex=e.getFirstHydratableChildWithinContainer,Tx=e.getFirstHydratableChildWithinActivityInstance,wx=e.getFirstHydratableChildWithinSuspenseInstance,Ax=e.getFirstHydratableChildWithinSingleton,Cx=e.canHydrateInstance,Rx=e.canHydrateTextInstance,Px=e.canHydrateActivityInstance,Lx=e.canHydrateSuspenseInstance,Ix=e.hydrateInstance,Dx=e.hydrateTextInstance,Nx=e.hydrateActivityInstance,Ux=e.hydrateSuspenseInstance,Fx=e.getNextHydratableInstanceAfterActivityInstance,Ox=e.getNextHydratableInstanceAfterSuspenseInstance,zx=e.commitHydratedInstance,Bx=e.commitHydratedContainer,kx=e.commitHydratedActivityInstance,Vx=e.commitHydratedSuspenseInstance,Hx=e.finalizeHydratedChildren,Gx=e.flushHydrationEvents;e.clearActivityBoundary;var Wx=e.clearSuspenseBoundary;e.clearActivityBoundaryFromContainer;var Xx=e.clearSuspenseBoundaryFromContainer,qx=e.hideDehydratedBoundary,Yx=e.unhideDehydratedBoundary,jm=e.shouldDeleteUnhydratedTailInstances;e.diffHydratedPropsForDevWarnings,e.diffHydratedTextForDevWarnings,e.describeHydratableInstanceForDevWarnings;var jx=e.validateHydratableInstance,$x=e.validateHydratableTextInstance,hi=e.supportsResources,$m=e.isHostHoistableType,cl=e.getHoistableRoot,Km=e.getResource,Zm=e.acquireResource,Qm=e.releaseResource,Kx=e.hydrateHoistable,Vc=e.mountHoistable,Hc=e.unmountHoistable,Jm=e.createHoistableInstance,Zx=e.prepareToCommitHoistables,Qx=e.mayResourceSuspendCommit,eg=e.preloadResource,Jx=e.suspendResource,Kt=e.supportsSingletons,tg=e.resolveSingletonInstance,eS=e.acquireSingletonInstance,ng=e.releaseSingletonInstance,ig=e.isHostSingletonType,Gs=e.isSingletonScope,Gc=[],Ws=-1,Xs={},ei=Math.clz32?Math.clz32:T,tS=Math.log,nS=Math.LN2,fl=256,dl=262144,hl=4194304,pl=Jn.unstable_scheduleCallback,Wc=Jn.unstable_cancelCallback,iS=Jn.unstable_shouldYield,rS=Jn.unstable_requestPaint,Hn=Jn.unstable_now,rg=Jn.unstable_ImmediatePriority,sS=Jn.unstable_UserBlockingPriority,Xc=Jn.unstable_NormalPriority,aS=Jn.unstable_IdlePriority,oS=Jn.log,lS=Jn.unstable_setDisableYieldValue,Qa=null,ti=null,uS=0,ni=typeof Object.is=="function"?Object.is:te,sg=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},cS=Object.prototype.hasOwnProperty,qc,ag,Yc=!1,og=new WeakMap,qs=[],Ys=0,ml=null,Ja=0,pi=[],mi=0,Ir=null,Gi=1,Wi="",wn=x(null),eo=x(null),Dr=x(null),gl=x(null),gn=null,Yt=null,ut=!1,Nr=null,gi=!1,jc=Error(o(519)),_l=x(null),as=null,fr=null,fS=typeof AbortController<"u"?AbortController:function(){var t=[],i=this.signal={aborted:!1,addEventListener:function(a,l){t.push(l)}};this.abort=function(){i.aborted=!0,t.forEach(function(a){return a()})}},dS=Jn.unstable_scheduleCallback,hS=Jn.unstable_NormalPriority,Zt={$$typeof:lr,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0},to=null,js=null,$s=null,$c=!1,vl=!1,Kc=!1,os=0,no=null,Zc=0,ls=0,Ks=null,lg=We.S;We.S=function(t,i){if(hg=Hn(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&ue(t,i),to!==null)for(var a=js;a!==null;)qe(a,to),a=a.next;if(a=t.types,a!=null){for(var l=js;l!==null;)qe(l,a),l=l.next;if(ls!==0){l=to,l===null&&(l=to=[]);for(var c=0;c<a.length;c++){var h=a[c];l.indexOf(h)===-1&&l.push(h)}}}lg!==null&&lg(t,i)};var us=x(null),Zs=Error(o(460)),Qc=Error(o(474)),xl=Error(o(542)),Sl={then:function(){}},cs=null,Qs=null,io=0,fs=Ua(!0),ug=Ua(!1),_i=[],Js=0,Jc=0,Ur=!1,ef=!1,Fr=x(null),bl=x(0),An=x(null),zn=null,Cn=x(0),dr=0,rt=null,Ht=null,sn=null,yl=!1,ea=!1,ds=!1,Ml=0,ro=0,ta=null,pS=0,El={readContext:ae,use:fn,useCallback:Qe,useContext:Qe,useEffect:Qe,useImperativeHandle:Qe,useLayoutEffect:Qe,useInsertionEffect:Qe,useMemo:Qe,useReducer:Qe,useRef:Qe,useState:Qe,useDebugValue:Qe,useDeferredValue:Qe,useTransition:Qe,useSyncExternalStore:Qe,useId:Qe,useHostTransitionStatus:Qe,useFormState:Qe,useActionState:Qe,useOptimistic:Qe,useMemoCache:Qe,useCacheRefresh:Qe,useEffectEvent:Qe},cg={readContext:ae,use:fn,useCallback:function(t,i){return it().memoizedState=[t,i===void 0?null:i],t},useContext:ae,useEffect:jh,useImperativeHandle:function(t,i,a){a=a!=null?a.concat([t]):null,Vo(4194308,4,Qh.bind(null,i,t),a)},useLayoutEffect:function(t,i){return Vo(4194308,4,t,i)},useInsertionEffect:function(t,i){Vo(4,2,t,i)},useMemo:function(t,i){var a=it();i=i===void 0?null:i;var l=t();if(ds){ne(!0);try{t()}finally{ne(!1)}}return a.memoizedState=[l,i],l},useReducer:function(t,i,a){var l=it();if(a!==void 0){var c=a(i);if(ds){ne(!0);try{a(i)}finally{ne(!1)}}}else c=i;return l.memoizedState=l.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},l.queue=t,t=t.dispatch=H_.bind(null,rt,t),[l.memoizedState,t]},useRef:function(t){var i=it();return t={current:t},i.memoizedState=t},useState:function(t){t=Lu(t);var i=t.queue,a=op.bind(null,rt,i);return i.dispatch=a,[t.memoizedState,a]},useDebugValue:Nu,useDeferredValue:function(t,i){var a=it();return Uu(a,t,i)},useTransition:function(){var t=Lu(!1);return t=ip.bind(null,rt,t.queue,!0,!1),it().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,i,a){var l=rt,c=it();if(ut){if(a===void 0)throw Error(o(407));a=a()}else{if(a=i(),Wt===null)throw Error(o(349));(xt&127)!==0||Ih(l,i,a)}c.memoizedState=a;var h={value:a,getSnapshot:i};return c.queue=h,jh(Nh.bind(null,l,h,t),[t]),l.flags|=2048,Is(9,{destroy:void 0},Dh.bind(null,l,h,a,i),null),a},useId:function(){var t=it(),i=Wt.identifierPrefix;if(ut){var a=Wi,l=Gi;a=(l&~(1<<32-ei(l)-1)).toString(32)+a,i="_"+i+"R_"+a,a=Ml++,0<a&&(i+="H"+a.toString(32)),i+="_"}else a=pS++,i="_"+i+"r_"+a.toString(32)+"_";return t.memoizedState=i},useHostTransitionStatus:Fu,useFormState:Gh,useActionState:Gh,useOptimistic:function(t){var i=it();i.memoizedState=i.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=a,i=Ou.bind(null,rt,!0,a),a.dispatch=i,[t,i]},useMemoCache:ns,useCacheRefresh:function(){return it().memoizedState=V_.bind(null,rt)},useEffectEvent:function(t){var i=it(),a={impl:t};return i.memoizedState=a,function(){if((ht&2)!==0)throw Error(o(440));return a.impl.apply(void 0,arguments)}}},fg={readContext:ae,use:fn,useCallback:ep,useContext:ae,useEffect:Du,useImperativeHandle:Jh,useInsertionEffect:Kh,useLayoutEffect:Zh,useMemo:tp,useReducer:ko,useRef:Yh,useState:function(){return ko(yn)},useDebugValue:Nu,useDeferredValue:function(t,i){var a=vt();return np(a,Ht.memoizedState,t,i)},useTransition:function(){var t=ko(yn)[0],i=vt().memoizedState;return[typeof t=="boolean"?t:tn(t),i]},useSyncExternalStore:Lh,useId:sp,useHostTransitionStatus:Fu,useFormState:Wh,useActionState:Wh,useOptimistic:function(t,i){var a=vt();return Oh(a,Ht,t,i)},useMemoCache:ns,useCacheRefresh:ap,useEffectEvent:$h},mS={readContext:ae,use:fn,useCallback:ep,useContext:ae,useEffect:Du,useImperativeHandle:Jh,useInsertionEffect:Kh,useLayoutEffect:Zh,useMemo:tp,useReducer:Pu,useRef:Yh,useState:function(){return Pu(yn)},useDebugValue:Nu,useDeferredValue:function(t,i){var a=vt();return Ht===null?Uu(a,t,i):np(a,Ht.memoizedState,t,i)},useTransition:function(){var t=Pu(yn)[0],i=vt().memoizedState;return[typeof t=="boolean"?t:tn(t),i]},useSyncExternalStore:Lh,useId:sp,useHostTransitionStatus:Fu,useFormState:qh,useActionState:qh,useOptimistic:function(t,i){var a=vt();return Ht!==null?Oh(a,Ht,t,i):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:ns,useCacheRefresh:ap,useEffectEvent:$h},tf={enqueueSetState:function(t,i,a){t=t._reactInternals;var l=Qn(),c=Ui(l);c.payload=i,a!=null&&(c.callback=a),i=Fi(t,c,l),i!==null&&(Vn(i,t,l),ts(i,t,l))},enqueueReplaceState:function(t,i,a){t=t._reactInternals;var l=Qn(),c=Ui(l);c.tag=1,c.payload=i,a!=null&&(c.callback=a),i=Fi(t,c,l),i!==null&&(Vn(i,t,l),ts(i,t,l))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var a=Qn(),l=Ui(a);l.tag=2,i!=null&&(l.callback=i),i=Fi(t,l,a),i!==null&&(Vn(i,t,a),ts(i,t,a))}},nf=Error(o(461)),an=!1,rf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null},In=!1,Tl=!1,ii=null,Xi=null,Gn=0,_n=!1,Ft=!1,qi=!1,sf=!1,dg=typeof WeakSet=="function"?WeakSet:Set,vn=null,Yi=!1,so=!1,wl=!1,af=!1,on=null,Wn=!1,Ti=null,hs=8192,gS={getCacheForType:function(t){var i=ae(Zt),a=i.data.get(t);return a===void 0&&(a=t(),i.data.set(t,a)),a},cacheSignal:function(){return ae(Zt).controller.signal}},Al=0,Cl=1,Rl=2,Pl=3,Ll=4;if(typeof Symbol=="function"&&Symbol.for){var ao=Symbol.for;Al=ao("selector.component"),Cl=ao("selector.has_pseudo_class"),Rl=ao("selector.role"),Pl=ao("selector.test_id"),Ll=ao("selector.text")}var _S=typeof WeakMap=="function"?WeakMap:Map,ht=0,Wt=null,pt=null,xt=0,zt=0,ri=null,Or=!1,na=!1,of=!1,hr=0,en=0,zr=0,ps=0,lf=0,si=0,ia=0,oo=null,Xn=null,uf=!1,Il=0,hg=0,lo=1/0,Dl=null,Br=null,Qt=0,wi=null,ms=null,ji=0,cf=0,ff=null,pg=null,ra=null,sa=null,aa=null,uo=0,Nl=null;return dt.attemptContinuousHydration=function(t){if(t.tag===13||t.tag===31){var i=fi(t,67108864);i!==null&&Vn(i,t,67108864),Ac(t,67108864)}},dt.attemptHydrationAtCurrentPriority=function(t){if(t.tag===13||t.tag===31){var i=Qn();i=$(i);var a=fi(t,i);a!==null&&Vn(a,t,i),Ac(t,i)}},dt.attemptSynchronousHydration=function(t){switch(t.tag){case 3:if(t=t.stateNode,t.current.memoizedState.isDehydrated){var i=b(t.pendingLanes);if(i!==0){for(t.pendingLanes|=2,t.entangledLanes|=2;i;){var a=1<<31-ei(i);t.entanglements[1]|=a,i&=~a}Ce(t),(ht&6)===0&&(lo=Hn()+500,Fe(0))}}break;case 31:case 13:i=fi(t,2),i!==null&&Vn(i,t,2),cm(),Ac(t,2)}},dt.batchedUpdates=function(t,i){return t(i)},dt.createComponentSelector=function(t){return{$$typeof:Al,value:t}},dt.createContainer=function(t,i,a,l,c,h,E,U,K,le){return Em(t,i,!1,null,a,l,h,null,E,U,K,le)},dt.createHasPseudoClassSelector=function(t){return{$$typeof:Cl,value:t}},dt.createHydrationContainer=function(t,i,a,l,c,h,E,U,K,le,pe,Me,Le,ft){var wt;return t=Em(a,l,!0,t,c,h,U,ft,K,le,pe,Me),t.context=Tm(null),a=t.current,l=Qn(),l=$(l),c=Ui(l),c.callback=(wt=i)!=null?wt:null,Fi(a,c,l),i=l,t.current.lanes=i,F(t,i),Ce(t),t},dt.createPortal=function(t,i,a){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ks,key:l==null?null:l===Im?Im:""+l,children:t,containerInfo:i,implementation:a}},dt.createRoleSelector=function(t){return{$$typeof:Rl,value:t}},dt.createTestNameSelector=function(t){return{$$typeof:Pl,value:t}},dt.createTextSelector=function(t){return{$$typeof:Ll,value:t}},dt.defaultOnCaughtError=function(t){console.error(t)},dt.defaultOnRecoverableError=function(t){sg(t)},dt.defaultOnUncaughtError=function(t){sg(t)},dt.deferredUpdates=function(t){var i=We.T,a=ur();try{return mn(32),We.T=null,t()}finally{mn(a),We.T=i}},dt.discreteUpdates=function(t,i,a,l,c){var h=We.T,E=ur();try{return mn(2),We.T=null,t(i,a,l,c)}finally{mn(E),We.T=h,ht===0&&(lo=Hn()+500)}},dt.findAllNodes=gc,dt.findBoundingRects=function(t,i){if(!Ka)throw Error(o(363));i=gc(t,i),t=[];for(var a=0;a<i.length;a++)t.push(Bv(i[a]));for(i=t.length-1;0<i;i--){a=t[i];for(var l=a.x,c=l+a.width,h=a.y,E=h+a.height,U=i-1;0<=U;U--)if(i!==U){var K=t[U],le=K.x,pe=le+K.width,Me=K.y,Le=Me+K.height;if(l>=le&&h>=Me&&c<=pe&&E<=Le){t.splice(i,1);break}else if(l!==le||a.width!==K.width||Le<h||Me>E){if(!(h!==Me||a.height!==K.height||pe<l||le>c)){le>l&&(K.width+=le-l,K.x=l),pe<c&&(K.width=c-le),t.splice(i,1);break}}else{Me>h&&(K.height+=Me-h,K.y=h),Le<E&&(K.height=E-Me),t.splice(i,1);break}}}return t},dt.findHostInstance=wm,dt.findHostInstanceWithNoPortals=function(t){return t=d(t),t=t!==null?m(t):null,t===null?null:$a(t.stateNode)},dt.findHostInstanceWithWarning=function(t){return wm(t)},dt.flushPassiveEffects=ja,dt.flushSyncFromReconciler=function(t){var i=ht;ht|=1;var a=We.T,l=ur();try{if(mn(2),We.T=null,t)return t()}finally{mn(l),We.T=a,ht=i,(ht&6)===0&&Fe(0)}},dt.flushSyncWork=cm,dt.focusWithin=function(t,i){if(!Ka)throw Error(o(363));for(t=hc(t),i=am(t,i),i=Array.from(i),t=0;t<i.length;){var a=i[t++],l=a.tag;if(!Za(a)){if((l===5||l===26||l===27)&&Hv(a.stateNode))return!0;for(a=a.child;a!==null;)i.push(a),a=a.sibling}}return!1},dt.getFindAllNodesFailureDescription=function(t,i){if(!Ka)throw Error(o(363));var a=0,l=[];t=[hc(t),0];for(var c=0;c<t.length;){var h=t[c++],E=h.tag,U=t[c++],K=i[U];if((E!==5&&E!==26&&E!==27||!Za(h))&&(pc(h,K)&&(l.push(mc(K)),U++,U>a&&(a=U)),U<i.length))for(h=h.child;h!==null;)t.push(h,U),h=h.sibling}if(a<i.length){for(t=[];a<i.length;a++)t.push(mc(i[a]));return`findAllNodes was able to match part of the selector:
  `+(l.join(" > ")+`

No matching component was found for:
  `)+t.join(" > ")}return null},dt.getPublicRootInstance=function(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 27:case 5:return $a(t.child.stateNode);default:return t.child.stateNode}},dt.injectIntoDevTools=function(){var t={bundleType:0,version:gv,rendererPackageName:_v,currentDispatcherRef:We,reconcilerVersion:"19.3.0"};if(Dm!==null&&(t.rendererConfig=Dm),typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u")t=!1;else{var i=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(i.isDisabled||!i.supportsFiber)t=!0;else{try{Qa=i.inject(t),ti=i}catch{}t=!!i.checkDCE}}return t},dt.isAlreadyRendering=function(){return(ht&6)!==0},dt.observeVisibleRects=function(t,i,a,l){if(!Ka)throw Error(o(363));t=gc(t,i);var c=Gv(t,a,l).disconnect;return{disconnect:function(){c()}}},dt.shouldError=function(){return null},dt.shouldSuspend=function(){return!1},dt.startHostTransition=function(t,i,a,l){if(t.tag!==5)throw Error(o(476));var c=rp(t).queue;ip(t,c,i,Hs,a===null?s:function(){var h=rp(t);return h.next===null&&(h=t.alternate.memoizedState),ka(t,h.next.queue,{},Qn()),a(l)})},dt.updateContainer=function(t,i,a,l){var c=i.current,h=Qn();return Am(c,h,t,i,a,l),h},dt.updateContainerSync=function(t,i,a,l){return Am(i.current,2,t,i,a,l),2},dt},r.exports.default=r.exports,Object.defineProperty(r.exports,"__esModule",{value:!0})})(C0)),C0.exports}var P0;function Rw(){return P0||(P0=1,A0.exports=Cw()),A0.exports}var Pw=Rw();const Lw=Aw(Pw),vu={};let Iw=0;const Cu=r=>`${r[0].toUpperCase()}${r.slice(1)}`;function Dw(r){return r in vu}function Eh(r){return vu[r]}function Nw(r){if(typeof r=="function"){const e=`${Iw++}`;return vu[e]=r,e}else Object.assign(vu,r)}function Uw(r){const e=Lw(r);return e.injectIntoDevTools(),e}const E_=0,Fw=/^three(?=[A-Z])/;function T_(r,e){const n=Cu(r),s=Eh(n);if(r!=="primitive"&&!s)throw new Error(`R3F: ${n} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively`);if(r==="primitive"&&!e.object)throw new Error("R3F: Primitives without 'object' are invalid!");if(e.args!==void 0&&!Array.isArray(e.args))throw new Error("R3F: The args prop must be an array!")}function Ow(r,e,n){var s;return r=Dw(Cu(r))?r:r.replace(Fw,""),T_(r,e),r==="primitive"&&(s=e.object)!=null&&s.__r3f&&delete e.object.__r3f,mu(e.object,n,r,e)}function zw(r){if(!r.isHidden){var e;r.props.attach&&(e=r.parent)!=null&&e.object?_u(r.parent,r):Yn(r.object)&&(r.previousVisible=r.object.visible,r.object.visible=!1),r.isHidden=!0,Oo(r)}}function w_(r){if(r.isHidden){var e;if(r.props.attach&&(e=r.parent)!=null&&e.object)gu(r.parent,r);else if(Yn(r.object)){var n;r.object.visible=(n=r.previousVisible)!=null?n:!0}r.previousVisible=void 0,r.isHidden=!1,Oo(r)}}function Th(r,e,n){const s=e.root.getState();if(!(!r.parent&&r.object!==s.scene)){if(!e.object){var o,u;const f=Eh(Cu(e.type));e.object=(o=e.props.object)!=null?o:new f(...(u=e.props.args)!=null?u:[]),e.object.__r3f=e}if(Cs(e.object,e.props),e.props.attach)gu(r,e);else if(Yn(e.object)&&Yn(r.object)){const f=r.object.children.indexOf(n?.object);if(n&&f!==-1){const d=r.object.children.indexOf(e.object);if(d!==-1){r.object.children.splice(d,1);const p=d<f?f-1:f;r.object.children.splice(p,0,e.object)}else e.object.parent=r.object,r.object.children.splice(f,0,e.object),e.object.dispatchEvent({type:"added"}),r.object.dispatchEvent({type:"childadded",child:e.object})}else r.object.add(e.object)}for(const f of e.children)Th(e,f);Oo(e)}}function Kf(r,e){if(e){if(e.parent===r){const n=r.children.indexOf(e);n!==-1&&r.children.splice(n,1)}e.parent=r,r.children.push(e),Th(r,e)}}function L0(r,e,n){if(!e||!n)return;if(e.parent===r){const o=r.children.indexOf(e);o!==-1&&r.children.splice(o,1)}e.parent=r;const s=r.children.indexOf(n);s!==-1?r.children.splice(s,0,e):r.children.push(e),Th(r,e,n)}function A_(r){if(typeof r.dispose=="function"){const e=()=>{try{r.dispose()}catch{}};typeof IS_REACT_ACT_ENVIRONMENT<"u"?e():xr.unstable_scheduleCallback(xr.unstable_IdlePriority,e)}}function th(r,e,n){if(!e)return;const s=!!e.parent;e.parent=null;const o=r.children.indexOf(e);o!==-1&&r.children.splice(o,1),e.props.attach?_u(r,e):Yn(e.object)&&Yn(r.object)&&(r.object.remove(e.object),dw(Sh(e),e.object));const u=e.props.dispose!==null&&n!==!1;for(let d=e.children.length-1;d>=0;d--){const p=e.children[d];th(e,p,u)}if(e.children.length=0,delete e.object.__r3f,u&&e.type!=="primitive"&&e.object.type!=="Scene"&&A_(e.object),n===void 0&&s){var f;const d=(f=e.root)==null||f.getState==null?void 0:f.getState();d&&d.internal.frames===0&&d.invalidate()}}function Bw(r,e){for(const n of[r,r.alternate])if(n!==null)if(typeof n.ref=="function"){n.refCleanup==null||n.refCleanup();const s=n.ref(e);typeof s=="function"&&(n.refCleanup=s)}else n.ref&&(n.ref.current=e)}const Lo=[];function kw(){if(Lo.length!==0)try{Vw()}finally{Lo.length=0}}function Vw(){for(const[n]of Lo){const s=n.parent;if(s){n.props.attach?_u(s,n):Yn(n.object)&&Yn(s.object)&&s.object.remove(n.object);for(const o of n.children)o.props.attach?_u(n,o):Yn(o.object)&&Yn(n.object)&&n.object.remove(o.object)}n.isHidden&&w_(n),n.object.__r3f&&delete n.object.__r3f,n.type!=="primitive"&&A_(n.object)}for(const[n,s,o]of Lo){n.props=s;const u=n.parent;if(u){var r,e;const f=Eh(Cu(n.type)),d=n.object;n.object=(r=n.props.object)!=null?r:new f(...(e=n.props.args)!=null?e:[]),n.object.__r3f=n,Bw(o,n.object),fw(Sh(n),d,n.object),Cs(n.object,n.props),n.props.attach?gu(u,n):Yn(n.object)&&Yn(u.object)&&u.object.add(n.object);for(const p of n.children)p.props.attach?gu(n,p):Yn(p.object)&&Yn(n.object)&&n.object.add(p.object);Oo(n)}}}const Zf=()=>{},I0={};let iu=E_;function Hw(r){switch(r){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return w0;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return T0;case"message":switch(xr.unstable_getCurrentPriorityLevel()){case xr.unstable_ImmediatePriority:return w0;case xr.unstable_UserBlockingPriority:return T0;case xr.unstable_NormalPriority:case xr.unstable_LowPriority:return cu;case xr.unstable_IdlePriority:return bw;default:return cu}default:return cu}}function Gw(r){typeof queueMicrotask=="function"?queueMicrotask(r):typeof Promise<"u"?Promise.resolve().then(r).catch(e=>{setTimeout(()=>{throw e})}):setTimeout(r)}const Ma=Uw({isPrimaryRenderer:!1,warnsIfNotActing:!1,supportsMutation:!0,supportsPersistence:!1,supportsHydration:!1,createInstance:Ow,removeChild:th,appendChild:Kf,appendInitialChild:Kf,insertBefore:L0,appendChildToContainer(r,e){const n=r.getState().scene.__r3f;!e||!n||Kf(n,e)},removeChildFromContainer(r,e){const n=r.getState().scene.__r3f;!e||!n||th(n,e)},insertInContainerBefore(r,e,n){const s=r.getState().scene.__r3f;!e||!n||!s||L0(s,e,n)},getRootHostContext:()=>I0,getChildHostContext:()=>I0,commitUpdate(r,e,n,s,o){var u,f,d;T_(e,s);let p=!1;if((r.type==="primitive"&&n.object!==s.object||((u=s.args)==null?void 0:u.length)!==((f=n.args)==null?void 0:f.length)||(d=s.args)!=null&&d.some((m,g)=>{var _;return m!==((_=n.args)==null?void 0:_[g])}))&&(p=!0),p)Lo.push([r,Jd(s),o]);else{const m=sw(r,s),g=r.props.attach;r.props=Jd(s),g!==void 0?r.props.attach=g:delete r.props.attach,Object.keys(m).length&&Cs(r.object,m)}},finalizeInitialChildren:()=>!1,commitMount(){},getPublicInstance:r=>r?.object,prepareForCommit:()=>null,preparePortalMount:r=>mu(r.getState().scene,r,"",{}),resetAfterCommit:kw,shouldSetTextContent:()=>!1,clearContainer:()=>!1,hideInstance:zw,unhideInstance:w_,createTextInstance:Zf,hideTextInstance:Zf,unhideTextInstance:Zf,supportsMicrotasks:!0,scheduleMicrotask:Gw,scheduleTimeout:typeof setTimeout=="function"?setTimeout:void 0,cancelTimeout:typeof clearTimeout=="function"?clearTimeout:void 0,noTimeout:-1,getInstanceFromNode:()=>null,beforeActiveInstanceBlur(){},afterActiveInstanceBlur(){},detachDeletedInstance(){},prepareScopeUpdate(){},getInstanceFromScope:()=>null,shouldAttemptEagerTransition:()=>!1,trackSchedulerEvent:()=>{},resolveEventType:()=>null,resolveEventTimeStamp:()=>-1.1,requestPostPaintCallback(){},maySuspendCommit:()=>!1,preloadInstance:()=>!0,suspendInstance(){},waitForCommitToBeReady:()=>null,NotPendingTransition:null,HostTransitionContext:ct.createContext(null),setCurrentUpdatePriority(r){iu=r},getCurrentUpdatePriority(){return iu},resolveUpdatePriority(){var r;if(iu!==E_)return iu;const e=typeof window<"u"?(r=window.event)==null?void 0:r.type:void 0;return e===void 0?cu:Hw(e)},resetFormInstance(){},rendererPackageName:"@react-three/fiber",rendererVersion:ww.version,applyViewTransitionName(r,e,n){},restoreViewTransitionName(r,e){},cancelViewTransitionName(r,e,n){},cancelRootViewTransitionName(r){},restoreRootViewTransitionName(r){},InstanceMeasurement:null,measureInstance:r=>null,wasInstanceInViewport:r=>!0,hasInstanceChanged:(r,e)=>!1,hasInstanceAffectedParent:(r,e)=>!1,suspendOnActiveViewTransition(r,e){},startViewTransition(r,e,n,s,o,u,f,d,p,m,g){return s(),o(),g?.(),f(),null},startGestureTransition(r,e,n,s,o,u,f,d,p,m){return f(),d(),m?.(),null},stopViewTransition(r){},addViewTransitionFinishedListener(r,e){e()},createViewTransitionInstance:r=>null,getCurrentGestureOffset(r){throw new Error("startGestureTransition is not yet supported in react-three-fiber.")},cloneMutableInstance(r,e){return r},cloneMutableTextInstance(r){return r},cloneRootViewTransitionContainer(r){throw new Error("Not implemented.")},removeRootViewTransitionClone(r,e){throw new Error("Not implemented.")},createFragmentInstance:r=>null,updateFragmentInstanceFiber(r,e){},commitNewChildToFragmentInstance(r,e){},deleteChildFromFragmentInstance(r,e){},measureClonedInstance:r=>null,maySuspendCommitOnUpdate:(r,e,n)=>!1,maySuspendCommitInSyncRender:(r,e)=>!1,startSuspendingCommit:()=>null,getSuspendedCommitReason:(r,e)=>null}),Kr=new Map;function xu(r,e){const n=r.state;switch(e.type){case"use":return n.status==="disposed"?!1:(r.state={status:"open"},!0);case"unmount":return n.status==="disposed"?!1:(r.state={status:"closing",token:e.token},!0);case"dispose":return n.status!=="closing"||n.token!==e.token?!1:(r.state={status:"disposed"},!0)}}function Ww(r){const e=Kr.get(r),n=e?.fiber,s=e?.store;e&&console.warn("R3F.createRoot should only be called once!");const o=typeof reportError=="function"?reportError:console.error,u=s||xw(wh,R_),f=n||Ma.createContainer(u,Sw,null,!1,null,"",o,o,o,null),d=e||{fiber:f,store:u,state:{status:"open"},ready:hw(void 0),configuration:{},ownsRenderer:!1};e||Kr.set(r,d);let p=!1;return{get ready(){return d.ready},configure(m={}){if(!xu(d,{type:"use"}))return pw(new Error("R3F: Cannot configure a root after disposal has started."));const g=d.ready,{promise:_,resolve:x,reject:S}=mw();d.ready=_;const M=b=>{const v=u.getState();v.gl||(d.ownsRenderer=!Mh(m.gl),v.set({gl:b})),Ew(d,r,m),!d.unwatchDpr&&(m.dpr===void 0||Array.isArray(m.dpr))&&(d.unwatchDpr=Tw(d)),x(this)},T=()=>{try{var b;const v=(b=u.getState().gl)!=null?b:gw(r,m.gl);yh(v)?Promise.resolve(v).then(M).catch(S):M(v)}catch(v){S(v)}};return g.status==="pending"?g.then(T,S):T(),_},render(m){if(!xu(d,{type:"use"}))return u;if(!u.getState().gl&&d.ready.status==="fulfilled"&&this.configure(),d.ready.status==="rejected")throw d.ready.reason;const g=()=>{var _;if(d.state.status!=="open"||d.ready.status==="rejected")return;if(d.ready.status==="pending"){d.ready.then(g,o);return}const x=(_=d.configuration.previous)==null?void 0:_.onCreated,S=mt.jsx(Xw,{store:u,children:m,onCreated:x,rootElement:r});if(p){Ma.updateContainer(S,f,null,y0);return}p=!0,Ma.updateContainerSync(S,f,null,y0),Ma.flushSyncWork()};return g(),u},unmount(){Kr.get(r)===d&&qw(r)}}}function Xw({store:r,children:e,onCreated:n,rootElement:s}){return xh(()=>{const o=r.getState();o.set(u=>({internal:{...u.internal,active:!0}})),n&&n(o),r.getState().events.connected||o.events.connect==null||o.events.connect(s)},[]),mt.jsx(y_.Provider,{value:r,children:e})}function vo(r){try{return r()}catch(e){console.warn("[R3F] Error while unmounting root; teardown may be incomplete:",e)}}function qw(r,e){const n=Kr.get(r),s=Symbol("unmount");if(!n||!xu(n,{type:"unmount",token:s}))return;const o=()=>{var u;if(n.ready.status==="pending"){n.ready.then(o,o);return}if(!xu(n,{type:"dispose",token:s}))return;Kr.delete(r);const f=n.store.getState();f.internal.active=!1,vo(()=>n.unwatchDpr==null?void 0:n.unwatchDpr()),vo(()=>f.events.disconnect==null?void 0:f.events.disconnect()),(u=f.gl)!=null&&u.xr&&vo(()=>f.xr.disconnect()),f.scene&&vo(()=>iw(f.scene));const d=vo(()=>vw(f.gl,n.ownsRenderer));yh(d)&&d.then(()=>{})};Ma.updateContainer(null,n.fiber,null,()=>{n.state.status!=="closing"||n.state.token!==s||Ma.updateContainer(null,n.fiber,null,o)})}const Yw=new Set,jw=new Set,$w=new Set;function Qf(r,e){if(r.size)for(const{callback:n}of r.values())n(e)}function yo(r,e){switch(r){case"before":return Qf(Yw,e);case"after":return Qf(jw,e);case"tail":return Qf($w,e)}}let Jf,ed;function nh(r,e,n){let s=e.clock.getDelta();e.frameloop==="never"&&typeof r=="number"&&(s=r-e.clock.elapsedTime,e.clock.oldTime=e.clock.elapsedTime,e.clock.elapsedTime=r),Jf=e.internal.subscribers;for(let o=0;o<Jf.length;o++)ed=Jf[o],ed.ref.current(ed.store.getState(),s,n);return!e.internal.priority&&e.gl.render&&e.gl.render(e.scene,e.camera),e.internal.frames=Math.max(0,e.internal.frames-1),e.frameloop==="always"?1:e.internal.frames}let Su=!1,ih=!1,td,D0,ba;function C_(r){D0=requestAnimationFrame(C_),Su=!0,td=0,yo("before",r),ih=!0;for(const n of Kr.values()){var e;ba=n.store.getState(),ba.internal.active&&(ba.frameloop==="always"||ba.internal.frames>0)&&!((e=ba.gl.xr)!=null&&e.isPresenting)&&(td+=nh(r,ba))}if(ih=!1,yo("after",r),td===0)return yo("tail",r),Su=!1,cancelAnimationFrame(D0)}function wh(r,e=1){var n;if(!r)return Kr.forEach(s=>wh(s.store.getState(),e));(n=r.gl.xr)!=null&&n.isPresenting||!r.internal.active||r.frameloop==="never"||(e>1?r.internal.frames=Math.min(60,r.internal.frames+e):ih?r.internal.frames=2:r.internal.frames=1,Su||(Su=!0,requestAnimationFrame(C_)))}function R_(r,e=!0,n,s){if(e&&yo("before",r),n)nh(r,n,s);else for(const o of Kr.values())nh(r,o.store.getState());e&&yo("after",r)}const nd=r=>r.map(([e,n,s,o])=>`${e.toFixed(3)} * sin(TAU * ${n.toFixed(3)} * u + ${s.toFixed(3)} * v + ${o.toFixed(3)} * turn)`).join(" + "),P_=`
  uniform float cycles, phase, amp, bunch, turn;
  const float TAU = ${xS.toFixed(6)};
  float bend(float u, float v) {
    float x = u + ${ai.warp} * sin(TAU * ${ai.warpCycles} * u + ${ai.warpSpeed} * turn + phase);
    float angle = TAU * cycles * x + phase;
    float height = ${ai.calm} + ${ai.swell} * sin(TAU * ${ai.swellCycles} * u - ${ai.swellSpeed} * turn + phase);
    return height * (
      ${ai.main} * sin(angle + bunch * v - turn)
      + ${ai.detail} * sin(${ai.detailCycles} * angle - ${ai.detailBunch} * bunch * v + ${ai.detailSpeed} * turn + ${ai.detailPhase})
    );
  }
  float hand(float u, float v) { return ${nd(df.hand)}; }
  float press(float u, float v) { return 1.0 + ${nd(df.press)}; }
  float lift(float u, float v) {
    float away = (u - fract(${Ul.spread.toFixed(1)} * sin(${Ul.mix} * v))) / ${Ul.reach};
    return 1.0 - ${Ul.depth} * exp(-away * away);
  }
  float taper(float u, vec2 span) {
    return smoothstep(0.0, ${mg}, u - span.x) * smoothstep(0.0, ${mg}, span.y - u);
  }
  float load(float u, float v) { return 0.8 + ${nd(df.load)}; }
`;Nw({Mesh:nr,PlaneGeometry:Fo,ShaderMaterial:bi});const Ah=ct.createContext(null);function Kw(){const r=getComputedStyle(document.documentElement),e=n=>r.getPropertyValue(n).trim();return{sea:e("--spec-sea"),sky:e("--spec-sky"),faint:Number(e("--spec-faint"))}}const Zw=2,Qw=45,Jw=3,eA=1,id=(r,e)=>Math.sin(2*Math.PI*r/e);function bu(r){return document.querySelector(`[data-layer="${r}"]`)}const tA=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,nA=`
  uniform vec4 wiggle; // amp, cycles, turn, 1 when the body lies along x
  uniform float still;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    float along = mix(1.0 - uv.y, uv.x, wiggle.w);
    float free = abs(along - still);
    float push = wiggle.x * free * free * sin(${(2*Math.PI).toFixed(6)} * wiggle.y * free - wiggle.z);
    vec3 place = position + vec3(push * (1.0 - wiggle.w), push * wiggle.w, 0.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(place, 1.0);
  }
`,iA=`
  uniform sampler2D map;
  uniform float opacity, light;
  varying vec2 vUv;
  void main() {
    vec4 color = texture2D(map, vUv);
    gl_FragColor = vec4(color.rgb * light, color.a) * opacity;
  }
`,rA=`
  ${P_}
  uniform vec2 size;
  uniform float rough;
  attribute vec4 top, low;
  attribute float level;
  varying vec4 vTop, vLow;
  varying float vBelow, vShare;
  void main() {
    float crest = level + amp * bend(position.x, level) + rough * hand(position.x, level) / size.y;
    float y = mix(crest, 1.0, position.y);
    vTop = top;
    vLow = low;
    vBelow = (y - crest) * size.y;
    vShare = (y - level + amp) / (1.0 - level + amp);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x - 0.5, 0.5 - y, 0.0, 1.0);
  }
`,sA=`
  varying vec4 vTop, vLow;
  varying float vBelow, vShare;
  void main() {
    vec4 color = mix(vTop, vLow, clamp(vShare, 0.0, 1.0));
    float shown = color.a * smoothstep(0.0, 1.2, vBelow);
    gl_FragColor = vec4(color.rgb * shown, shown);
  }
`,aA=`
  ${P_}
  uniform vec2 size;
  uniform float width, rough, edge;
  attribute float level, shade, paint;
  attribute vec2 span;
  varying float vAcross, vHalf, vShown;
  vec2 at(float u) {
    return vec2(u, level + amp * bend(u, level)) * size + vec2(0.0, rough * hand(u, level));
  }
  void main() {
    float u = mix(max(span.x, 0.0), min(span.y, 1.0), position.x);
    vec2 here = at(u);
    vec2 along = normalize(at(u + 0.001) - at(u - 0.001));
    vHalf = 0.5 * width * (edge > 0.5 ? press(u, level) * lift(u, level) * taper(u, span) : 1.0);
    vAcross = position.y * (vHalf + 1.0);
    vShown = shade * load(u, paint);
    vec2 place = (here + vec2(-along.y, along.x) * vAcross) / size;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(place.x - 0.5, 0.5 - place.y, 0.0, 1.0);
  }
`,oA=`
  uniform vec3 color;
  uniform float edge;
  varying float vAcross, vHalf, vShown;
  void main() {
    // How much of this pixel is between the two sides: nothing where the line has no width.
    vec2 sides = clamp((vHalf + vec2(vAcross, -vAcross)) / (2.0 * edge) + 0.5, 0.0, 1.0);
    float shown = vShown * (sides.x + sides.y - 1.0);
    gl_FragColor = vec4(color * shown, shown);
  }
`,L_=`
  uniform vec3 line;
  uniform float strength, ratio;
  // How much a value changes over one CSS pixel.
  float perPixel(float value) { return max(length(vec2(dFdx(value), dFdy(value))) * ratio, 1e-6); }
  // A line of 1 CSS pixel, at a distance of "away" CSS pixels from the edge.
  vec4 stroke(float away) { return vec4(line, 1.0) * strength * clamp((1.0 - away) * ratio + 0.5, 0.0, 1.0); }
`,I_=`
  ${L_}
  varying vec2 vUv;
  void main() {
    vec2 side = min(vUv, 1.0 - vUv);
    gl_FragColor = stroke(min(side.x / perPixel(vUv.x), side.y / perPixel(vUv.y)));
  }
`,lA=`
  ${L_}
  varying float vBelow, vShare;
  void main() {
    gl_FragColor = stroke(min(vBelow, (1.0 - vShare) / perPixel(vShare)));
  }
`,Pi=r=>r.toFixed(5),uA=({beams:r,fade:e})=>`
  uniform vec3 color;
  uniform vec2 size, source;
  uniform float time;
  varying vec2 vUv;
  void main() {
    vec2 place = vec2(vUv.x, 1.0 - vUv.y);
    vec2 from = (place - source) * size;
    float angle = degrees(atan(from.x, from.y));
    float light = 0.0;
    ${r.map(({angle:n,spread:s,light:o},u)=>`
    light += ${Pi(o)} * (0.8 + 0.2 * sin(time * ${Pi(.21+.05*(u%4))} + ${Pi(u*2.4)}))
      * smoothstep(1.0, 0.0, abs(angle - ${Pi(n)} - 1.4 * sin(time * ${Pi(.09+.02*(u%3))} + ${Pi(u*1.9)})) / ${Pi(s)});`).join("")}
    float left = ${Pi(e[0][1])};
    ${e.slice(1).map(([n,s],o)=>`
    left = mix(left, ${Pi(s)}, clamp((place.y - ${Pi(e[o][0])}) / ${Pi(n-e[o][0])}, 0.0, 1.0));`).join("")}
    gl_FragColor = vec4(color, 1.0) * light * left;
  }
`,yu={transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1},Mo=r=>new Ot().setStyle(r,"").toArray(),D_=20,cA=5,fA=({sea:r,sky:e},n)=>Mo(n<D_?e:r);function Ch(r,e){const n=ct.useContext(Ah),s=Pa(u=>u.viewport.dpr),o=n&&e(n);return ct.useMemo(()=>n&&{line:{value:fA(n,r)},strength:{value:o},ratio:{value:s}},[n,r,o,s])}const dA=()=>1,N_=({faint:r})=>r,Mu=r=>r?"line":"paint";function Rh(r,e,n){const s=e.y-sh().scrollY;return e.width===0?r.visible=!1:(r.scale.set(e.width,e.height,1),r.position.x=e.x+e.width/2-n.width/2,r.position.y=n.height/2-s-e.height/2,r.rotation.z=0,r.visible=s<n.height+e.height/2&&s+e.height*1.5>0,r.visible)}const U_=(r,e,n)=>{const s=document.createElement("canvas");s.width=Math.round(r),s.height=Math.round(e);const o=s.getContext("2d");o&&(o.imageSmoothingQuality="high"),o?.drawImage(n,0,0,s.width,s.height);const u=new Fb(s);return u.premultiplyAlpha=!0,u},hA=({width:r,small:e},n)=>n.currentSrc.includes("-sm.")?e:r;function F_(r,e){const[n,s]=ct.useState(null);return ct.useEffect(()=>{const o=bu(r);if(!o)return;let u;const f=()=>{const[d,p]=e(o);o.naturalWidth===0||d===0||(u?.dispose(),u=U_(d,p,o),s(u))};return o.complete&&f(),o.addEventListener("load",f),()=>{o.removeEventListener("load",f),u?.dispose()}},[r,e]),n}function pA(r,e,n){const[s,o]=ct.useState(null),u=Pa(f=>f.viewport.dpr);return ct.useEffect(()=>{const f=bu(r);if(!f||e===0)return;const d=f.cloneNode(!0);d.removeAttribute("style"),d.setAttribute("width",`${e*u}`),d.setAttribute("height",`${n*u}`);let p,m=!1;const g=new Image,_=x=>{m||(p=U_(e*u,n*u,x),o(p))};return g.onload=()=>_(g),g.onerror=()=>_(document.createElement("canvas")),g.src=`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(d))}`,()=>{m=!0,p?.dispose()}},[r,e,n,u]),s}function Ph({layer:r,face:e=1,light:n=1,z:s,texture:o,whereabouts:u,time:f}){const d=ct.useRef(null),p=Ch(s,dA),m=ct.useMemo(()=>{const{amp:_=0,cycles:x=0,along:S="x",still:M=0}=r.wiggle??{};return{map:{value:o},opacity:{value:1},light:{value:n},wiggle:{value:[p?0:_,x,0,S==="x"?1:0]},still:{value:M},...p}},[o,r,n,p]);if(Po(({size:_})=>{if(!d.current)return;const x=f.current,{box:S,angle:M}=u(x);if(!Rh(d.current,S,_))return;const{position:T,rotation:b,scale:v,material:R}=d.current,{motion:I,period:P,reach:D,turn:N,root:F,wiggle:Y}=r,w=P>0?id(x,P):0,C=I==="bob"||I==="hover";if(v.x*=e,I==="drift"&&(T.x+=w*D*S.width),I==="hover"&&(T.x+=id(x,1.7*P)*.8*D*S.width),C&&(T.y+=w*D*S.height),b.z=M,N>0){const $=N*Math.PI/180*id(x,C?P*1.7:P),X=(.5-F[0])*S.width,ne=(F[1]-.5)*S.height;T.x+=X*Math.cos($)-ne*Math.sin($)-X,T.y+=X*Math.sin($)+ne*Math.cos($)-ne,b.z+=$}const{uniforms:O}=R;O.opacity.value=S.opacity,Y&&(O.wiggle.value[2]=2*Math.PI*x/Y.period)}),!o)return null;const g=r.wiggle?20:1;return mt.jsxs("mesh",{ref:d,name:r.name,"position-z":0,renderOrder:s,children:[mt.jsx("planeGeometry",{args:[1,1,g,g]}),mt.jsx("shaderMaterial",{vertexShader:nA,fragmentShader:p?I_:iA,uniforms:m,...yu},`${o.uuid} ${Mu(p)}`)]})}function mA({layer:r,box:e,time:n}){const s=ct.useCallback(u=>{const f=hA(r,u);return[f,f*r.height/r.width]},[r]),o=F_(r.name,s);return mt.jsx(Ph,{layer:r,z:r.z,texture:o,whereabouts:()=>({box:e,angle:0}),time:n})}function O_({creature:r,...e}){return"painting"in r?mt.jsx(gA,{creature:r,light:r.light,...e}):mt.jsx(_A,{creature:r,...e})}function gA({creature:r,light:e,box:{width:n,height:s},...o}){const u=Pa(p=>p.viewport.dpr),f=ct.useCallback(()=>[n*u,s*u],[n,s,u]),d=F_(r.name,f);return mt.jsx(Ph,{layer:r,face:k0(r),light:e,texture:d,...o})}function _A({creature:r,box:e,...n}){const s=pA(r.name,e.width,e.height);return mt.jsx(Ph,{layer:r,face:k0(r),texture:s,...n})}function vA({box:r,...e}){const{route:n}=e.creature,s=Pa(u=>u.size.width),o=u=>({box:n?{...r,x:ES(n,s,r.width,u)}:r,angle:0});return mt.jsx(O_,{box:r,whereabouts:o,...e})}function xA({rider:r,band:e,river:n,z:s,box:o,time:u}){const{start:f,crossing:d}=r.route,p=m=>{const g=(f+.1)/1.2+m/d,_=(g-Math.floor(g))*1.2-.1,x=B0(e,m,sh().metres),S=T=>n.y+MS(e,T,r.level,x)*n.height,M=(S(_+.02)-S(_-.02))/(.04*n.width);return{box:{...o,x:n.x+_*n.width-o.width/2,y:S(_)-o.height/2},angle:-Math.atan(M)}};return mt.jsx(O_,{creature:r,z:s,box:o,whereabouts:p,time:u})}const SA=192;function N0(r){const[e]=ct.useState(()=>{const n=[],s=[],o={};for(const{sides:f,columns:d=SA,values:p}of r()){const m=n.length/3;for(let g=0;g<=d;g++){for(const x of f){n.push(g/d,x,0);for(const[S,M]of Object.entries(p))(o[S]??={size:M.length,data:[]}).data.push(...M)}const _=m+g*2;g<d&&s.push(_,_+1,_+2,_+2,_+1,_+3)}}const u=new ir;u.setAttribute("position",new Ni(n,3));for(const[f,{size:d,data:p}]of Object.entries(o))u.setAttribute(f,new Ni(p,d));return u.setIndex(s),u});return ct.useEffect(()=>()=>e.dispose(),[e]),e}function bA({cycles:r,phase:e,amp:n,bunch:s}){return{cycles:{value:r},phase:{value:e},amp:{value:n},bunch:{value:s},turn:{value:0},size:{value:[1,1]}}}function fu({band:r,z:e,box:n,time:s}){const{fills:o,ink:u}=r,f=ct.useRef(null),d=ct.useRef(null),p=N0(()=>o.map(({at:x,color:S,low:M=S,opacity:T=1})=>({sides:[0,1],values:{level:[x],top:[...Mo(S),T],low:[...Mo(M),T]}}))),m=N0(()=>(u?.lines??[]).map(({v:x,span:S,strength:M},T)=>({sides:[-1,1],values:{level:[x],span:[...S],shade:[M],paint:[T%yS]}}))),g=Ch(e,N_),_=ct.useMemo(()=>({...bA(r),rough:{value:r.rough},color:{value:g?g.line.value:Mo(u?.color??"#000000")},width:{value:g?1:u?.width??0},edge:{value:g?.5:.8},...g}),[r,u,g]);return Po(({size:x})=>{for(const S of[f.current,d.current]){if(!S||!Rh(S,n,x))continue;const{uniforms:M}=S.material;M.turn.value=B0(r,s.current,sh().metres),M.size.value=[n.width,n.height]}}),mt.jsxs(mt.Fragment,{children:[o.length>0&&mt.jsx("mesh",{ref:f,geometry:p,renderOrder:e,frustumCulled:!1,children:mt.jsx("shaderMaterial",{vertexShader:rA,fragmentShader:g?lA:sA,uniforms:_,side:Li,...yu},Mu(g))}),u&&mt.jsx("mesh",{ref:d,geometry:m,renderOrder:e+.1,frustumCulled:!1,children:mt.jsx("shaderMaterial",{vertexShader:aA,fragmentShader:oA,uniforms:_,side:Li,...yu},Mu(g))})]})}function yA({rays:r,z:e,box:n,time:s}){const o=ct.useRef(null),u=ct.useMemo(()=>uA(r),[r]),f=Ch(e,N_),d=ct.useMemo(()=>({color:{value:Mo(r.color)},source:{value:r.source},size:{value:[1,1]},time:{value:0},...f}),[r,f]);return Po(({size:p})=>{if(!o.current||!Rh(o.current,n,p))return;const{uniforms:m}=o.current.material;m.time.value=s.current,m.size.value=[n.width,n.height]}),mt.jsxs("mesh",{ref:o,renderOrder:e,children:[mt.jsx("planeGeometry",{}),mt.jsx("shaderMaterial",{vertexShader:tA,fragmentShader:f?I_:u,uniforms:d,...yu},Mu(f))]})}function MA({index:r,boxes:e,time:n}){const{curtain:s,riders:o=[],body:u,head:f,rays:d,far:p=[],creatures:m=[]}=rh[r],g=D_+r*cA,_=(x,S)=>x.map((M,T)=>e[M.name]&&mt.jsx(vA,{creature:M,z:S+T/100,box:e[M.name],time:n},M.name));return mt.jsxs(mt.Fragment,{children:[s&&e[s.name]&&mt.jsx(fu,{band:s,z:g,box:e[s.name],time:n}),s&&o.map(x=>e[x.name]&&mt.jsx(xA,{rider:x,band:s,river:e[s.name],z:g+1,box:e[x.name],time:n},x.name)),d&&e.rays&&mt.jsx(yA,{rays:d,z:g+1.5,box:e.rays,time:n}),_(p,g+1.7),u&&e[u.name]&&mt.jsx(fu,{band:u,z:g+2,box:e[u.name],time:n}),f&&e[f.name]&&mt.jsx(fu,{band:f,z:g+2.5,box:e[f.name],time:n}),_(m,g+4)]})}const EA=rh.flatMap(TS);function U0(){const r={};for(const e of document.querySelectorAll("[data-layer]")){const{left:n,top:s,width:o,height:u}=e.getBoundingClientRect(),f=p=>Math.round(p*devicePixelRatio)/devicePixelRatio,d=f(s+window.scrollY);r[e.dataset.layer]={x:n,y:d,width:o,height:f(s+window.scrollY+u)-d,opacity:Number(e.style.opacity||1)}}return r}function TA({onLive:r,onFail:e}){const n=ct.useRef(0),s=Pa(g=>g.setSize),o=Pa(g=>g.setFrameloop),[u,f]=ct.useState(U0);ct.useEffect(()=>SS(()=>{}),[]),ct.useEffect(()=>{const g=()=>{s(document.documentElement.clientWidth,window.innerHeight),f(U0())},_=new ResizeObserver(g);return _.observe(document.body),window.addEventListener("resize",g),()=>{_.disconnect(),window.removeEventListener("resize",g)}},[s]);const d=ct.useRef({time:-1,frames:0}),p=ct.useContext(Ah);ct.useEffect(()=>{d.current={time:-1,frames:0}},[p]),ct.useEffect(()=>{const g=()=>{o(document.hidden?"never":"always"),d.current={time:-1,frames:0}};return document.addEventListener("visibilitychange",g),()=>document.removeEventListener("visibilitychange",g)},[o]);const m=ct.useRef(!1);return Po((g,_)=>{if(m.current&&(n.current+=Math.min(_,.1)),_>eA){d.current={time:-1,frames:0};return}const x=d.current;x.time+=_,x.time>0&&(x.frames+=1),!(x.time<Jw)&&(x.frames/x.time<Qw&&e(),d.current={time:0,frames:0})},-1),Po(({scene:g})=>{if(m.current)return;const _=new Set(g.children.map(({name:M})=>M)),x=gg.some(({name:M})=>{const T=bu(M);return T&&!(T.complete&&T.naturalWidth===0)&&!_.has(M)}),S=EA.some(M=>{if(_.has(M.name)||!(u[M.name]?.width>0))return!1;if(!("painting"in M))return!0;const T=bu(M.name);return T.complete&&T.naturalWidth>0});x||S||(m.current=!0,requestAnimationFrame(()=>r(!0)))}),mt.jsxs(mt.Fragment,{children:[bS.map(g=>u[g.name]&&mt.jsx(fu,{band:g,z:g.z,box:u[g.name],time:n},g.name)),rh.map(({id:g},_)=>mt.jsx(MA,{index:_,boxes:u,time:n},g)),gg.map(g=>u[g.name]&&mt.jsx(mA,{layer:g,box:u[g.name],time:n},g.name))]})}function RA({spec:r,onLive:e,onFail:n}){const s=ct.useRef(null),[o,u]=ct.useState(null);return ct.useEffect(()=>{if(!s.current)return;const f=document.createElement("canvas");s.current.append(f),f.addEventListener("webglcontextlost",n);const d=Ww(f);let p=!1;return d.configure({orthographic:!0,flat:!0,gl:{antialias:!1},dpr:Math.min(window.devicePixelRatio||1,Zw),camera:{position:[0,0,100],near:1,far:200,zoom:1},size:{width:document.documentElement.clientWidth,height:window.innerHeight,top:0,left:0}}).then(()=>{p||u(d)}).catch(n),()=>{p=!0,f.removeEventListener("webglcontextlost",n),e(!1),d.unmount(),f.remove()}},[e,n]),ct.useEffect(()=>{o?.render(mt.jsx(Ah.Provider,{value:r?Kw():null,children:mt.jsx(TA,{onLive:e,onFail:n})}))},[o,r,e,n]),mt.jsx("div",{ref:s,className:"scene","aria-hidden":"true"})}export{RA as default};
