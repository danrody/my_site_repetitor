(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Du="171",mm=0,yh=1,_m=2,ad=1,gm=2,Pi=3,cr=0,En=1,Ii=2,rr=0,Ss=1,xh=2,Sh=3,Mh=4,vm=5,Pr=100,ym=101,xm=102,Sm=103,Mm=104,Tm=200,Em=201,bm=202,wm=203,yc=204,xc=205,Am=206,Cm=207,Rm=208,Pm=209,Dm=210,Lm=211,Im=212,Um=213,Om=214,Sc=0,Mc=1,Tc=2,Ds=3,Ec=4,bc=5,wc=6,Ac=7,od=0,Nm=1,Fm=2,sr=0,km=1,Bm=2,zm=3,Hm=4,Vm=5,Gm=6,Wm=7,ld=300,Ls=301,Is=302,Cc=303,Rc=304,pl=306,Pc=1e3,Lr=1001,Dc=1002,pi=1003,Xm=1004,Za=1005,xi=1006,El=1007,Ir=1008,zi=1009,cd=1010,ud=1011,Ca=1012,Lu=1013,Gr=1014,Oi=1015,Ba=1016,Iu=1017,Uu=1018,Us=1020,hd=35902,fd=1021,dd=1022,di=1023,pd=1024,md=1025,Ms=1026,Os=1027,_d=1028,Ou=1029,gd=1030,Nu=1031,Fu=1033,Io=33776,Uo=33777,Oo=33778,No=33779,Lc=35840,Ic=35841,Uc=35842,Oc=35843,Nc=36196,Fc=37492,kc=37496,Bc=37808,zc=37809,Hc=37810,Vc=37811,Gc=37812,Wc=37813,Xc=37814,Yc=37815,Zc=37816,qc=37817,$c=37818,jc=37819,Kc=37820,Jc=37821,Fo=36492,Qc=36494,tu=36495,vd=36283,eu=36284,nu=36285,iu=36286,Ym=3200,Zm=3201,qm=0,$m=1,Ji="",Qn="srgb",Ns="srgb-linear",$o="linear",ge="srgb",jr=7680,Th=519,jm=512,Km=513,Jm=514,yd=515,Qm=516,t_=517,e_=518,n_=519,Eh=35044,bh="300 es",Ni=2e3,jo=2001;class Xs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bl=Math.PI/180,ru=180/Math.PI;function za(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[r&255]+en[r>>8&255]+en[r>>16&255]+en[r>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function se(r,t,e){return Math.max(t,Math.min(e,r))}function i_(r,t){return(r%t+t)%t}function wl(r,t,e){return(1-e)*r+e*t}function js(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function xn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class Wt{constructor(t=0,e=0){Wt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,n,i,s,a,o,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){const d=this.elements;return d[0]=t,d[1]=i,d[2]=o,d[3]=e,d[4]=s,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],m=n[7],h=n[2],u=n[5],p=n[8],_=i[0],v=i[3],f=i[6],x=i[1],S=i[4],g=i[7],E=i[2],A=i[5],b=i[8];return s[0]=a*_+o*x+l*E,s[3]=a*v+o*S+l*A,s[6]=a*f+o*g+l*b,s[1]=c*_+d*x+m*E,s[4]=c*v+d*S+m*A,s[7]=c*f+d*g+m*b,s[2]=h*_+u*x+p*E,s[5]=h*v+u*S+p*A,s[8]=h*f+u*g+p*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-n*s*d+n*o*l+i*s*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],m=d*a-o*c,h=o*l-d*s,u=c*s-a*l,p=e*m+n*h+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return t[0]=m*_,t[1]=(i*c-d*n)*_,t[2]=(o*n-i*a)*_,t[3]=h*_,t[4]=(d*e-i*l)*_,t[5]=(i*s-o*e)*_,t[6]=u*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Al.makeScale(t,e)),this}rotate(t){return this.premultiply(Al.makeRotation(-t)),this}translate(t,e){return this.premultiply(Al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Al=new jt;function xd(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Ko(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function r_(){const r=Ko("canvas");return r.style.display="block",r}const wh={};function ps(r){r in wh||(wh[r]=!0,console.warn(r))}function s_(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function a_(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function o_(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ah=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function l_(){const r={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ge&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(i.r=Ts(i.r),i.g=Ts(i.g),i.b=Ts(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ji?$o:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ns]:{primaries:t,whitePoint:n,transfer:$o,toXYZ:Ah,fromXYZ:Ch,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qn},outputColorSpaceConfig:{drawingBufferColorSpace:Qn}},[Qn]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:Ah,fromXYZ:Ch,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qn}}}),r}const ue=l_();function ki(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ts(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Kr;class c_{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Kr===void 0&&(Kr=Ko("canvas")),Kr.width=t.width,Kr.height=t.height;const n=Kr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Kr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ko("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=ki(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ki(e[n]/255)*255):e[n]=ki(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let u_=0;class Sd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=za(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Cl(i[a].image)):s.push(Cl(i[a]))}else s=Cl(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Cl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?c_.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let h_=0;class bn extends Xs{constructor(t=bn.DEFAULT_IMAGE,e=bn.DEFAULT_MAPPING,n=Lr,i=Lr,s=xi,a=Ir,o=di,l=zi,c=bn.DEFAULT_ANISOTROPY,d=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=za(),this.name="",this.source=new Sd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ld)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pc:t.x=t.x-Math.floor(t.x);break;case Lr:t.x=t.x<0?0:1;break;case Dc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pc:t.y=t.y-Math.floor(t.y);break;case Lr:t.y=t.y<0?0:1;break;case Dc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=ld;bn.DEFAULT_ANISOTROPY=1;class Oe{constructor(t=0,e=0,n=0,i=1){Oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],d=l[4],m=l[8],h=l[1],u=l[5],p=l[9],_=l[2],v=l[6],f=l[10];if(Math.abs(d-h)<.01&&Math.abs(m-_)<.01&&Math.abs(p-v)<.01){if(Math.abs(d+h)<.1&&Math.abs(m+_)<.1&&Math.abs(p+v)<.1&&Math.abs(c+u+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,g=(u+1)/2,E=(f+1)/2,A=(d+h)/4,b=(m+_)/4,w=(p+v)/4;return S>g&&S>E?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=A/n,s=b/n):g>E?g<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(g),n=A/i,s=w/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=b/s,i=w/s),this.set(n,i,s,e),this}let x=Math.sqrt((v-p)*(v-p)+(m-_)*(m-_)+(h-d)*(h-d));return Math.abs(x)<.001&&(x=1),this.x=(v-p)/x,this.y=(m-_)/x,this.z=(h-d)/x,this.w=Math.acos((c+u+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class f_ extends Xs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new bn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Sd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wr extends f_{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Md extends bn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pi,this.minFilter=pi,this.wrapR=Lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class d_ extends bn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pi,this.minFilter=pi,this.wrapR=Lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ha{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],d=n[i+2],m=n[i+3];const h=s[a+0],u=s[a+1],p=s[a+2],_=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=m;return}if(o===1){t[e+0]=h,t[e+1]=u,t[e+2]=p,t[e+3]=_;return}if(m!==_||l!==h||c!==u||d!==p){let v=1-o;const f=l*h+c*u+d*p+m*_,x=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){const E=Math.sqrt(S),A=Math.atan2(E,f*x);v=Math.sin(v*A)/E,o=Math.sin(o*A)/E}const g=o*x;if(l=l*v+h*g,c=c*v+u*g,d=d*v+p*g,m=m*v+_*g,v===1-o){const E=1/Math.sqrt(l*l+c*c+d*d+m*m);l*=E,c*=E,d*=E,m*=E}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],d=n[i+3],m=s[a],h=s[a+1],u=s[a+2],p=s[a+3];return t[e]=o*p+d*m+l*u-c*h,t[e+1]=l*p+d*h+c*m-o*u,t[e+2]=c*p+d*u+o*h-l*m,t[e+3]=d*p-o*m-l*h-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(i/2),m=o(s/2),h=l(n/2),u=l(i/2),p=l(s/2);switch(a){case"XYZ":this._x=h*d*m+c*u*p,this._y=c*u*m-h*d*p,this._z=c*d*p+h*u*m,this._w=c*d*m-h*u*p;break;case"YXZ":this._x=h*d*m+c*u*p,this._y=c*u*m-h*d*p,this._z=c*d*p-h*u*m,this._w=c*d*m+h*u*p;break;case"ZXY":this._x=h*d*m-c*u*p,this._y=c*u*m+h*d*p,this._z=c*d*p+h*u*m,this._w=c*d*m-h*u*p;break;case"ZYX":this._x=h*d*m-c*u*p,this._y=c*u*m+h*d*p,this._z=c*d*p-h*u*m,this._w=c*d*m+h*u*p;break;case"YZX":this._x=h*d*m+c*u*p,this._y=c*u*m+h*d*p,this._z=c*d*p-h*u*m,this._w=c*d*m-h*u*p;break;case"XZY":this._x=h*d*m-c*u*p,this._y=c*u*m-h*d*p,this._z=c*d*p+h*u*m,this._w=c*d*m+h*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],m=e[10],h=n+o+m;if(h>0){const u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(d-l)*u,this._y=(s-c)*u,this._z=(a-i)*u}else if(n>o&&n>m){const u=2*Math.sqrt(1+n-o-m);this._w=(d-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(s+c)/u}else if(o>m){const u=2*Math.sqrt(1+o-n-m);this._w=(s-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+d)/u}else{const u=2*Math.sqrt(1+m-n-o);this._w=(a-i)/u,this._x=(s+c)/u,this._y=(l+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+a*o+i*c-s*l,this._y=i*d+a*l+s*o-n*c,this._z=s*d+a*c+n*l-i*o,this._w=a*d-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),m=Math.sin((1-e)*d)/c,h=Math.sin(e*d)/c;return this._w=a*m+this._w*h,this._x=n*m+this._x*h,this._y=i*m+this._y*h,this._z=s*m+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(t=0,e=0,n=0){W.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),d=2*(o*e-s*i),m=2*(s*n-a*e);return this.x=e+l*c+a*m-o*d,this.y=n+l*d+o*c-s*m,this.z=i+l*m+s*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rl.copy(this).projectOnVector(t),this.sub(Rl)}reflect(t){return this.sub(Rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rl=new W,Rh=new Ha;class Va{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,li):li.fromBufferAttribute(s,a),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(t.matrixWorld),this.union(qa)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),$a.subVectors(this.max,Ks),Jr.subVectors(t.a,Ks),Qr.subVectors(t.b,Ks),ts.subVectors(t.c,Ks),Xi.subVectors(Qr,Jr),Yi.subVectors(ts,Qr),gr.subVectors(Jr,ts);let e=[0,-Xi.z,Xi.y,0,-Yi.z,Yi.y,0,-gr.z,gr.y,Xi.z,0,-Xi.x,Yi.z,0,-Yi.x,gr.z,0,-gr.x,-Xi.y,Xi.x,0,-Yi.y,Yi.x,0,-gr.y,gr.x,0];return!Pl(e,Jr,Qr,ts,$a)||(e=[1,0,0,0,1,0,0,0,1],!Pl(e,Jr,Qr,ts,$a))?!1:(ja.crossVectors(Xi,Yi),e=[ja.x,ja.y,ja.z],Pl(e,Jr,Qr,ts,$a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const bi=[new W,new W,new W,new W,new W,new W,new W,new W],li=new W,qa=new Va,Jr=new W,Qr=new W,ts=new W,Xi=new W,Yi=new W,gr=new W,Ks=new W,$a=new W,ja=new W,vr=new W;function Pl(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){vr.fromArray(r,s);const o=i.x*Math.abs(vr.x)+i.y*Math.abs(vr.y)+i.z*Math.abs(vr.z),l=t.dot(vr),c=e.dot(vr),d=n.dot(vr);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const p_=new Va,Js=new W,Dl=new W;class Ga{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):p_.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);const e=Js.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Js,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(Dl)),this.expandByPoint(Js.copy(t.center).sub(Dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wi=new W,Ll=new W,Ka=new W,Zi=new W,Il=new W,Ja=new W,Ul=new W;class ku{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ll.copy(t).add(e).multiplyScalar(.5),Ka.copy(e).sub(t).normalize(),Zi.copy(this.origin).sub(Ll);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Ka),o=Zi.dot(this.direction),l=-Zi.dot(Ka),c=Zi.lengthSq(),d=Math.abs(1-a*a);let m,h,u,p;if(d>0)if(m=a*l-o,h=a*o-l,p=s*d,m>=0)if(h>=-p)if(h<=p){const _=1/d;m*=_,h*=_,u=m*(m+a*h+2*o)+h*(a*m+h+2*l)+c}else h=s,m=Math.max(0,-(a*h+o)),u=-m*m+h*(h+2*l)+c;else h=-s,m=Math.max(0,-(a*h+o)),u=-m*m+h*(h+2*l)+c;else h<=-p?(m=Math.max(0,-(-a*s+o)),h=m>0?-s:Math.min(Math.max(-s,-l),s),u=-m*m+h*(h+2*l)+c):h<=p?(m=0,h=Math.min(Math.max(-s,-l),s),u=h*(h+2*l)+c):(m=Math.max(0,-(a*s+o)),h=m>0?s:Math.min(Math.max(-s,-l),s),u=-m*m+h*(h+2*l)+c);else h=a>0?-s:s,m=Math.max(0,-(a*h+o)),u=-m*m+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),i&&i.copy(Ll).addScaledVector(Ka,h),u}intersectSphere(t,e){wi.subVectors(t.center,this.origin);const n=wi.dot(this.direction),i=wi.dot(wi)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),d>=0?(s=(t.min.y-h.y)*d,a=(t.max.y-h.y)*d):(s=(t.max.y-h.y)*d,a=(t.min.y-h.y)*d),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),m>=0?(o=(t.min.z-h.z)*m,l=(t.max.z-h.z)*m):(o=(t.max.z-h.z)*m,l=(t.min.z-h.z)*m),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,n,i,s){Il.subVectors(e,t),Ja.subVectors(n,t),Ul.crossVectors(Il,Ja);let a=this.direction.dot(Ul),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zi.subVectors(this.origin,t);const l=o*this.direction.dot(Ja.crossVectors(Zi,Ja));if(l<0)return null;const c=o*this.direction.dot(Il.cross(Zi));if(c<0||l+c>a)return null;const d=-o*Zi.dot(Ul);return d<0?null:this.at(d/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Re{constructor(t,e,n,i,s,a,o,l,c,d,m,h,u,p,_,v){Re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,d,m,h,u,p,_,v)}set(t,e,n,i,s,a,o,l,c,d,m,h,u,p,_,v){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=m,f[14]=h,f[3]=u,f[7]=p,f[11]=_,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/es.setFromMatrixColumn(t,0).length(),s=1/es.setFromMatrixColumn(t,1).length(),a=1/es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(s),m=Math.sin(s);if(t.order==="XYZ"){const h=a*d,u=a*m,p=o*d,_=o*m;e[0]=l*d,e[4]=-l*m,e[8]=c,e[1]=u+p*c,e[5]=h-_*c,e[9]=-o*l,e[2]=_-h*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){const h=l*d,u=l*m,p=c*d,_=c*m;e[0]=h+_*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*m,e[5]=a*d,e[9]=-o,e[2]=u*o-p,e[6]=_+h*o,e[10]=a*l}else if(t.order==="ZXY"){const h=l*d,u=l*m,p=c*d,_=c*m;e[0]=h-_*o,e[4]=-a*m,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*d,e[9]=_-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const h=a*d,u=a*m,p=o*d,_=o*m;e[0]=l*d,e[4]=p*c-u,e[8]=h*c+_,e[1]=l*m,e[5]=_*c+h,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const h=a*l,u=a*c,p=o*l,_=o*c;e[0]=l*d,e[4]=_-h*m,e[8]=p*m+u,e[1]=m,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=u*m+p,e[10]=h-_*m}else if(t.order==="XZY"){const h=a*l,u=a*c,p=o*l,_=o*c;e[0]=l*d,e[4]=-m,e[8]=c*d,e[1]=h*m+_,e[5]=a*d,e[9]=u*m-p,e[2]=p*m-u,e[6]=o*d,e[10]=_*m+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(m_,t,__)}lookAt(t,e,n){const i=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),qi.crossVectors(n,Un),qi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),qi.crossVectors(n,Un)),qi.normalize(),Qa.crossVectors(Un,qi),i[0]=qi.x,i[4]=Qa.x,i[8]=Un.x,i[1]=qi.y,i[5]=Qa.y,i[9]=Un.y,i[2]=qi.z,i[6]=Qa.z,i[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],m=n[5],h=n[9],u=n[13],p=n[2],_=n[6],v=n[10],f=n[14],x=n[3],S=n[7],g=n[11],E=n[15],A=i[0],b=i[4],w=i[8],y=i[12],M=i[1],P=i[5],N=i[9],B=i[13],Y=i[2],j=i[6],K=i[10],$=i[14],G=i[3],Q=i[7],k=i[11],ht=i[15];return s[0]=a*A+o*M+l*Y+c*G,s[4]=a*b+o*P+l*j+c*Q,s[8]=a*w+o*N+l*K+c*k,s[12]=a*y+o*B+l*$+c*ht,s[1]=d*A+m*M+h*Y+u*G,s[5]=d*b+m*P+h*j+u*Q,s[9]=d*w+m*N+h*K+u*k,s[13]=d*y+m*B+h*$+u*ht,s[2]=p*A+_*M+v*Y+f*G,s[6]=p*b+_*P+v*j+f*Q,s[10]=p*w+_*N+v*K+f*k,s[14]=p*y+_*B+v*$+f*ht,s[3]=x*A+S*M+g*Y+E*G,s[7]=x*b+S*P+g*j+E*Q,s[11]=x*w+S*N+g*K+E*k,s[15]=x*y+S*B+g*$+E*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],m=t[6],h=t[10],u=t[14],p=t[3],_=t[7],v=t[11],f=t[15];return p*(+s*l*m-i*c*m-s*o*h+n*c*h+i*o*u-n*l*u)+_*(+e*l*u-e*c*h+s*a*h-i*a*u+i*c*d-s*l*d)+v*(+e*c*m-e*o*u-s*a*m+n*a*u+s*o*d-n*c*d)+f*(-i*o*d-e*l*m+e*o*h+i*a*m-n*a*h+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],m=t[9],h=t[10],u=t[11],p=t[12],_=t[13],v=t[14],f=t[15],x=m*v*c-_*h*c+_*l*u-o*v*u-m*l*f+o*h*f,S=p*h*c-d*v*c-p*l*u+a*v*u+d*l*f-a*h*f,g=d*_*c-p*m*c+p*o*u-a*_*u-d*o*f+a*m*f,E=p*m*l-d*_*l-p*o*h+a*_*h+d*o*v-a*m*v,A=e*x+n*S+i*g+s*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/A;return t[0]=x*b,t[1]=(_*h*s-m*v*s-_*i*u+n*v*u+m*i*f-n*h*f)*b,t[2]=(o*v*s-_*l*s+_*i*c-n*v*c-o*i*f+n*l*f)*b,t[3]=(m*l*s-o*h*s-m*i*c+n*h*c+o*i*u-n*l*u)*b,t[4]=S*b,t[5]=(d*v*s-p*h*s+p*i*u-e*v*u-d*i*f+e*h*f)*b,t[6]=(p*l*s-a*v*s-p*i*c+e*v*c+a*i*f-e*l*f)*b,t[7]=(a*h*s-d*l*s+d*i*c-e*h*c-a*i*u+e*l*u)*b,t[8]=g*b,t[9]=(p*m*s-d*_*s-p*n*u+e*_*u+d*n*f-e*m*f)*b,t[10]=(a*_*s-p*o*s+p*n*c-e*_*c-a*n*f+e*o*f)*b,t[11]=(d*o*s-a*m*s-d*n*c+e*m*c+a*n*u-e*o*u)*b,t[12]=E*b,t[13]=(d*_*i-p*m*i+p*n*h-e*_*h-d*n*v+e*m*v)*b,t[14]=(p*o*i-a*_*i-p*n*l+e*_*l+a*n*v-e*o*v)*b,t[15]=(a*m*i-d*o*i+d*n*l-e*m*l-a*n*h+e*o*h)*b,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,d=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,d*o+n,d*l-i*a,0,c*l-i*o,d*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,d=a+a,m=o+o,h=s*c,u=s*d,p=s*m,_=a*d,v=a*m,f=o*m,x=l*c,S=l*d,g=l*m,E=n.x,A=n.y,b=n.z;return i[0]=(1-(_+f))*E,i[1]=(u+g)*E,i[2]=(p-S)*E,i[3]=0,i[4]=(u-g)*A,i[5]=(1-(h+f))*A,i[6]=(v+x)*A,i[7]=0,i[8]=(p+S)*b,i[9]=(v-x)*b,i[10]=(1-(h+_))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=es.set(i[0],i[1],i[2]).length();const a=es.set(i[4],i[5],i[6]).length(),o=es.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],ci.copy(this);const c=1/s,d=1/a,m=1/o;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=d,ci.elements[5]*=d,ci.elements[6]*=d,ci.elements[8]*=m,ci.elements[9]*=m,ci.elements[10]*=m,e.setFromRotationMatrix(ci),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=Ni){const l=this.elements,c=2*s/(e-t),d=2*s/(n-i),m=(e+t)/(e-t),h=(n+i)/(n-i);let u,p;if(o===Ni)u=-(a+s)/(a-s),p=-2*a*s/(a-s);else if(o===jo)u=-a/(a-s),p=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=Ni){const l=this.elements,c=1/(e-t),d=1/(n-i),m=1/(a-s),h=(e+t)*c,u=(n+i)*d;let p,_;if(o===Ni)p=(a+s)*m,_=-2*m;else if(o===jo)p=s*m,_=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=_,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const es=new W,ci=new Re,m_=new W(0,0,0),__=new W(1,1,1),qi=new W,Qa=new W,Un=new W,Ph=new Re,Dh=new Ha;class Hi{constructor(t=0,e=0,n=0,i=Hi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],d=i[9],m=i[2],h=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-se(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ph,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hi.DEFAULT_ORDER="XYZ";class Td{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let g_=0;const Lh=new W,ns=new Ha,Ai=new Re,to=new W,Qs=new W,v_=new W,y_=new Ha,Ih=new W(1,0,0),Uh=new W(0,1,0),Oh=new W(0,0,1),Nh={type:"added"},x_={type:"removed"},is={type:"childadded",child:null},Ol={type:"childremoved",child:null};class vn extends Xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g_++}),this.uuid=za(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vn.DEFAULT_UP.clone();const t=new W,e=new Hi,n=new Ha,i=new W(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Re},normalMatrix:{value:new jt}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=vn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Td,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(Ih,t)}rotateY(t){return this.rotateOnAxis(Uh,t)}rotateZ(t){return this.rotateOnAxis(Oh,t)}translateOnAxis(t,e){return Lh.copy(t).applyQuaternion(this.quaternion),this.position.add(Lh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ih,t)}translateY(t){return this.translateOnAxis(Uh,t)}translateZ(t){return this.translateOnAxis(Oh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?to.copy(t):to.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Qs,to,this.up):Ai.lookAt(to,Qs,this.up),this.quaternion.setFromRotationMatrix(Ai),i&&(Ai.extractRotation(i.matrixWorld),ns.setFromRotationMatrix(Ai),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nh),is.child=t,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(x_),Ol.child=t,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nh),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,v_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,y_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const m=l[c];s(t.shapes,m)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),m=a(t.shapes),h=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),m.length>0&&(n.shapes=m),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}vn.DEFAULT_UP=new W(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ui=new W,Ci=new W,Nl=new W,Ri=new W,rs=new W,ss=new W,Fh=new W,Fl=new W,kl=new W,Bl=new W,zl=new Oe,Hl=new Oe,Vl=new Oe;class fi{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ui.subVectors(t,e),i.cross(ui);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){ui.subVectors(i,e),Ci.subVectors(n,e),Nl.subVectors(t,e);const a=ui.dot(ui),o=ui.dot(Ci),l=ui.dot(Nl),c=Ci.dot(Ci),d=Ci.dot(Nl),m=a*c-o*o;if(m===0)return s.set(0,0,0),null;const h=1/m,u=(c*l-o*d)*h,p=(a*d-o*l)*h;return s.set(1-u-p,p,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ri.x),l.addScaledVector(a,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return zl.setScalar(0),Hl.setScalar(0),Vl.setScalar(0),zl.fromBufferAttribute(t,e),Hl.fromBufferAttribute(t,n),Vl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(zl,s.x),a.addScaledVector(Hl,s.y),a.addScaledVector(Vl,s.z),a}static isFrontFacing(t,e,n,i){return ui.subVectors(n,e),Ci.subVectors(t,e),ui.cross(Ci).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ui.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return fi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return fi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return fi.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return fi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return fi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;rs.subVectors(i,n),ss.subVectors(s,n),Fl.subVectors(t,n);const l=rs.dot(Fl),c=ss.dot(Fl);if(l<=0&&c<=0)return e.copy(n);kl.subVectors(t,i);const d=rs.dot(kl),m=ss.dot(kl);if(d>=0&&m<=d)return e.copy(i);const h=l*m-d*c;if(h<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(n).addScaledVector(rs,a);Bl.subVectors(t,s);const u=rs.dot(Bl),p=ss.dot(Bl);if(p>=0&&u<=p)return e.copy(s);const _=u*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(ss,o);const v=d*p-u*m;if(v<=0&&m-d>=0&&u-p>=0)return Fh.subVectors(s,i),o=(m-d)/(m-d+(u-p)),e.copy(i).addScaledVector(Fh,o);const f=1/(v+_+h);return a=_*f,o=h*f,e.copy(n).addScaledVector(rs,a).addScaledVector(ss,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},eo={h:0,s:0,l:0};function Gl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class he{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=i_(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Gl(a,s,t+1/3),this.g=Gl(a,s,t),this.b=Gl(a,s,t-1/3)}return ue.toWorkingColorSpace(this,i),this}setStyle(t,e=Qn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qn){const n=Ed[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qn){return ue.fromWorkingColorSpace(nn.copy(this),t),Math.round(se(nn.r*255,0,255))*65536+Math.round(se(nn.g*255,0,255))*256+Math.round(se(nn.b*255,0,255))}getHexString(t=Qn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(nn.copy(this),e);const n=nn.r,i=nn.g,s=nn.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const m=a-o;switch(c=d<=.5?m/(a+o):m/(2-a-o),a){case n:l=(i-s)/m+(i<s?6:0);break;case i:l=(s-n)/m+2;break;case s:l=(n-i)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=Qn){ue.fromWorkingColorSpace(nn.copy(this),t);const e=nn.r,n=nn.g,i=nn.b;return t!==Qn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(eo);const n=wl($i.h,eo.h,e),i=wl($i.s,eo.s,e),s=wl($i.l,eo.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new he;he.NAMES=Ed;let S_=0;class Ys extends Xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:S_++}),this.uuid=za(),this.name="",this.type="Material",this.blending=Ss,this.side=cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=xc,this.blendEquation=Pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jr,this.stencilZFail=jr,this.stencilZPass=jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(n.blending=this.blending),this.side!==cr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yc&&(n.blendSrc=this.blendSrc),this.blendDst!==xc&&(n.blendDst=this.blendDst),this.blendEquation!==Pr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Th&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==jr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==jr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Wa extends Ys{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=od,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ke=new W,no=new Wt;class mi{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Eh,this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)no.fromBufferAttribute(this,e),no.applyMatrix3(t),this.setXY(e,no.x,no.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=js(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=js(e,this.array)),e}setX(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=js(e,this.array)),e}setY(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=js(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=js(e,this.array)),e}setW(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),i=xn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),i=xn(i,this.array),s=xn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Eh&&(t.usage=this.usage),t}}class bd extends mi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class wd extends mi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class He extends mi{constructor(t,e,n){super(new Float32Array(t),e,n)}}let M_=0;const Kn=new Re,Wl=new vn,as=new W,On=new Va,ta=new Va,qe=new W;class Dn extends Xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M_++}),this.uuid=za(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xd(t)?wd:bd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return Wl.lookAt(t),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new He(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Va);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];On.setFromBufferAttribute(s),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ga);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];ta.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(On.min,ta.min),On.expandByPoint(qe),qe.addVectors(On.max,ta.max),On.expandByPoint(qe)):(On.expandByPoint(ta.min),On.expandByPoint(ta.max))}On.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)qe.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(qe));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)qe.fromBufferAttribute(o,c),l&&(as.fromBufferAttribute(t,c),qe.add(as)),i=Math.max(i,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mi(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<n.count;w++)o[w]=new W,l[w]=new W;const c=new W,d=new W,m=new W,h=new Wt,u=new Wt,p=new Wt,_=new W,v=new W;function f(w,y,M){c.fromBufferAttribute(n,w),d.fromBufferAttribute(n,y),m.fromBufferAttribute(n,M),h.fromBufferAttribute(s,w),u.fromBufferAttribute(s,y),p.fromBufferAttribute(s,M),d.sub(c),m.sub(c),u.sub(h),p.sub(h);const P=1/(u.x*p.y-p.x*u.y);isFinite(P)&&(_.copy(d).multiplyScalar(p.y).addScaledVector(m,-u.y).multiplyScalar(P),v.copy(m).multiplyScalar(u.x).addScaledVector(d,-p.x).multiplyScalar(P),o[w].add(_),o[y].add(_),o[M].add(_),l[w].add(v),l[y].add(v),l[M].add(v))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let w=0,y=x.length;w<y;++w){const M=x[w],P=M.start,N=M.count;for(let B=P,Y=P+N;B<Y;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const S=new W,g=new W,E=new W,A=new W;function b(w){E.fromBufferAttribute(i,w),A.copy(E);const y=o[w];S.copy(y),S.sub(E.multiplyScalar(E.dot(y))).normalize(),g.crossVectors(A,y);const P=g.dot(l[w])<0?-1:1;a.setXYZW(w,S.x,S.y,S.z,P)}for(let w=0,y=x.length;w<y;++w){const M=x[w],P=M.start,N=M.count;for(let B=P,Y=P+N;B<Y;B+=3)b(t.getX(B+0)),b(t.getX(B+1)),b(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);const i=new W,s=new W,a=new W,o=new W,l=new W,c=new W,d=new W,m=new W;if(t)for(let h=0,u=t.count;h<u;h+=3){const p=t.getX(h+0),_=t.getX(h+1),v=t.getX(h+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,v),d.subVectors(a,s),m.subVectors(i,s),d.cross(m),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,v),o.add(d),l.add(d),c.add(d),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let h=0,u=e.count;h<u;h+=3)i.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),d.subVectors(a,s),m.subVectors(i,s),d.cross(m),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,l){const c=o.array,d=o.itemSize,m=o.normalized,h=new c.constructor(l.length*d);let u=0,p=0;for(let _=0,v=l.length;_<v;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*d;for(let f=0;f<d;f++)h[p++]=c[u++]}return new mi(h,d,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Dn,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let d=0,m=c.length;d<m;d++){const h=c[d],u=t(h,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let m=0,h=c.length;m<h;m++){const u=c[m];d.push(u.toJSON(t.data))}d.length>0&&(i[l]=d,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(e))}const s=t.morphAttributes;for(const c in s){const d=[],m=s[c];for(let h=0,u=m.length;h<u;h++)d.push(m[h].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,d=a.length;c<d;c++){const m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kh=new Re,yr=new ku,io=new Ga,Bh=new W,ro=new W,so=new W,ao=new W,Xl=new W,oo=new W,zh=new W,lo=new W;class ii extends vn{constructor(t=new Dn,e=new Wa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){oo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=o[l],m=s[l];d!==0&&(Xl.fromBufferAttribute(m,t),a?oo.addScaledVector(Xl,d):oo.addScaledVector(Xl.sub(e),d))}e.add(oo)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(s),yr.copy(t.ray).recast(t.near),!(io.containsPoint(yr.origin)===!1&&(yr.intersectSphere(io,Bh)===null||yr.origin.distanceToSquared(Bh)>(t.far-t.near)**2))&&(kh.copy(s).invert(),yr.copy(t.ray).applyMatrix4(kh),!(n.boundingBox!==null&&yr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yr)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,m=s.attributes.normal,h=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=h.length;p<_;p++){const v=h[p],f=a[v.materialIndex],x=Math.max(v.start,u.start),S=Math.min(o.count,Math.min(v.start+v.count,u.start+u.count));for(let g=x,E=S;g<E;g+=3){const A=o.getX(g),b=o.getX(g+1),w=o.getX(g+2);i=co(this,f,t,n,c,d,m,A,b,w),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=v.materialIndex,e.push(i))}}else{const p=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let v=p,f=_;v<f;v+=3){const x=o.getX(v),S=o.getX(v+1),g=o.getX(v+2);i=co(this,a,t,n,c,d,m,x,S,g),i&&(i.faceIndex=Math.floor(v/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=h.length;p<_;p++){const v=h[p],f=a[v.materialIndex],x=Math.max(v.start,u.start),S=Math.min(l.count,Math.min(v.start+v.count,u.start+u.count));for(let g=x,E=S;g<E;g+=3){const A=g,b=g+1,w=g+2;i=co(this,f,t,n,c,d,m,A,b,w),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=v.materialIndex,e.push(i))}}else{const p=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let v=p,f=_;v<f;v+=3){const x=v,S=v+1,g=v+2;i=co(this,a,t,n,c,d,m,x,S,g),i&&(i.faceIndex=Math.floor(v/3),e.push(i))}}}}function T_(r,t,e,n,i,s,a,o){let l;if(t.side===En?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===cr,o),l===null)return null;lo.copy(o),lo.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(lo);return c<e.near||c>e.far?null:{distance:c,point:lo.clone(),object:r}}function co(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,ro),r.getVertexPosition(l,so),r.getVertexPosition(c,ao);const d=T_(r,t,e,n,ro,so,ao,zh);if(d){const m=new W;fi.getBarycoord(zh,ro,so,ao,m),i&&(d.uv=fi.getInterpolatedAttribute(i,o,l,c,m,new Wt)),s&&(d.uv1=fi.getInterpolatedAttribute(s,o,l,c,m,new Wt)),a&&(d.normal=fi.getInterpolatedAttribute(a,o,l,c,m,new W),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new W,materialIndex:0};fi.getNormal(ro,so,ao,h.normal),d.face=h,d.barycoord=m}return d}class Xa extends Dn{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],d=[],m=[];let h=0,u=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(d,3)),this.setAttribute("uv",new He(m,2));function p(_,v,f,x,S,g,E,A,b,w,y){const M=g/b,P=E/w,N=g/2,B=E/2,Y=A/2,j=b+1,K=w+1;let $=0,G=0;const Q=new W;for(let k=0;k<K;k++){const ht=k*P-B;for(let Et=0;Et<j;Et++){const Vt=Et*M-N;Q[_]=Vt*x,Q[v]=ht*S,Q[f]=Y,c.push(Q.x,Q.y,Q.z),Q[_]=0,Q[v]=0,Q[f]=A>0?1:-1,d.push(Q.x,Q.y,Q.z),m.push(Et/b),m.push(1-k/w),$+=1}}for(let k=0;k<w;k++)for(let ht=0;ht<b;ht++){const Et=h+ht+j*k,Vt=h+ht+j*(k+1),nt=h+(ht+1)+j*(k+1),ut=h+(ht+1)+j*k;l.push(Et,Vt,ut),l.push(Vt,nt,ut),G+=6}o.addGroup(u,G,y),u+=G,h+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xa(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Fs(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function dn(r){const t={};for(let e=0;e<r.length;e++){const n=Fs(r[e]);for(const i in n)t[i]=n[i]}return t}function E_(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Ad(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const b_={clone:Fs,merge:dn};var w_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ur extends Ys{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w_,this.fragmentShader=A_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=E_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Cd extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=Ni}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ji=new W,Hh=new Wt,Vh=new Wt;class ti extends Cd{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ru*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ru*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,Hh,Vh),e.subVectors(Vh,Hh)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(bl*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const os=-90,ls=1;class C_ extends vn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ti(os,ls,t,e);i.layers=this.layers,this.add(i);const s=new ti(os,ls,t,e);s.layers=this.layers,this.add(s);const a=new ti(os,ls,t,e);a.layers=this.layers,this.add(a);const o=new ti(os,ls,t,e);o.layers=this.layers,this.add(o);const l=new ti(os,ls,t,e);l.layers=this.layers,this.add(l);const c=new ti(os,ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,d]=this.children,m=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,d),t.setRenderTarget(m,h,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Rd extends bn{constructor(t,e,n,i,s,a,o,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:Ls,super(t,e,n,i,s,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class R_ extends Wr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Rd(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Xa(5,5,5),s=new ur({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:rr});s.uniforms.tEquirect.value=e;const a=new ii(i,s),o=e.minFilter;return e.minFilter===Ir&&(e.minFilter=xi),new C_(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}class P_ extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Yl=new W,D_=new W,L_=new jt;class br{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Yl.subVectors(n,e).cross(D_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Yl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||L_.getNormalMatrix(t),i=this.coplanarPoint(Yl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xr=new Ga,uo=new W;class Pd{constructor(t=new br,e=new br,n=new br,i=new br,s=new br,a=new br){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ni){const n=this.planes,i=t.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],d=i[5],m=i[6],h=i[7],u=i[8],p=i[9],_=i[10],v=i[11],f=i[12],x=i[13],S=i[14],g=i[15];if(n[0].setComponents(l-s,h-c,v-u,g-f).normalize(),n[1].setComponents(l+s,h+c,v+u,g+f).normalize(),n[2].setComponents(l+a,h+d,v+p,g+x).normalize(),n[3].setComponents(l-a,h-d,v-p,g-x).normalize(),n[4].setComponents(l-o,h-m,v-_,g-S).normalize(),e===Ni)n[5].setComponents(l+o,h+m,v+_,g+S).normalize();else if(e===jo)n[5].setComponents(o,m,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(t){return xr.center.set(0,0,0),xr.radius=.7071067811865476,xr.applyMatrix4(t.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(uo.x=i.normal.x>0?t.max.x:t.min.x,uo.y=i.normal.y>0?t.max.y:t.min.y,uo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(uo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Dd extends Ys{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Jo=new W,Qo=new W,Gh=new Re,ea=new ku,ho=new Ga,Zl=new W,Wh=new W;class I_ extends vn{constructor(t=new Dn,e=new Dd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Jo.fromBufferAttribute(e,i-1),Qo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Jo.distanceTo(Qo);t.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(i),ho.radius+=s,t.ray.intersectsSphere(ho)===!1)return;Gh.copy(i).invert(),ea.copy(t.ray).applyMatrix4(Gh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=n.index,h=n.attributes.position;if(d!==null){const u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=u,v=p-1;_<v;_+=c){const f=d.getX(_),x=d.getX(_+1),S=fo(this,t,ea,l,f,x);S&&e.push(S)}if(this.isLineLoop){const _=d.getX(p-1),v=d.getX(u),f=fo(this,t,ea,l,_,v);f&&e.push(f)}}else{const u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=u,v=p-1;_<v;_+=c){const f=fo(this,t,ea,l,_,_+1);f&&e.push(f)}if(this.isLineLoop){const _=fo(this,t,ea,l,p-1,u);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function fo(r,t,e,n,i,s){const a=r.geometry.attributes.position;if(Jo.fromBufferAttribute(a,i),Qo.fromBufferAttribute(a,s),e.distanceSqToSegment(Jo,Qo,Zl,Wh)>n)return;Zl.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Zl);if(!(l<t.near||l>t.far))return{distance:l,point:Wh.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const Xh=new W,Yh=new W;class U_ extends I_{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Xh.fromBufferAttribute(e,i),Yh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Xh.distanceTo(Yh);t.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ld extends Ys{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Zh=new Re,su=new ku,po=new Ga,mo=new W;class O_ extends vn{constructor(t=new Dn,e=new Ld){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(i),po.radius+=s,t.ray.intersectsSphere(po)===!1)return;Zh.copy(i).invert(),su.copy(t.ray).applyMatrix4(Zh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,m=n.attributes.position;if(c!==null){const h=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=h,_=u;p<_;p++){const v=c.getX(p);mo.fromBufferAttribute(m,v),qh(mo,v,l,i,t,e,this)}}else{const h=Math.max(0,a.start),u=Math.min(m.count,a.start+a.count);for(let p=h,_=u;p<_;p++)mo.fromBufferAttribute(m,p),qh(mo,p,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function qh(r,t,e,n,i,s,a){const o=su.distanceSqToPoint(r);if(o<e){const l=new W;su.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class sa extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Id extends bn{constructor(t,e,n,i,s,a,o,l,c,d=Ms){if(d!==Ms&&d!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Ms&&(n=Gr),n===void 0&&d===Os&&(n=Us),super(null,i,s,a,o,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:pi,this.minFilter=l!==void 0?l:pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Wi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);const d=n[i],h=n[i+1]-d,u=(a-d)/h;return(i+u)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new Wt:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new W,i=[],s=[],a=[],o=new W,l=new Re;for(let u=0;u<=t;u++){const p=u/t;i[u]=this.getTangentAt(p,new W)}s[0]=new W,a[0]=new W;let c=Number.MAX_VALUE;const d=Math.abs(i[0].x),m=Math.abs(i[0].y),h=Math.abs(i[0].z);d<=c&&(c=d,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(se(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(i[u],s[u])}if(e===!0){let u=Math.acos(se(s[0].dot(s[t]),-1,1));u/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(u=-u);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],u*p)),a[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ud extends Wi{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Wt){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),m=Math.sin(this.aRotation),h=l-this.aX,u=c-this.aY;l=h*d-u*m+this.aX,c=h*m+u*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class N_ extends Ud{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Bu(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,d,m){let h=(a-s)/c-(o-s)/(c+d)+(o-a)/d,u=(o-a)/d-(l-a)/(d+m)+(l-o)/m;h*=d,u*=d,i(a,o,h,u)},calc:function(s){const a=s*s,o=a*s;return r+t*s+e*a+n*o}}}const _o=new W,ql=new Bu,$l=new Bu,jl=new Bu;class Od extends Wi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new W){const n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,d;this.closed||o>0?c=i[(o-1)%s]:(_o.subVectors(i[0],i[1]).add(i[0]),c=_o);const m=i[o%s],h=i[(o+1)%s];if(this.closed||o+2<s?d=i[(o+2)%s]:(_o.subVectors(i[s-1],i[s-2]).add(i[s-1]),d=_o),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(m),u),_=Math.pow(m.distanceToSquared(h),u),v=Math.pow(h.distanceToSquared(d),u);_<1e-4&&(_=1),p<1e-4&&(p=_),v<1e-4&&(v=_),ql.initNonuniformCatmullRom(c.x,m.x,h.x,d.x,p,_,v),$l.initNonuniformCatmullRom(c.y,m.y,h.y,d.y,p,_,v),jl.initNonuniformCatmullRom(c.z,m.z,h.z,d.z,p,_,v)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(c.x,m.x,h.x,d.x,this.tension),$l.initCatmullRom(c.y,m.y,h.y,d.y,this.tension),jl.initCatmullRom(c.z,m.z,h.z,d.z,this.tension));return n.set(ql.calc(l),$l.calc(l),jl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new W().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function $h(r,t,e,n,i){const s=(n-t)*.5,a=(i-e)*.5,o=r*r,l=r*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*r+e}function F_(r,t){const e=1-r;return e*e*t}function k_(r,t){return 2*(1-r)*r*t}function B_(r,t){return r*r*t}function pa(r,t,e,n){return F_(r,t)+k_(r,e)+B_(r,n)}function z_(r,t){const e=1-r;return e*e*e*t}function H_(r,t){const e=1-r;return 3*e*e*r*t}function V_(r,t){return 3*(1-r)*r*r*t}function G_(r,t){return r*r*r*t}function ma(r,t,e,n,i){return z_(r,t)+H_(r,e)+V_(r,n)+G_(r,i)}class W_ extends Wi{constructor(t=new Wt,e=new Wt,n=new Wt,i=new Wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Wt){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ma(t,i.x,s.x,a.x,o.x),ma(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class X_ extends Wi{constructor(t=new W,e=new W,n=new W,i=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new W){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ma(t,i.x,s.x,a.x,o.x),ma(t,i.y,s.y,a.y,o.y),ma(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Y_ extends Wi{constructor(t=new Wt,e=new Wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Wt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Z_ extends Wi{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class q_ extends Wi{constructor(t=new Wt,e=new Wt,n=new Wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Wt){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(pa(t,i.x,s.x,a.x),pa(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nd extends Wi{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(pa(t,i.x,s.x,a.x),pa(t,i.y,s.y,a.y),pa(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $_ extends Wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Wt){const n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],d=i[a>i.length-2?i.length-1:a+1],m=i[a>i.length-3?i.length-1:a+2];return n.set($h(o,l.x,c.x,d.x,m.x),$h(o,l.y,c.y,d.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Wt().fromArray(i))}return this}}var j_=Object.freeze({__proto__:null,ArcCurve:N_,CatmullRomCurve3:Od,CubicBezierCurve:W_,CubicBezierCurve3:X_,EllipseCurve:Ud,LineCurve:Y_,LineCurve3:Z_,QuadraticBezierCurve:q_,QuadraticBezierCurve3:Nd,SplineCurve:$_});class zu extends Dn{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],a=[];o(i),c(n),d(),this.setAttribute("position",new He(s,3)),this.setAttribute("normal",new He(s.slice(),3)),this.setAttribute("uv",new He(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const S=new W,g=new W,E=new W;for(let A=0;A<e.length;A+=3)u(e[A+0],S),u(e[A+1],g),u(e[A+2],E),l(S,g,E,x)}function l(x,S,g,E){const A=E+1,b=[];for(let w=0;w<=A;w++){b[w]=[];const y=x.clone().lerp(g,w/A),M=S.clone().lerp(g,w/A),P=A-w;for(let N=0;N<=P;N++)N===0&&w===A?b[w][N]=y:b[w][N]=y.clone().lerp(M,N/P)}for(let w=0;w<A;w++)for(let y=0;y<2*(A-w)-1;y++){const M=Math.floor(y/2);y%2===0?(h(b[w][M+1]),h(b[w+1][M]),h(b[w][M])):(h(b[w][M+1]),h(b[w+1][M+1]),h(b[w+1][M]))}}function c(x){const S=new W;for(let g=0;g<s.length;g+=3)S.x=s[g+0],S.y=s[g+1],S.z=s[g+2],S.normalize().multiplyScalar(x),s[g+0]=S.x,s[g+1]=S.y,s[g+2]=S.z}function d(){const x=new W;for(let S=0;S<s.length;S+=3){x.x=s[S+0],x.y=s[S+1],x.z=s[S+2];const g=v(x)/2/Math.PI+.5,E=f(x)/Math.PI+.5;a.push(g,1-E)}p(),m()}function m(){for(let x=0;x<a.length;x+=6){const S=a[x+0],g=a[x+2],E=a[x+4],A=Math.max(S,g,E),b=Math.min(S,g,E);A>.9&&b<.1&&(S<.2&&(a[x+0]+=1),g<.2&&(a[x+2]+=1),E<.2&&(a[x+4]+=1))}}function h(x){s.push(x.x,x.y,x.z)}function u(x,S){const g=x*3;S.x=t[g+0],S.y=t[g+1],S.z=t[g+2]}function p(){const x=new W,S=new W,g=new W,E=new W,A=new Wt,b=new Wt,w=new Wt;for(let y=0,M=0;y<s.length;y+=9,M+=6){x.set(s[y+0],s[y+1],s[y+2]),S.set(s[y+3],s[y+4],s[y+5]),g.set(s[y+6],s[y+7],s[y+8]),A.set(a[M+0],a[M+1]),b.set(a[M+2],a[M+3]),w.set(a[M+4],a[M+5]),E.copy(x).add(S).add(g).divideScalar(3);const P=v(E);_(A,M+0,x,P),_(b,M+2,S,P),_(w,M+4,g,P)}}function _(x,S,g,E){E<0&&x.x===1&&(a[S]=x.x-1),g.x===0&&g.z===0&&(a[S]=E/2/Math.PI+.5)}function v(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zu(t.vertices,t.indices,t.radius,t.details)}}class Hu extends zu{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hu(t.radius,t.detail)}}class ml extends Dn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,d=l+1,m=t/o,h=e/l,u=[],p=[],_=[],v=[];for(let f=0;f<d;f++){const x=f*h-a;for(let S=0;S<c;S++){const g=S*m-s;p.push(g,-x,0),_.push(0,0,1),v.push(S/o),v.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){const S=x+c*f,g=x+c*(f+1),E=x+1+c*(f+1),A=x+1+c*f;u.push(S,g,A),u.push(g,E,A)}this.setIndex(u),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(_,3)),this.setAttribute("uv",new He(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ml(t.width,t.height,t.widthSegments,t.heightSegments)}}class Vu extends Dn{constructor(t=1,e=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);const o=[],l=[],c=[],d=[],m=new W,h=new W,u=new W,p=new W,_=new W,v=new W,f=new W;for(let S=0;S<=n;++S){const g=S/n*s*Math.PI*2;x(g,s,a,t,u),x(g+.01,s,a,t,p),v.subVectors(p,u),f.addVectors(p,u),_.crossVectors(v,f),f.crossVectors(_,v),_.normalize(),f.normalize();for(let E=0;E<=i;++E){const A=E/i*Math.PI*2,b=-e*Math.cos(A),w=e*Math.sin(A);m.x=u.x+(b*f.x+w*_.x),m.y=u.y+(b*f.y+w*_.y),m.z=u.z+(b*f.z+w*_.z),l.push(m.x,m.y,m.z),h.subVectors(m,u).normalize(),c.push(h.x,h.y,h.z),d.push(S/n),d.push(E/i)}}for(let S=1;S<=n;S++)for(let g=1;g<=i;g++){const E=(i+1)*(S-1)+(g-1),A=(i+1)*S+(g-1),b=(i+1)*S+g,w=(i+1)*(S-1)+g;o.push(E,A,w),o.push(A,b,w)}this.setIndex(o),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(d,2));function x(S,g,E,A,b){const w=Math.cos(S),y=Math.sin(S),M=E/g*S,P=Math.cos(M);b.x=A*(2+P)*.5*w,b.y=A*(2+P)*y*.5,b.z=A*Math.sin(M)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vu(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class Gu extends Dn{constructor(t=new Nd(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new W,l=new W,c=new Wt;let d=new W;const m=[],h=[],u=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2));function _(){for(let S=0;S<e;S++)v(S);v(s===!1?e:0),x(),f()}function v(S){d=t.getPointAt(S/e,d);const g=a.normals[S],E=a.binormals[S];for(let A=0;A<=i;A++){const b=A/i*Math.PI*2,w=Math.sin(b),y=-Math.cos(b);l.x=y*g.x+w*E.x,l.y=y*g.y+w*E.y,l.z=y*g.z+w*E.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,m.push(o.x,o.y,o.z)}}function f(){for(let S=1;S<=e;S++)for(let g=1;g<=i;g++){const E=(i+1)*(S-1)+(g-1),A=(i+1)*S+(g-1),b=(i+1)*S+g,w=(i+1)*(S-1)+g;p.push(E,A,w),p.push(A,b,w)}}function x(){for(let S=0;S<=e;S++)for(let g=0;g<=i;g++)c.x=S/e,c.y=g/i,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Gu(new j_[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class K_ extends Ys{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ym,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class J_ extends Ys{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Q_ extends Cd{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class tg extends ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class eg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=jh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=jh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function jh(){return performance.now()}class ng extends U_{constructor(t=10,e=10,n=4473924,i=8947848){n=new he(n),i=new he(i);const s=e/2,a=t/e,o=t/2,l=[],c=[];for(let h=0,u=0,p=-o;h<=e;h++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);const _=h===s?n:i;_.toArray(c,u),u+=3,_.toArray(c,u),u+=3,_.toArray(c,u),u+=3,_.toArray(c,u),u+=3}const d=new Dn;d.setAttribute("position",new He(l,3)),d.setAttribute("color",new He(c,3));const m=new Dd({vertexColors:!0,toneMapped:!1});super(d,m),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function Kh(r,t,e,n){const i=ig(n);switch(e){case fd:return r*t;case pd:return r*t;case md:return r*t*2;case _d:return r*t/i.components*i.byteLength;case Ou:return r*t/i.components*i.byteLength;case gd:return r*t*2/i.components*i.byteLength;case Nu:return r*t*2/i.components*i.byteLength;case dd:return r*t*3/i.components*i.byteLength;case di:return r*t*4/i.components*i.byteLength;case Fu:return r*t*4/i.components*i.byteLength;case Io:case Uo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Oo:case No:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ic:case Oc:return Math.max(r,16)*Math.max(t,8)/4;case Lc:case Uc:return Math.max(r,8)*Math.max(t,8)/2;case Nc:case Fc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case kc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case zc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Zc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case qc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case $c:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case jc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Kc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Fo:case Qc:case tu:return Math.ceil(r/4)*Math.ceil(t/4)*16;case vd:case eu:return Math.ceil(r/4)*Math.ceil(t/4)*8;case nu:case iu:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ig(r){switch(r){case zi:case cd:return{byteLength:1,components:1};case Ca:case ud:case Ba:return{byteLength:2,components:1};case Iu:case Uu:return{byteLength:2,components:4};case Gr:case Lu:case Oi:return{byteLength:4,components:1};case hd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Du}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Du);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fd(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function rg(r){const t=new WeakMap;function e(o,l){const c=o.array,d=o.usage,m=c.byteLength,h=r.createBuffer();r.bindBuffer(l,h),r.bufferData(l,c,d),o.onUploadCallback();let u;if(c instanceof Float32Array)u=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=r.HALF_FLOAT:u=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=r.SHORT;else if(c instanceof Uint32Array)u=r.UNSIGNED_INT;else if(c instanceof Int32Array)u=r.INT;else if(c instanceof Int8Array)u=r.BYTE;else if(c instanceof Uint8Array)u=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,c){const d=l.array,m=l.updateRanges;if(r.bindBuffer(c,o),m.length===0)r.bufferSubData(c,0,d);else{m.sort((u,p)=>u.start-p.start);let h=0;for(let u=1;u<m.length;u++){const p=m[h],_=m[u];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++h,m[h]=_)}m.length=h+1;for(let u=0,p=m.length;u<p;u++){const _=m[u];r.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ag=`#ifdef USE_ALPHAHASH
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
#endif`,og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hg=`#ifdef USE_AOMAP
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
#endif`,fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dg=`#ifdef USE_BATCHING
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
#endif`,pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vg=`#ifdef USE_IRIDESCENCE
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
#endif`,yg=`#ifdef USE_BUMPMAP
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
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cg=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Rg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pg=`vec3 transformedNormal = objectNormal;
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
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Og="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yg=`#ifdef USE_GRADIENTMAP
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
}`,Zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jg=`uniform bool receiveShadow;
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
#endif`,Kg=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,Jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,iv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rv=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif`,sv=`#if defined( RE_IndirectDiffuse )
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
#endif`,av=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ov=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pv=`#if defined( USE_POINTS_UV )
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
#endif`,mv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_v=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xv=`#ifdef USE_MORPHTARGETS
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
#endif`,Sv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Av=`#ifdef USE_NORMALMAP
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
#endif`,Cv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Iv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gv=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Wv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xv=`#ifdef USE_SKINNING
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
#endif`,Yv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zv=`#ifdef USE_SKINNING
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
#endif`,qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$v=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jv=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Qv=`#ifdef USE_TRANSMISSION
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const r0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s0=`uniform sampler2D t2D;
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`#include <common>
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
}`,h0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,f0=`#define DISTANCE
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
}`,d0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`uniform float scale;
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
}`,g0=`uniform vec3 diffuse;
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
}`,v0=`#include <common>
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
}`,y0=`uniform vec3 diffuse;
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
}`,x0=`#define LAMBERT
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
}`,S0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,M0=`#define MATCAP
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
}`,T0=`#define MATCAP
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
}`,E0=`#define NORMAL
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
}`,b0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,w0=`#define PHONG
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
}`,A0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,C0=`#define STANDARD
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
}`,R0=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,P0=`#define TOON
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
}`,D0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,L0=`uniform float size;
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
}`,I0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,O0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,N0=`uniform float rotation;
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
}`,F0=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:sg,alphahash_pars_fragment:ag,alphamap_fragment:og,alphamap_pars_fragment:lg,alphatest_fragment:cg,alphatest_pars_fragment:ug,aomap_fragment:hg,aomap_pars_fragment:fg,batching_pars_vertex:dg,batching_vertex:pg,begin_vertex:mg,beginnormal_vertex:_g,bsdfs:gg,iridescence_fragment:vg,bumpmap_pars_fragment:yg,clipping_planes_fragment:xg,clipping_planes_pars_fragment:Sg,clipping_planes_pars_vertex:Mg,clipping_planes_vertex:Tg,color_fragment:Eg,color_pars_fragment:bg,color_pars_vertex:wg,color_vertex:Ag,common:Cg,cube_uv_reflection_fragment:Rg,defaultnormal_vertex:Pg,displacementmap_pars_vertex:Dg,displacementmap_vertex:Lg,emissivemap_fragment:Ig,emissivemap_pars_fragment:Ug,colorspace_fragment:Og,colorspace_pars_fragment:Ng,envmap_fragment:Fg,envmap_common_pars_fragment:kg,envmap_pars_fragment:Bg,envmap_pars_vertex:zg,envmap_physical_pars_fragment:Kg,envmap_vertex:Hg,fog_vertex:Vg,fog_pars_vertex:Gg,fog_fragment:Wg,fog_pars_fragment:Xg,gradientmap_pars_fragment:Yg,lightmap_pars_fragment:Zg,lights_lambert_fragment:qg,lights_lambert_pars_fragment:$g,lights_pars_begin:jg,lights_toon_fragment:Jg,lights_toon_pars_fragment:Qg,lights_phong_fragment:tv,lights_phong_pars_fragment:ev,lights_physical_fragment:nv,lights_physical_pars_fragment:iv,lights_fragment_begin:rv,lights_fragment_maps:sv,lights_fragment_end:av,logdepthbuf_fragment:ov,logdepthbuf_pars_fragment:lv,logdepthbuf_pars_vertex:cv,logdepthbuf_vertex:uv,map_fragment:hv,map_pars_fragment:fv,map_particle_fragment:dv,map_particle_pars_fragment:pv,metalnessmap_fragment:mv,metalnessmap_pars_fragment:_v,morphinstance_vertex:gv,morphcolor_vertex:vv,morphnormal_vertex:yv,morphtarget_pars_vertex:xv,morphtarget_vertex:Sv,normal_fragment_begin:Mv,normal_fragment_maps:Tv,normal_pars_fragment:Ev,normal_pars_vertex:bv,normal_vertex:wv,normalmap_pars_fragment:Av,clearcoat_normal_fragment_begin:Cv,clearcoat_normal_fragment_maps:Rv,clearcoat_pars_fragment:Pv,iridescence_pars_fragment:Dv,opaque_fragment:Lv,packing:Iv,premultiplied_alpha_fragment:Uv,project_vertex:Ov,dithering_fragment:Nv,dithering_pars_fragment:Fv,roughnessmap_fragment:kv,roughnessmap_pars_fragment:Bv,shadowmap_pars_fragment:zv,shadowmap_pars_vertex:Hv,shadowmap_vertex:Vv,shadowmask_pars_fragment:Gv,skinbase_vertex:Wv,skinning_pars_vertex:Xv,skinning_vertex:Yv,skinnormal_vertex:Zv,specularmap_fragment:qv,specularmap_pars_fragment:$v,tonemapping_fragment:jv,tonemapping_pars_fragment:Kv,transmission_fragment:Jv,transmission_pars_fragment:Qv,uv_pars_fragment:t0,uv_pars_vertex:e0,uv_vertex:n0,worldpos_vertex:i0,background_vert:r0,background_frag:s0,backgroundCube_vert:a0,backgroundCube_frag:o0,cube_vert:l0,cube_frag:c0,depth_vert:u0,depth_frag:h0,distanceRGBA_vert:f0,distanceRGBA_frag:d0,equirect_vert:p0,equirect_frag:m0,linedashed_vert:_0,linedashed_frag:g0,meshbasic_vert:v0,meshbasic_frag:y0,meshlambert_vert:x0,meshlambert_frag:S0,meshmatcap_vert:M0,meshmatcap_frag:T0,meshnormal_vert:E0,meshnormal_frag:b0,meshphong_vert:w0,meshphong_frag:A0,meshphysical_vert:C0,meshphysical_frag:R0,meshtoon_vert:P0,meshtoon_frag:D0,points_vert:L0,points_frag:I0,shadow_vert:U0,shadow_frag:O0,sprite_vert:N0,sprite_frag:F0},Mt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},vi={basic:{uniforms:dn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:dn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new he(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:dn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:dn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:dn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new he(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:dn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:dn([Mt.points,Mt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:dn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:dn([Mt.common,Mt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:dn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:dn([Mt.sprite,Mt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:dn([Mt.common,Mt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:dn([Mt.lights,Mt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};vi.physical={uniforms:dn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const go={r:0,b:0,g:0},Sr=new Hi,k0=new Re;function B0(r,t,e,n,i,s,a){const o=new he(0);let l=s===!0?0:1,c,d,m=null,h=0,u=null;function p(S){let g=S.isScene===!0?S.background:null;return g&&g.isTexture&&(g=(S.backgroundBlurriness>0?e:t).get(g)),g}function _(S){let g=!1;const E=p(S);E===null?f(o,l):E&&E.isColor&&(f(E,1),g=!0);const A=r.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(S,g){const E=p(g);E&&(E.isCubeTexture||E.mapping===pl)?(d===void 0&&(d=new ii(new Xa(1,1,1),new ur({name:"BackgroundCubeMaterial",uniforms:Fs(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),Sr.copy(g.backgroundRotation),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),d.material.uniforms.envMap.value=E,d.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(k0.makeRotationFromEuler(Sr)),d.material.toneMapped=ue.getTransfer(E.colorSpace)!==ge,(m!==E||h!==E.version||u!==r.toneMapping)&&(d.material.needsUpdate=!0,m=E,h=E.version,u=r.toneMapping),d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new ii(new ml(2,2),new ur({name:"BackgroundMaterial",uniforms:Fs(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=ue.getTransfer(E.colorSpace)!==ge,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(m!==E||h!==E.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,m=E,h=E.version,u=r.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,g){S.getRGB(go,Ad(r)),n.buffers.color.setClear(go.r,go.g,go.b,g,a)}function x(){d!==void 0&&(d.geometry.dispose(),d.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(S,g=1){o.set(S),l=g,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(o,l)},render:_,addToRenderList:v,dispose:x}}function z0(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null);let s=i,a=!1;function o(M,P,N,B,Y){let j=!1;const K=m(B,N,P);s!==K&&(s=K,c(s.object)),j=u(M,B,N,Y),j&&p(M,B,N,Y),Y!==null&&t.update(Y,r.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,g(M,P,N,B),Y!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function d(M){return r.deleteVertexArray(M)}function m(M,P,N){const B=N.wireframe===!0;let Y=n[M.id];Y===void 0&&(Y={},n[M.id]=Y);let j=Y[P.id];j===void 0&&(j={},Y[P.id]=j);let K=j[B];return K===void 0&&(K=h(l()),j[B]=K),K}function h(M){const P=[],N=[],B=[];for(let Y=0;Y<e;Y++)P[Y]=0,N[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:B,object:M,attributes:{},index:null}}function u(M,P,N,B){const Y=s.attributes,j=P.attributes;let K=0;const $=N.getAttributes();for(const G in $)if($[G].location>=0){const k=Y[G];let ht=j[G];if(ht===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor)),k===void 0||k.attribute!==ht||ht&&k.data!==ht.data)return!0;K++}return s.attributesNum!==K||s.index!==B}function p(M,P,N,B){const Y={},j=P.attributes;let K=0;const $=N.getAttributes();for(const G in $)if($[G].location>=0){let k=j[G];k===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(k=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(k=M.instanceColor));const ht={};ht.attribute=k,k&&k.data&&(ht.data=k.data),Y[G]=ht,K++}s.attributes=Y,s.attributesNum=K,s.index=B}function _(){const M=s.newAttributes;for(let P=0,N=M.length;P<N;P++)M[P]=0}function v(M){f(M,0)}function f(M,P){const N=s.newAttributes,B=s.enabledAttributes,Y=s.attributeDivisors;N[M]=1,B[M]===0&&(r.enableVertexAttribArray(M),B[M]=1),Y[M]!==P&&(r.vertexAttribDivisor(M,P),Y[M]=P)}function x(){const M=s.newAttributes,P=s.enabledAttributes;for(let N=0,B=P.length;N<B;N++)P[N]!==M[N]&&(r.disableVertexAttribArray(N),P[N]=0)}function S(M,P,N,B,Y,j,K){K===!0?r.vertexAttribIPointer(M,P,N,Y,j):r.vertexAttribPointer(M,P,N,B,Y,j)}function g(M,P,N,B){_();const Y=B.attributes,j=N.getAttributes(),K=P.defaultAttributeValues;for(const $ in j){const G=j[$];if(G.location>=0){let Q=Y[$];if(Q===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){const k=Q.normalized,ht=Q.itemSize,Et=t.get(Q);if(Et===void 0)continue;const Vt=Et.buffer,nt=Et.type,ut=Et.bytesPerElement,vt=nt===r.INT||nt===r.UNSIGNED_INT||Q.gpuType===Lu;if(Q.isInterleavedBufferAttribute){const ft=Q.data,Ct=ft.stride,Dt=Q.offset;if(ft.isInstancedInterleavedBuffer){for(let Gt=0;Gt<G.locationSize;Gt++)f(G.location+Gt,ft.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Gt=0;Gt<G.locationSize;Gt++)v(G.location+Gt);r.bindBuffer(r.ARRAY_BUFFER,Vt);for(let Gt=0;Gt<G.locationSize;Gt++)S(G.location+Gt,ht/G.locationSize,nt,k,Ct*ut,(Dt+ht/G.locationSize*Gt)*ut,vt)}else{if(Q.isInstancedBufferAttribute){for(let ft=0;ft<G.locationSize;ft++)f(G.location+ft,Q.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ft=0;ft<G.locationSize;ft++)v(G.location+ft);r.bindBuffer(r.ARRAY_BUFFER,Vt);for(let ft=0;ft<G.locationSize;ft++)S(G.location+ft,ht/G.locationSize,nt,k,ht*ut,ht/G.locationSize*ft*ut,vt)}}else if(K!==void 0){const k=K[$];if(k!==void 0)switch(k.length){case 2:r.vertexAttrib2fv(G.location,k);break;case 3:r.vertexAttrib3fv(G.location,k);break;case 4:r.vertexAttrib4fv(G.location,k);break;default:r.vertexAttrib1fv(G.location,k)}}}}x()}function E(){w();for(const M in n){const P=n[M];for(const N in P){const B=P[N];for(const Y in B)d(B[Y].object),delete B[Y];delete P[N]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const N in P){const B=P[N];for(const Y in B)d(B[Y].object),delete B[Y];delete P[N]}delete n[M.id]}function b(M){for(const P in n){const N=n[P];if(N[M.id]===void 0)continue;const B=N[M.id];for(const Y in B)d(B[Y].object),delete B[Y];delete N[M.id]}}function w(){y(),a=!0,s!==i&&(s=i,c(s.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:w,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:v,disableUnusedAttributes:x}}function H0(r,t,e){let n;function i(c){n=c}function s(c,d){r.drawArrays(n,c,d),e.update(d,n,1)}function a(c,d,m){m!==0&&(r.drawArraysInstanced(n,c,d,m),e.update(d,n,m))}function o(c,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,m);let u=0;for(let p=0;p<m;p++)u+=d[p];e.update(u,n,1)}function l(c,d,m,h){if(m===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<c.length;p++)a(c[p],d[p],h[p]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,d,0,h,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*h[_];e.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function V0(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(b){return!(b!==di&&n.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const w=b===Ba&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==zi&&n.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Oi&&!w)}function l(b){if(b==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const m=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),v=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),g=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reverseDepthBuffer:h,maxTextures:u,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:v,maxAttributes:f,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:g,vertexTextures:E,maxSamples:A}}function G0(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new br,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){const u=m.length!==0||h||n!==0||i;return i=h,n=m.length,u},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,h){e=d(m,h,0)},this.setState=function(m,h,u){const p=m.clippingPlanes,_=m.clipIntersection,v=m.clipShadows,f=r.get(m);if(!i||p===null||p.length===0||s&&!v)s?d(null):c();else{const x=s?0:n,S=x*4;let g=f.clippingState||null;l.value=g,g=d(p,h,S,u);for(let E=0;E!==S;++E)g[E]=e[E];f.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(m,h,u,p){const _=m!==null?m.length:0;let v=null;if(_!==0){if(v=l.value,p!==!0||v===null){const f=u+_*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(v===null||v.length<f)&&(v=new Float32Array(f));for(let S=0,g=u;S!==_;++S,g+=4)a.copy(m[S]).applyMatrix4(x,o),a.normal.toArray(v,g),v[g+3]=a.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,v}}function W0(r){let t=new WeakMap;function e(a,o){return o===Cc?a.mapping=Ls:o===Rc&&(a.mapping=Is),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Cc||o===Rc)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new R_(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const gs=4,Jh=[.125,.215,.35,.446,.526,.582],Dr=20,Kl=new Q_,Qh=new he;let Jl=null,Ql=0,tc=0,ec=!1;const wr=(1+Math.sqrt(5))/2,cs=1/wr,tf=[new W(-wr,cs,0),new W(wr,cs,0),new W(-cs,0,wr),new W(cs,0,wr),new W(0,wr,-cs),new W(0,wr,cs),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];class ef{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Jl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Jl,Ql,tc),this._renderer.xr.enabled=ec,t.scissorTest=!1,vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ls||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:Ba,format:di,colorSpace:Ns,depthBuffer:!1},i=nf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nf(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=X0(s)),this._blurMaterial=Y0(s,t,e)}return i}_compileMaterial(t){const e=new ii(this._lodPlanes[0],t);this._renderer.compile(e,Kl)}_sceneToCubeUV(t,e,n,i){const o=new ti(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,m=d.autoClear,h=d.toneMapping;d.getClearColor(Qh),d.toneMapping=sr,d.autoClear=!1;const u=new Wa({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),p=new ii(new Xa,u);let _=!1;const v=t.background;v?v.isColor&&(u.color.copy(v),t.background=null,_=!0):(u.color.copy(Qh),_=!0);for(let f=0;f<6;f++){const x=f%3;x===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):x===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const S=this._cubeSize;vo(i,x*S,f>2?S:0,S,S),d.setRenderTarget(i),_&&d.render(p,o),d.render(t,o)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=h,d.autoClear=m,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ls||t.mapping===Is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=sf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rf());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new ii(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;vo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Kl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=tf[(i-s-1)%tf.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,m=new ii(this._lodPlanes[i],c),h=c.uniforms,u=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*Dr-1),_=s/p,v=isFinite(s)?1+Math.floor(d*_):Dr;v>Dr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Dr}`);const f=[];let x=0;for(let b=0;b<Dr;++b){const w=b/_,y=Math.exp(-w*w/2);f.push(y),b===0?x+=y:b<v&&(x+=2*y)}for(let b=0;b<f.length;b++)f[b]=f[b]/x;h.envMap.value=t.texture,h.samples.value=v,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:S}=this;h.dTheta.value=p,h.mipInt.value=S-n;const g=this._sizeLods[i],E=3*g*(i>S-gs?i-S+gs:0),A=4*(this._cubeSize-g);vo(e,E,A,3*g,2*g),l.setRenderTarget(e),l.render(m,Kl)}}function X0(r){const t=[],e=[],n=[];let i=r;const s=r-gs+1+Jh.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-gs?l=Jh[a-r+gs-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),d=-c,m=1+c,h=[d,d,m,d,m,m,d,d,m,m,d,m],u=6,p=6,_=3,v=2,f=1,x=new Float32Array(_*p*u),S=new Float32Array(v*p*u),g=new Float32Array(f*p*u);for(let A=0;A<u;A++){const b=A%3*2/3-1,w=A>2?0:-1,y=[b,w,0,b+2/3,w,0,b+2/3,w+1,0,b,w,0,b+2/3,w+1,0,b,w+1,0];x.set(y,_*p*A),S.set(h,v*p*A);const M=[A,A,A,A,A,A];g.set(M,f*p*A)}const E=new Dn;E.setAttribute("position",new mi(x,_)),E.setAttribute("uv",new mi(S,v)),E.setAttribute("faceIndex",new mi(g,f)),t.push(E),i>gs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nf(r,t,e){const n=new Wr(r,t,e);return n.texture.mapping=pl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vo(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Y0(r,t,e){const n=new Float32Array(Dr),i=new W(0,1,0);return new ur({name:"SphericalGaussianBlur",defines:{n:Dr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Wu(),fragmentShader:`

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
		`,blending:rr,depthTest:!1,depthWrite:!1})}function rf(){return new ur({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wu(),fragmentShader:`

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
		`,blending:rr,depthTest:!1,depthWrite:!1})}function sf(){return new ur({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rr,depthTest:!1,depthWrite:!1})}function Wu(){return`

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
	`}function Z0(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Cc||l===Rc,d=l===Ls||l===Is;if(c||d){let m=t.get(o);const h=m!==void 0?m.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new ef(r)),m=c?e.fromEquirectangular(o,m):e.fromCubemap(o,m),m.texture.pmremVersion=o.pmremVersion,t.set(o,m),m.texture;if(m!==void 0)return m.texture;{const u=o.image;return c&&u&&u.height>0||d&&u&&i(u)?(e===null&&(e=new ef(r)),m=c?e.fromEquirectangular(o):e.fromCubemap(o),m.texture.pmremVersion=o.pmremVersion,t.set(o,m),o.addEventListener("dispose",s),m.texture):null}}}return o}function i(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function q0(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ps("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function $0(r,t,e,n){const i={},s=new WeakMap;function a(m){const h=m.target;h.index!==null&&t.remove(h.index);for(const p in h.attributes)t.remove(h.attributes[p]);h.removeEventListener("dispose",a),delete i[h.id];const u=s.get(h);u&&(t.remove(u),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(m,h){return i[h.id]===!0||(h.addEventListener("dispose",a),i[h.id]=!0,e.memory.geometries++),h}function l(m){const h=m.attributes;for(const u in h)t.update(h[u],r.ARRAY_BUFFER)}function c(m){const h=[],u=m.index,p=m.attributes.position;let _=0;if(u!==null){const x=u.array;_=u.version;for(let S=0,g=x.length;S<g;S+=3){const E=x[S+0],A=x[S+1],b=x[S+2];h.push(E,A,A,b,b,E)}}else if(p!==void 0){const x=p.array;_=p.version;for(let S=0,g=x.length/3-1;S<g;S+=3){const E=S+0,A=S+1,b=S+2;h.push(E,A,A,b,b,E)}}else return;const v=new(xd(h)?wd:bd)(h,1);v.version=_;const f=s.get(m);f&&t.remove(f),s.set(m,v)}function d(m){const h=s.get(m);if(h){const u=m.index;u!==null&&h.version<u.version&&c(m)}else c(m);return s.get(m)}return{get:o,update:l,getWireframeAttribute:d}}function j0(r,t,e){let n;function i(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,u){r.drawElements(n,u,s,h*a),e.update(u,n,1)}function c(h,u,p){p!==0&&(r.drawElementsInstanced(n,u,s,h*a,p),e.update(u,n,p))}function d(h,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,h,0,p);let v=0;for(let f=0;f<p;f++)v+=u[f];e.update(v,n,1)}function m(h,u,p,_){if(p===0)return;const v=t.get("WEBGL_multi_draw");if(v===null)for(let f=0;f<h.length;f++)c(h[f]/a,u[f],_[f]);else{v.multiDrawElementsInstancedWEBGL(n,u,0,s,h,0,_,0,p);let f=0;for(let x=0;x<p;x++)f+=u[x]*_[x];e.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function K0(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function J0(r,t,e){const n=new WeakMap,i=new Oe;function s(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=d!==void 0?d.length:0;let h=n.get(o);if(h===void 0||h.count!==m){let M=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var u=M;h!==void 0&&h.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let g=0;p===!0&&(g=1),_===!0&&(g=2),v===!0&&(g=3);let E=o.attributes.position.count*g,A=1;E>t.maxTextureSize&&(A=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const b=new Float32Array(E*A*4*m),w=new Md(b,E,A,m);w.type=Oi,w.needsUpdate=!0;const y=g*4;for(let P=0;P<m;P++){const N=f[P],B=x[P],Y=S[P],j=E*A*4*P;for(let K=0;K<N.count;K++){const $=K*y;p===!0&&(i.fromBufferAttribute(N,K),b[j+$+0]=i.x,b[j+$+1]=i.y,b[j+$+2]=i.z,b[j+$+3]=0),_===!0&&(i.fromBufferAttribute(B,K),b[j+$+4]=i.x,b[j+$+5]=i.y,b[j+$+6]=i.z,b[j+$+7]=0),v===!0&&(i.fromBufferAttribute(Y,K),b[j+$+8]=i.x,b[j+$+9]=i.y,b[j+$+10]=i.z,b[j+$+11]=Y.itemSize===4?i.w:1)}}h={count:m,texture:w,size:new Wt(E,A)},n.set(o,h),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];const _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function Q0(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,d=l.geometry,m=t.get(l,d);if(i.get(m)!==c&&(t.update(m),i.set(m,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;i.get(h)!==c&&(h.update(),i.set(h,c))}return m}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const kd=new bn,af=new Id(1,1),Bd=new Md,zd=new d_,Hd=new Rd,of=[],lf=[],cf=new Float32Array(16),uf=new Float32Array(9),hf=new Float32Array(4);function Zs(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=of[i];if(s===void 0&&(s=new Float32Array(i),of[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Ye(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ze(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function _l(r,t){let e=lf[t];e===void 0&&(e=new Int32Array(t),lf[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function ty(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function ey(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;r.uniform2fv(this.addr,t),Ze(e,t)}}function ny(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;r.uniform3fv(this.addr,t),Ze(e,t)}}function iy(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;r.uniform4fv(this.addr,t),Ze(e,t)}}function ry(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;hf.set(n),r.uniformMatrix2fv(this.addr,!1,hf),Ze(e,n)}}function sy(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;uf.set(n),r.uniformMatrix3fv(this.addr,!1,uf),Ze(e,n)}}function ay(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;cf.set(n),r.uniformMatrix4fv(this.addr,!1,cf),Ze(e,n)}}function oy(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function ly(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;r.uniform2iv(this.addr,t),Ze(e,t)}}function cy(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;r.uniform3iv(this.addr,t),Ze(e,t)}}function uy(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;r.uniform4iv(this.addr,t),Ze(e,t)}}function hy(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function fy(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;r.uniform2uiv(this.addr,t),Ze(e,t)}}function dy(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;r.uniform3uiv(this.addr,t),Ze(e,t)}}function py(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;r.uniform4uiv(this.addr,t),Ze(e,t)}}function my(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(af.compareFunction=yd,s=af):s=kd,e.setTexture2D(t||s,i)}function _y(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||zd,i)}function gy(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Hd,i)}function vy(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Bd,i)}function yy(r){switch(r){case 5126:return ty;case 35664:return ey;case 35665:return ny;case 35666:return iy;case 35674:return ry;case 35675:return sy;case 35676:return ay;case 5124:case 35670:return oy;case 35667:case 35671:return ly;case 35668:case 35672:return cy;case 35669:case 35673:return uy;case 5125:return hy;case 36294:return fy;case 36295:return dy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return gy;case 36289:case 36303:case 36311:case 36292:return vy}}function xy(r,t){r.uniform1fv(this.addr,t)}function Sy(r,t){const e=Zs(t,this.size,2);r.uniform2fv(this.addr,e)}function My(r,t){const e=Zs(t,this.size,3);r.uniform3fv(this.addr,e)}function Ty(r,t){const e=Zs(t,this.size,4);r.uniform4fv(this.addr,e)}function Ey(r,t){const e=Zs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function by(r,t){const e=Zs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function wy(r,t){const e=Zs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Ay(r,t){r.uniform1iv(this.addr,t)}function Cy(r,t){r.uniform2iv(this.addr,t)}function Ry(r,t){r.uniform3iv(this.addr,t)}function Py(r,t){r.uniform4iv(this.addr,t)}function Dy(r,t){r.uniform1uiv(this.addr,t)}function Ly(r,t){r.uniform2uiv(this.addr,t)}function Iy(r,t){r.uniform3uiv(this.addr,t)}function Uy(r,t){r.uniform4uiv(this.addr,t)}function Oy(r,t,e){const n=this.cache,i=t.length,s=_l(e,i);Ye(n,s)||(r.uniform1iv(this.addr,s),Ze(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||kd,s[a])}function Ny(r,t,e){const n=this.cache,i=t.length,s=_l(e,i);Ye(n,s)||(r.uniform1iv(this.addr,s),Ze(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||zd,s[a])}function Fy(r,t,e){const n=this.cache,i=t.length,s=_l(e,i);Ye(n,s)||(r.uniform1iv(this.addr,s),Ze(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Hd,s[a])}function ky(r,t,e){const n=this.cache,i=t.length,s=_l(e,i);Ye(n,s)||(r.uniform1iv(this.addr,s),Ze(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Bd,s[a])}function By(r){switch(r){case 5126:return xy;case 35664:return Sy;case 35665:return My;case 35666:return Ty;case 35674:return Ey;case 35675:return by;case 35676:return wy;case 5124:case 35670:return Ay;case 35667:case 35671:return Cy;case 35668:case 35672:return Ry;case 35669:case 35673:return Py;case 5125:return Dy;case 36294:return Ly;case 36295:return Iy;case 36296:return Uy;case 35678:case 36198:case 36298:case 36306:case 35682:return Oy;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return Fy;case 36289:case 36303:case 36311:case 36292:return ky}}class zy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yy(e.type)}}class Hy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=By(e.type)}}class Vy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const nc=/(\w+)(\])?(\[|\.)?/g;function ff(r,t){r.seq.push(t),r.map[t.id]=t}function Gy(r,t,e){const n=r.name,i=n.length;for(nc.lastIndex=0;;){const s=nc.exec(n),a=nc.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){ff(e,c===void 0?new zy(o,r,t):new Hy(o,r,t));break}else{let m=e.map[o];m===void 0&&(m=new Vy(o),ff(e,m)),e=m}}}class ko{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);Gy(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function df(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Wy=37297;let Xy=0;function Yy(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const pf=new jt;function Zy(r){ue._getMatrix(pf,ue.workingColorSpace,r);const t=`mat3( ${pf.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(r)){case $o:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function mf(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Yy(r.getShaderSource(t),a)}else return i}function qy(r,t){const e=Zy(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $y(r,t){let e;switch(t){case km:e="Linear";break;case Bm:e="Reinhard";break;case zm:e="Cineon";break;case Hm:e="ACESFilmic";break;case Gm:e="AgX";break;case Wm:e="Neutral";break;case Vm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const yo=new W;function jy(){ue.getLuminanceCoefficients(yo);const r=yo.x.toFixed(4),t=yo.y.toFixed(4),e=yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ky(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function Jy(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qy(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function aa(r){return r!==""}function _f(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gf(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function au(r){return r.replace(tx,nx)}const ex=new Map;function nx(r,t){let e=Kt[t];if(e===void 0){const n=ex.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return au(e)}const ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vf(r){return r.replace(ix,rx)}function rx(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function yf(r){let t=`precision ${r.precision} float;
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
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function sx(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===ad?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===gm?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Pi&&(t="SHADOWMAP_TYPE_VSM"),t}function ax(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ls:case Is:t="ENVMAP_TYPE_CUBE";break;case pl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ox(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Is:t="ENVMAP_MODE_REFRACTION";break}return t}function lx(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case od:t="ENVMAP_BLENDING_MULTIPLY";break;case Nm:t="ENVMAP_BLENDING_MIX";break;case Fm:t="ENVMAP_BLENDING_ADD";break}return t}function cx(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ux(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=sx(e),c=ax(e),d=ox(e),m=lx(e),h=cx(e),u=Ky(e),p=Jy(s),_=i.createProgram();let v,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(aa).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(aa).join(`
`),f.length>0&&(f+=`
`)):(v=[yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),f=[yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+m:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==sr?"#define TONE_MAPPING":"",e.toneMapping!==sr?Kt.tonemapping_pars_fragment:"",e.toneMapping!==sr?$y("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,qy("linearToOutputTexel",e.outputColorSpace),jy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(aa).join(`
`)),a=au(a),a=_f(a,e),a=gf(a,e),o=au(o),o=_f(o,e),o=gf(o,e),a=vf(a),o=vf(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",e.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=x+v+a,g=x+f+o,E=df(i,i.VERTEX_SHADER,S),A=df(i,i.FRAGMENT_SHADER,g);i.attachShader(_,E),i.attachShader(_,A),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function b(P){if(r.debug.checkShaderErrors){const N=i.getProgramInfoLog(_).trim(),B=i.getShaderInfoLog(E).trim(),Y=i.getShaderInfoLog(A).trim();let j=!0,K=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(j=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,E,A);else{const $=mf(i,E,"vertex"),G=mf(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+$+`
`+G)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(B===""||Y==="")&&(K=!1);K&&(P.diagnostics={runnable:j,programLog:N,vertexShader:{log:B,prefix:v},fragmentShader:{log:Y,prefix:f}})}i.deleteShader(E),i.deleteShader(A),w=new ko(i,_),y=Qy(i,_)}let w;this.getUniforms=function(){return w===void 0&&b(this),w};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,Wy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xy++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=A,this}let hx=0;class fx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new dx(t),e.set(t,n)),n}}class dx{constructor(t){this.id=hx++,this.code=t,this.usedTimes=0}}function px(r,t,e,n,i,s,a){const o=new Td,l=new fx,c=new Set,d=[],m=i.logarithmicDepthBuffer,h=i.vertexTextures;let u=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function v(y,M,P,N,B){const Y=N.fog,j=B.geometry,K=y.isMeshStandardMaterial?N.environment:null,$=(y.isMeshStandardMaterial?e:t).get(y.envMap||K),G=$&&$.mapping===pl?$.image.height:null,Q=p[y.type];y.precision!==null&&(u=i.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));const k=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ht=k!==void 0?k.length:0;let Et=0;j.morphAttributes.position!==void 0&&(Et=1),j.morphAttributes.normal!==void 0&&(Et=2),j.morphAttributes.color!==void 0&&(Et=3);let Vt,nt,ut,vt;if(Q){const Tt=vi[Q];Vt=Tt.vertexShader,nt=Tt.fragmentShader}else Vt=y.vertexShader,nt=y.fragmentShader,l.update(y),ut=l.getVertexShaderID(y),vt=l.getFragmentShaderID(y);const ft=r.getRenderTarget(),Ct=r.state.buffers.depth.getReversed(),Dt=B.isInstancedMesh===!0,Gt=B.isBatchedMesh===!0,qt=!!y.map,kt=!!y.matcap,Lt=!!$,z=!!y.aoMap,fe=!!y.lightMap,Ht=!!y.bumpMap,q=!!y.normalMap,bt=!!y.displacementMap,te=!!y.emissiveMap,wt=!!y.metalnessMap,O=!!y.roughnessMap,D=y.anisotropy>0,tt=y.clearcoat>0,ot=y.dispersion>0,at=y.iridescence>0,st=y.sheen>0,yt=y.transmission>0,_t=D&&!!y.anisotropyMap,xt=tt&&!!y.clearcoatMap,Zt=tt&&!!y.clearcoatNormalMap,dt=tt&&!!y.clearcoatRoughnessMap,mt=at&&!!y.iridescenceMap,rt=at&&!!y.iridescenceThicknessMap,F=st&&!!y.sheenColorMap,I=st&&!!y.sheenRoughnessMap,T=!!y.specularMap,C=!!y.specularColorMap,U=!!y.specularIntensityMap,R=yt&&!!y.transmissionMap,Z=yt&&!!y.thicknessMap,H=!!y.gradientMap,J=!!y.alphaMap,lt=y.alphaTest>0,pt=!!y.alphaHash,Ft=!!y.extensions;let oe=sr;y.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(oe=r.toneMapping);const Pe={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:Vt,fragmentShader:nt,defines:y.defines,customVertexShaderID:ut,customFragmentShaderID:vt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:Gt,batchingColor:Gt&&B._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&B.instanceColor!==null,instancingMorph:Dt&&B.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ft===null?r.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Ns,alphaToCoverage:!!y.alphaToCoverage,map:qt,matcap:kt,envMap:Lt,envMapMode:Lt&&$.mapping,envMapCubeUVHeight:G,aoMap:z,lightMap:fe,bumpMap:Ht,normalMap:q,displacementMap:h&&bt,emissiveMap:te,normalMapObjectSpace:q&&y.normalMapType===$m,normalMapTangentSpace:q&&y.normalMapType===qm,metalnessMap:wt,roughnessMap:O,anisotropy:D,anisotropyMap:_t,clearcoat:tt,clearcoatMap:xt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:dt,dispersion:ot,iridescence:at,iridescenceMap:mt,iridescenceThicknessMap:rt,sheen:st,sheenColorMap:F,sheenRoughnessMap:I,specularMap:T,specularColorMap:C,specularIntensityMap:U,transmission:yt,transmissionMap:R,thicknessMap:Z,gradientMap:H,opaque:y.transparent===!1&&y.blending===Ss&&y.alphaToCoverage===!1,alphaMap:J,alphaTest:lt,alphaHash:pt,combine:y.combine,mapUv:qt&&_(y.map.channel),aoMapUv:z&&_(y.aoMap.channel),lightMapUv:fe&&_(y.lightMap.channel),bumpMapUv:Ht&&_(y.bumpMap.channel),normalMapUv:q&&_(y.normalMap.channel),displacementMapUv:bt&&_(y.displacementMap.channel),emissiveMapUv:te&&_(y.emissiveMap.channel),metalnessMapUv:wt&&_(y.metalnessMap.channel),roughnessMapUv:O&&_(y.roughnessMap.channel),anisotropyMapUv:_t&&_(y.anisotropyMap.channel),clearcoatMapUv:xt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:F&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:I&&_(y.sheenRoughnessMap.channel),specularMapUv:T&&_(y.specularMap.channel),specularColorMapUv:C&&_(y.specularColorMap.channel),specularIntensityMapUv:U&&_(y.specularIntensityMap.channel),transmissionMapUv:R&&_(y.transmissionMap.channel),thicknessMapUv:Z&&_(y.thicknessMap.channel),alphaMapUv:J&&_(y.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(q||D),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!j.attributes.uv&&(qt||J),fog:!!Y,useFog:y.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Ct,skinning:B.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Et,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:oe,decodeVideoTexture:qt&&y.map.isVideoTexture===!0&&ue.getTransfer(y.map.colorSpace)===ge,decodeVideoTextureEmissive:te&&y.emissiveMap.isVideoTexture===!0&&ue.getTransfer(y.emissiveMap.colorSpace)===ge,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ii,flipSided:y.side===En,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ft&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&y.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function f(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)M.push(P),M.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(x(M,y),S(M,y),M.push(r.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function x(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function S(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),y.push(o.mask)}function g(y){const M=p[y.type];let P;if(M){const N=vi[M];P=b_.clone(N.uniforms)}else P=y.uniforms;return P}function E(y,M){let P;for(let N=0,B=d.length;N<B;N++){const Y=d[N];if(Y.cacheKey===M){P=Y,++P.usedTimes;break}}return P===void 0&&(P=new ux(r,M,y,s),d.push(P)),P}function A(y){if(--y.usedTimes===0){const M=d.indexOf(y);d[M]=d[d.length-1],d.pop(),y.destroy()}}function b(y){l.remove(y)}function w(){l.dispose()}return{getParameters:v,getProgramCacheKey:f,getUniforms:g,acquireProgram:E,releaseProgram:A,releaseShaderCache:b,programs:d,dispose:w}}function mx(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function _x(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function xf(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Sf(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(m,h,u,p,_,v){let f=r[t];return f===void 0?(f={id:m.id,object:m,geometry:h,material:u,groupOrder:p,renderOrder:m.renderOrder,z:_,group:v},r[t]=f):(f.id=m.id,f.object=m,f.geometry=h,f.material=u,f.groupOrder=p,f.renderOrder=m.renderOrder,f.z=_,f.group=v),t++,f}function o(m,h,u,p,_,v){const f=a(m,h,u,p,_,v);u.transmission>0?n.push(f):u.transparent===!0?i.push(f):e.push(f)}function l(m,h,u,p,_,v){const f=a(m,h,u,p,_,v);u.transmission>0?n.unshift(f):u.transparent===!0?i.unshift(f):e.unshift(f)}function c(m,h){e.length>1&&e.sort(m||_x),n.length>1&&n.sort(h||xf),i.length>1&&i.sort(h||xf)}function d(){for(let m=t,h=r.length;m<h;m++){const u=r[m];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:d,sort:c}}function gx(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new Sf,r.set(n,[a])):i>=s.length?(a=new Sf,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function vx(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new he};break;case"SpotLight":e={position:new W,direction:new W,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new W,halfWidth:new W,halfHeight:new W};break}return r[t.id]=e,e}}}function yx(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let xx=0;function Sx(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Mx(r){const t=new vx,e=yx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);const i=new W,s=new Re,a=new Re;function o(c){let d=0,m=0,h=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let u=0,p=0,_=0,v=0,f=0,x=0,S=0,g=0,E=0,A=0,b=0;c.sort(Sx);for(let y=0,M=c.length;y<M;y++){const P=c[y],N=P.color,B=P.intensity,Y=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=N.r*B,m+=N.g*B,h+=N.b*B;else if(P.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(P.sh.coefficients[K],B);b++}else if(P.isDirectionalLight){const K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,G=e.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.directionalShadow[u]=G,n.directionalShadowMap[u]=j,n.directionalShadowMatrix[u]=P.shadow.matrix,x++}n.directional[u]=K,u++}else if(P.isSpotLight){const K=t.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(N).multiplyScalar(B),K.distance=Y,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,n.spot[_]=K;const $=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,$.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[_]=$.matrix,P.castShadow){const G=e.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=j,g++}_++}else if(P.isRectAreaLight){const K=t.get(P);K.color.copy(N).multiplyScalar(B),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),n.rectArea[v]=K,v++}else if(P.isPointLight){const K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){const $=P.shadow,G=e.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=j,n.pointShadowMatrix[p]=P.shadow.matrix,S++}n.point[p]=K,p++}else if(P.isHemisphereLight){const K=t.get(P);K.skyColor.copy(P.color).multiplyScalar(B),K.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[f]=K,f++}}v>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=m,n.ambient[2]=h;const w=n.hash;(w.directionalLength!==u||w.pointLength!==p||w.spotLength!==_||w.rectAreaLength!==v||w.hemiLength!==f||w.numDirectionalShadows!==x||w.numPointShadows!==S||w.numSpotShadows!==g||w.numSpotMaps!==E||w.numLightProbes!==b)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=v,n.point.length=p,n.hemi.length=f,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=g+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=b,w.directionalLength=u,w.pointLength=p,w.spotLength=_,w.rectAreaLength=v,w.hemiLength=f,w.numDirectionalShadows=x,w.numPointShadows=S,w.numSpotShadows=g,w.numSpotMaps=E,w.numLightProbes=b,n.version=xx++)}function l(c,d){let m=0,h=0,u=0,p=0,_=0;const v=d.matrixWorldInverse;for(let f=0,x=c.length;f<x;f++){const S=c[f];if(S.isDirectionalLight){const g=n.directional[m];g.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(v),m++}else if(S.isSpotLight){const g=n.spot[u];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(v),g.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(v),u++}else if(S.isRectAreaLight){const g=n.rectArea[p];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(v),a.identity(),s.copy(S.matrixWorld),s.premultiply(v),a.extractRotation(s),g.halfWidth.set(S.width*.5,0,0),g.halfHeight.set(0,S.height*.5,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),p++}else if(S.isPointLight){const g=n.point[h];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(v),h++}else if(S.isHemisphereLight){const g=n.hemi[_];g.direction.setFromMatrixPosition(S.matrixWorld),g.direction.transformDirection(v),_++}}}return{setup:o,setupView:l,state:n}}function Mf(r){const t=new Mx(r),e=[],n=[];function i(d){c.camera=d,e.length=0,n.length=0}function s(d){e.push(d)}function a(d){n.push(d)}function o(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Tx(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new Mf(r),t.set(i,[o])):s>=a.length?(o=new Mf(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function wx(r,t,e){let n=new Pd;const i=new Wt,s=new Wt,a=new Oe,o=new K_({depthPacking:Zm}),l=new J_,c={},d=e.maxTextureSize,m={[cr]:En,[En]:cr,[Ii]:Ii},h=new ur({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:Ex,fragmentShader:bx}),u=h.clone();u.defines.HORIZONTAL_PASS=1;const p=new Dn;p.setAttribute("position",new mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ii(p,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ad;let f=this.type;this.render=function(A,b,w){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||A.length===0)return;const y=r.getRenderTarget(),M=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),N=r.state;N.setBlending(rr),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=f!==Pi&&this.type===Pi,Y=f===Pi&&this.type!==Pi;for(let j=0,K=A.length;j<K;j++){const $=A[j],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const Q=G.getFrameExtents();if(i.multiply(Q),s.copy(G.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(s.x=Math.floor(d/Q.x),i.x=s.x*Q.x,G.mapSize.x=s.x),i.y>d&&(s.y=Math.floor(d/Q.y),i.y=s.y*Q.y,G.mapSize.y=s.y)),G.map===null||B===!0||Y===!0){const ht=this.type!==Pi?{minFilter:pi,magFilter:pi}:{};G.map!==null&&G.map.dispose(),G.map=new Wr(i.x,i.y,ht),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();const k=G.getViewportCount();for(let ht=0;ht<k;ht++){const Et=G.getViewport(ht);a.set(s.x*Et.x,s.y*Et.y,s.x*Et.z,s.y*Et.w),N.viewport(a),G.updateMatrices($,ht),n=G.getFrustum(),g(b,w,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===Pi&&x(G,w),G.needsUpdate=!1}f=this.type,v.needsUpdate=!1,r.setRenderTarget(y,M,P)};function x(A,b){const w=t.update(_);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Wr(i.x,i.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(b,null,w,h,_,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(b,null,w,u,_,null)}function S(A,b,w,y){let M=null;const P=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)M=P;else if(M=w.isPointLight===!0?l:o,r.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const N=M.uuid,B=b.uuid;let Y=c[N];Y===void 0&&(Y={},c[N]=Y);let j=Y[B];j===void 0&&(j=M.clone(),Y[B]=j,b.addEventListener("dispose",E)),M=j}if(M.visible=b.visible,M.wireframe=b.wireframe,y===Pi?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:m[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,w.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const N=r.properties.get(M);N.light=w}return M}function g(A,b,w,y,M){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Pi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);const B=t.update(A),Y=A.material;if(Array.isArray(Y)){const j=B.groups;for(let K=0,$=j.length;K<$;K++){const G=j[K],Q=Y[G.materialIndex];if(Q&&Q.visible){const k=S(A,Q,y,M);A.onBeforeShadow(r,A,b,w,B,k,G),r.renderBufferDirect(w,null,B,k,A,G),A.onAfterShadow(r,A,b,w,B,k,G)}}}else if(Y.visible){const j=S(A,Y,y,M);A.onBeforeShadow(r,A,b,w,B,j,null),r.renderBufferDirect(w,null,B,j,A,null),A.onAfterShadow(r,A,b,w,B,j,null)}}const N=A.children;for(let B=0,Y=N.length;B<Y;B++)g(N[B],b,w,y,M)}function E(A){A.target.removeEventListener("dispose",E);for(const w in c){const y=c[w],M=A.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const Ax={[Sc]:Mc,[Tc]:wc,[Ec]:Ac,[Ds]:bc,[Mc]:Sc,[wc]:Tc,[Ac]:Ec,[bc]:Ds};function Cx(r,t){function e(){let R=!1;const Z=new Oe;let H=null;const J=new Oe(0,0,0,0);return{setMask:function(lt){H!==lt&&!R&&(r.colorMask(lt,lt,lt,lt),H=lt)},setLocked:function(lt){R=lt},setClear:function(lt,pt,Ft,oe,Pe){Pe===!0&&(lt*=oe,pt*=oe,Ft*=oe),Z.set(lt,pt,Ft,oe),J.equals(Z)===!1&&(r.clearColor(lt,pt,Ft,oe),J.copy(Z))},reset:function(){R=!1,H=null,J.set(-1,0,0,0)}}}function n(){let R=!1,Z=!1,H=null,J=null,lt=null;return{setReversed:function(pt){if(Z!==pt){const Ft=t.get("EXT_clip_control");Z?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);const oe=lt;lt=null,this.setClear(oe)}Z=pt},getReversed:function(){return Z},setTest:function(pt){pt?ft(r.DEPTH_TEST):Ct(r.DEPTH_TEST)},setMask:function(pt){H!==pt&&!R&&(r.depthMask(pt),H=pt)},setFunc:function(pt){if(Z&&(pt=Ax[pt]),J!==pt){switch(pt){case Sc:r.depthFunc(r.NEVER);break;case Mc:r.depthFunc(r.ALWAYS);break;case Tc:r.depthFunc(r.LESS);break;case Ds:r.depthFunc(r.LEQUAL);break;case Ec:r.depthFunc(r.EQUAL);break;case bc:r.depthFunc(r.GEQUAL);break;case wc:r.depthFunc(r.GREATER);break;case Ac:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}J=pt}},setLocked:function(pt){R=pt},setClear:function(pt){lt!==pt&&(Z&&(pt=1-pt),r.clearDepth(pt),lt=pt)},reset:function(){R=!1,H=null,J=null,lt=null,Z=!1}}}function i(){let R=!1,Z=null,H=null,J=null,lt=null,pt=null,Ft=null,oe=null,Pe=null;return{setTest:function(Tt){R||(Tt?ft(r.STENCIL_TEST):Ct(r.STENCIL_TEST))},setMask:function(Tt){Z!==Tt&&!R&&(r.stencilMask(Tt),Z=Tt)},setFunc:function(Tt,It,$t){(H!==Tt||J!==It||lt!==$t)&&(r.stencilFunc(Tt,It,$t),H=Tt,J=It,lt=$t)},setOp:function(Tt,It,$t){(pt!==Tt||Ft!==It||oe!==$t)&&(r.stencilOp(Tt,It,$t),pt=Tt,Ft=It,oe=$t)},setLocked:function(Tt){R=Tt},setClear:function(Tt){Pe!==Tt&&(r.clearStencil(Tt),Pe=Tt)},reset:function(){R=!1,Z=null,H=null,J=null,lt=null,pt=null,Ft=null,oe=null,Pe=null}}}const s=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let d={},m={},h=new WeakMap,u=[],p=null,_=!1,v=null,f=null,x=null,S=null,g=null,E=null,A=null,b=new he(0,0,0),w=0,y=!1,M=null,P=null,N=null,B=null,Y=null;const j=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,$=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),K=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),K=$>=2);let Q=null,k={};const ht=r.getParameter(r.SCISSOR_BOX),Et=r.getParameter(r.VIEWPORT),Vt=new Oe().fromArray(ht),nt=new Oe().fromArray(Et);function ut(R,Z,H,J){const lt=new Uint8Array(4),pt=r.createTexture();r.bindTexture(R,pt),r.texParameteri(R,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(R,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ft=0;Ft<H;Ft++)R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY?r.texImage3D(Z,0,r.RGBA,1,1,J,0,r.RGBA,r.UNSIGNED_BYTE,lt):r.texImage2D(Z+Ft,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,lt);return pt}const vt={};vt[r.TEXTURE_2D]=ut(r.TEXTURE_2D,r.TEXTURE_2D,1),vt[r.TEXTURE_CUBE_MAP]=ut(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[r.TEXTURE_2D_ARRAY]=ut(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),vt[r.TEXTURE_3D]=ut(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(r.DEPTH_TEST),a.setFunc(Ds),Ht(!1),q(yh),ft(r.CULL_FACE),z(rr);function ft(R){d[R]!==!0&&(r.enable(R),d[R]=!0)}function Ct(R){d[R]!==!1&&(r.disable(R),d[R]=!1)}function Dt(R,Z){return m[R]!==Z?(r.bindFramebuffer(R,Z),m[R]=Z,R===r.DRAW_FRAMEBUFFER&&(m[r.FRAMEBUFFER]=Z),R===r.FRAMEBUFFER&&(m[r.DRAW_FRAMEBUFFER]=Z),!0):!1}function Gt(R,Z){let H=u,J=!1;if(R){H=h.get(Z),H===void 0&&(H=[],h.set(Z,H));const lt=R.textures;if(H.length!==lt.length||H[0]!==r.COLOR_ATTACHMENT0){for(let pt=0,Ft=lt.length;pt<Ft;pt++)H[pt]=r.COLOR_ATTACHMENT0+pt;H.length=lt.length,J=!0}}else H[0]!==r.BACK&&(H[0]=r.BACK,J=!0);J&&r.drawBuffers(H)}function qt(R){return p!==R?(r.useProgram(R),p=R,!0):!1}const kt={[Pr]:r.FUNC_ADD,[ym]:r.FUNC_SUBTRACT,[xm]:r.FUNC_REVERSE_SUBTRACT};kt[Sm]=r.MIN,kt[Mm]=r.MAX;const Lt={[Tm]:r.ZERO,[Em]:r.ONE,[bm]:r.SRC_COLOR,[yc]:r.SRC_ALPHA,[Dm]:r.SRC_ALPHA_SATURATE,[Rm]:r.DST_COLOR,[Am]:r.DST_ALPHA,[wm]:r.ONE_MINUS_SRC_COLOR,[xc]:r.ONE_MINUS_SRC_ALPHA,[Pm]:r.ONE_MINUS_DST_COLOR,[Cm]:r.ONE_MINUS_DST_ALPHA,[Lm]:r.CONSTANT_COLOR,[Im]:r.ONE_MINUS_CONSTANT_COLOR,[Um]:r.CONSTANT_ALPHA,[Om]:r.ONE_MINUS_CONSTANT_ALPHA};function z(R,Z,H,J,lt,pt,Ft,oe,Pe,Tt){if(R===rr){_===!0&&(Ct(r.BLEND),_=!1);return}if(_===!1&&(ft(r.BLEND),_=!0),R!==vm){if(R!==v||Tt!==y){if((f!==Pr||g!==Pr)&&(r.blendEquation(r.FUNC_ADD),f=Pr,g=Pr),Tt)switch(R){case Ss:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case xh:r.blendFunc(r.ONE,r.ONE);break;case Sh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Mh:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case Ss:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case xh:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Sh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Mh:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}x=null,S=null,E=null,A=null,b.set(0,0,0),w=0,v=R,y=Tt}return}lt=lt||Z,pt=pt||H,Ft=Ft||J,(Z!==f||lt!==g)&&(r.blendEquationSeparate(kt[Z],kt[lt]),f=Z,g=lt),(H!==x||J!==S||pt!==E||Ft!==A)&&(r.blendFuncSeparate(Lt[H],Lt[J],Lt[pt],Lt[Ft]),x=H,S=J,E=pt,A=Ft),(oe.equals(b)===!1||Pe!==w)&&(r.blendColor(oe.r,oe.g,oe.b,Pe),b.copy(oe),w=Pe),v=R,y=!1}function fe(R,Z){R.side===Ii?Ct(r.CULL_FACE):ft(r.CULL_FACE);let H=R.side===En;Z&&(H=!H),Ht(H),R.blending===Ss&&R.transparent===!1?z(rr):z(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),s.setMask(R.colorWrite);const J=R.stencilWrite;o.setTest(J),J&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),te(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ft(r.SAMPLE_ALPHA_TO_COVERAGE):Ct(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(R){M!==R&&(R?r.frontFace(r.CW):r.frontFace(r.CCW),M=R)}function q(R){R!==mm?(ft(r.CULL_FACE),R!==P&&(R===yh?r.cullFace(r.BACK):R===_m?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ct(r.CULL_FACE),P=R}function bt(R){R!==N&&(K&&r.lineWidth(R),N=R)}function te(R,Z,H){R?(ft(r.POLYGON_OFFSET_FILL),(B!==Z||Y!==H)&&(r.polygonOffset(Z,H),B=Z,Y=H)):Ct(r.POLYGON_OFFSET_FILL)}function wt(R){R?ft(r.SCISSOR_TEST):Ct(r.SCISSOR_TEST)}function O(R){R===void 0&&(R=r.TEXTURE0+j-1),Q!==R&&(r.activeTexture(R),Q=R)}function D(R,Z,H){H===void 0&&(Q===null?H=r.TEXTURE0+j-1:H=Q);let J=k[H];J===void 0&&(J={type:void 0,texture:void 0},k[H]=J),(J.type!==R||J.texture!==Z)&&(Q!==H&&(r.activeTexture(H),Q=H),r.bindTexture(R,Z||vt[R]),J.type=R,J.texture=Z)}function tt(){const R=k[Q];R!==void 0&&R.type!==void 0&&(r.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function ot(){try{r.compressedTexImage2D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function at(){try{r.compressedTexImage3D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function st(){try{r.texSubImage2D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function yt(){try{r.texSubImage3D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function _t(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function xt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Zt(){try{r.texStorage2D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function dt(){try{r.texStorage3D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function mt(){try{r.texImage2D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function rt(){try{r.texImage3D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function F(R){Vt.equals(R)===!1&&(r.scissor(R.x,R.y,R.z,R.w),Vt.copy(R))}function I(R){nt.equals(R)===!1&&(r.viewport(R.x,R.y,R.z,R.w),nt.copy(R))}function T(R,Z){let H=c.get(Z);H===void 0&&(H=new WeakMap,c.set(Z,H));let J=H.get(R);J===void 0&&(J=r.getUniformBlockIndex(Z,R.name),H.set(R,J))}function C(R,Z){const J=c.get(Z).get(R);l.get(Z)!==J&&(r.uniformBlockBinding(Z,J,R.__bindingPointIndex),l.set(Z,J))}function U(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),d={},Q=null,k={},m={},h=new WeakMap,u=[],p=null,_=!1,v=null,f=null,x=null,S=null,g=null,E=null,A=null,b=new he(0,0,0),w=0,y=!1,M=null,P=null,N=null,B=null,Y=null,Vt.set(0,0,r.canvas.width,r.canvas.height),nt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ft,disable:Ct,bindFramebuffer:Dt,drawBuffers:Gt,useProgram:qt,setBlending:z,setMaterial:fe,setFlipSided:Ht,setCullFace:q,setLineWidth:bt,setPolygonOffset:te,setScissorTest:wt,activeTexture:O,bindTexture:D,unbindTexture:tt,compressedTexImage2D:ot,compressedTexImage3D:at,texImage2D:mt,texImage3D:rt,updateUBOMapping:T,uniformBlockBinding:C,texStorage2D:Zt,texStorage3D:dt,texSubImage2D:st,texSubImage3D:yt,compressedTexSubImage2D:_t,compressedTexSubImage3D:xt,scissor:F,viewport:I,reset:U}}function Rx(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,d=new WeakMap;let m;const h=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(O,D){return u?new OffscreenCanvas(O,D):Ko("canvas")}function _(O,D,tt){let ot=1;const at=wt(O);if((at.width>tt||at.height>tt)&&(ot=tt/Math.max(at.width,at.height)),ot<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const st=Math.floor(ot*at.width),yt=Math.floor(ot*at.height);m===void 0&&(m=p(st,yt));const _t=D?p(st,yt):m;return _t.width=st,_t.height=yt,_t.getContext("2d").drawImage(O,0,0,st,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+st+"x"+yt+")."),_t}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),O;return O}function v(O){return O.generateMipmaps}function f(O){r.generateMipmap(O)}function x(O){return O.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?r.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(O,D,tt,ot,at=!1){if(O!==null){if(r[O]!==void 0)return r[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let st=D;if(D===r.RED&&(tt===r.FLOAT&&(st=r.R32F),tt===r.HALF_FLOAT&&(st=r.R16F),tt===r.UNSIGNED_BYTE&&(st=r.R8)),D===r.RED_INTEGER&&(tt===r.UNSIGNED_BYTE&&(st=r.R8UI),tt===r.UNSIGNED_SHORT&&(st=r.R16UI),tt===r.UNSIGNED_INT&&(st=r.R32UI),tt===r.BYTE&&(st=r.R8I),tt===r.SHORT&&(st=r.R16I),tt===r.INT&&(st=r.R32I)),D===r.RG&&(tt===r.FLOAT&&(st=r.RG32F),tt===r.HALF_FLOAT&&(st=r.RG16F),tt===r.UNSIGNED_BYTE&&(st=r.RG8)),D===r.RG_INTEGER&&(tt===r.UNSIGNED_BYTE&&(st=r.RG8UI),tt===r.UNSIGNED_SHORT&&(st=r.RG16UI),tt===r.UNSIGNED_INT&&(st=r.RG32UI),tt===r.BYTE&&(st=r.RG8I),tt===r.SHORT&&(st=r.RG16I),tt===r.INT&&(st=r.RG32I)),D===r.RGB_INTEGER&&(tt===r.UNSIGNED_BYTE&&(st=r.RGB8UI),tt===r.UNSIGNED_SHORT&&(st=r.RGB16UI),tt===r.UNSIGNED_INT&&(st=r.RGB32UI),tt===r.BYTE&&(st=r.RGB8I),tt===r.SHORT&&(st=r.RGB16I),tt===r.INT&&(st=r.RGB32I)),D===r.RGBA_INTEGER&&(tt===r.UNSIGNED_BYTE&&(st=r.RGBA8UI),tt===r.UNSIGNED_SHORT&&(st=r.RGBA16UI),tt===r.UNSIGNED_INT&&(st=r.RGBA32UI),tt===r.BYTE&&(st=r.RGBA8I),tt===r.SHORT&&(st=r.RGBA16I),tt===r.INT&&(st=r.RGBA32I)),D===r.RGB&&tt===r.UNSIGNED_INT_5_9_9_9_REV&&(st=r.RGB9_E5),D===r.RGBA){const yt=at?$o:ue.getTransfer(ot);tt===r.FLOAT&&(st=r.RGBA32F),tt===r.HALF_FLOAT&&(st=r.RGBA16F),tt===r.UNSIGNED_BYTE&&(st=yt===ge?r.SRGB8_ALPHA8:r.RGBA8),tt===r.UNSIGNED_SHORT_4_4_4_4&&(st=r.RGBA4),tt===r.UNSIGNED_SHORT_5_5_5_1&&(st=r.RGB5_A1)}return(st===r.R16F||st===r.R32F||st===r.RG16F||st===r.RG32F||st===r.RGBA16F||st===r.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function g(O,D){let tt;return O?D===null||D===Gr||D===Us?tt=r.DEPTH24_STENCIL8:D===Oi?tt=r.DEPTH32F_STENCIL8:D===Ca&&(tt=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Gr||D===Us?tt=r.DEPTH_COMPONENT24:D===Oi?tt=r.DEPTH_COMPONENT32F:D===Ca&&(tt=r.DEPTH_COMPONENT16),tt}function E(O,D){return v(O)===!0||O.isFramebufferTexture&&O.minFilter!==pi&&O.minFilter!==xi?Math.log2(Math.max(D.width,D.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?D.mipmaps.length:1}function A(O){const D=O.target;D.removeEventListener("dispose",A),w(D),D.isVideoTexture&&d.delete(D)}function b(O){const D=O.target;D.removeEventListener("dispose",b),M(D)}function w(O){const D=n.get(O);if(D.__webglInit===void 0)return;const tt=O.source,ot=h.get(tt);if(ot){const at=ot[D.__cacheKey];at.usedTimes--,at.usedTimes===0&&y(O),Object.keys(ot).length===0&&h.delete(tt)}n.remove(O)}function y(O){const D=n.get(O);r.deleteTexture(D.__webglTexture);const tt=O.source,ot=h.get(tt);delete ot[D.__cacheKey],a.memory.textures--}function M(O){const D=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(D.__webglFramebuffer[ot]))for(let at=0;at<D.__webglFramebuffer[ot].length;at++)r.deleteFramebuffer(D.__webglFramebuffer[ot][at]);else r.deleteFramebuffer(D.__webglFramebuffer[ot]);D.__webglDepthbuffer&&r.deleteRenderbuffer(D.__webglDepthbuffer[ot])}else{if(Array.isArray(D.__webglFramebuffer))for(let ot=0;ot<D.__webglFramebuffer.length;ot++)r.deleteFramebuffer(D.__webglFramebuffer[ot]);else r.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&r.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&r.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let ot=0;ot<D.__webglColorRenderbuffer.length;ot++)D.__webglColorRenderbuffer[ot]&&r.deleteRenderbuffer(D.__webglColorRenderbuffer[ot]);D.__webglDepthRenderbuffer&&r.deleteRenderbuffer(D.__webglDepthRenderbuffer)}const tt=O.textures;for(let ot=0,at=tt.length;ot<at;ot++){const st=n.get(tt[ot]);st.__webglTexture&&(r.deleteTexture(st.__webglTexture),a.memory.textures--),n.remove(tt[ot])}n.remove(O)}let P=0;function N(){P=0}function B(){const O=P;return O>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+i.maxTextures),P+=1,O}function Y(O){const D=[];return D.push(O.wrapS),D.push(O.wrapT),D.push(O.wrapR||0),D.push(O.magFilter),D.push(O.minFilter),D.push(O.anisotropy),D.push(O.internalFormat),D.push(O.format),D.push(O.type),D.push(O.generateMipmaps),D.push(O.premultiplyAlpha),D.push(O.flipY),D.push(O.unpackAlignment),D.push(O.colorSpace),D.join()}function j(O,D){const tt=n.get(O);if(O.isVideoTexture&&bt(O),O.isRenderTargetTexture===!1&&O.version>0&&tt.__version!==O.version){const ot=O.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(tt,O,D);return}}e.bindTexture(r.TEXTURE_2D,tt.__webglTexture,r.TEXTURE0+D)}function K(O,D){const tt=n.get(O);if(O.version>0&&tt.__version!==O.version){nt(tt,O,D);return}e.bindTexture(r.TEXTURE_2D_ARRAY,tt.__webglTexture,r.TEXTURE0+D)}function $(O,D){const tt=n.get(O);if(O.version>0&&tt.__version!==O.version){nt(tt,O,D);return}e.bindTexture(r.TEXTURE_3D,tt.__webglTexture,r.TEXTURE0+D)}function G(O,D){const tt=n.get(O);if(O.version>0&&tt.__version!==O.version){ut(tt,O,D);return}e.bindTexture(r.TEXTURE_CUBE_MAP,tt.__webglTexture,r.TEXTURE0+D)}const Q={[Pc]:r.REPEAT,[Lr]:r.CLAMP_TO_EDGE,[Dc]:r.MIRRORED_REPEAT},k={[pi]:r.NEAREST,[Xm]:r.NEAREST_MIPMAP_NEAREST,[Za]:r.NEAREST_MIPMAP_LINEAR,[xi]:r.LINEAR,[El]:r.LINEAR_MIPMAP_NEAREST,[Ir]:r.LINEAR_MIPMAP_LINEAR},ht={[jm]:r.NEVER,[n_]:r.ALWAYS,[Km]:r.LESS,[yd]:r.LEQUAL,[Jm]:r.EQUAL,[e_]:r.GEQUAL,[Qm]:r.GREATER,[t_]:r.NOTEQUAL};function Et(O,D){if(D.type===Oi&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===xi||D.magFilter===El||D.magFilter===Za||D.magFilter===Ir||D.minFilter===xi||D.minFilter===El||D.minFilter===Za||D.minFilter===Ir)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(O,r.TEXTURE_WRAP_S,Q[D.wrapS]),r.texParameteri(O,r.TEXTURE_WRAP_T,Q[D.wrapT]),(O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY)&&r.texParameteri(O,r.TEXTURE_WRAP_R,Q[D.wrapR]),r.texParameteri(O,r.TEXTURE_MAG_FILTER,k[D.magFilter]),r.texParameteri(O,r.TEXTURE_MIN_FILTER,k[D.minFilter]),D.compareFunction&&(r.texParameteri(O,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(O,r.TEXTURE_COMPARE_FUNC,ht[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===pi||D.minFilter!==Za&&D.minFilter!==Ir||D.type===Oi&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){const tt=t.get("EXT_texture_filter_anisotropic");r.texParameterf(O,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,i.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function Vt(O,D){let tt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,D.addEventListener("dispose",A));const ot=D.source;let at=h.get(ot);at===void 0&&(at={},h.set(ot,at));const st=Y(D);if(st!==O.__cacheKey){at[st]===void 0&&(at[st]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,tt=!0),at[st].usedTimes++;const yt=at[O.__cacheKey];yt!==void 0&&(at[O.__cacheKey].usedTimes--,yt.usedTimes===0&&y(D)),O.__cacheKey=st,O.__webglTexture=at[st].texture}return tt}function nt(O,D,tt){let ot=r.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(ot=r.TEXTURE_2D_ARRAY),D.isData3DTexture&&(ot=r.TEXTURE_3D);const at=Vt(O,D),st=D.source;e.bindTexture(ot,O.__webglTexture,r.TEXTURE0+tt);const yt=n.get(st);if(st.version!==yt.__version||at===!0){e.activeTexture(r.TEXTURE0+tt);const _t=ue.getPrimaries(ue.workingColorSpace),xt=D.colorSpace===Ji?null:ue.getPrimaries(D.colorSpace),Zt=D.colorSpace===Ji||_t===xt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,D.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,D.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let dt=_(D.image,!1,i.maxTextureSize);dt=te(D,dt);const mt=s.convert(D.format,D.colorSpace),rt=s.convert(D.type);let F=S(D.internalFormat,mt,rt,D.colorSpace,D.isVideoTexture);Et(ot,D);let I;const T=D.mipmaps,C=D.isVideoTexture!==!0,U=yt.__version===void 0||at===!0,R=st.dataReady,Z=E(D,dt);if(D.isDepthTexture)F=g(D.format===Os,D.type),U&&(C?e.texStorage2D(r.TEXTURE_2D,1,F,dt.width,dt.height):e.texImage2D(r.TEXTURE_2D,0,F,dt.width,dt.height,0,mt,rt,null));else if(D.isDataTexture)if(T.length>0){C&&U&&e.texStorage2D(r.TEXTURE_2D,Z,F,T[0].width,T[0].height);for(let H=0,J=T.length;H<J;H++)I=T[H],C?R&&e.texSubImage2D(r.TEXTURE_2D,H,0,0,I.width,I.height,mt,rt,I.data):e.texImage2D(r.TEXTURE_2D,H,F,I.width,I.height,0,mt,rt,I.data);D.generateMipmaps=!1}else C?(U&&e.texStorage2D(r.TEXTURE_2D,Z,F,dt.width,dt.height),R&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,dt.width,dt.height,mt,rt,dt.data)):e.texImage2D(r.TEXTURE_2D,0,F,dt.width,dt.height,0,mt,rt,dt.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){C&&U&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Z,F,T[0].width,T[0].height,dt.depth);for(let H=0,J=T.length;H<J;H++)if(I=T[H],D.format!==di)if(mt!==null)if(C){if(R)if(D.layerUpdates.size>0){const lt=Kh(I.width,I.height,D.format,D.type);for(const pt of D.layerUpdates){const Ft=I.data.subarray(pt*lt/I.data.BYTES_PER_ELEMENT,(pt+1)*lt/I.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,H,0,0,pt,I.width,I.height,1,mt,Ft)}D.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,H,0,0,0,I.width,I.height,dt.depth,mt,I.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,H,F,I.width,I.height,dt.depth,0,I.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else C?R&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,H,0,0,0,I.width,I.height,dt.depth,mt,rt,I.data):e.texImage3D(r.TEXTURE_2D_ARRAY,H,F,I.width,I.height,dt.depth,0,mt,rt,I.data)}else{C&&U&&e.texStorage2D(r.TEXTURE_2D,Z,F,T[0].width,T[0].height);for(let H=0,J=T.length;H<J;H++)I=T[H],D.format!==di?mt!==null?C?R&&e.compressedTexSubImage2D(r.TEXTURE_2D,H,0,0,I.width,I.height,mt,I.data):e.compressedTexImage2D(r.TEXTURE_2D,H,F,I.width,I.height,0,I.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):C?R&&e.texSubImage2D(r.TEXTURE_2D,H,0,0,I.width,I.height,mt,rt,I.data):e.texImage2D(r.TEXTURE_2D,H,F,I.width,I.height,0,mt,rt,I.data)}else if(D.isDataArrayTexture)if(C){if(U&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Z,F,dt.width,dt.height,dt.depth),R)if(D.layerUpdates.size>0){const H=Kh(dt.width,dt.height,D.format,D.type);for(const J of D.layerUpdates){const lt=dt.data.subarray(J*H/dt.data.BYTES_PER_ELEMENT,(J+1)*H/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,J,dt.width,dt.height,1,mt,rt,lt)}D.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,mt,rt,dt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,F,dt.width,dt.height,dt.depth,0,mt,rt,dt.data);else if(D.isData3DTexture)C?(U&&e.texStorage3D(r.TEXTURE_3D,Z,F,dt.width,dt.height,dt.depth),R&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,mt,rt,dt.data)):e.texImage3D(r.TEXTURE_3D,0,F,dt.width,dt.height,dt.depth,0,mt,rt,dt.data);else if(D.isFramebufferTexture){if(U)if(C)e.texStorage2D(r.TEXTURE_2D,Z,F,dt.width,dt.height);else{let H=dt.width,J=dt.height;for(let lt=0;lt<Z;lt++)e.texImage2D(r.TEXTURE_2D,lt,F,H,J,0,mt,rt,null),H>>=1,J>>=1}}else if(T.length>0){if(C&&U){const H=wt(T[0]);e.texStorage2D(r.TEXTURE_2D,Z,F,H.width,H.height)}for(let H=0,J=T.length;H<J;H++)I=T[H],C?R&&e.texSubImage2D(r.TEXTURE_2D,H,0,0,mt,rt,I):e.texImage2D(r.TEXTURE_2D,H,F,mt,rt,I);D.generateMipmaps=!1}else if(C){if(U){const H=wt(dt);e.texStorage2D(r.TEXTURE_2D,Z,F,H.width,H.height)}R&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,mt,rt,dt)}else e.texImage2D(r.TEXTURE_2D,0,F,mt,rt,dt);v(D)&&f(ot),yt.__version=st.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function ut(O,D,tt){if(D.image.length!==6)return;const ot=Vt(O,D),at=D.source;e.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+tt);const st=n.get(at);if(at.version!==st.__version||ot===!0){e.activeTexture(r.TEXTURE0+tt);const yt=ue.getPrimaries(ue.workingColorSpace),_t=D.colorSpace===Ji?null:ue.getPrimaries(D.colorSpace),xt=D.colorSpace===Ji||yt===_t?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,D.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,D.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const Zt=D.isCompressedTexture||D.image[0].isCompressedTexture,dt=D.image[0]&&D.image[0].isDataTexture,mt=[];for(let J=0;J<6;J++)!Zt&&!dt?mt[J]=_(D.image[J],!0,i.maxCubemapSize):mt[J]=dt?D.image[J].image:D.image[J],mt[J]=te(D,mt[J]);const rt=mt[0],F=s.convert(D.format,D.colorSpace),I=s.convert(D.type),T=S(D.internalFormat,F,I,D.colorSpace),C=D.isVideoTexture!==!0,U=st.__version===void 0||ot===!0,R=at.dataReady;let Z=E(D,rt);Et(r.TEXTURE_CUBE_MAP,D);let H;if(Zt){C&&U&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Z,T,rt.width,rt.height);for(let J=0;J<6;J++){H=mt[J].mipmaps;for(let lt=0;lt<H.length;lt++){const pt=H[lt];D.format!==di?F!==null?C?R&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt,0,0,pt.width,pt.height,F,pt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt,T,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C?R&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt,0,0,pt.width,pt.height,F,I,pt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt,T,pt.width,pt.height,0,F,I,pt.data)}}}else{if(H=D.mipmaps,C&&U){H.length>0&&Z++;const J=wt(mt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Z,T,J.width,J.height)}for(let J=0;J<6;J++)if(dt){C?R&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,mt[J].width,mt[J].height,F,I,mt[J].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,T,mt[J].width,mt[J].height,0,F,I,mt[J].data);for(let lt=0;lt<H.length;lt++){const Ft=H[lt].image[J].image;C?R&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt+1,0,0,Ft.width,Ft.height,F,I,Ft.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt+1,T,Ft.width,Ft.height,0,F,I,Ft.data)}}else{C?R&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,F,I,mt[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,T,F,I,mt[J]);for(let lt=0;lt<H.length;lt++){const pt=H[lt];C?R&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt+1,0,0,F,I,pt.image[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt+1,T,F,I,pt.image[J])}}}v(D)&&f(r.TEXTURE_CUBE_MAP),st.__version=at.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function vt(O,D,tt,ot,at,st){const yt=s.convert(tt.format,tt.colorSpace),_t=s.convert(tt.type),xt=S(tt.internalFormat,yt,_t,tt.colorSpace),Zt=n.get(D),dt=n.get(tt);if(dt.__renderTarget=D,!Zt.__hasExternalTextures){const mt=Math.max(1,D.width>>st),rt=Math.max(1,D.height>>st);at===r.TEXTURE_3D||at===r.TEXTURE_2D_ARRAY?e.texImage3D(at,st,xt,mt,rt,D.depth,0,yt,_t,null):e.texImage2D(at,st,xt,mt,rt,0,yt,_t,null)}e.bindFramebuffer(r.FRAMEBUFFER,O),q(D)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ot,at,dt.__webglTexture,0,Ht(D)):(at===r.TEXTURE_2D||at>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ot,at,dt.__webglTexture,st),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ft(O,D,tt){if(r.bindRenderbuffer(r.RENDERBUFFER,O),D.depthBuffer){const ot=D.depthTexture,at=ot&&ot.isDepthTexture?ot.type:null,st=g(D.stencilBuffer,at),yt=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_t=Ht(D);q(D)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,_t,st,D.width,D.height):tt?r.renderbufferStorageMultisample(r.RENDERBUFFER,_t,st,D.width,D.height):r.renderbufferStorage(r.RENDERBUFFER,st,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,yt,r.RENDERBUFFER,O)}else{const ot=D.textures;for(let at=0;at<ot.length;at++){const st=ot[at],yt=s.convert(st.format,st.colorSpace),_t=s.convert(st.type),xt=S(st.internalFormat,yt,_t,st.colorSpace),Zt=Ht(D);tt&&q(D)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Zt,xt,D.width,D.height):q(D)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Zt,xt,D.width,D.height):r.renderbufferStorage(r.RENDERBUFFER,xt,D.width,D.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ct(O,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,O),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ot=n.get(D.depthTexture);ot.__renderTarget=D,(!ot.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),j(D.depthTexture,0);const at=ot.__webglTexture,st=Ht(D);if(D.depthTexture.format===Ms)q(D)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,at,0,st):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,at,0);else if(D.depthTexture.format===Os)q(D)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,at,0,st):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Dt(O){const D=n.get(O),tt=O.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==O.depthTexture){const ot=O.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),ot){const at=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,ot.removeEventListener("dispose",at)};ot.addEventListener("dispose",at),D.__depthDisposeCallback=at}D.__boundDepthTexture=ot}if(O.depthTexture&&!D.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");Ct(D.__webglFramebuffer,O)}else if(tt){D.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(r.FRAMEBUFFER,D.__webglFramebuffer[ot]),D.__webglDepthbuffer[ot]===void 0)D.__webglDepthbuffer[ot]=r.createRenderbuffer(),ft(D.__webglDepthbuffer[ot],O,!1);else{const at=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,st=D.__webglDepthbuffer[ot];r.bindRenderbuffer(r.RENDERBUFFER,st),r.framebufferRenderbuffer(r.FRAMEBUFFER,at,r.RENDERBUFFER,st)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=r.createRenderbuffer(),ft(D.__webglDepthbuffer,O,!1);else{const ot=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,at=D.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,at),r.framebufferRenderbuffer(r.FRAMEBUFFER,ot,r.RENDERBUFFER,at)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Gt(O,D,tt){const ot=n.get(O);D!==void 0&&vt(ot.__webglFramebuffer,O,O.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),tt!==void 0&&Dt(O)}function qt(O){const D=O.texture,tt=n.get(O),ot=n.get(D);O.addEventListener("dispose",b);const at=O.textures,st=O.isWebGLCubeRenderTarget===!0,yt=at.length>1;if(yt||(ot.__webglTexture===void 0&&(ot.__webglTexture=r.createTexture()),ot.__version=D.version,a.memory.textures++),st){tt.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(D.mipmaps&&D.mipmaps.length>0){tt.__webglFramebuffer[_t]=[];for(let xt=0;xt<D.mipmaps.length;xt++)tt.__webglFramebuffer[_t][xt]=r.createFramebuffer()}else tt.__webglFramebuffer[_t]=r.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){tt.__webglFramebuffer=[];for(let _t=0;_t<D.mipmaps.length;_t++)tt.__webglFramebuffer[_t]=r.createFramebuffer()}else tt.__webglFramebuffer=r.createFramebuffer();if(yt)for(let _t=0,xt=at.length;_t<xt;_t++){const Zt=n.get(at[_t]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=r.createTexture(),a.memory.textures++)}if(O.samples>0&&q(O)===!1){tt.__webglMultisampledFramebuffer=r.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let _t=0;_t<at.length;_t++){const xt=at[_t];tt.__webglColorRenderbuffer[_t]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,tt.__webglColorRenderbuffer[_t]);const Zt=s.convert(xt.format,xt.colorSpace),dt=s.convert(xt.type),mt=S(xt.internalFormat,Zt,dt,xt.colorSpace,O.isXRRenderTarget===!0),rt=Ht(O);r.renderbufferStorageMultisample(r.RENDERBUFFER,rt,mt,O.width,O.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,tt.__webglColorRenderbuffer[_t])}r.bindRenderbuffer(r.RENDERBUFFER,null),O.depthBuffer&&(tt.__webglDepthRenderbuffer=r.createRenderbuffer(),ft(tt.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(st){e.bindTexture(r.TEXTURE_CUBE_MAP,ot.__webglTexture),Et(r.TEXTURE_CUBE_MAP,D);for(let _t=0;_t<6;_t++)if(D.mipmaps&&D.mipmaps.length>0)for(let xt=0;xt<D.mipmaps.length;xt++)vt(tt.__webglFramebuffer[_t][xt],O,D,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,xt);else vt(tt.__webglFramebuffer[_t],O,D,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);v(D)&&f(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let _t=0,xt=at.length;_t<xt;_t++){const Zt=at[_t],dt=n.get(Zt);e.bindTexture(r.TEXTURE_2D,dt.__webglTexture),Et(r.TEXTURE_2D,Zt),vt(tt.__webglFramebuffer,O,Zt,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,0),v(Zt)&&f(r.TEXTURE_2D)}e.unbindTexture()}else{let _t=r.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(_t=O.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(_t,ot.__webglTexture),Et(_t,D),D.mipmaps&&D.mipmaps.length>0)for(let xt=0;xt<D.mipmaps.length;xt++)vt(tt.__webglFramebuffer[xt],O,D,r.COLOR_ATTACHMENT0,_t,xt);else vt(tt.__webglFramebuffer,O,D,r.COLOR_ATTACHMENT0,_t,0);v(D)&&f(_t),e.unbindTexture()}O.depthBuffer&&Dt(O)}function kt(O){const D=O.textures;for(let tt=0,ot=D.length;tt<ot;tt++){const at=D[tt];if(v(at)){const st=x(O),yt=n.get(at).__webglTexture;e.bindTexture(st,yt),f(st),e.unbindTexture()}}}const Lt=[],z=[];function fe(O){if(O.samples>0){if(q(O)===!1){const D=O.textures,tt=O.width,ot=O.height;let at=r.COLOR_BUFFER_BIT;const st=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,yt=n.get(O),_t=D.length>1;if(_t)for(let xt=0;xt<D.length;xt++)e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let xt=0;xt<D.length;xt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(at|=r.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(at|=r.STENCIL_BUFFER_BIT)),_t){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);const Zt=n.get(D[xt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Zt,0)}r.blitFramebuffer(0,0,tt,ot,0,0,tt,ot,at,r.NEAREST),l===!0&&(Lt.length=0,z.length=0,Lt.push(r.COLOR_ATTACHMENT0+xt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Lt.push(st),z.push(st),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,z)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Lt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),_t)for(let xt=0;xt<D.length;xt++){e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);const Zt=n.get(D[xt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,Zt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){const D=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[D])}}}function Ht(O){return Math.min(i.maxSamples,O.samples)}function q(O){const D=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function bt(O){const D=a.render.frame;d.get(O)!==D&&(d.set(O,D),O.update())}function te(O,D){const tt=O.colorSpace,ot=O.format,at=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||tt!==Ns&&tt!==Ji&&(ue.getTransfer(tt)===ge?(ot!==di||at!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),D}function wt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=j,this.setTexture2DArray=K,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=Gt,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=q}function Px(r,t){function e(n,i=Ji){let s;const a=ue.getTransfer(i);if(n===zi)return r.UNSIGNED_BYTE;if(n===Iu)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Uu)return r.UNSIGNED_SHORT_5_5_5_1;if(n===hd)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===cd)return r.BYTE;if(n===ud)return r.SHORT;if(n===Ca)return r.UNSIGNED_SHORT;if(n===Lu)return r.INT;if(n===Gr)return r.UNSIGNED_INT;if(n===Oi)return r.FLOAT;if(n===Ba)return r.HALF_FLOAT;if(n===fd)return r.ALPHA;if(n===dd)return r.RGB;if(n===di)return r.RGBA;if(n===pd)return r.LUMINANCE;if(n===md)return r.LUMINANCE_ALPHA;if(n===Ms)return r.DEPTH_COMPONENT;if(n===Os)return r.DEPTH_STENCIL;if(n===_d)return r.RED;if(n===Ou)return r.RED_INTEGER;if(n===gd)return r.RG;if(n===Nu)return r.RG_INTEGER;if(n===Fu)return r.RGBA_INTEGER;if(n===Io||n===Uo||n===Oo||n===No)if(a===ge)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Io)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===No)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Io)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===No)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lc||n===Ic||n===Uc||n===Oc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Lc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ic)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nc||n===Fc||n===kc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Nc||n===Fc)return a===ge?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===kc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bc||n===zc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===Yc||n===Zc||n===qc||n===$c||n===jc||n===Kc||n===Jc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Bc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$c)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fo||n===Qc||n===tu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Fo)return a===ge?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vd||n===eu||n===nu||n===iu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Fo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===eu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===iu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const Dx={type:"move"};class ic{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const v=e.getJointPose(_,n),f=this._getHandJoint(c,_);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}const d=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],h=d.position.distanceTo(m.position),u=.02,p=.005;c.inputState.pinching&&h>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dx)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new sa;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ix=`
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

}`;class Ux{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new bn,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ur({vertexShader:Lx,fragmentShader:Ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ii(new ml(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ox extends Xs{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,d=null,m=null,h=null,u=null,p=null;const _=new Ux,v=e.getContextAttributes();let f=null,x=null;const S=[],g=[],E=new Wt;let A=null;const b=new ti;b.viewport=new Oe;const w=new ti;w.viewport=new Oe;const y=[b,w],M=new tg;let P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ut=S[nt];return ut===void 0&&(ut=new ic,S[nt]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(nt){let ut=S[nt];return ut===void 0&&(ut=new ic,S[nt]=ut),ut.getGripSpace()},this.getHand=function(nt){let ut=S[nt];return ut===void 0&&(ut=new ic,S[nt]=ut),ut.getHandSpace()};function B(nt){const ut=g.indexOf(nt.inputSource);if(ut===-1)return;const vt=S[ut];vt!==void 0&&(vt.update(nt.inputSource,nt.frame,c||a),vt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function Y(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",j);for(let nt=0;nt<S.length;nt++){const ut=g[nt];ut!==null&&(g[nt]=null,S[nt].disconnect(ut))}P=null,N=null,_.reset(),t.setRenderTarget(f),u=null,h=null,m=null,i=null,x=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){s=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return m},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(nt){if(i=nt,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(E),i.renderState.layers===void 0){const ut={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,ut),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Wr(u.framebufferWidth,u.framebufferHeight,{format:di,type:zi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let ut=null,vt=null,ft=null;v.depth&&(ft=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=v.stencil?Os:Ms,vt=v.stencil?Us:Gr);const Ct={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:s};m=new XRWebGLBinding(i,e),h=m.createProjectionLayer(Ct),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new Wr(h.textureWidth,h.textureHeight,{format:di,type:zi,depthTexture:new Id(h.textureWidth,h.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Vt.setContext(i),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(nt){for(let ut=0;ut<nt.removed.length;ut++){const vt=nt.removed[ut],ft=g.indexOf(vt);ft>=0&&(g[ft]=null,S[ft].disconnect(vt))}for(let ut=0;ut<nt.added.length;ut++){const vt=nt.added[ut];let ft=g.indexOf(vt);if(ft===-1){for(let Dt=0;Dt<S.length;Dt++)if(Dt>=g.length){g.push(vt),ft=Dt;break}else if(g[Dt]===null){g[Dt]=vt,ft=Dt;break}if(ft===-1)break}const Ct=S[ft];Ct&&Ct.connect(vt)}}const K=new W,$=new W;function G(nt,ut,vt){K.setFromMatrixPosition(ut.matrixWorld),$.setFromMatrixPosition(vt.matrixWorld);const ft=K.distanceTo($),Ct=ut.projectionMatrix.elements,Dt=vt.projectionMatrix.elements,Gt=Ct[14]/(Ct[10]-1),qt=Ct[14]/(Ct[10]+1),kt=(Ct[9]+1)/Ct[5],Lt=(Ct[9]-1)/Ct[5],z=(Ct[8]-1)/Ct[0],fe=(Dt[8]+1)/Dt[0],Ht=Gt*z,q=Gt*fe,bt=ft/(-z+fe),te=bt*-z;if(ut.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(te),nt.translateZ(bt),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Ct[10]===-1)nt.projectionMatrix.copy(ut.projectionMatrix),nt.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const wt=Gt+bt,O=qt+bt,D=Ht-te,tt=q+(ft-te),ot=kt*qt/O*wt,at=Lt*qt/O*wt;nt.projectionMatrix.makePerspective(D,tt,ot,at,wt,O),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function Q(nt,ut){ut===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ut.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(i===null)return;let ut=nt.near,vt=nt.far;_.texture!==null&&(_.depthNear>0&&(ut=_.depthNear),_.depthFar>0&&(vt=_.depthFar)),M.near=w.near=b.near=ut,M.far=w.far=b.far=vt,(P!==M.near||N!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,N=M.far),b.layers.mask=nt.layers.mask|2,w.layers.mask=nt.layers.mask|4,M.layers.mask=b.layers.mask|w.layers.mask;const ft=nt.parent,Ct=M.cameras;Q(M,ft);for(let Dt=0;Dt<Ct.length;Dt++)Q(Ct[Dt],ft);Ct.length===2?G(M,b,w):M.projectionMatrix.copy(b.projectionMatrix),k(nt,M,ft)};function k(nt,ut,vt){vt===null?nt.matrix.copy(ut.matrixWorld):(nt.matrix.copy(vt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ut.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ut.projectionMatrix),nt.projectionMatrixInverse.copy(ut.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=ru*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(nt){l=nt,h!==null&&(h.fixedFoveation=nt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=nt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let ht=null;function Et(nt,ut){if(d=ut.getViewerPose(c||a),p=ut,d!==null){const vt=d.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let ft=!1;vt.length!==M.cameras.length&&(M.cameras.length=0,ft=!0);for(let Dt=0;Dt<vt.length;Dt++){const Gt=vt[Dt];let qt=null;if(u!==null)qt=u.getViewport(Gt);else{const Lt=m.getViewSubImage(h,Gt);qt=Lt.viewport,Dt===0&&(t.setRenderTargetTextures(x,Lt.colorTexture,h.ignoreDepthValues?void 0:Lt.depthStencilTexture),t.setRenderTarget(x))}let kt=y[Dt];kt===void 0&&(kt=new ti,kt.layers.enable(Dt),kt.viewport=new Oe,y[Dt]=kt),kt.matrix.fromArray(Gt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Gt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(qt.x,qt.y,qt.width,qt.height),Dt===0&&(M.matrix.copy(kt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ft===!0&&M.cameras.push(kt)}const Ct=i.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){const Dt=m.getDepthInformation(vt[0]);Dt&&Dt.isValid&&Dt.texture&&_.init(t,Dt,i.renderState)}}for(let vt=0;vt<S.length;vt++){const ft=g[vt],Ct=S[vt];ft!==null&&Ct!==void 0&&Ct.update(ft,ut,c||a)}ht&&ht(nt,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),p=null}const Vt=new Fd;Vt.setAnimationLoop(Et),this.setAnimationLoop=function(nt){ht=nt},this.dispose=function(){}}}const Mr=new Hi,Nx=new Re;function Fx(r,t){function e(v,f){v.matrixAutoUpdate===!0&&v.updateMatrix(),f.value.copy(v.matrix)}function n(v,f){f.color.getRGB(v.fogColor.value,Ad(r)),f.isFog?(v.fogNear.value=f.near,v.fogFar.value=f.far):f.isFogExp2&&(v.fogDensity.value=f.density)}function i(v,f,x,S,g){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(v,f):f.isMeshToonMaterial?(s(v,f),m(v,f)):f.isMeshPhongMaterial?(s(v,f),d(v,f)):f.isMeshStandardMaterial?(s(v,f),h(v,f),f.isMeshPhysicalMaterial&&u(v,f,g)):f.isMeshMatcapMaterial?(s(v,f),p(v,f)):f.isMeshDepthMaterial?s(v,f):f.isMeshDistanceMaterial?(s(v,f),_(v,f)):f.isMeshNormalMaterial?s(v,f):f.isLineBasicMaterial?(a(v,f),f.isLineDashedMaterial&&o(v,f)):f.isPointsMaterial?l(v,f,x,S):f.isSpriteMaterial?c(v,f):f.isShadowMaterial?(v.color.value.copy(f.color),v.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(v,f){v.opacity.value=f.opacity,f.color&&v.diffuse.value.copy(f.color),f.emissive&&v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(v.map.value=f.map,e(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,e(f.alphaMap,v.alphaMapTransform)),f.bumpMap&&(v.bumpMap.value=f.bumpMap,e(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===En&&(v.bumpScale.value*=-1)),f.normalMap&&(v.normalMap.value=f.normalMap,e(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===En&&v.normalScale.value.negate()),f.displacementMap&&(v.displacementMap.value=f.displacementMap,e(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias),f.emissiveMap&&(v.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,v.emissiveMapTransform)),f.specularMap&&(v.specularMap.value=f.specularMap,e(f.specularMap,v.specularMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest);const x=t.get(f),S=x.envMap,g=x.envMapRotation;S&&(v.envMap.value=S,Mr.copy(g),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),v.envMapRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(Mr)),v.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio),f.lightMap&&(v.lightMap.value=f.lightMap,v.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,v.lightMapTransform)),f.aoMap&&(v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,v.aoMapTransform))}function a(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map&&(v.map.value=f.map,e(f.map,v.mapTransform))}function o(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function l(v,f,x,S){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*x,v.scale.value=S*.5,f.map&&(v.map.value=f.map,e(f.map,v.uvTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,e(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function c(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map&&(v.map.value=f.map,e(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,e(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function d(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,1e-4)}function m(v,f){f.gradientMap&&(v.gradientMap.value=f.gradientMap)}function h(v,f){v.metalness.value=f.metalness,f.metalnessMap&&(v.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,v.metalnessMapTransform)),v.roughness.value=f.roughness,f.roughnessMap&&(v.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,v.roughnessMapTransform)),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)}function u(v,f,x){v.ior.value=f.ior,f.sheen>0&&(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(v.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,v.sheenColorMapTransform)),f.sheenRoughnessMap&&(v.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,v.sheenRoughnessMapTransform))),f.clearcoat>0&&(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(v.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,v.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(v.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===En&&v.clearcoatNormalScale.value.negate())),f.dispersion>0&&(v.dispersion.value=f.dispersion),f.iridescence>0&&(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(v.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,v.iridescenceMapTransform)),f.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),f.transmission>0&&(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=x.texture,v.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(v.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,v.transmissionMapTransform)),v.thickness.value=f.thickness,f.thicknessMap&&(v.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(v.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap&&(v.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,v.specularColorMapTransform)),f.specularIntensityMap&&(v.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,v.specularIntensityMapTransform))}function p(v,f){f.matcap&&(v.matcap.value=f.matcap)}function _(v,f){const x=t.get(f).light;v.referencePosition.value.setFromMatrixPosition(x.matrixWorld),v.nearDistance.value=x.shadow.camera.near,v.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function kx(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,S){const g=S.program;n.uniformBlockBinding(x,g)}function c(x,S){let g=i[x.id];g===void 0&&(p(x),g=d(x),i[x.id]=g,x.addEventListener("dispose",v));const E=S.program;n.updateUBOMapping(x,E);const A=t.render.frame;s[x.id]!==A&&(h(x),s[x.id]=A)}function d(x){const S=m();x.__bindingPointIndex=S;const g=r.createBuffer(),E=x.__size,A=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,g),r.bufferData(r.UNIFORM_BUFFER,E,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,g),g}function m(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const S=i[x.id],g=x.uniforms,E=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let A=0,b=g.length;A<b;A++){const w=Array.isArray(g[A])?g[A]:[g[A]];for(let y=0,M=w.length;y<M;y++){const P=w[y];if(u(P,A,y,E)===!0){const N=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let Y=0;for(let j=0;j<B.length;j++){const K=B[j],$=_(K);typeof K=="number"||typeof K=="boolean"?(P.__data[0]=K,r.bufferSubData(r.UNIFORM_BUFFER,N+Y,P.__data)):K.isMatrix3?(P.__data[0]=K.elements[0],P.__data[1]=K.elements[1],P.__data[2]=K.elements[2],P.__data[3]=0,P.__data[4]=K.elements[3],P.__data[5]=K.elements[4],P.__data[6]=K.elements[5],P.__data[7]=0,P.__data[8]=K.elements[6],P.__data[9]=K.elements[7],P.__data[10]=K.elements[8],P.__data[11]=0):(K.toArray(P.__data,Y),Y+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(x,S,g,E){const A=x.value,b=S+"_"+g;if(E[b]===void 0)return typeof A=="number"||typeof A=="boolean"?E[b]=A:E[b]=A.clone(),!0;{const w=E[b];if(typeof A=="number"||typeof A=="boolean"){if(w!==A)return E[b]=A,!0}else if(w.equals(A)===!1)return w.copy(A),!0}return!1}function p(x){const S=x.uniforms;let g=0;const E=16;for(let b=0,w=S.length;b<w;b++){const y=Array.isArray(S[b])?S[b]:[S[b]];for(let M=0,P=y.length;M<P;M++){const N=y[M],B=Array.isArray(N.value)?N.value:[N.value];for(let Y=0,j=B.length;Y<j;Y++){const K=B[Y],$=_(K),G=g%E,Q=G%$.boundary,k=G+Q;g+=Q,k!==0&&E-k<$.storage&&(g+=E-k),N.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=g,g+=$.storage}}}const A=g%E;return A>0&&(g+=E-A),x.__size=g,x.__cache={},this}function _(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function v(x){const S=x.target;S.removeEventListener("dispose",v);const g=a.indexOf(S.__bindingPointIndex);a.splice(g,1),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function f(){for(const x in i)r.deleteBuffer(i[x]);a=[],i={},s={}}return{bind:l,update:c,dispose:f}}class Bx{constructor(t={}){const{canvas:e=r_(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;const p=new Uint32Array(4),_=new Int32Array(4);let v=null,f=null;const x=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qn,this.toneMapping=sr,this.toneMappingExposure=1;const g=this;let E=!1,A=0,b=0,w=null,y=-1,M=null;const P=new Oe,N=new Oe;let B=null;const Y=new he(0);let j=0,K=e.width,$=e.height,G=1,Q=null,k=null;const ht=new Oe(0,0,K,$),Et=new Oe(0,0,K,$);let Vt=!1;const nt=new Pd;let ut=!1,vt=!1;const ft=new Re,Ct=new Re,Dt=new W,Gt=new Oe,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kt=!1;function Lt(){return w===null?G:1}let z=n;function fe(L,V){return e.getContext(L,V)}try{const L={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Du}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),z===null){const V="webgl2";if(z=fe(V,L),z===null)throw fe(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Ht,q,bt,te,wt,O,D,tt,ot,at,st,yt,_t,xt,Zt,dt,mt,rt,F,I,T,C,U,R;function Z(){Ht=new q0(z),Ht.init(),C=new Px(z,Ht),q=new V0(z,Ht,t,C),bt=new Cx(z,Ht),q.reverseDepthBuffer&&h&&bt.buffers.depth.setReversed(!0),te=new K0(z),wt=new mx,O=new Rx(z,Ht,bt,wt,q,C,te),D=new W0(g),tt=new Z0(g),ot=new rg(z),U=new z0(z,ot),at=new $0(z,ot,te,U),st=new Q0(z,at,ot,te),F=new J0(z,q,O),dt=new G0(wt),yt=new px(g,D,tt,Ht,q,U,dt),_t=new Fx(g,wt),xt=new gx,Zt=new Tx(Ht),rt=new B0(g,D,tt,bt,st,u,l),mt=new wx(g,st,q),R=new kx(z,te,q,bt),I=new H0(z,Ht,te),T=new j0(z,Ht,te),te.programs=yt.programs,g.capabilities=q,g.extensions=Ht,g.properties=wt,g.renderLists=xt,g.shadowMap=mt,g.state=bt,g.info=te}Z();const H=new Ox(g,z);this.xr=H,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const L=Ht.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=Ht.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(L){L!==void 0&&(G=L,this.setSize(K,$,!1))},this.getSize=function(L){return L.set(K,$)},this.setSize=function(L,V,et=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=L,$=V,e.width=Math.floor(L*G),e.height=Math.floor(V*G),et===!0&&(e.style.width=L+"px",e.style.height=V+"px"),this.setViewport(0,0,L,V)},this.getDrawingBufferSize=function(L){return L.set(K*G,$*G).floor()},this.setDrawingBufferSize=function(L,V,et){K=L,$=V,G=et,e.width=Math.floor(L*et),e.height=Math.floor(V*et),this.setViewport(0,0,L,V)},this.getCurrentViewport=function(L){return L.copy(P)},this.getViewport=function(L){return L.copy(ht)},this.setViewport=function(L,V,et,it){L.isVector4?ht.set(L.x,L.y,L.z,L.w):ht.set(L,V,et,it),bt.viewport(P.copy(ht).multiplyScalar(G).round())},this.getScissor=function(L){return L.copy(Et)},this.setScissor=function(L,V,et,it){L.isVector4?Et.set(L.x,L.y,L.z,L.w):Et.set(L,V,et,it),bt.scissor(N.copy(Et).multiplyScalar(G).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(L){bt.setScissorTest(Vt=L)},this.setOpaqueSort=function(L){Q=L},this.setTransparentSort=function(L){k=L},this.getClearColor=function(L){return L.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor.apply(rt,arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha.apply(rt,arguments)},this.clear=function(L=!0,V=!0,et=!0){let it=0;if(L){let X=!1;if(w!==null){const ct=w.texture.format;X=ct===Fu||ct===Nu||ct===Ou}if(X){const ct=w.texture.type,gt=ct===zi||ct===Gr||ct===Ca||ct===Us||ct===Iu||ct===Uu,At=rt.getClearColor(),Pt=rt.getClearAlpha(),Bt=At.r,Nt=At.g,Ot=At.b;gt?(p[0]=Bt,p[1]=Nt,p[2]=Ot,p[3]=Pt,z.clearBufferuiv(z.COLOR,0,p)):(_[0]=Bt,_[1]=Nt,_[2]=Ot,_[3]=Pt,z.clearBufferiv(z.COLOR,0,_))}else it|=z.COLOR_BUFFER_BIT}V&&(it|=z.DEPTH_BUFFER_BIT),et&&(it|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),rt.dispose(),xt.dispose(),Zt.dispose(),wt.dispose(),D.dispose(),tt.dispose(),st.dispose(),U.dispose(),R.dispose(),yt.dispose(),H.dispose(),H.removeEventListener("sessionstart",St),H.removeEventListener("sessionend",Yt),Ut.stop()};function J(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const L=te.autoReset,V=mt.enabled,et=mt.autoUpdate,it=mt.needsUpdate,X=mt.type;Z(),te.autoReset=L,mt.enabled=V,mt.autoUpdate=et,mt.needsUpdate=it,mt.type=X}function pt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Ft(L){const V=L.target;V.removeEventListener("dispose",Ft),oe(V)}function oe(L){Pe(L),wt.remove(L)}function Pe(L){const V=wt.get(L).programs;V!==void 0&&(V.forEach(function(et){yt.releaseProgram(et)}),L.isShaderMaterial&&yt.releaseShaderCache(L))}this.renderBufferDirect=function(L,V,et,it,X,ct){V===null&&(V=qt);const gt=X.isMesh&&X.matrixWorld.determinant()<0,At=Ln(L,V,et,it,X);bt.setMaterial(it,gt);let Pt=et.index,Bt=1;if(it.wireframe===!0){if(Pt=at.getWireframeAttribute(et),Pt===void 0)return;Bt=2}const Nt=et.drawRange,Ot=et.attributes.position;let ne=Nt.start*Bt,Jt=(Nt.start+Nt.count)*Bt;ct!==null&&(ne=Math.max(ne,ct.start*Bt),Jt=Math.min(Jt,(ct.start+ct.count)*Bt)),Pt!==null?(ne=Math.max(ne,0),Jt=Math.min(Jt,Pt.count)):Ot!=null&&(ne=Math.max(ne,0),Jt=Math.min(Jt,Ot.count));const Fe=Jt-ne;if(Fe<0||Fe===1/0)return;U.setup(X,it,At,et,Pt);let De,ce=I;if(Pt!==null&&(De=ot.get(Pt),ce=T,ce.setIndex(De)),X.isMesh)it.wireframe===!0?(bt.setLineWidth(it.wireframeLinewidth*Lt()),ce.setMode(z.LINES)):ce.setMode(z.TRIANGLES);else if(X.isLine){let zt=it.linewidth;zt===void 0&&(zt=1),bt.setLineWidth(zt*Lt()),X.isLineSegments?ce.setMode(z.LINES):X.isLineLoop?ce.setMode(z.LINE_LOOP):ce.setMode(z.LINE_STRIP)}else X.isPoints?ce.setMode(z.POINTS):X.isSprite&&ce.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ce.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))ce.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const zt=X._multiDrawStarts,Je=X._multiDrawCounts,pe=X._multiDrawCount,oi=Pt?ot.get(Pt).bytesPerElement:1,$r=wt.get(it).currentProgram.getUniforms();for(let In=0;In<pe;In++)$r.setValue(z,"_gl_DrawID",In),ce.render(zt[In]/oi,Je[In])}else if(X.isInstancedMesh)ce.renderInstances(ne,Fe,X.count);else if(et.isInstancedBufferGeometry){const zt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Je=Math.min(et.instanceCount,zt);ce.renderInstances(ne,Fe,Je)}else ce.render(ne,Fe)};function Tt(L,V,et){L.transparent===!0&&L.side===Ii&&L.forceSinglePass===!1?(L.side=En,L.needsUpdate=!0,ve(L,V,et),L.side=cr,L.needsUpdate=!0,ve(L,V,et),L.side=Ii):ve(L,V,et)}this.compile=function(L,V,et=null){et===null&&(et=L),f=Zt.get(et),f.init(V),S.push(f),et.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(f.pushLight(X),X.castShadow&&f.pushShadow(X))}),L!==et&&L.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(f.pushLight(X),X.castShadow&&f.pushShadow(X))}),f.setupLights();const it=new Set;return L.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ct=X.material;if(ct)if(Array.isArray(ct))for(let gt=0;gt<ct.length;gt++){const At=ct[gt];Tt(At,et,X),it.add(At)}else Tt(ct,et,X),it.add(ct)}),S.pop(),f=null,it},this.compileAsync=function(L,V,et=null){const it=this.compile(L,V,et);return new Promise(X=>{function ct(){if(it.forEach(function(gt){wt.get(gt).currentProgram.isReady()&&it.delete(gt)}),it.size===0){X(L);return}setTimeout(ct,10)}Ht.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let It=null;function $t(L){It&&It(L)}function St(){Ut.stop()}function Yt(){Ut.start()}const Ut=new Fd;Ut.setAnimationLoop($t),typeof self<"u"&&Ut.setContext(self),this.setAnimationLoop=function(L){It=L,H.setAnimationLoop(L),L===null?Ut.stop():Ut.start()},H.addEventListener("sessionstart",St),H.addEventListener("sessionend",Yt),this.render=function(L,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(V),V=H.getCamera()),L.isScene===!0&&L.onBeforeRender(g,L,V,w),f=Zt.get(L,S.length),f.init(V),S.push(f),Ct.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),nt.setFromProjectionMatrix(Ct),vt=this.localClippingEnabled,ut=dt.init(this.clippingPlanes,vt),v=xt.get(L,x.length),v.init(),x.push(v),H.enabled===!0&&H.isPresenting===!0){const ct=g.xr.getDepthSensingMesh();ct!==null&&Xt(ct,V,-1/0,g.sortObjects)}Xt(L,V,0,g.sortObjects),v.finish(),g.sortObjects===!0&&v.sort(Q,k),kt=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,kt&&rt.addToRenderList(v,L),this.info.render.frame++,ut===!0&&dt.beginShadows();const et=f.state.shadowsArray;mt.render(et,L,V),ut===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const it=v.opaque,X=v.transmissive;if(f.setupLights(),V.isArrayCamera){const ct=V.cameras;if(X.length>0)for(let gt=0,At=ct.length;gt<At;gt++){const Pt=ct[gt];ee(it,X,L,Pt)}kt&&rt.render(L);for(let gt=0,At=ct.length;gt<At;gt++){const Pt=ct[gt];Ie(v,L,Pt,Pt.viewport)}}else X.length>0&&ee(it,X,L,V),kt&&rt.render(L),Ie(v,L,V);w!==null&&(O.updateMultisampleRenderTarget(w),O.updateRenderTargetMipmap(w)),L.isScene===!0&&L.onAfterRender(g,L,V),U.resetDefaultState(),y=-1,M=null,S.pop(),S.length>0?(f=S[S.length-1],ut===!0&&dt.setGlobalState(g.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?v=x[x.length-1]:v=null};function Xt(L,V,et,it){if(L.visible===!1)return;if(L.layers.test(V.layers)){if(L.isGroup)et=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(V);else if(L.isLight)f.pushLight(L),L.castShadow&&f.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||nt.intersectsSprite(L)){it&&Gt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ct);const gt=st.update(L),At=L.material;At.visible&&v.push(L,gt,At,et,Gt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||nt.intersectsObject(L))){const gt=st.update(L),At=L.material;if(it&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Gt.copy(L.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Gt.copy(gt.boundingSphere.center)),Gt.applyMatrix4(L.matrixWorld).applyMatrix4(Ct)),Array.isArray(At)){const Pt=gt.groups;for(let Bt=0,Nt=Pt.length;Bt<Nt;Bt++){const Ot=Pt[Bt],ne=At[Ot.materialIndex];ne&&ne.visible&&v.push(L,gt,ne,et,Gt.z,Ot)}}else At.visible&&v.push(L,gt,At,et,Gt.z,null)}}const ct=L.children;for(let gt=0,At=ct.length;gt<At;gt++)Xt(ct[gt],V,et,it)}function Ie(L,V,et,it){const X=L.opaque,ct=L.transmissive,gt=L.transparent;f.setupLightsView(et),ut===!0&&dt.setGlobalState(g.clippingPlanes,et),it&&bt.viewport(P.copy(it)),X.length>0&&Me(X,V,et),ct.length>0&&Me(ct,V,et),gt.length>0&&Me(gt,V,et),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function ee(L,V,et,it){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[it.id]===void 0&&(f.state.transmissionRenderTarget[it.id]=new Wr(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Ba:zi,minFilter:Ir,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const ct=f.state.transmissionRenderTarget[it.id],gt=it.viewport||P;ct.setSize(gt.z,gt.w);const At=g.getRenderTarget();g.setRenderTarget(ct),g.getClearColor(Y),j=g.getClearAlpha(),j<1&&g.setClearColor(16777215,.5),g.clear(),kt&&rt.render(et);const Pt=g.toneMapping;g.toneMapping=sr;const Bt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),f.setupLightsView(it),ut===!0&&dt.setGlobalState(g.clippingPlanes,it),Me(L,et,it),O.updateMultisampleRenderTarget(ct),O.updateRenderTargetMipmap(ct),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let Ot=0,ne=V.length;Ot<ne;Ot++){const Jt=V[Ot],Fe=Jt.object,De=Jt.geometry,ce=Jt.material,zt=Jt.group;if(ce.side===Ii&&Fe.layers.test(it.layers)){const Je=ce.side;ce.side=En,ce.needsUpdate=!0,Ve(Fe,et,it,De,ce,zt),ce.side=Je,ce.needsUpdate=!0,Nt=!0}}Nt===!0&&(O.updateMultisampleRenderTarget(ct),O.updateRenderTargetMipmap(ct))}g.setRenderTarget(At),g.setClearColor(Y,j),Bt!==void 0&&(it.viewport=Bt),g.toneMapping=Pt}function Me(L,V,et){const it=V.isScene===!0?V.overrideMaterial:null;for(let X=0,ct=L.length;X<ct;X++){const gt=L[X],At=gt.object,Pt=gt.geometry,Bt=it===null?gt.material:it,Nt=gt.group;At.layers.test(et.layers)&&Ve(At,V,et,Pt,Bt,Nt)}}function Ve(L,V,et,it,X,ct){L.onBeforeRender(g,V,et,it,X,ct),L.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),X.onBeforeRender(g,V,et,it,L,ct),X.transparent===!0&&X.side===Ii&&X.forceSinglePass===!1?(X.side=En,X.needsUpdate=!0,g.renderBufferDirect(et,V,it,X,L,ct),X.side=cr,X.needsUpdate=!0,g.renderBufferDirect(et,V,it,X,L,ct),X.side=Ii):g.renderBufferDirect(et,V,it,X,L,ct),L.onAfterRender(g,V,et,it,X,ct)}function ve(L,V,et){V.isScene!==!0&&(V=qt);const it=wt.get(L),X=f.state.lights,ct=f.state.shadowsArray,gt=X.state.version,At=yt.getParameters(L,X.state,ct,V,et),Pt=yt.getProgramCacheKey(At);let Bt=it.programs;it.environment=L.isMeshStandardMaterial?V.environment:null,it.fog=V.fog,it.envMap=(L.isMeshStandardMaterial?tt:D).get(L.envMap||it.environment),it.envMapRotation=it.environment!==null&&L.envMap===null?V.environmentRotation:L.envMapRotation,Bt===void 0&&(L.addEventListener("dispose",Ft),Bt=new Map,it.programs=Bt);let Nt=Bt.get(Pt);if(Nt!==void 0){if(it.currentProgram===Nt&&it.lightsStateVersion===gt)return de(L,At),Nt}else At.uniforms=yt.getUniforms(L),L.onBeforeCompile(At,g),Nt=yt.acquireProgram(At,Pt),Bt.set(Pt,Nt),it.uniforms=At.uniforms;const Ot=it.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ot.clippingPlanes=dt.uniform),de(L,At),it.needsLights=cn(L),it.lightsStateVersion=gt,it.needsLights&&(Ot.ambientLightColor.value=X.state.ambient,Ot.lightProbe.value=X.state.probe,Ot.directionalLights.value=X.state.directional,Ot.directionalLightShadows.value=X.state.directionalShadow,Ot.spotLights.value=X.state.spot,Ot.spotLightShadows.value=X.state.spotShadow,Ot.rectAreaLights.value=X.state.rectArea,Ot.ltc_1.value=X.state.rectAreaLTC1,Ot.ltc_2.value=X.state.rectAreaLTC2,Ot.pointLights.value=X.state.point,Ot.pointLightShadows.value=X.state.pointShadow,Ot.hemisphereLights.value=X.state.hemi,Ot.directionalShadowMap.value=X.state.directionalShadowMap,Ot.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ot.spotShadowMap.value=X.state.spotShadowMap,Ot.spotLightMatrix.value=X.state.spotLightMatrix,Ot.spotLightMap.value=X.state.spotLightMap,Ot.pointShadowMap.value=X.state.pointShadowMap,Ot.pointShadowMatrix.value=X.state.pointShadowMatrix),it.currentProgram=Nt,it.uniformsList=null,Nt}function ye(L){if(L.uniformsList===null){const V=L.currentProgram.getUniforms();L.uniformsList=ko.seqWithValue(V.seq,L.uniforms)}return L.uniformsList}function de(L,V){const et=wt.get(L);et.outputColorSpace=V.outputColorSpace,et.batching=V.batching,et.batchingColor=V.batchingColor,et.instancing=V.instancing,et.instancingColor=V.instancingColor,et.instancingMorph=V.instancingMorph,et.skinning=V.skinning,et.morphTargets=V.morphTargets,et.morphNormals=V.morphNormals,et.morphColors=V.morphColors,et.morphTargetsCount=V.morphTargetsCount,et.numClippingPlanes=V.numClippingPlanes,et.numIntersection=V.numClipIntersection,et.vertexAlphas=V.vertexAlphas,et.vertexTangents=V.vertexTangents,et.toneMapping=V.toneMapping}function Ln(L,V,et,it,X){V.isScene!==!0&&(V=qt),O.resetTextureUnits();const ct=V.fog,gt=it.isMeshStandardMaterial?V.environment:null,At=w===null?g.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ns,Pt=(it.isMeshStandardMaterial?tt:D).get(it.envMap||gt),Bt=it.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Nt=!!et.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Ot=!!et.morphAttributes.position,ne=!!et.morphAttributes.normal,Jt=!!et.morphAttributes.color;let Fe=sr;it.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Fe=g.toneMapping);const De=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,ce=De!==void 0?De.length:0,zt=wt.get(it),Je=f.state.lights;if(ut===!0&&(vt===!0||L!==M)){const un=L===M&&it.id===y;dt.setState(it,L,un)}let pe=!1;it.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Je.state.version||zt.outputColorSpace!==At||X.isBatchedMesh&&zt.batching===!1||!X.isBatchedMesh&&zt.batching===!0||X.isBatchedMesh&&zt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&zt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&zt.instancing===!1||!X.isInstancedMesh&&zt.instancing===!0||X.isSkinnedMesh&&zt.skinning===!1||!X.isSkinnedMesh&&zt.skinning===!0||X.isInstancedMesh&&zt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&zt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&zt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&zt.instancingMorph===!1&&X.morphTexture!==null||zt.envMap!==Pt||it.fog===!0&&zt.fog!==ct||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==dt.numPlanes||zt.numIntersection!==dt.numIntersection)||zt.vertexAlphas!==Bt||zt.vertexTangents!==Nt||zt.morphTargets!==Ot||zt.morphNormals!==ne||zt.morphColors!==Jt||zt.toneMapping!==Fe||zt.morphTargetsCount!==ce)&&(pe=!0):(pe=!0,zt.__version=it.version);let oi=zt.currentProgram;pe===!0&&(oi=ve(it,V,X));let $r=!1,In=!1,$s=!1;const Ee=oi.getUniforms(),$n=zt.uniforms;if(bt.useProgram(oi.program)&&($r=!0,In=!0,$s=!0),it.id!==y&&(y=it.id,In=!0),$r||M!==L){bt.buffers.depth.getReversed()?(ft.copy(L.projectionMatrix),a_(ft),o_(ft),Ee.setValue(z,"projectionMatrix",ft)):Ee.setValue(z,"projectionMatrix",L.projectionMatrix),Ee.setValue(z,"viewMatrix",L.matrixWorldInverse);const yn=Ee.map.cameraPosition;yn!==void 0&&yn.setValue(z,Dt.setFromMatrixPosition(L.matrixWorld)),q.logarithmicDepthBuffer&&Ee.setValue(z,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Ee.setValue(z,"isOrthographic",L.isOrthographicCamera===!0),M!==L&&(M=L,In=!0,$s=!0)}if(X.isSkinnedMesh){Ee.setOptional(z,X,"bindMatrix"),Ee.setOptional(z,X,"bindMatrixInverse");const un=X.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Ee.setValue(z,"boneTexture",un.boneTexture,O))}X.isBatchedMesh&&(Ee.setOptional(z,X,"batchingTexture"),Ee.setValue(z,"batchingTexture",X._matricesTexture,O),Ee.setOptional(z,X,"batchingIdTexture"),Ee.setValue(z,"batchingIdTexture",X._indirectTexture,O),Ee.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&Ee.setValue(z,"batchingColorTexture",X._colorsTexture,O));const jn=et.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&F.update(X,et,oi),(In||zt.receiveShadow!==X.receiveShadow)&&(zt.receiveShadow=X.receiveShadow,Ee.setValue(z,"receiveShadow",X.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&($n.envMap.value=Pt,$n.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&V.environment!==null&&($n.envMapIntensity.value=V.environmentIntensity),In&&(Ee.setValue(z,"toneMappingExposure",g.toneMappingExposure),zt.needsLights&&Te($n,$s),ct&&it.fog===!0&&_t.refreshFogUniforms($n,ct),_t.refreshMaterialUniforms($n,it,G,$,f.state.transmissionRenderTarget[L.id]),ko.upload(z,ye(zt),$n,O)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(ko.upload(z,ye(zt),$n,O),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Ee.setValue(z,"center",X.center),Ee.setValue(z,"modelViewMatrix",X.modelViewMatrix),Ee.setValue(z,"normalMatrix",X.normalMatrix),Ee.setValue(z,"modelMatrix",X.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){const un=it.uniformsGroups;for(let yn=0,Tl=un.length;yn<Tl;yn++){const _r=un[yn];R.update(_r,oi),R.bind(_r,oi)}}return oi}function Te(L,V){L.ambientLightColor.needsUpdate=V,L.lightProbe.needsUpdate=V,L.directionalLights.needsUpdate=V,L.directionalLightShadows.needsUpdate=V,L.pointLights.needsUpdate=V,L.pointLightShadows.needsUpdate=V,L.spotLights.needsUpdate=V,L.spotLightShadows.needsUpdate=V,L.rectAreaLights.needsUpdate=V,L.hemisphereLights.needsUpdate=V}function cn(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(L,V,et){wt.get(L.texture).__webglTexture=V,wt.get(L.depthTexture).__webglTexture=et;const it=wt.get(L);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=et===void 0,it.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,V){const et=wt.get(L);et.__webglFramebuffer=V,et.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(L,V=0,et=0){w=L,A=V,b=et;let it=!0,X=null,ct=!1,gt=!1;if(L){const Pt=wt.get(L);if(Pt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(z.FRAMEBUFFER,null),it=!1;else if(Pt.__webglFramebuffer===void 0)O.setupRenderTarget(L);else if(Pt.__hasExternalTextures)O.rebindTextures(L,wt.get(L.texture).__webglTexture,wt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Ot=L.depthTexture;if(Pt.__boundDepthTexture!==Ot){if(Ot!==null&&wt.has(Ot)&&(L.width!==Ot.image.width||L.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(L)}}const Bt=L.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(gt=!0);const Nt=wt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Nt[V])?X=Nt[V][et]:X=Nt[V],ct=!0):L.samples>0&&O.useMultisampledRTT(L)===!1?X=wt.get(L).__webglMultisampledFramebuffer:Array.isArray(Nt)?X=Nt[et]:X=Nt,P.copy(L.viewport),N.copy(L.scissor),B=L.scissorTest}else P.copy(ht).multiplyScalar(G).floor(),N.copy(Et).multiplyScalar(G).floor(),B=Vt;if(bt.bindFramebuffer(z.FRAMEBUFFER,X)&&it&&bt.drawBuffers(L,X),bt.viewport(P),bt.scissor(N),bt.setScissorTest(B),ct){const Pt=wt.get(L.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+V,Pt.__webglTexture,et)}else if(gt){const Pt=wt.get(L.texture),Bt=V||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pt.__webglTexture,et||0,Bt)}y=-1},this.readRenderTargetPixels=function(L,V,et,it,X,ct,gt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=wt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&gt!==void 0&&(At=At[gt]),At){bt.bindFramebuffer(z.FRAMEBUFFER,At);try{const Pt=L.texture,Bt=Pt.format,Nt=Pt.type;if(!q.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=L.width-it&&et>=0&&et<=L.height-X&&z.readPixels(V,et,it,X,C.convert(Bt),C.convert(Nt),ct)}finally{const Pt=w!==null?wt.get(w).__webglFramebuffer:null;bt.bindFramebuffer(z.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(L,V,et,it,X,ct,gt){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=wt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&gt!==void 0&&(At=At[gt]),At){const Pt=L.texture,Bt=Pt.format,Nt=Pt.type;if(!q.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=L.width-it&&et>=0&&et<=L.height-X){bt.bindFramebuffer(z.FRAMEBUFFER,At);const Ot=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ot),z.bufferData(z.PIXEL_PACK_BUFFER,ct.byteLength,z.STREAM_READ),z.readPixels(V,et,it,X,C.convert(Bt),C.convert(Nt),0);const ne=w!==null?wt.get(w).__webglFramebuffer:null;bt.bindFramebuffer(z.FRAMEBUFFER,ne);const Jt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await s_(z,Jt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ot),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ct),z.deleteBuffer(Ot),z.deleteSync(Jt),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,V=null,et=0){L.isTexture!==!0&&(ps("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,L=arguments[1]);const it=Math.pow(2,-et),X=Math.floor(L.image.width*it),ct=Math.floor(L.image.height*it),gt=V!==null?V.x:0,At=V!==null?V.y:0;O.setTexture2D(L,0),z.copyTexSubImage2D(z.TEXTURE_2D,et,0,0,gt,At,X,ct),bt.unbindTexture()};const qn=z.createFramebuffer(),Ge=z.createFramebuffer();this.copyTextureToTexture=function(L,V,et=null,it=null,X=0,ct=null){L.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture function signature has changed."),it=arguments[0]||null,L=arguments[1],V=arguments[2],ct=arguments[3]||0,et=null),ct===null&&(X!==0?(ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=X,X=0):ct=0);let gt,At,Pt,Bt,Nt,Ot,ne,Jt,Fe;const De=L.isCompressedTexture?L.mipmaps[ct]:L.image;if(et!==null)gt=et.max.x-et.min.x,At=et.max.y-et.min.y,Pt=et.isBox3?et.max.z-et.min.z:1,Bt=et.min.x,Nt=et.min.y,Ot=et.isBox3?et.min.z:0;else{const jn=Math.pow(2,-X);gt=Math.floor(De.width*jn),At=Math.floor(De.height*jn),L.isDataArrayTexture?Pt=De.depth:L.isData3DTexture?Pt=Math.floor(De.depth*jn):Pt=1,Bt=0,Nt=0,Ot=0}it!==null?(ne=it.x,Jt=it.y,Fe=it.z):(ne=0,Jt=0,Fe=0);const ce=C.convert(V.format),zt=C.convert(V.type);let Je;V.isData3DTexture?(O.setTexture3D(V,0),Je=z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(O.setTexture2DArray(V,0),Je=z.TEXTURE_2D_ARRAY):(O.setTexture2D(V,0),Je=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment);const pe=z.getParameter(z.UNPACK_ROW_LENGTH),oi=z.getParameter(z.UNPACK_IMAGE_HEIGHT),$r=z.getParameter(z.UNPACK_SKIP_PIXELS),In=z.getParameter(z.UNPACK_SKIP_ROWS),$s=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,De.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,De.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Bt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Nt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ot);const Ee=L.isDataArrayTexture||L.isData3DTexture,$n=V.isDataArrayTexture||V.isData3DTexture;if(L.isDepthTexture){const jn=wt.get(L),un=wt.get(V),yn=wt.get(jn.__renderTarget),Tl=wt.get(un.__renderTarget);bt.bindFramebuffer(z.READ_FRAMEBUFFER,yn.__webglFramebuffer),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Tl.__webglFramebuffer);for(let _r=0;_r<Pt;_r++)Ee&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,wt.get(L).__webglTexture,X,Ot+_r),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,wt.get(V).__webglTexture,ct,Fe+_r)),z.blitFramebuffer(Bt,Nt,gt,At,ne,Jt,gt,At,z.DEPTH_BUFFER_BIT,z.NEAREST);bt.bindFramebuffer(z.READ_FRAMEBUFFER,null),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||L.isRenderTargetTexture||wt.has(L)){const jn=wt.get(L),un=wt.get(V);bt.bindFramebuffer(z.READ_FRAMEBUFFER,qn),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ge);for(let yn=0;yn<Pt;yn++)Ee?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,jn.__webglTexture,X,Ot+yn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,jn.__webglTexture,X),$n?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,un.__webglTexture,ct,Fe+yn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,un.__webglTexture,ct),X!==0?z.blitFramebuffer(Bt,Nt,gt,At,ne,Jt,gt,At,z.COLOR_BUFFER_BIT,z.NEAREST):$n?z.copyTexSubImage3D(Je,ct,ne,Jt,Fe+yn,Bt,Nt,gt,At):z.copyTexSubImage2D(Je,ct,ne,Jt,Bt,Nt,gt,At);bt.bindFramebuffer(z.READ_FRAMEBUFFER,null),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else $n?L.isDataTexture||L.isData3DTexture?z.texSubImage3D(Je,ct,ne,Jt,Fe,gt,At,Pt,ce,zt,De.data):V.isCompressedArrayTexture?z.compressedTexSubImage3D(Je,ct,ne,Jt,Fe,gt,At,Pt,ce,De.data):z.texSubImage3D(Je,ct,ne,Jt,Fe,gt,At,Pt,ce,zt,De):L.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ct,ne,Jt,gt,At,ce,zt,De.data):L.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ct,ne,Jt,De.width,De.height,ce,De.data):z.texSubImage2D(z.TEXTURE_2D,ct,ne,Jt,gt,At,ce,zt,De);z.pixelStorei(z.UNPACK_ROW_LENGTH,pe),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,oi),z.pixelStorei(z.UNPACK_SKIP_PIXELS,$r),z.pixelStorei(z.UNPACK_SKIP_ROWS,In),z.pixelStorei(z.UNPACK_SKIP_IMAGES,$s),ct===0&&V.generateMipmaps&&z.generateMipmap(Je),bt.unbindTexture()},this.copyTextureToTexture3D=function(L,V,et=null,it=null,X=0){return L.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture3D function signature has changed."),et=arguments[0]||null,it=arguments[1]||null,L=arguments[2],V=arguments[3],X=arguments[4]||0),ps('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,V,et,it,X)},this.initRenderTarget=function(L){wt.get(L).__webglFramebuffer===void 0&&O.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?O.setTextureCube(L,0):L.isData3DTexture?O.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?O.setTexture2DArray(L,0):O.setTexture2D(L,0),bt.unbindTexture()},this.resetState=function(){A=0,b=0,w=null,bt.reset(),U.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}function Di(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Vd(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}/*!
 * GSAP 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Wn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ra={duration:.5,overwrite:!1,delay:0},Xu,tn,be,ri=1e8,Se=1/ri,ou=Math.PI*2,zx=ou/4,Hx=0,Gd=Math.sqrt,Vx=Math.cos,Gx=Math.sin,Ke=function(t){return typeof t=="string"},Le=function(t){return typeof t=="function"},Vi=function(t){return typeof t=="number"},Yu=function(t){return typeof t>"u"},Ei=function(t){return typeof t=="object"},wn=function(t){return t!==!1},Zu=function(){return typeof window<"u"},xo=function(t){return Le(t)||Ke(t)},Wd=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ln=Array.isArray,Wx=/random\([^)]+\)/g,Xx=/,\s*/g,Tf=/(?:-?\.?\d|\.)+/gi,Xd=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,vs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,rc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Yd=/[+-]=-?[.\d]+/,Yx=/[^,'"\[\]\s]+/gi,Zx=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ae,_i,lu,qu,Xn={},tl={},Zd,qd=function(t){return(tl=ks(t,Xn))&&Pn},$u=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Pa=function(t,e){return!e&&console.warn(t)},$d=function(t,e){return t&&(Xn[t]=e)&&tl&&(tl[t]=e)||Xn},Da=function(){return 0},qx={suppressEvents:!0,isStart:!0,kill:!1},Bo={suppressEvents:!0,kill:!1},$x={suppressEvents:!0},ju={},ar=[],cu={},jd,kn={},sc={},Ef=30,zo=[],Ku="",Ju=function(t){var e=t[0],n,i;if(Ei(e)||Le(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=zo.length;i--&&!zo[i].targetTest(e););n=zo[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new vp(t[i],n)))||t.splice(i,1);return t},Nr=function(t){return t._gsap||Ju(si(t))[0]._gsap},Kd=function(t,e,n){return(n=t[e])&&Le(n)?t[e]():Yu(n)&&t.getAttribute&&t.getAttribute(e)||n},An=function(t,e){return(t=t.split(",")).forEach(e)||t},Ue=function(t){return Math.round(t*1e5)/1e5||0},we=function(t){return Math.round(t*1e7)/1e7||0},Es=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},jx=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},el=function(){var t=ar.length,e=ar.slice(0),n,i;for(cu={},ar.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Qu=function(t){return!!(t._initted||t._startAt||t.add)},Jd=function(t,e,n,i){ar.length&&!tn&&el(),t.render(e,n,!!(tn&&e<0&&Qu(t))),ar.length&&!tn&&el()},Qd=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Yx).length<2?e:Ke(t)?t.trim():t},tp=function(t){return t},Yn=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Kx=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},ks=function(t,e){for(var n in e)t[n]=e[n];return t},bf=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Ei(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},nl=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},_a=function(t){var e=t.parent||Ae,n=t.keyframes?Kx(ln(t.keyframes)):Yn;if(wn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},Jx=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},ep=function(t,e,n,i,s){var a=t[i],o;if(s)for(o=e[s];a&&a[s]>o;)a=a._prev;return a?(e._next=a._next,a._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=a,e.parent=e._dp=t,e},gl=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,a=e._next;s?s._next=a:t[n]===e&&(t[n]=a),a?a._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},hr=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Fr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},Qx=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},uu=function(t,e,n,i){return t._startAt&&(tn?t._startAt.revert(Bo):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},tS=function r(t){return!t||t._ts&&r(t.parent)},wf=function(t){return t._repeat?Bs(t._tTime,t=t.duration()+t._rDelay)*t:0},Bs=function(t,e){var n=Math.floor(t=we(t/e));return t&&n===t?n-1:n},il=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},vl=function(t){return t._end=we(t._start+(t._tDur/Math.abs(t._ts||t._rts||Se)||0))},yl=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=we(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),vl(t),n._dirty||Fr(n,t)),t},np=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=il(t.rawTime(),e),(!e._dur||Ya(0,e.totalDuration(),n)-e._tTime>Se)&&e.render(n,!0)),Fr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Se}},yi=function(t,e,n,i){return e.parent&&hr(e),e._start=we((Vi(n)?n:n||t!==Ae?Jn(t,n,e):t._time)+e._delay),e._end=we(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),ep(t,e,"_first","_last",t._sort?"_start":0),hu(e)||(t._recent=e),i||np(t,e),t._ts<0&&yl(t,t._tTime),t},ip=function(t,e){return(Xn.ScrollTrigger||$u("scrollTrigger",e))&&Xn.ScrollTrigger.create(e,t)},rp=function(t,e,n,i,s){if(eh(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!tn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&jd!==zn.frame)return ar.push(t),t._lazy=[s,i],1},eS=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},hu=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},nS=function(t,e,n,i){var s=t.ratio,a=e<0||!e&&(!t._start&&eS(t)&&!(!t._initted&&hu(t))||(t._ts<0||t._dp._ts<0)&&!hu(t))?0:1,o=t._rDelay,l=0,c,d,m;if(o&&t._repeat&&(l=Ya(0,t._tDur,e),d=Bs(l,o),t._yoyo&&d&1&&(a=1-a),d!==Bs(t._tTime,o)&&(s=1-a,t.vars.repeatRefresh&&t._initted&&t.invalidate())),a!==s||tn||i||t._zTime===Se||!e&&t._zTime){if(!t._initted&&rp(t,e,i,n,l))return;for(m=t._zTime,t._zTime=e||(n?Se:0),n||(n=e&&!m),t.ratio=a,t._from&&(a=1-a),t._time=0,t._tTime=l,c=t._pt;c;)c.r(a,c.d),c=c._next;e<0&&uu(t,e,n,!0),t._onUpdate&&!n&&Vn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&Vn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===a&&(a&&hr(t,1),!n&&!tn&&(Vn(t,a?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},iS=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},zs=function(t,e,n,i){var s=t._repeat,a=we(e)||0,o=t._tTime/t._tDur;return o&&!i&&(t._time*=a/t._dur),t._dur=a,t._tDur=s?s<0?1e10:we(a*(s+1)+t._rDelay*s):a,o>0&&!i&&yl(t,t._tTime=t._tDur*o),t.parent&&vl(t),n||Fr(t.parent,t),t},Af=function(t){return t instanceof Tn?Fr(t):zs(t,t._dur)},rS={_start:0,endTime:Da,totalDuration:Da},Jn=function r(t,e,n){var i=t.labels,s=t._recent||rS,a=t.duration()>=ri?s.endTime(!1):t._dur,o,l,c;return Ke(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),l==="<"||l===">"?(o>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(e in i||(i[e]=a),i[e]):(l=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&n&&(l=l/100*(ln(n)?n[0]:n).totalDuration()),o>1?r(t,e.substr(0,o-1),n)+l:a+l)):e==null?a:+e},ga=function(t,e,n){var i=Vi(e[1]),s=(i?2:1)+(t<2?0:1),a=e[s],o,l;if(i&&(a.duration=e[1]),a.parent=n,t){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=wn(l.vars.inherit)&&l.parent;a.immediateRender=wn(o.immediateRender),t<2?a.runBackwards=1:a.startAt=e[s-1]}return new ze(e[0],a,e[s+1])},mr=function(t,e){return t||t===0?e(t):e},Ya=function(t,e,n){return n<t?t:n>e?e:n},an=function(t,e){return!Ke(t)||!(e=Zx.exec(t))?"":e[1]},sS=function(t,e,n){return mr(n,function(i){return Ya(t,e,i)})},fu=[].slice,sp=function(t,e){return t&&Ei(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Ei(t[0]))&&!t.nodeType&&t!==_i},aS=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return Ke(i)&&!e||sp(i,1)?(s=n).push.apply(s,si(i)):n.push(i)})||n},si=function(t,e,n){return be&&!e&&be.selector?be.selector(t):Ke(t)&&!n&&(lu||!Hs())?fu.call((e||qu).querySelectorAll(t),0):ln(t)?aS(t,n):sp(t)?fu.call(t,0):t?[t]:[]},du=function(t){return t=si(t)[0]||Pa("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return si(e,n.querySelectorAll?n:n===t?Pa("Invalid scope")||qu.createElement("div"):t)}},ap=function(t){return t.sort(function(){return .5-Math.random()})},op=function(t){if(Le(t))return t;var e=Ei(t)?t:{each:t},n=kr(e.ease),i=e.from||0,s=parseFloat(e.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=e.axis,d=i,m=i;return Ke(i)?d=m={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(d=i[0],m=i[1]),function(h,u,p){var _=(p||e).length,v=a[_],f,x,S,g,E,A,b,w,y;if(!v){if(y=e.grid==="auto"?0:(e.grid||[1,ri])[1],!y){for(b=-ri;b<(b=p[y++].getBoundingClientRect().left)&&y<_;);y<_&&y--}for(v=a[_]=[],f=l?Math.min(y,_)*d-.5:i%y,x=y===ri?0:l?_*m/y-.5:i/y|0,b=0,w=ri,A=0;A<_;A++)S=A%y-f,g=x-(A/y|0),v[A]=E=c?Math.abs(c==="y"?g:S):Gd(S*S+g*g),E>b&&(b=E),E<w&&(w=E);i==="random"&&ap(v),v.max=b-w,v.min=w,v.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(y>_?_-1:c?c==="y"?_/y:y:Math.max(y,_/y))||0)*(i==="edges"?-1:1),v.b=_<0?s-_:s,v.u=an(e.amount||e.each)||0,n=n&&_<0?yS(n):n}return _=(v[h]-v.min)/v.max||0,we(v.b+(n?n(_):_)*v.v)+v.u}},pu=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=we(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Vi(n)?0:an(n))}},lp=function(t,e){var n=ln(t),i,s;return!n&&Ei(t)&&(i=n=t.radius||ri,t.values?(t=si(t.values),(s=!Vi(t[0]))&&(i*=i)):t=pu(t.increment)),mr(e,n?Le(t)?function(a){return s=t(a),Math.abs(s-a)<=i?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=ri,d=0,m=t.length,h,u;m--;)s?(h=t[m].x-o,u=t[m].y-l,h=h*h+u*u):h=Math.abs(t[m]-o),h<c&&(c=h,d=m);return d=!i||c<=i?t[d]:a,s||d===a||Vi(a)?d:d+an(a)}:pu(t))},cp=function(t,e,n,i){return mr(ln(t)?!e:n===!0?!!(n=0):!i,function(){return ln(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},oS=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,a){return a(s)},i)}},lS=function(t,e){return function(n){return t(parseFloat(n))+(e||an(n))}},cS=function(t,e,n){return hp(t,e,0,1,n)},up=function(t,e,n){return mr(n,function(i){return t[~~e(i)]})},uS=function r(t,e,n){var i=e-t;return ln(t)?up(t,r(0,t.length),e):mr(n,function(s){return(i+(s-t)%i)%i+t})},hS=function r(t,e,n){var i=e-t,s=i*2;return ln(t)?up(t,r(0,t.length-1),e):mr(n,function(a){return a=(s+(a-t)%s)%s||0,t+(a>i?s-a:a)})},La=function(t){return t.replace(Wx,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(Xx);return cp(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},hp=function(t,e,n,i,s){var a=e-t,o=i-n;return mr(s,function(l){return n+((l-t)/a*o||0)})},fS=function r(t,e,n,i){var s=isNaN(t+e)?0:function(u){return(1-u)*t+u*e};if(!s){var a=Ke(t),o={},l,c,d,m,h;if(n===!0&&(i=1)&&(n=null),a)t={p:t},e={p:e};else if(ln(t)&&!ln(e)){for(d=[],m=t.length,h=m-2,c=1;c<m;c++)d.push(r(t[c-1],t[c]));m--,s=function(p){p*=m;var _=Math.min(h,~~p);return d[_](p-_)},n=e}else i||(t=ks(ln(t)?[]:{},t));if(!d){for(l in e)th.call(o,t,l,"get",e[l]);s=function(p){return rh(p,o)||(a?t.p:t)}}}return mr(n,s)},Cf=function(t,e,n){var i=t.labels,s=ri,a,o,l;for(a in i)o=i[a]-e,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},Vn=function(t,e,n){var i=t.vars,s=i[e],a=be,o=t._ctx,l,c,d;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&ar.length&&el(),o&&(be=o),d=l?s.apply(c,l):s.call(c),be=a,d},oa=function(t){return hr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!tn),t.progress()<1&&Vn(t,"onInterrupt"),t},ys,fp=[],dp=function(t){if(t)if(t=!t.name&&t.default||t,Zu()||t.headless){var e=t.name,n=Le(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:Da,render:rh,add:th,kill:RS,modifier:CS,rawVars:0},a={targetTest:0,get:0,getSetter:ih,aliases:{},register:0};if(Hs(),t!==i){if(kn[e])return;Yn(i,Yn(nl(t,s),a)),ks(i.prototype,ks(s,nl(t,a))),kn[i.prop=e]=i,t.targetTest&&(zo.push(i),ju[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}$d(e,i),t.register&&t.register(Pn,i,Cn)}else fp.push(t)},xe=255,la={aqua:[0,xe,xe],lime:[0,xe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,xe],navy:[0,0,128],white:[xe,xe,xe],olive:[128,128,0],yellow:[xe,xe,0],orange:[xe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[xe,0,0],pink:[xe,192,203],cyan:[0,xe,xe],transparent:[xe,xe,xe,0]},ac=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*xe+.5|0},pp=function(t,e,n){var i=t?Vi(t)?[t>>16,t>>8&xe,t&xe]:0:la.black,s,a,o,l,c,d,m,h,u,p;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),la[t])i=la[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),a=t.charAt(2),o=t.charAt(3),t="#"+s+s+a+a+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&xe,i&xe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&xe,t&xe]}else if(t.substr(0,3)==="hsl"){if(i=p=t.match(Tf),!e)l=+i[0]%360/360,c=+i[1]/100,d=+i[2]/100,a=d<=.5?d*(c+1):d+c-d*c,s=d*2-a,i.length>3&&(i[3]*=1),i[0]=ac(l+1/3,s,a),i[1]=ac(l,s,a),i[2]=ac(l-1/3,s,a);else if(~t.indexOf("="))return i=t.match(Xd),n&&i.length<4&&(i[3]=1),i}else i=t.match(Tf)||la.transparent;i=i.map(Number)}return e&&!p&&(s=i[0]/xe,a=i[1]/xe,o=i[2]/xe,m=Math.max(s,a,o),h=Math.min(s,a,o),d=(m+h)/2,m===h?l=c=0:(u=m-h,c=d>.5?u/(2-m-h):u/(m+h),l=m===s?(a-o)/u+(a<o?6:0):m===a?(o-s)/u+2:(s-a)/u+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(d*100+.5)),n&&i.length<4&&(i[3]=1),i},mp=function(t){var e=[],n=[],i=-1;return t.split(or).forEach(function(s){var a=s.match(vs)||[];e.push.apply(e,a),n.push(i+=a.length+1)}),e.c=n,e},Rf=function(t,e,n){var i="",s=(t+i).match(or),a=e?"hsla(":"rgba(",o=0,l,c,d,m;if(!s)return t;if(s=s.map(function(h){return(h=pp(h,e,1))&&a+(e?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(d=mp(t),l=n.c,l.join(i)!==d.c.join(i)))for(c=t.replace(or,"1").split(vs),m=c.length-1;o<m;o++)i+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(d.length?d:s.length?s:n).shift());if(!c)for(c=t.split(or),m=c.length-1;o<m;o++)i+=c[o]+s[o];return i+c[m]},or=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in la)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),dS=/hsl[a]?\(/,_p=function(t){var e=t.join(" "),n;if(or.lastIndex=0,or.test(e))return n=dS.test(e),t[1]=Rf(t[1],n),t[0]=Rf(t[0],n,mp(t[1])),!0},Ia,zn=(function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,a=s,o=[],l,c,d,m,h,u,p=function _(v){var f=r()-i,x=v===!0,S,g,E,A;if((f>t||f<0)&&(n+=f-e),i+=f,E=i-n,S=E-a,(S>0||x)&&(A=++m.frame,h=E-m.time*1e3,m.time=E=E/1e3,a+=S+(S>=s?4:s-S),g=1),x||(l=c(_)),g)for(u=0;u<o.length;u++)o[u](E,h,A,v)};return m={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(v){return h/(1e3/(v||60))},wake:function(){Zd&&(!lu&&Zu()&&(_i=lu=window,qu=_i.document||{},Xn.gsap=Pn,(_i.gsapVersions||(_i.gsapVersions=[])).push(Pn.version),qd(tl||_i.GreenSockGlobals||!_i.gsap&&_i||{}),fp.forEach(dp)),d=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&m.sleep(),c=d||function(v){return setTimeout(v,a-m.time*1e3+1|0)},Ia=1,p(2))},sleep:function(){(d?cancelAnimationFrame:clearTimeout)(l),Ia=0,c=Da},lagSmoothing:function(v,f){t=v||1/0,e=Math.min(f||33,t)},fps:function(v){s=1e3/(v||240),a=m.time*1e3+s},add:function(v,f,x){var S=f?function(g,E,A,b){v(g,E,A,b),m.remove(S)}:v;return m.remove(v),o[x?"unshift":"push"](S),Hs(),S},remove:function(v,f){~(f=o.indexOf(v))&&o.splice(f,1)&&u>=f&&u--},_listeners:o},m})(),Hs=function(){return!Ia&&zn.wake()},le={},pS=/^[\d.\-M][\d.\-,\s]/,mS=/["']/g,_S=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,a=n.length,o,l,c;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),e[i]=isNaN(c)?c.replace(mS,"").trim():+c,i=l.substr(o+1).trim();return e},gS=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},vS=function(t){var e=(t+"").split("("),n=le[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[_S(e[1])]:gS(t).split(",").map(Qd)):le._CE&&pS.test(t)?le._CE("",t):n},yS=function(t){return function(e){return 1-t(1-e)}},kr=function(t,e){return t&&(Le(t)?t:le[t]||vS(t))||e},qr=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},a;return An(t,function(o){le[o]=Xn[o]=s,le[a=o.toLowerCase()]=n;for(var l in s)le[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=le[o+"."+l]=s[l]}),s},gp=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},oc=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),a=s/ou*(Math.asin(1/i)||0),o=function(d){return d===1?1:i*Math.pow(2,-10*d)*Gx((d-a)*s)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:gp(o);return s=ou/s,l.config=function(c,d){return r(t,c,d)},l},lc=function r(t,e){e===void 0&&(e=1.70158);var n=function(a){return a?--a*a*((e+1)*a+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:gp(n);return i.config=function(s){return r(t,s)},i};An("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;qr(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});le.Linear.easeNone=le.none=le.Linear.easeIn;qr("Elastic",oc("in"),oc("out"),oc());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(o){return o<e?r*o*o:o<n?r*Math.pow(o-1.5/t,2)+.75:o<i?r*(o-=2.25/t)*o+.9375:r*Math.pow(o-2.625/t,2)+.984375};qr("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);qr("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});qr("Circ",function(r){return-(Gd(1-r*r)-1)});qr("Sine",function(r){return r===1?1:-Vx(r*zx)+1});qr("Back",lc("in"),lc("out"),lc());le.SteppedEase=le.steps=Xn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,a=1-Se;return function(o){return((i*Ya(0,a,o)|0)+s)*n}}};Ra.ease=le["quad.out"];An("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Ku+=r+","+r+"Params,"});var vp=function(t,e){this.id=Hx++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Kd,this.set=e?e.getSetter:ih},Ua=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,zs(this,+e.duration,1,1),this.data=e.data,be&&(this._ctx=be,be.data.push(this)),Ia||zn.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,zs(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(Hs(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(yl(this,n),!s._dp||s.parent||np(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&yi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Se||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Jd(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+wf(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+wf(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Bs(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Se?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?il(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-Se?0:this._rts,this.totalTime(Ya(-Math.abs(this._delay),this.totalDuration(),s),i!==!1),vl(this),Qx(this)},t.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Hs(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Se&&(this._tTime-=Se)))),this):this._ps},t.startTime=function(n){if(arguments.length){this._start=we(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&yi(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(wn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?il(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=$x);var i=tn;return tn=n,Qu(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),tn=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Af(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Af(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Jn(this,n),wn(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,wn(i)),this._dur||(this._zTime=-Se),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Se:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Se,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Se)},t.eventCallback=function(n,i,s){var a=this.vars;return arguments.length>1?(i?(a[n]=i,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(a){var o=Le(n)?n:tp,l=function(){var d=i.then;i.then=null,s&&s(),Le(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=d),a(o),i.then=d};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){oa(this)},r})();Yn(Ua.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Se,_prom:0,_ps:!1,_rts:1});var Tn=(function(r){Vd(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=wn(n.sortChildren),Ae&&yi(n.parent||Ae,Di(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&ip(Di(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,a){return ga(0,arguments,this),this},e.from=function(i,s,a){return ga(1,arguments,this),this},e.fromTo=function(i,s,a,o){return ga(2,arguments,this),this},e.set=function(i,s,a){return s.duration=0,s.parent=this,_a(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new ze(i,s,Jn(this,a),1),this},e.call=function(i,s,a){return yi(this,ze.delayedCall(0,i,s),a)},e.staggerTo=function(i,s,a,o,l,c,d){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=d,a.parent=this,new ze(i,a,Jn(this,l)),this},e.staggerFrom=function(i,s,a,o,l,c,d){return a.runBackwards=1,_a(a).immediateRender=wn(a.immediateRender),this.staggerTo(i,s,a,o,l,c,d)},e.staggerFromTo=function(i,s,a,o,l,c,d,m){return o.startAt=a,_a(o).immediateRender=wn(o.immediateRender),this.staggerTo(i,s,o,l,c,d,m)},e.render=function(i,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,d=i<=0?0:we(i),m=this._zTime<0!=i<0&&(this._initted||!c),h,u,p,_,v,f,x,S,g,E,A,b;if(this!==Ae&&d>l&&i>=0&&(d=l),d!==this._tTime||a||m){if(o!==this._time&&c&&(d+=this._time-o,i+=this._time-o),h=d,g=this._start,S=this._ts,f=!S,m&&(c||(o=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(A=this._yoyo,v=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(v*100+i,s,a);if(h=we(d%v),d===l?(_=this._repeat,h=c):(E=we(d/v),_=~~E,_&&_===E&&(h=c,_--),h>c&&(h=c)),E=Bs(this._tTime,v),!o&&this._tTime&&E!==_&&this._tTime-E*v-this._dur<=0&&(E=_),A&&_&1&&(h=c-h,b=1),_!==E&&!this._lock){var w=A&&E&1,y=w===(A&&_&1);if(_<E&&(w=!w),o=w?0:d%c?c:d,this._lock=1,this.render(o||(b?0:we(_*v)),s,!c)._lock=0,this._tTime=d,!s&&this.parent&&Vn(this,"onRepeat"),this.vars.repeatRefresh&&!b&&(this.invalidate()._lock=1,E=_),o&&o!==this._time||f!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,y&&(this._lock=2,o=w?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!b&&this.invalidate()),this._lock=0,!this._ts&&!f)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=iS(this,we(o),we(h)),x&&(d-=h-(h=x._start))),this._tTime=d,this._time=h,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&d&&c&&!s&&!E&&(Vn(this,"onStart"),this._tTime!==d))return this;if(h>=o&&i>=0)for(u=this._first;u;){if(p=u._next,(u._act||h>=u._start)&&u._ts&&x!==u){if(u.parent!==this)return this.render(i,s,a);if(u.render(u._ts>0?(h-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(h-u._start)*u._ts,s,a),h!==this._time||!this._ts&&!f){x=0,p&&(d+=this._zTime=-Se);break}}u=p}else{u=this._last;for(var M=i<0?i:h;u;){if(p=u._prev,(u._act||M<=u._end)&&u._ts&&x!==u){if(u.parent!==this)return this.render(i,s,a);if(u.render(u._ts>0?(M-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(M-u._start)*u._ts,s,a||tn&&Qu(u)),h!==this._time||!this._ts&&!f){x=0,p&&(d+=this._zTime=M?-Se:Se);break}}u=p}}if(x&&!s&&(this.pause(),x.render(h>=o?0:-Se)._zTime=h>=o?1:-1,this._ts))return this._start=g,vl(this),this.render(i,s,a);this._onUpdate&&!s&&Vn(this,"onUpdate",!0),(d===l&&this._tTime>=this.totalDuration()||!d&&o)&&(g===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(d===l&&this._ts>0||!d&&this._ts<0)&&hr(this,1),!s&&!(i<0&&!o)&&(d||o||!l)&&(Vn(this,d===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var a=this;if(Vi(s)||(s=Jn(this,s,i)),!(i instanceof Ua)){if(ln(i))return i.forEach(function(o){return a.add(o,s)}),this;if(Ke(i))return this.addLabel(i,s);if(Le(i))i=ze.delayedCall(0,i);else return this}return this!==i?yi(this,i,s):this},e.getChildren=function(i,s,a,o){i===void 0&&(i=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-ri);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof ze?s&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===i)return s[a]},e.remove=function(i){return Ke(i)?this.removeLabel(i):Le(i)?this.killTweensOf(i):(i.parent===this&&gl(this,i),i===this._recent&&(this._recent=this._last),Fr(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=we(zn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=Jn(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,a){var o=ze.delayedCall(0,s||Da,a);return o.data="isPause",this._hasPause=1,yi(this,o,Jn(this,i))},e.removePause=function(i){var s=this._first;for(i=Jn(this,i);s;)s._start===i&&s.data==="isPause"&&hr(s),s=s._next},e.killTweensOf=function(i,s,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)Qi!==o[l]&&o[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var a=[],o=si(i),l=this._first,c=Vi(s),d;l;)l instanceof ze?jx(l._targets,o)&&(c?(!Qi||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(d=l.getTweensOf(o,s)).length&&a.push.apply(a,d),l=l._next;return a},e.tweenTo=function(i,s){s=s||{};var a=this,o=Jn(a,i),l=s,c=l.startAt,d=l.onStart,m=l.onStartParams,h=l.immediateRender,u,p=ze.to(a,Yn({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||Se,onStart:function(){if(a.pause(),!u){var v=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());p._dur!==v&&zs(p,v,0,1).render(p._time,!0,!0),u=1}d&&d.apply(p,m||[])}},s));return h?p.render(0):p},e.tweenFromTo=function(i,s,a){return this.tweenTo(s,Yn({startAt:{time:Jn(this,i)}},a))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),Cf(this,Jn(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),Cf(this,Jn(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Se)},e.shiftChildren=function(i,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=we(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=i);return Fr(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Fr(this)},e.totalDuration=function(i){var s=0,a=this,o=a._last,l=ri,c,d,m;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(m=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),d=o._start,d>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,yi(a,o,d-o._delay,1)._lock=0):l=d,d<0&&o._ts&&(s-=d,(!m&&!a._dp||m&&m.smoothChildTiming)&&(a._start+=we(d/a._ts),a._time-=d,a._tTime-=d),a.shiftChildren(-d,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;zs(a,a===Ae&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},t.updateRoot=function(i){if(Ae._ts&&(Jd(Ae,il(i,Ae)),jd=zn.frame),zn.frame>=Ef){Ef+=Wn.autoSleep||120;var s=Ae._first;if((!s||!s._ts)&&Wn.autoSleep&&zn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||zn.sleep()}}},t})(Ua);Yn(Tn.prototype,{_lock:0,_hasPause:0,_forcing:0});var xS=function(t,e,n,i,s,a,o){var l=new Cn(this._pt,t,e,0,1,Ep,null,s),c=0,d=0,m,h,u,p,_,v,f,x;for(l.b=n,l.e=i,n+="",i+="",(f=~i.indexOf("random("))&&(i=La(i)),a&&(x=[n,i],a(x,t,e),n=x[0],i=x[1]),h=n.match(rc)||[];m=rc.exec(i);)p=m[0],_=i.substring(c,m.index),u?u=(u+1)%5:_.substr(-5)==="rgba("&&(u=1),p!==h[d++]&&(v=parseFloat(h[d-1])||0,l._pt={_next:l._pt,p:_||d===1?_:",",s:v,c:p.charAt(1)==="="?Es(v,p)-v:parseFloat(p)-v,m:u&&u<4?Math.round:0},c=rc.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(Yd.test(i)||f)&&(l.e=0),this._pt=l,l},th=function(t,e,n,i,s,a,o,l,c,d){Le(i)&&(i=i(s||0,t,a));var m=t[e],h=n!=="get"?n:Le(m)?c?t[e.indexOf("set")||!Le(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():m,u=Le(m)?c?bS:Mp:nh,p;if(Ke(i)&&(~i.indexOf("random(")&&(i=La(i)),i.charAt(1)==="="&&(p=Es(h,i)+(an(h)||0),(p||p===0)&&(i=p))),!d||h!==i||mu)return!isNaN(h*i)&&i!==""?(p=new Cn(this._pt,t,e,+h||0,i-(h||0),typeof m=="boolean"?AS:Tp,0,u),c&&(p.fp=c),o&&p.modifier(o,this,t),this._pt=p):(!m&&!(e in t)&&$u(e,i),xS.call(this,t,e,h,i,u,l||Wn.stringFilter,c))},SS=function(t,e,n,i,s){if(Le(t)&&(t=va(t,s,e,n,i)),!Ei(t)||t.style&&t.nodeType||ln(t)||Wd(t))return Ke(t)?va(t,s,e,n,i):t;var a={},o;for(o in t)a[o]=va(t[o],s,e,n,i);return a},yp=function(t,e,n,i,s,a){var o,l,c,d;if(kn[t]&&(o=new kn[t]).init(s,o.rawVars?e[t]:SS(e[t],i,s,a,n),n,i,a)!==!1&&(n._pt=l=new Cn(n._pt,s,t,0,1,o.render,o,0,o.priority),n!==ys))for(c=n._ptLookup[n._targets.indexOf(s)],d=o._props.length;d--;)c[o._props[d]]=l;return o},Qi,mu,eh=function r(t,e,n){var i=t.vars,s=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,d=i.runBackwards,m=i.yoyoEase,h=i.keyframes,u=i.autoRevert,p=t._dur,_=t._startAt,v=t._targets,f=t.parent,x=f&&f.data==="nested"?f.vars.targets:v,S=t._overwrite==="auto"&&!Xu,g=t.timeline,E=i.easeReverse||m,A,b,w,y,M,P,N,B,Y,j,K,$,G;if(g&&(!h||!s)&&(s="none"),t._ease=kr(s,Ra.ease),t._rEase=E&&(kr(E)||t._ease),t._from=!g&&!!i.runBackwards,t._from&&(t.ratio=1),!g||h&&!i.stagger){if(B=v[0]?Nr(v[0]).harness:0,$=B&&i[B.prop],A=nl(i,ju),_&&(_._zTime<0&&_.progress(1),e<0&&d&&o&&!u?_.render(-1,!0):_.revert(d&&p?Bo:qx),_._lazy=0),a){if(hr(t._startAt=ze.set(v,Yn({data:"isStart",overwrite:!1,parent:f,immediateRender:!0,lazy:!_&&wn(l),startAt:null,delay:0,onUpdate:c&&function(){return Vn(t,"onUpdate")},stagger:0},a))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(tn||!o&&!u)&&t._startAt.revert(Bo),o&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(d&&p&&!_){if(e&&(o=!1),w=Yn({overwrite:!1,data:"isFromStart",lazy:o&&!_&&wn(l),immediateRender:o,stagger:0,parent:f},A),$&&(w[B.prop]=$),hr(t._startAt=ze.set(v,w)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(tn?t._startAt.revert(Bo):t._startAt.render(-1,!0)),t._zTime=e,!o)r(t._startAt,Se,Se);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&wn(l)||l&&!p,b=0;b<v.length;b++){if(M=v[b],N=M._gsap||Ju(v)[b]._gsap,t._ptLookup[b]=j={},cu[N.id]&&ar.length&&el(),K=x===v?b:x.indexOf(M),B&&(Y=new B).init(M,$||A,t,K,x)!==!1&&(t._pt=y=new Cn(t._pt,M,Y.name,0,1,Y.render,Y,0,Y.priority),Y._props.forEach(function(Q){j[Q]=y}),Y.priority&&(P=1)),!B||$)for(w in A)kn[w]&&(Y=yp(w,A,t,K,M,x))?Y.priority&&(P=1):j[w]=y=th.call(t,M,w,"get",A[w],K,x,0,i.stringFilter);t._op&&t._op[b]&&t.kill(M,t._op[b]),S&&t._pt&&(Qi=t,Ae.killTweensOf(M,j,t.globalTime(e)),G=!t.parent,Qi=0),t._pt&&l&&(cu[N.id]=1)}P&&bp(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!G,h&&e<=0&&g.render(ri,!0,!0)},MS=function(t,e,n,i,s,a,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],d,m,h,u;if(!c)for(c=t._ptCache[e]=[],h=t._ptLookup,u=t._targets.length;u--;){if(d=h[u][e],d&&d.d&&d.d._pt)for(d=d.d._pt;d&&d.p!==e&&d.fp!==e;)d=d._next;if(!d)return mu=1,t.vars[e]="+=0",eh(t,o),mu=0,l?Pa(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(d)}for(u=c.length;u--;)m=c[u],d=m._pt||m,d.s=(i||i===0)&&!s?i:d.s+(i||0)+a*d.c,d.c=n-d.s,m.e&&(m.e=Ue(n)+an(m.e)),m.b&&(m.b=d.s+an(m.b))},TS=function(t,e){var n=t[0]?Nr(t[0]).harness:0,i=n&&n.aliases,s,a,o,l;if(!i)return e;s=ks({},e);for(a in i)if(a in s)for(l=i[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},ES=function(t,e,n,i){var s=e.ease||i||"power1.inOut",a,o;if(ln(e))o=n[t]||(n[t]=[]),e.forEach(function(l,c){return o.push({t:c/(e.length-1)*100,v:l,e:s})});else for(a in e)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(t),v:e[a],e:s})},va=function(t,e,n,i,s){return Le(t)?t.call(e,n,i,s):Ke(t)&&~t.indexOf("random(")?La(t):t},xp=Ku+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Sp={};An(xp+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Sp[r]=1});var ze=(function(r){Vd(t,r);function t(n,i,s,a){var o;typeof i=="number"&&(s.duration=i,i=s,s=null),o=r.call(this,a?i:_a(i))||this;var l=o.vars,c=l.duration,d=l.delay,m=l.immediateRender,h=l.stagger,u=l.overwrite,p=l.keyframes,_=l.defaults,v=l.scrollTrigger,f=i.parent||Ae,x=(ln(n)||Wd(n)?Vi(n[0]):"length"in i)?[n]:si(n),S,g,E,A,b,w,y,M;if(o._targets=x.length?Ju(x):Pa("GSAP target "+n+" not found. https://gsap.com",!Wn.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=u,p||h||xo(c)||xo(d)){i=o.vars;var P=i.easeReverse||i.yoyoEase;if(S=o.timeline=new Tn({data:"nested",defaults:_||{},targets:f&&f.data==="nested"?f.vars.targets:x}),S.kill(),S.parent=S._dp=Di(o),S._start=0,h||xo(c)||xo(d)){if(A=x.length,y=h&&op(h),Ei(h))for(b in h)~xp.indexOf(b)&&(M||(M={}),M[b]=h[b]);for(g=0;g<A;g++)E=nl(i,Sp),E.stagger=0,P&&(E.easeReverse=P),M&&ks(E,M),w=x[g],E.duration=+va(c,Di(o),g,w,x),E.delay=(+va(d,Di(o),g,w,x)||0)-o._delay,!h&&A===1&&E.delay&&(o._delay=d=E.delay,o._start+=d,E.delay=0),S.to(w,E,y?y(g,w,x):0),S._ease=le.none;S.duration()?c=d=0:o.timeline=0}else if(p){_a(Yn(S.vars.defaults,{ease:"none"})),S._ease=kr(p.ease||i.ease||"none");var N=0,B,Y,j;if(ln(p))p.forEach(function(K){return S.to(x,K,">")}),S.duration();else{E={};for(b in p)b==="ease"||b==="easeEach"||ES(b,p[b],E,p.easeEach);for(b in E)for(B=E[b].sort(function(K,$){return K.t-$.t}),N=0,g=0;g<B.length;g++)Y=B[g],j={ease:Y.e,duration:(Y.t-(g?B[g-1].t:0))/100*c},j[b]=Y.v,S.to(x,j,N),N+=j.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||o.duration(c=S.duration())}else o.timeline=0;return u===!0&&!Xu&&(Qi=Di(o),Ae.killTweensOf(x),Qi=0),yi(f,Di(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(m||!c&&!p&&o._start===we(f._time)&&wn(m)&&tS(Di(o))&&f.data!=="nested")&&(o._tTime=-Se,o.render(Math.max(0,-d)||0)),v&&ip(Di(o),v),o}var e=t.prototype;return e.render=function(i,s,a){var o=this._time,l=this._tDur,c=this._dur,d=i<0,m=i>l-Se&&!d?l:i<Se?0:i,h,u,p,_,v,f,x,S;if(!c)nS(this,i,s,a);else if(m!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==d||this._lazy){if(h=m,S=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&d)return this.totalTime(_*100+i,s,a);if(h=we(m%_),m===l?(p=this._repeat,h=c):(v=we(m/_),p=~~v,p&&p===v?(h=c,p--):h>c&&(h=c)),f=this._yoyo&&p&1,f&&(h=c-h),v=Bs(this._tTime,_),h===o&&!a&&this._initted&&p===v)return this._tTime=m,this;p!==v&&this.vars.repeatRefresh&&!f&&!this._lock&&h!==_&&this._initted&&(this._lock=a=1,this.render(we(_*p),!0).invalidate()._lock=0)}if(!this._initted){if(rp(this,d?i:h,a,s,m))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&p!==v))return this;if(c!==this._dur)return this.render(i,s,a)}if(this._rEase){var g=h<o;if(g!==this._inv){var E=g?o:c-o;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=E?(g?-1:1)/E:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(h/c);if(this._from&&(this.ratio=x=1-x),this._tTime=m,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&m&&!s&&!v&&(Vn(this,"onStart"),this._tTime!==m))return this;for(u=this._pt;u;)u.r(x,u.d),u=u._next;S&&S.render(i<0?i:S._dur*S._ease(h/this._dur),s,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(d&&uu(this,i,s,a),Vn(this,"onUpdate")),this._repeat&&p!==v&&this.vars.onRepeat&&!s&&this.parent&&Vn(this,"onRepeat"),(m===this._tDur||!m)&&this._tTime===m&&(d&&!this._onUpdate&&uu(this,i,!0,!0),(i||!c)&&(m===this._tDur&&this._ts>0||!m&&this._ts<0)&&hr(this,1),!s&&!(d&&!o)&&(m||o||f)&&(Vn(this,m===l?"onComplete":"onReverseComplete",!0),this._prom&&!(m<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,a,o,l){Ia||zn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),d;return this._initted||eh(this,c),d=this._ease(c/this._dur),MS(this,i,s,a,o,d,c,l)?this.resetTo(i,s,a,o,1):(yl(this,0),this.parent||ep(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?oa(this):this.scrollTrigger&&this.scrollTrigger.kill(!!tn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Qi&&Qi.vars.overwrite!==!0)._first||oa(this),this.parent&&a!==this.timeline.totalDuration()&&zs(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?si(i):o,c=this._ptLookup,d=this._pt,m,h,u,p,_,v,f;if((!s||s==="all")&&Jx(o,l))return s==="all"&&(this._pt=0),oa(this);for(m=this._op=this._op||[],s!=="all"&&(Ke(s)&&(_={},An(s,function(x){return _[x]=1}),s=_),s=TS(o,s)),f=o.length;f--;)if(~l.indexOf(o[f])){h=c[f],s==="all"?(m[f]=s,p=h,u={}):(u=m[f]=m[f]||{},p=s);for(_ in p)v=h&&h[_],v&&((!("kill"in v.d)||v.d.kill(_)===!0)&&gl(this,v,"_pt"),delete h[_]),u!=="all"&&(u[_]=1)}return this._initted&&!this._pt&&d&&oa(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return ga(1,arguments)},t.delayedCall=function(i,s,a,o){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},t.fromTo=function(i,s,a){return ga(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,a){return Ae.killTweensOf(i,s,a)},t})(Ua);Yn(ze.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});An("staggerTo,staggerFrom,staggerFromTo",function(r){ze[r]=function(){var t=new Tn,e=fu.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var nh=function(t,e,n){return t[e]=n},Mp=function(t,e,n){return t[e](n)},bS=function(t,e,n,i){return t[e](i.fp,n)},wS=function(t,e,n){return t.setAttribute(e,n)},ih=function(t,e){return Le(t[e])?Mp:Yu(t[e])&&t.setAttribute?wS:nh},Tp=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},AS=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Ep=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},rh=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},CS=function(t,e,n,i){for(var s=this._pt,a;s;)a=s._next,s.p===i&&s.modifier(t,e,n),s=a},RS=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?gl(this,e,"_pt"):e.dep||(n=1),e=i;return!n},PS=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},bp=function(t){for(var e=t._pt,n,i,s,a;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:a)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:a=e,e=n}t._pt=s},Cn=(function(){function r(e,n,i,s,a,o,l,c,d){this.t=n,this.s=s,this.c=a,this.p=i,this.r=o||Tp,this.d=l||this,this.set=c||nh,this.pr=d||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=PS,this.m=n,this.mt=s,this.tween=i},r})();An(Ku+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return ju[r]=1});Xn.TweenMax=Xn.TweenLite=ze;Xn.TimelineLite=Xn.TimelineMax=Tn;Ae=new Tn({sortChildren:!1,defaults:Ra,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Wn.stringFilter=_p;var Br=[],Ho={},DS=[],Pf=0,LS=0,cc=function(t){return(Ho[t]||DS).map(function(e){return e()})},_u=function(){var t=Date.now(),e=[];t-Pf>2&&(cc("matchMediaInit"),Br.forEach(function(n){var i=n.queries,s=n.conditions,a,o,l,c;for(o in i)a=_i.matchMedia(i[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(n.revert(),l&&e.push(n))}),cc("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Pf=t,cc("matchMedia"))},wp=(function(){function r(e,n){this.selector=n&&du(n),this.data=[],this._r=[],this.isReverted=!1,this.id=LS++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){Le(n)&&(s=i,i=n,n=Le);var a=this,o=function(){var c=be,d=a.selector,m;return c&&c!==a&&c.data.push(a),s&&(a.selector=du(s)),be=a,m=i.apply(a,arguments),Le(m)&&a._r.push(m),be=c,a.selector=d,a.isReverted=!1,m};return a.last=o,n===Le?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},t.ignore=function(n){var i=be;be=null,n(this),be=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof ze&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(d){return o.splice(o.indexOf(d),1)}));for(o.map(function(d){return{g:d._dur||d._delay||d._sat&&!d._sat.vars.immediateRender?d.globalTime(0):-1/0,t:d}}).sort(function(d,m){return m.g-d.g||-1/0}).forEach(function(d){return d.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Tn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof ze)&&c.revert&&c.revert(n);s._r.forEach(function(d){return d(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i)for(var a=Br.length;a--;)Br[a].id===this.id&&Br.splice(a,1)},t.revert=function(n){this.kill(n||{})},r})(),IS=(function(){function r(e){this.contexts=[],this.scope=e,be&&be.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){Ei(n)||(n={matches:n});var a=new wp(0,s||this.scope),o=a.conditions={},l,c,d;be&&!a.selector&&(a.selector=be.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?d=1:(l=_i.matchMedia(n[c]),l&&(Br.indexOf(a)<0&&Br.push(a),(o[c]=l.matches)&&(d=1),l.addListener?l.addListener(_u):l.addEventListener("change",_u)));return d&&i(a,function(m){return a.add(null,m)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),rl={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return dp(i)})},timeline:function(t){return new Tn(t)},getTweensOf:function(t,e){return Ae.getTweensOf(t,e)},getProperty:function(t,e,n,i){Ke(t)&&(t=si(t)[0]);var s=Nr(t||{}).get,a=n?tp:Qd;return n==="native"&&(n=""),t&&(e?a((kn[e]&&kn[e].get||s)(t,e,n,i)):function(o,l,c){return a((kn[o]&&kn[o].get||s)(t,o,l,c))})},quickSetter:function(t,e,n){if(t=si(t),t.length>1){var i=t.map(function(d){return Pn.quickSetter(d,e,n)}),s=i.length;return function(d){for(var m=s;m--;)i[m](d)}}t=t[0]||{};var a=kn[e],o=Nr(t),l=o.harness&&(o.harness.aliases||{})[e]||e,c=a?function(d){var m=new a;ys._pt=0,m.init(t,n?d+n:d,ys,0,[t]),m.render(1,m),ys._pt&&rh(1,ys)}:o.set(t,l);return a?c:function(d){return c(t,l,n?d+n:d,o,1)}},quickTo:function(t,e,n){var i,s=Pn.to(t,Yn((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,d){return s.resetTo(e,l,c,d)};return a.tween=s,a},isTweening:function(t){return Ae.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=kr(t.ease,Ra.ease)),bf(Ra,t||{})},config:function(t){return bf(Wn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,a=t.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!kn[o]&&!Xn[o]&&Pa(e+" effect requires "+o+" plugin.")}),sc[e]=function(o,l,c){return n(si(o),Yn(l||{},s),c)},a&&(Tn.prototype[e]=function(o,l,c){return this.add(sc[e](o,Ei(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){le[t]=kr(e)},parseEase:function(t,e){return arguments.length?kr(t,e):le},getById:function(t){return Ae.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Tn(t),i,s;for(n.smoothChildTiming=wn(t.smoothChildTiming),Ae.remove(n),n._dp=0,n._time=n._tTime=Ae._time,i=Ae._first;i;)s=i._next,(e||!(!i._dur&&i instanceof ze&&i.vars.onComplete===i._targets[0]))&&yi(n,i,i._start-i._delay),i=s;return yi(Ae,n,0),n},context:function(t,e){return t?new wp(t,e):be},matchMedia:function(t){return new IS(t)},matchMediaRefresh:function(){return Br.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||_u()},addEventListener:function(t,e){var n=Ho[t]||(Ho[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Ho[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:uS,wrapYoyo:hS,distribute:op,random:cp,snap:lp,normalize:cS,getUnit:an,clamp:sS,splitColor:pp,toArray:si,selector:du,mapRange:hp,pipe:oS,unitize:lS,interpolate:fS,shuffle:ap},install:qd,effects:sc,ticker:zn,updateRoot:Tn.updateRoot,plugins:kn,globalTimeline:Ae,core:{PropTween:Cn,globals:$d,Tween:ze,Timeline:Tn,Animation:Ua,getCache:Nr,_removeLinkedListItem:gl,reverting:function(){return tn},context:function(t){return t&&be&&(be.data.push(t),t._ctx=be),be},suppressOverwrites:function(t){return Xu=t}}};An("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return rl[r]=ze[r]});zn.add(Tn.updateRoot);ys=rl.to({},{duration:0});var US=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},OS=function(t,e){var n=t._targets,i,s,a;for(i in e)for(s=n.length;s--;)a=t._ptLookup[s][i],a&&(a=a.d)&&(a._pt&&(a=US(a,i)),a&&a.modifier&&a.modifier(e[i],t,n[s],i))},uc=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,a){a._onInit=function(o){var l,c;if(Ke(s)&&(l={},An(s,function(d){return l[d]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}OS(o,s)}}}},Pn=rl.registerPlugin({name:"attr",init:function(t,e,n,i,s){var a,o,l;this.tween=n;for(a in e)l=t.getAttribute(a)||"",o=this.add(t,"setAttribute",(l||0)+"",e[a],i,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(t,e){for(var n=e._pt;n;)tn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},uc("roundProps",pu),uc("modifiers"),uc("snap",lp))||rl;ze.version=Tn.version=Pn.version="3.15.0";Zd=1;Zu()&&Hs();le.Power0;le.Power1;le.Power2;le.Power3;le.Power4;le.Linear;le.Quad;le.Cubic;le.Quart;le.Quint;le.Strong;le.Elastic;le.Back;le.SteppedEase;le.Bounce;le.Sine;le.Expo;le.Circ;/*!
 * CSSPlugin 3.15.0
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Df,tr,bs,sh,Ur,Lf,ah,NS=function(){return typeof window<"u"},Gi={},Ar=180/Math.PI,ws=Math.PI/180,us=Math.atan2,If=1e8,oh=/([A-Z])/g,FS=/(left|right|width|margin|padding|x)/i,kS=/[\s,\(]\S/,Si={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},gu=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},BS=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},zS=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},HS=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},VS=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Ap=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Cp=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},GS=function(t,e,n){return t.style[e]=n},WS=function(t,e,n){return t.style.setProperty(e,n)},XS=function(t,e,n){return t._gsap[e]=n},YS=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},ZS=function(t,e,n,i,s){var a=t._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},qS=function(t,e,n,i,s){var a=t._gsap;a[e]=n,a.renderTransform(s,a)},Ce="transform",Rn=Ce+"Origin",$S=function r(t,e){var n=this,i=this.target,s=i.style,a=i._gsap;if(t in Gi&&s){if(this.tfm=this.tfm||{},t!=="transform")t=Si[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return n.tfm[o]=Li(i,o)}):this.tfm[t]=a.x?a[t]:Li(i,t),t===Rn&&(this.tfm.zOrigin=a.zOrigin);else return Si.transform.split(",").forEach(function(o){return r.call(n,o,e)});if(this.props.indexOf(Ce)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Rn,e,"")),t=Ce}(s||e)&&this.props.push(t,e,s[t])},Rp=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},jS=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,a;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(oh,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=ah(),(!s||!s.isStart)&&!n[Ce]&&(Rp(n),i.zOrigin&&n[Rn]&&(n[Rn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Pp=function(t,e){var n={target:t,props:[],revert:jS,save:$S};return t._gsap||Pn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},Dp,vu=function(t,e){var n=tr.createElementNS?tr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):tr.createElement(t);return n&&n.style?n:tr.createElement(t)},Gn=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(oh,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,Vs(e)||e,1)||""},Uf="O,Moz,ms,Ms,Webkit".split(","),Vs=function(t,e,n){var i=e||Ur,s=i.style,a=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);a--&&!(Uf[a]+t in s););return a<0?null:(a===3?"ms":a>=0?Uf[a]:"")+t},yu=function(){NS()&&window.document&&(Df=window,tr=Df.document,bs=tr.documentElement,Ur=vu("div")||{style:{}},vu("div"),Ce=Vs(Ce),Rn=Ce+"Origin",Ur.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Dp=!!Vs("perspective"),ah=Pn.core.reverting,sh=1)},Of=function(t){var e=t.ownerSVGElement,n=vu("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),bs.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),bs.removeChild(n),s},Nf=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Lp=function(t){var e,n;try{e=t.getBBox()}catch{e=Of(t),n=1}return e&&(e.width||e.height)||n||(e=Of(t)),e&&!e.width&&!e.x&&!e.y?{x:+Nf(t,["x","cx","x1"])||0,y:+Nf(t,["y","cy","y1"])||0,width:0,height:0}:e},Ip=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Lp(t))},fr=function(t,e){if(e){var n=t.style,i;e in Gi&&e!==Rn&&(e=Ce),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(oh,"-$1").toLowerCase())):n.removeAttribute(e)}},er=function(t,e,n,i,s,a){var o=new Cn(t._pt,e,n,0,1,a?Cp:Ap);return t._pt=o,o.b=i,o.e=s,t._props.push(n),o},Ff={deg:1,rad:1,turn:1},KS={grid:1,flex:1},dr=function r(t,e,n,i){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=Ur.style,l=FS.test(e),c=t.tagName.toLowerCase()==="svg",d=(c?"client":"offset")+(l?"Width":"Height"),m=100,h=i==="px",u=i==="%",p,_,v,f;if(i===a||!s||Ff[i]||Ff[a])return s;if(a!=="px"&&!h&&(s=r(t,e,n,"px")),f=t.getCTM&&Ip(t),(u||a==="%")&&(Gi[e]||~e.indexOf("adius")))return p=f?t.getBBox()[l?"width":"height"]:t[d],Ue(u?s/p*m:s/100*p);if(o[l?"width":"height"]=m+(h?a:i),_=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,f&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===tr||!_.appendChild)&&(_=tr.body),v=_._gsap,v&&u&&v.width&&l&&v.time===zn.time&&!v.uncache)return Ue(s/v.width*m);if(u&&(e==="height"||e==="width")){var x=t.style[e];t.style[e]=m+i,p=t[d],x?t.style[e]=x:fr(t,e)}else(u||a==="%")&&!KS[Gn(_,"display")]&&(o.position=Gn(t,"position")),_===t&&(o.position="static"),_.appendChild(Ur),p=Ur[d],_.removeChild(Ur),o.position="absolute";return l&&u&&(v=Nr(_),v.time=zn.time,v.width=_[d]),Ue(h?p*s/m:p&&s?m/p*s:0)},Li=function(t,e,n,i){var s;return sh||yu(),e in Si&&e!=="transform"&&(e=Si[e],~e.indexOf(",")&&(e=e.split(",")[0])),Gi[e]&&e!=="transform"?(s=Na(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:al(Gn(t,Rn))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=sl[e]&&sl[e](t,e,n)||Gn(t,e)||Kd(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?dr(t,e,s,n)+n:s},JS=function(t,e,n,i){if(!n||n==="none"){var s=Vs(e,t,1),a=s&&Gn(t,s,1);a&&a!==n?(e=s,n=a):e==="borderColor"&&(n=Gn(t,"borderTopColor"))}var o=new Cn(this._pt,t.style,e,0,1,Ep),l=0,c=0,d,m,h,u,p,_,v,f,x,S,g,E;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Gn(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=t.style[e],t.style[e]=i,i=Gn(t,e)||i,_?t.style[e]=_:fr(t,e)),d=[n,i],_p(d),n=d[0],i=d[1],h=n.match(vs)||[],E=i.match(vs)||[],E.length){for(;m=vs.exec(i);)v=m[0],x=i.substring(l,m.index),p?p=(p+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(p=1),v!==(_=h[c++]||"")&&(u=parseFloat(_)||0,g=_.substr((u+"").length),v.charAt(1)==="="&&(v=Es(u,v)+g),f=parseFloat(v),S=v.substr((f+"").length),l=vs.lastIndex-S.length,S||(S=S||Wn.units[e]||g,l===i.length&&(i+=S,o.e+=S)),g!==S&&(u=dr(t,e,_,S)||0),o._pt={_next:o._pt,p:x||c===1?x:",",s:u,c:f-u,m:p&&p<4||e==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=e==="display"&&i==="none"?Cp:Ap;return Yd.test(i)&&(o.e=0),this._pt=o,o},kf={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},QS=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=kf[n]||n,e[1]=kf[i]||i,e.join(" ")},tM=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,a=n._gsap,o,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],Gi[o]&&(l=1,o=o==="transformOrigin"?Rn:Ce),fr(n,o);l&&(fr(n,Ce),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Na(n,1),a.uncache=1,Rp(i)))}},sl={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var a=t._pt=new Cn(t._pt,e,n,0,0,tM);return a.u=i,a.pr=-10,a.tween=s,t._props.push(n),1}}},Oa=[1,0,0,1,0,0],Up={},Op=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Bf=function(t){var e=Gn(t,Ce);return Op(e)?Oa:e.substr(7).match(Xd).map(Ue)},lh=function(t,e){var n=t._gsap||Nr(t),i=t.style,s=Bf(t),a,o,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Oa:s):(s===Oa&&!t.offsetParent&&t!==bs&&!n.svg&&(l=i.display,i.display="block",a=t.parentNode,(!a||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,bs.appendChild(t)),s=Bf(t),l?i.display=l:fr(t,"display"),c&&(o?a.insertBefore(t,o):a?a.appendChild(t):bs.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},xu=function(t,e,n,i,s,a){var o=t._gsap,l=s||lh(t,!0),c=o.xOrigin||0,d=o.yOrigin||0,m=o.xOffset||0,h=o.yOffset||0,u=l[0],p=l[1],_=l[2],v=l[3],f=l[4],x=l[5],S=e.split(" "),g=parseFloat(S[0])||0,E=parseFloat(S[1])||0,A,b,w,y;n?l!==Oa&&(b=u*v-p*_)&&(w=g*(v/b)+E*(-_/b)+(_*x-v*f)/b,y=g*(-p/b)+E*(u/b)-(u*x-p*f)/b,g=w,E=y):(A=Lp(t),g=A.x+(~S[0].indexOf("%")?g/100*A.width:g),E=A.y+(~(S[1]||S[0]).indexOf("%")?E/100*A.height:E)),i||i!==!1&&o.smooth?(f=g-c,x=E-d,o.xOffset=m+(f*u+x*_)-f,o.yOffset=h+(f*p+x*v)-x):o.xOffset=o.yOffset=0,o.xOrigin=g,o.yOrigin=E,o.smooth=!!i,o.origin=e,o.originIsAbsolute=!!n,t.style[Rn]="0px 0px",a&&(er(a,o,"xOrigin",c,g),er(a,o,"yOrigin",d,E),er(a,o,"xOffset",m,o.xOffset),er(a,o,"yOffset",h,o.yOffset)),t.setAttribute("data-svg-origin",g+" "+E)},Na=function(t,e){var n=t._gsap||new vp(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(t),c=Gn(t,Rn)||"0",d,m,h,u,p,_,v,f,x,S,g,E,A,b,w,y,M,P,N,B,Y,j,K,$,G,Q,k,ht,Et,Vt,nt,ut;return d=m=h=_=v=f=x=S=g=0,u=p=1,n.svg=!!(t.getCTM&&Ip(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Ce]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ce]!=="none"?l[Ce]:"")),i.scale=i.rotate=i.translate="none"),b=lh(t,n.svg),n.svg&&(n.uncache?(G=t.getBBox(),c=n.xOrigin-G.x+"px "+(n.yOrigin-G.y)+"px",$=""):$=!e&&t.getAttribute("data-svg-origin"),xu(t,$||c,!!$||n.originIsAbsolute,n.smooth!==!1,b)),E=n.xOrigin||0,A=n.yOrigin||0,b!==Oa&&(P=b[0],N=b[1],B=b[2],Y=b[3],d=j=b[4],m=K=b[5],b.length===6?(u=Math.sqrt(P*P+N*N),p=Math.sqrt(Y*Y+B*B),_=P||N?us(N,P)*Ar:0,x=B||Y?us(B,Y)*Ar+_:0,x&&(p*=Math.abs(Math.cos(x*ws))),n.svg&&(d-=E-(E*P+A*B),m-=A-(E*N+A*Y))):(ut=b[6],Vt=b[7],k=b[8],ht=b[9],Et=b[10],nt=b[11],d=b[12],m=b[13],h=b[14],w=us(ut,Et),v=w*Ar,w&&(y=Math.cos(-w),M=Math.sin(-w),$=j*y+k*M,G=K*y+ht*M,Q=ut*y+Et*M,k=j*-M+k*y,ht=K*-M+ht*y,Et=ut*-M+Et*y,nt=Vt*-M+nt*y,j=$,K=G,ut=Q),w=us(-B,Et),f=w*Ar,w&&(y=Math.cos(-w),M=Math.sin(-w),$=P*y-k*M,G=N*y-ht*M,Q=B*y-Et*M,nt=Y*M+nt*y,P=$,N=G,B=Q),w=us(N,P),_=w*Ar,w&&(y=Math.cos(w),M=Math.sin(w),$=P*y+N*M,G=j*y+K*M,N=N*y-P*M,K=K*y-j*M,P=$,j=G),v&&Math.abs(v)+Math.abs(_)>359.9&&(v=_=0,f=180-f),u=Ue(Math.sqrt(P*P+N*N+B*B)),p=Ue(Math.sqrt(K*K+ut*ut)),w=us(j,K),x=Math.abs(w)>2e-4?w*Ar:0,g=nt?1/(nt<0?-nt:nt):0),n.svg&&($=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Op(Gn(t,Ce)),$&&t.setAttribute("transform",$))),Math.abs(x)>90&&Math.abs(x)<270&&(s?(u*=-1,x+=_<=0?180:-180,_+=_<=0?180:-180):(p*=-1,x+=x<=0?180:-180)),e=e||n.uncache,n.x=d-((n.xPercent=d&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-d)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+a,n.y=m-((n.yPercent=m&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-m)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+a,n.z=h+a,n.scaleX=Ue(u),n.scaleY=Ue(p),n.rotation=Ue(_)+o,n.rotationX=Ue(v)+o,n.rotationY=Ue(f)+o,n.skewX=x+o,n.skewY=S+o,n.transformPerspective=g+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[Rn]=al(c)),n.xOffset=n.yOffset=0,n.force3D=Wn.force3D,n.renderTransform=n.svg?nM:Dp?Np:eM,n.uncache=0,n},al=function(t){return(t=t.split(" "))[0]+" "+t[1]},hc=function(t,e,n){var i=an(e);return Ue(parseFloat(e)+parseFloat(dr(t,"x",n+"px",i)))+i},eM=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Np(t,e)},Tr="0deg",na="0px",Er=") ",Np=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,d=n.rotationY,m=n.rotationX,h=n.skewX,u=n.skewY,p=n.scaleX,_=n.scaleY,v=n.transformPerspective,f=n.force3D,x=n.target,S=n.zOrigin,g="",E=f==="auto"&&t&&t!==1||f===!0;if(S&&(m!==Tr||d!==Tr)){var A=parseFloat(d)*ws,b=Math.sin(A),w=Math.cos(A),y;A=parseFloat(m)*ws,y=Math.cos(A),a=hc(x,a,b*y*-S),o=hc(x,o,-Math.sin(A)*-S),l=hc(x,l,w*y*-S+S)}v!==na&&(g+="perspective("+v+Er),(i||s)&&(g+="translate("+i+"%, "+s+"%) "),(E||a!==na||o!==na||l!==na)&&(g+=l!==na||E?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Er),c!==Tr&&(g+="rotate("+c+Er),d!==Tr&&(g+="rotateY("+d+Er),m!==Tr&&(g+="rotateX("+m+Er),(h!==Tr||u!==Tr)&&(g+="skew("+h+", "+u+Er),(p!==1||_!==1)&&(g+="scale("+p+", "+_+Er),x.style[Ce]=g||"translate(0, 0)"},nM=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,d=n.skewY,m=n.scaleX,h=n.scaleY,u=n.target,p=n.xOrigin,_=n.yOrigin,v=n.xOffset,f=n.yOffset,x=n.forceCSS,S=parseFloat(a),g=parseFloat(o),E,A,b,w,y;l=parseFloat(l),c=parseFloat(c),d=parseFloat(d),d&&(d=parseFloat(d),c+=d,l+=d),l||c?(l*=ws,c*=ws,E=Math.cos(l)*m,A=Math.sin(l)*m,b=Math.sin(l-c)*-h,w=Math.cos(l-c)*h,c&&(d*=ws,y=Math.tan(c-d),y=Math.sqrt(1+y*y),b*=y,w*=y,d&&(y=Math.tan(d),y=Math.sqrt(1+y*y),E*=y,A*=y)),E=Ue(E),A=Ue(A),b=Ue(b),w=Ue(w)):(E=m,w=h,A=b=0),(S&&!~(a+"").indexOf("px")||g&&!~(o+"").indexOf("px"))&&(S=dr(u,"x",a,"px"),g=dr(u,"y",o,"px")),(p||_||v||f)&&(S=Ue(S+p-(p*E+_*b)+v),g=Ue(g+_-(p*A+_*w)+f)),(i||s)&&(y=u.getBBox(),S=Ue(S+i/100*y.width),g=Ue(g+s/100*y.height)),y="matrix("+E+","+A+","+b+","+w+","+S+","+g+")",u.setAttribute("transform",y),x&&(u.style[Ce]=y)},iM=function(t,e,n,i,s){var a=360,o=Ke(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?Ar:1),c=l-i,d=i+c+"deg",m,h;return o&&(m=s.split("_")[1],m==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),m==="cw"&&c<0?c=(c+a*If)%a-~~(c/a)*a:m==="ccw"&&c>0&&(c=(c-a*If)%a-~~(c/a)*a)),t._pt=h=new Cn(t._pt,e,n,i,c,BS),h.e=d,h.u="deg",t._props.push(n),h},zf=function(t,e){for(var n in e)t[n]=e[n];return t},rM=function(t,e,n){var i=zf({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,d,m,h,u,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Ce]=e,o=Na(n,1),fr(n,Ce),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ce],a[Ce]=e,o=Na(n,1),a[Ce]=c);for(l in Gi)c=i[l],d=o[l],c!==d&&s.indexOf(l)<0&&(u=an(c),p=an(d),m=u!==p?dr(n,l,c,p):parseFloat(c),h=parseFloat(d),t._pt=new Cn(t._pt,o,l,m,h-m,gu),t._pt.u=p||0,t._props.push(l));zf(o,i)};An("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",a=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(o){return t<2?r+o:"border"+o+r});sl[t>1?"border"+r:r]=function(o,l,c,d,m){var h,u;if(arguments.length<4)return h=a.map(function(p){return Li(o,p,c)}),u=h.join(" "),u.split(h[0]).length===5?h[0]:u;h=(d+"").split(" "),u={},a.forEach(function(p,_){return u[p]=h[_]=h[_]||h[(_-1)/2|0]}),o.init(l,u,m)}});var Fp={name:"css",register:yu,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var a=this._props,o=t.style,l=n.vars.startAt,c,d,m,h,u,p,_,v,f,x,S,g,E,A,b,w,y;sh||yu(),this.styles=this.styles||Pp(t),w=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(d=e[_],!(kn[_]&&yp(_,e,n,i,t,s)))){if(u=typeof d,p=sl[_],u==="function"&&(d=d.call(n,i,t,s),u=typeof d),u==="string"&&~d.indexOf("random(")&&(d=La(d)),p)p(this,t,_,d,n)&&(b=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),d+="",or.lastIndex=0,or.test(c)||(v=an(c),f=an(d),f?v!==f&&(c=dr(t,_,c,f)+f):v&&(d+=v)),this.add(o,"setProperty",c,d,i,s,0,0,_),a.push(_),w.push(_,0,o[_]);else if(u!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,t,s):l[_],Ke(c)&&~c.indexOf("random(")&&(c=La(c)),an(c+"")||c==="auto"||(c+=Wn.units[_]||an(Li(t,_))||""),(c+"").charAt(1)==="="&&(c=Li(t,_))):c=Li(t,_),h=parseFloat(c),x=u==="string"&&d.charAt(1)==="="&&d.substr(0,2),x&&(d=d.substr(2)),m=parseFloat(d),_ in Si&&(_==="autoAlpha"&&(h===1&&Li(t,"visibility")==="hidden"&&m&&(h=0),w.push("visibility",0,o.visibility),er(this,o,"visibility",h?"inherit":"hidden",m?"inherit":"hidden",!m)),_!=="scale"&&_!=="transform"&&(_=Si[_],~_.indexOf(",")&&(_=_.split(",")[0]))),S=_ in Gi,S){if(this.styles.save(_),y=d,u==="string"&&d.substring(0,6)==="var(--"){if(d=Gn(t,d.substring(4,d.indexOf(")"))),d.substring(0,5)==="calc("){var M=t.style.perspective;t.style.perspective=d,d=Gn(t,"perspective"),M?t.style.perspective=M:fr(t,"perspective")}m=parseFloat(d)}if(g||(E=t._gsap,E.renderTransform&&!e.parseTransform||Na(t,e.parseTransform),A=e.smoothOrigin!==!1&&E.smooth,g=this._pt=new Cn(this._pt,o,Ce,0,1,E.renderTransform,E,0,-1),g.dep=1),_==="scale")this._pt=new Cn(this._pt,E,"scaleY",E.scaleY,(x?Es(E.scaleY,x+m):m)-E.scaleY||0,gu),this._pt.u=0,a.push("scaleY",_),_+="X";else if(_==="transformOrigin"){w.push(Rn,0,o[Rn]),d=QS(d),E.svg?xu(t,d,0,A,0,this):(f=parseFloat(d.split(" ")[2])||0,f!==E.zOrigin&&er(this,E,"zOrigin",E.zOrigin,f),er(this,o,_,al(c),al(d)));continue}else if(_==="svgOrigin"){xu(t,d,1,A,0,this);continue}else if(_ in Up){iM(this,E,_,h,x?Es(h,x+d):d);continue}else if(_==="smoothOrigin"){er(this,E,"smooth",E.smooth,d);continue}else if(_==="force3D"){E[_]=d;continue}else if(_==="transform"){rM(this,d,t);continue}}else _ in o||(_=Vs(_)||_);if(S||(m||m===0)&&(h||h===0)&&!kS.test(d)&&_ in o)v=(c+"").substr((h+"").length),m||(m=0),f=an(d)||(_ in Wn.units?Wn.units[_]:v),v!==f&&(h=dr(t,_,c,f)),this._pt=new Cn(this._pt,S?E:o,_,h,(x?Es(h,x+m):m)-h,!S&&(f==="px"||_==="zIndex")&&e.autoRound!==!1?VS:gu),this._pt.u=f||0,S&&y!==d?(this._pt.b=c,this._pt.e=y,this._pt.r=HS):v!==f&&f!=="%"&&(this._pt.b=c,this._pt.r=zS);else if(_ in o)JS.call(this,t,_,c,x?x+d:d);else if(_ in t)this.add(t,_,c||t[_],x?x+d:d,i,s);else if(_!=="parseTransform"){$u(_,d);continue}S||(_ in o?w.push(_,0,o[_]):typeof t[_]=="function"?w.push(_,2,t[_]()):w.push(_,1,c||t[_])),a.push(_)}}b&&bp(this)},render:function(t,e){if(e.tween._time||!ah())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Li,aliases:Si,getSetter:function(t,e,n){var i=Si[e];return i&&i.indexOf(",")<0&&(e=i),e in Gi&&e!==Rn&&(t._gsap.x||Li(t,"x"))?n&&Lf===n?e==="scale"?YS:XS:(Lf=n||{})&&(e==="scale"?ZS:qS):t.style&&!Yu(t.style[e])?GS:~e.indexOf("-")?WS:ih(t,e)},core:{_removeProperty:fr,_getMatrix:lh}};Pn.utils.checkPrefix=Vs;Pn.core.getStyleSaver=Pp;(function(r,t,e,n){var i=An(r+","+t+","+e,function(s){Gi[s]=1});An(t,function(s){Wn.units[s]="deg",Up[s]=1}),Si[i[13]]=r+","+t,An(n,function(s){var a=s.split(":");Si[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");An("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){Wn.units[r]="px"});Pn.registerPlugin(Fp);var Zn=Pn.registerPlugin(Fp)||Pn;Zn.core.Tween;function sM(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function aM(r,t,e){return t&&sM(r.prototype,t),r}/*!
 * Observer 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Qe,Vo,Hn,nr,ir,As,kp,Cr,Cs,Bp,Fi,hi,zp,Hp=function(){return Qe||typeof window<"u"&&(Qe=window.gsap)&&Qe.registerPlugin&&Qe},Vp=1,xs=[],re=[],Ti=[],ya=Date.now,Su=function(t,e){return e},oM=function(){var t=Cs.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,re),i.push.apply(i,Ti),re=n,Ti=i,Su=function(a,o){return e[a](o)}},lr=function(t,e){return~Ti.indexOf(t)&&Ti[Ti.indexOf(t)+1][e]},xa=function(t){return!!~Bp.indexOf(t)},fn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},hn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},So="scrollLeft",Mo="scrollTop",Mu=function(){return Fi&&Fi.isPressed||re.cache++},ol=function(t,e){var n=function i(s){if(s||s===0){Vp&&(Hn.history.scrollRestoration="manual");var a=Fi&&Fi.isPressed;s=i.v=Math.round(s)||(Fi&&Fi.iOS?1:0),t(s),i.cacheID=re.cache,a&&Su("ss",s)}else(e||re.cache!==i.cacheID||Su("ref"))&&(i.cacheID=re.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},gn={s:So,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:ol(function(r){return arguments.length?Hn.scrollTo(r,Xe.sc()):Hn.pageXOffset||nr[So]||ir[So]||As[So]||0})},Xe={s:Mo,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:gn,sc:ol(function(r){return arguments.length?Hn.scrollTo(gn.sc(),r):Hn.pageYOffset||nr[Mo]||ir[Mo]||As[Mo]||0})},Mn=function(t,e){return(e&&e._ctx&&e._ctx.selector||Qe.utils.toArray)(t)[0]||(typeof t=="string"&&Qe.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},lM=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},pr=function(t,e){var n=e.s,i=e.sc;xa(t)&&(t=nr.scrollingElement||ir);var s=re.indexOf(t),a=i===Xe.sc?1:2;!~s&&(s=re.push(t)-1),re[s+a]||fn(t,"scroll",Mu);var o=re[s+a],l=o||(re[s+a]=ol(lr(t,n),!0)||(xa(t)?i:ol(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,o||(l.smooth=Qe.getProperty(t,"scrollBehavior")==="smooth"),l},Tu=function(t,e,n){var i=t,s=t,a=ya(),o=a,l=e||50,c=Math.max(500,l*3),d=function(p,_){var v=ya();_||v-a>l?(s=i,i=p,o=a,a=v):n?i+=p:i=s+(p-s)/(v-o)*(a-o)},m=function(){s=i=n?0:i,o=a=0},h=function(p){var _=o,v=s,f=ya();return(p||p===0)&&p!==i&&d(p),a===o||f-o>c?0:(i+(n?v:-v))/((n?f:a)-_)*1e3};return{update:d,reset:m,getVelocity:h}},ia=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},Hf=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},Gp=function(){Cs=Qe.core.globals().ScrollTrigger,Cs&&Cs.core&&oM()},Wp=function(t){return Qe=t||Hp(),!Vo&&Qe&&typeof document<"u"&&document.body&&(Hn=window,nr=document,ir=nr.documentElement,As=nr.body,Bp=[Hn,nr,ir,As],Qe.utils.clamp,zp=Qe.core.context||function(){},Cr="onpointerenter"in As?"pointer":"mouse",kp=Ne.isTouch=Hn.matchMedia&&Hn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Hn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,hi=Ne.eventTypes=("ontouchstart"in ir?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in ir?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Vp=0},500),Vo=1),Cs||Gp(),Vo};gn.op=Xe;re.cache=0;var Ne=(function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){Vo||Wp(Qe)||console.warn("Please gsap.registerPlugin(Observer)"),Cs||Gp();var i=n.tolerance,s=n.dragMinimum,a=n.type,o=n.target,l=n.lineHeight,c=n.debounce,d=n.preventDefault,m=n.onStop,h=n.onStopDelay,u=n.ignore,p=n.wheelSpeed,_=n.event,v=n.onDragStart,f=n.onDragEnd,x=n.onDrag,S=n.onPress,g=n.onRelease,E=n.onRight,A=n.onLeft,b=n.onUp,w=n.onDown,y=n.onChangeX,M=n.onChangeY,P=n.onChange,N=n.onToggleX,B=n.onToggleY,Y=n.onHover,j=n.onHoverEnd,K=n.onMove,$=n.ignoreCheck,G=n.isNormalizer,Q=n.onGestureStart,k=n.onGestureEnd,ht=n.onWheel,Et=n.onEnable,Vt=n.onDisable,nt=n.onClick,ut=n.scrollSpeed,vt=n.capture,ft=n.allowClicks,Ct=n.lockAxis,Dt=n.onLockAxis;this.target=o=Mn(o)||ir,this.vars=n,u&&(u=Qe.utils.toArray(u)),i=i||1e-9,s=s||0,p=p||1,ut=ut||1,a=a||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Hn.getComputedStyle(As).lineHeight)||22);var Gt,qt,kt,Lt,z,fe,Ht,q=this,bt=0,te=0,wt=n.passive||!d&&n.passive!==!1,O=pr(o,gn),D=pr(o,Xe),tt=O(),ot=D(),at=~a.indexOf("touch")&&!~a.indexOf("pointer")&&hi[0]==="pointerdown",st=xa(o),yt=o.ownerDocument||nr,_t=[0,0,0],xt=[0,0,0],Zt=0,dt=function(){return Zt=ya()},mt=function(It,$t){return(q.event=It)&&u&&lM(It.target,u)||$t&&at&&It.pointerType!=="touch"||$&&$(It,$t)},rt=function(){q._vx.reset(),q._vy.reset(),qt.pause(),m&&m(q)},F=function(){var It=q.deltaX=Hf(_t),$t=q.deltaY=Hf(xt),St=Math.abs(It)>=i,Yt=Math.abs($t)>=i;P&&(St||Yt)&&P(q,It,$t,_t,xt),St&&(E&&q.deltaX>0&&E(q),A&&q.deltaX<0&&A(q),y&&y(q),N&&q.deltaX<0!=bt<0&&N(q),bt=q.deltaX,_t[0]=_t[1]=_t[2]=0),Yt&&(w&&q.deltaY>0&&w(q),b&&q.deltaY<0&&b(q),M&&M(q),B&&q.deltaY<0!=te<0&&B(q),te=q.deltaY,xt[0]=xt[1]=xt[2]=0),(Lt||kt)&&(K&&K(q),kt&&(v&&kt===1&&v(q),x&&x(q),kt=0),Lt=!1),fe&&!(fe=!1)&&Dt&&Dt(q),z&&(ht(q),z=!1),Gt=0},I=function(It,$t,St){_t[St]+=It,xt[St]+=$t,q._vx.update(It),q._vy.update($t),c?Gt||(Gt=requestAnimationFrame(F)):F()},T=function(It,$t){Ct&&!Ht&&(q.axis=Ht=Math.abs(It)>Math.abs($t)?"x":"y",fe=!0),Ht!=="y"&&(_t[2]+=It,q._vx.update(It,!0)),Ht!=="x"&&(xt[2]+=$t,q._vy.update($t,!0)),c?Gt||(Gt=requestAnimationFrame(F)):F()},C=function(It){if(!mt(It,1)){It=ia(It,d);var $t=It.clientX,St=It.clientY,Yt=$t-q.x,Ut=St-q.y,Xt=q.isDragging;q.x=$t,q.y=St,(Xt||(Yt||Ut)&&(Math.abs(q.startX-$t)>=s||Math.abs(q.startY-St)>=s))&&(kt||(kt=Xt?2:1),Xt||(q.isDragging=!0),T(Yt,Ut))}},U=q.onPress=function(Tt){mt(Tt,1)||Tt&&Tt.button||(q.axis=Ht=null,qt.pause(),q.isPressed=!0,Tt=ia(Tt),bt=te=0,q.startX=q.x=Tt.clientX,q.startY=q.y=Tt.clientY,q._vx.reset(),q._vy.reset(),fn(G?o:yt,hi[1],C,wt,!0),q.deltaX=q.deltaY=0,S&&S(q))},R=q.onRelease=function(Tt){if(!mt(Tt,1)){hn(G?o:yt,hi[1],C,!0);var It=!isNaN(q.y-q.startY),$t=q.isDragging,St=$t&&(Math.abs(q.x-q.startX)>3||Math.abs(q.y-q.startY)>3),Yt=ia(Tt);!St&&It&&(q._vx.reset(),q._vy.reset(),d&&ft&&Qe.delayedCall(.08,function(){if(ya()-Zt>300&&!Tt.defaultPrevented){if(Tt.target.click)Tt.target.click();else if(yt.createEvent){var Ut=yt.createEvent("MouseEvents");Ut.initMouseEvent("click",!0,!0,Hn,1,Yt.screenX,Yt.screenY,Yt.clientX,Yt.clientY,!1,!1,!1,!1,0,null),Tt.target.dispatchEvent(Ut)}}})),q.isDragging=q.isGesturing=q.isPressed=!1,m&&$t&&!G&&qt.restart(!0),kt&&F(),f&&$t&&f(q),g&&g(q,St)}},Z=function(It){return It.touches&&It.touches.length>1&&(q.isGesturing=!0)&&Q(It,q.isDragging)},H=function(){return(q.isGesturing=!1)||k(q)},J=function(It){if(!mt(It)){var $t=O(),St=D();I(($t-tt)*ut,(St-ot)*ut,1),tt=$t,ot=St,m&&qt.restart(!0)}},lt=function(It){if(!mt(It)){It=ia(It,d),ht&&(z=!0);var $t=(It.deltaMode===1?l:It.deltaMode===2?Hn.innerHeight:1)*p;I(It.deltaX*$t,It.deltaY*$t,0),m&&!G&&qt.restart(!0)}},pt=function(It){if(!mt(It)){var $t=It.clientX,St=It.clientY,Yt=$t-q.x,Ut=St-q.y;q.x=$t,q.y=St,Lt=!0,m&&qt.restart(!0),(Yt||Ut)&&T(Yt,Ut)}},Ft=function(It){q.event=It,Y(q)},oe=function(It){q.event=It,j(q)},Pe=function(It){return mt(It)||ia(It,d)&&nt(q)};qt=q._dc=Qe.delayedCall(h||.25,rt).pause(),q.deltaX=q.deltaY=0,q._vx=Tu(0,50,!0),q._vy=Tu(0,50,!0),q.scrollX=O,q.scrollY=D,q.isDragging=q.isGesturing=q.isPressed=!1,zp(this),q.enable=function(Tt){return q.isEnabled||(fn(st?yt:o,"scroll",Mu),a.indexOf("scroll")>=0&&fn(st?yt:o,"scroll",J,wt,vt),a.indexOf("wheel")>=0&&fn(o,"wheel",lt,wt,vt),(a.indexOf("touch")>=0&&kp||a.indexOf("pointer")>=0)&&(fn(o,hi[0],U,wt,vt),fn(yt,hi[2],R),fn(yt,hi[3],R),ft&&fn(o,"click",dt,!0,!0),nt&&fn(o,"click",Pe),Q&&fn(yt,"gesturestart",Z),k&&fn(yt,"gestureend",H),Y&&fn(o,Cr+"enter",Ft),j&&fn(o,Cr+"leave",oe),K&&fn(o,Cr+"move",pt)),q.isEnabled=!0,q.isDragging=q.isGesturing=q.isPressed=Lt=kt=!1,q._vx.reset(),q._vy.reset(),tt=O(),ot=D(),Tt&&Tt.type&&U(Tt),Et&&Et(q)),q},q.disable=function(){q.isEnabled&&(xs.filter(function(Tt){return Tt!==q&&xa(Tt.target)}).length||hn(st?yt:o,"scroll",Mu),q.isPressed&&(q._vx.reset(),q._vy.reset(),hn(G?o:yt,hi[1],C,!0)),hn(st?yt:o,"scroll",J,vt),hn(o,"wheel",lt,vt),hn(o,hi[0],U,vt),hn(yt,hi[2],R),hn(yt,hi[3],R),hn(o,"click",dt,!0),hn(o,"click",Pe),hn(yt,"gesturestart",Z),hn(yt,"gestureend",H),hn(o,Cr+"enter",Ft),hn(o,Cr+"leave",oe),hn(o,Cr+"move",pt),q.isEnabled=q.isPressed=q.isDragging=!1,Vt&&Vt(q))},q.kill=q.revert=function(){q.disable();var Tt=xs.indexOf(q);Tt>=0&&xs.splice(Tt,1),Fi===q&&(Fi=0)},xs.push(q),G&&xa(o)&&(Fi=q),q.enable(_)},aM(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();Ne.version="3.15.0";Ne.create=function(r){return new Ne(r)};Ne.register=Wp;Ne.getAll=function(){return xs.slice()};Ne.getById=function(r){return xs.filter(function(t){return t.vars.id===r})[0]};Hp()&&Qe.registerPlugin(Ne);/*!
 * ScrollTrigger 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Rt,ms,ie,_e,Bn,me,ch,ll,Fa,Sa,ca,To,rn,xl,Eu,mn,Vf,Gf,_s,Xp,fc,Yp,pn,bu,Zp,qp,Ki,wu,uh,Rs,hh,Ma,Au,dc,Eo=1,sn=Date.now,pc=sn(),ai=0,ua=0,Wf=function(t,e,n){var i=Fn(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},Xf=function(t,e){return e&&(!Fn(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},cM=function r(){return ua&&requestAnimationFrame(r)},Yf=function(){return xl=1},Zf=function(){return xl=0},gi=function(t){return t},ha=function(t){return Math.round(t*1e5)/1e5||0},$p=function(){return typeof window<"u"},jp=function(){return Rt||$p()&&(Rt=window.gsap)&&Rt.registerPlugin&&Rt},Xr=function(t){return!!~ch.indexOf(t)},Kp=function(t){return(t==="Height"?hh:ie["inner"+t])||Bn["client"+t]||me["client"+t]},Jp=function(t){return lr(t,"getBoundingClientRect")||(Xr(t)?function(){return Zo.width=ie.innerWidth,Zo.height=hh,Zo}:function(){return Ui(t)})},uM=function(t,e,n){var i=n.d,s=n.d2,a=n.a;return(a=lr(t,"getBoundingClientRect"))?function(){return a()[i]}:function(){return(e?Kp(s):t["client"+s])||0}},hM=function(t,e){return!e||~Ti.indexOf(t)?Jp(t):function(){return Zo}},Mi=function(t,e){var n=e.s,i=e.d2,s=e.d,a=e.a;return Math.max(0,(n="scroll"+i)&&(a=lr(t,n))?a()-Jp(t)()[s]:Xr(t)?(Bn[n]||me[n])-Kp(i):t[n]-t["offset"+i])},bo=function(t,e){for(var n=0;n<_s.length;n+=3)(!e||~e.indexOf(_s[n+1]))&&t(_s[n],_s[n+1],_s[n+2])},Fn=function(t){return typeof t=="string"},on=function(t){return typeof t=="function"},fa=function(t){return typeof t=="number"},Rr=function(t){return typeof t=="object"},ra=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},hs=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},fs=Math.abs,Qp="left",tm="top",fh="right",dh="bottom",zr="width",Hr="height",Ta="Right",Ea="Left",ba="Top",wa="Bottom",Be="padding",ei="margin",Gs="Width",ph="Height",We="px",ni=function(t){return ie.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},fM=function(t){var e=ni(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},qf=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Ui=function(t,e){var n=e&&ni(t)[Eu]!=="matrix(1, 0, 0, 1, 0, 0)"&&Rt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},cl=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},em=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},dM=function(t){return function(e){return Rt.utils.snap(em(t),e)}},mh=function(t){var e=Rt.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,a){a===void 0&&(a=.001);var o;if(!s)return e(i);if(s>0){for(i-=a,o=0;o<n.length;o++)if(n[o]>=i)return n[o];return n[o-1]}else for(o=n.length,i+=a;o--;)if(n[o]<=i)return n[o];return n[0]}:function(i,s,a){a===void 0&&(a=.001);var o=e(i);return!s||Math.abs(o-i)<a||o-i<0==s<0?o:e(s<0?i-t:i+t)}},pM=function(t){return function(e,n){return mh(em(t))(e,n.direction)}},wo=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},je=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},$e=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Ao=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},$f={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Co={toggleActions:"play",anticipatePin:0},ul={top:0,left:0,center:.5,bottom:1,right:1},Go=function(t,e){if(Fn(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in ul?ul[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Ro=function(t,e,n,i,s,a,o,l){var c=s.startColor,d=s.endColor,m=s.fontSize,h=s.indent,u=s.fontWeight,p=_e.createElement("div"),_=Xr(n)||lr(n,"pinType")==="fixed",v=t.indexOf("scroller")!==-1,f=_?me:n.tagName==="IFRAME"?n.contentDocument.body:n,x=t.indexOf("start")!==-1,S=x?c:d,g="border-color:"+S+";font-size:"+m+";color:"+S+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return g+="position:"+((v||l)&&_?"fixed;":"absolute;"),(v||l||!_)&&(g+=(i===Xe?fh:dh)+":"+(a+parseFloat(h))+"px;"),o&&(g+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),p._isStart=x,p.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),p.style.cssText=g,p.innerText=e||e===0?t+"-"+e:t,f.children[0]?f.insertBefore(p,f.children[0]):f.appendChild(p),p._offset=p["offset"+i.op.d2],Wo(p,0,i,x),p},Wo=function(t,e,n,i){var s={display:"block"},a=n[i?"os2":"p2"],o=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+a+Gs]=1,s["border"+o+Gs]=0,s[n.p]=e+"px",Rt.set(t,s)},Qt=[],Cu={},ka,jf=function(){return sn()-ai>34&&(ka||(ka=requestAnimationFrame(Bi)))},ds=function(){(!pn||!pn.isPressed||pn.startX>me.clientWidth)&&(re.cache++,pn?ka||(ka=requestAnimationFrame(Bi)):Bi(),ai||Zr("scrollStart"),ai=sn())},mc=function(){qp=ie.innerWidth,Zp=ie.innerHeight},da=function(t){re.cache++,(t===!0||!rn&&!Yp&&!_e.fullscreenElement&&!_e.webkitFullscreenElement&&(!bu||qp!==ie.innerWidth||Math.abs(ie.innerHeight-Zp)>ie.innerHeight*.25))&&ll.restart(!0)},Yr={},mM=[],nm=function r(){return $e(ae,"scrollEnd",r)||Or(!0)},Zr=function(t){return Yr[t]&&Yr[t].map(function(e){return e()})||mM},Nn=[],im=function(t){for(var e=0;e<Nn.length;e+=5)(!t||Nn[e+4]&&Nn[e+4].query===t)&&(Nn[e].style.cssText=Nn[e+1],Nn[e].getBBox&&Nn[e].setAttribute("transform",Nn[e+2]||""),Nn[e+3].uncache=1)},rm=function(){return re.forEach(function(t){return on(t)&&++t.cacheID&&(t.rec=t())})},_h=function(t,e){var n;for(mn=0;mn<Qt.length;mn++)n=Qt[mn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));Ma=!0,e&&im(e),e||Zr("revert")},sm=function(t,e){re.cache++,(e||!_n)&&re.forEach(function(n){return on(n)&&n.cacheID++&&(n.rec=0)}),Fn(t)&&(ie.history.scrollRestoration=uh=t)},_n,Vr=0,Kf,_M=function(){if(Kf!==Vr){var t=Kf=Vr;requestAnimationFrame(function(){return t===Vr&&Or(!0)})}},am=function(){me.appendChild(Rs),hh=!pn&&Rs.offsetHeight||ie.innerHeight,me.removeChild(Rs)},Jf=function(t){return Fa(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Or=function(t,e){if(Bn=_e.documentElement,me=_e.body,ch=[ie,_e,Bn,me],ai&&!t&&!Ma){je(ae,"scrollEnd",nm);return}am(),_n=ae.isRefreshing=!0,Ma||rm();var n=Zr("refreshInit");Xp&&ae.sort(),e||_h(),re.forEach(function(i){on(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),Qt.slice(0).forEach(function(i){return i.refresh()}),Ma=!1,Qt.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",a=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-a),i.refresh()}}),Au=1,Jf(!0),Qt.forEach(function(i){var s=Mi(i.scroller,i._dir),a=i.vars.end==="max"||i._endClamp&&i.end>s,o=i._startClamp&&i.start>=s;(a||o)&&i.setPositions(o?s-1:i.start,a?Math.max(o?s:i.start+1,s):i.end,!0)}),Jf(!1),Au=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),re.forEach(function(i){on(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),sm(uh,1),ll.pause(),Vr++,_n=2,Bi(2),Qt.forEach(function(i){return on(i.vars.onRefresh)&&i.vars.onRefresh(i)}),_n=ae.isRefreshing=!1,Zr("refresh")},Ru=0,Xo=1,Aa,Bi=function(t){if(t===2||!_n&&!Ma){ae.isUpdating=!0,Aa&&Aa.update(0);var e=Qt.length,n=sn(),i=n-pc>=50,s=e&&Qt[0].scroll();if(Xo=Ru>s?-1:1,_n||(Ru=s),i&&(ai&&!xl&&n-ai>200&&(ai=0,Zr("scrollEnd")),ca=pc,pc=n),Xo<0){for(mn=e;mn-- >0;)Qt[mn]&&Qt[mn].update(0,i);Xo=1}else for(mn=0;mn<e;mn++)Qt[mn]&&Qt[mn].update(0,i);ae.isUpdating=!1}ka=0},Pu=[Qp,tm,dh,fh,ei+wa,ei+Ta,ei+ba,ei+Ea,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Yo=Pu.concat([zr,Hr,"boxSizing","max"+Gs,"max"+ph,"position",ei,Be,Be+ba,Be+Ta,Be+wa,Be+Ea]),gM=function(t,e,n){Ps(n);var i=t._gsap;if(i.spacerIsNative)Ps(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},_c=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=Pu.length,a=e.style,o=t.style,l;s--;)l=Pu[s],a[l]=n[l];a.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(a.display="inline-block"),o[dh]=o[fh]="auto",a.flexBasis=n.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[zr]=cl(t,gn)+We,a[Hr]=cl(t,Xe)+We,a[Be]=o[ei]=o[tm]=o[Qp]="0",Ps(i),o[zr]=o["max"+Gs]=n[zr],o[Hr]=o["max"+ph]=n[Hr],o[Be]=n[Be],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},vM=/([A-Z])/g,Ps=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,a;for((t.t._gsap||Rt.core.getCache(t.t)).uncache=1;i<n;i+=2)a=t[i+1],s=t[i],a?e[s]=a:e[s]&&e.removeProperty(s.replace(vM,"-$1").toLowerCase())}},Po=function(t){for(var e=Yo.length,n=t.style,i=[],s=0;s<e;s++)i.push(Yo[s],n[Yo[s]]);return i.t=t,i},yM=function(t,e,n){for(var i=[],s=t.length,a=n?8:0,o;a<s;a+=2)o=t[a],i.push(o,o in e?e[o]:t[a+1]);return i.t=t.t,i},Zo={left:0,top:0},Qf=function(t,e,n,i,s,a,o,l,c,d,m,h,u,p){on(t)&&(t=t(l)),Fn(t)&&t.substr(0,3)==="max"&&(t=h+(t.charAt(4)==="="?Go("0"+t.substr(3),n):0));var _=u?u.time():0,v,f,x;if(u&&u.seek(0),isNaN(t)||(t=+t),fa(t))u&&(t=Rt.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,h,t)),o&&Wo(o,n,i,!0);else{on(e)&&(e=e(l));var S=(t||"0").split(" "),g,E,A,b;x=Mn(e,l)||me,g=Ui(x)||{},(!g||!g.left&&!g.top)&&ni(x).display==="none"&&(b=x.style.display,x.style.display="block",g=Ui(x),b?x.style.display=b:x.style.removeProperty("display")),E=Go(S[0],g[i.d]),A=Go(S[1]||"0",n),t=g[i.p]-c[i.p]-d+E+s-A,o&&Wo(o,A,i,n-A<20||o._isStart&&A>20),n-=n-A}if(p&&(l[p]=t||-.001,t<0&&(t=0)),a){var w=t+n,y=a._isStart;v="scroll"+i.d2,Wo(a,w,i,y&&w>20||!y&&(m?Math.max(me[v],Bn[v]):a.parentNode[v])<=w+1),m&&(c=Ui(o),m&&(a.style[i.op.p]=c[i.op.p]-i.op.m-a._offset+We))}return u&&x&&(v=Ui(x),u.seek(h),f=Ui(x),u._caScrollDist=v[i.p]-f[i.p],t=t/u._caScrollDist*h),u&&u.seek(_),u?t:Math.round(t)},xM=/(webkit|moz|length|cssText|inset)/i,td=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,a,o;if(e===me){t._stOrig=s.cssText,o=ni(t);for(a in o)!+a&&!xM.test(a)&&o[a]&&typeof s[a]=="string"&&a!=="0"&&(s[a]=o[a]);s.top=n,s.left=i}else s.cssText=t._stOrig;Rt.core.getCache(t).uncache=1,e.appendChild(t)}},om=function(t,e,n){var i=e,s=i;return function(a){var o=Math.round(t());return o!==i&&o!==s&&Math.abs(o-i)>3&&Math.abs(o-s)>3&&(a=o,n&&n()),s=i,i=Math.round(a),i}},Do=function(t,e,n){var i={};i[e.p]="+="+n,Rt.set(t,i)},ed=function(t,e){var n=pr(t,e),i="_scroll"+e.p2,s=function a(o,l,c,d,m){var h=a.tween,u=l.onComplete,p={};c=c||n();var _=om(n,c,function(){h.kill(),a.tween=0});return m=d&&m||0,d=d||o-c,h&&h.kill(),l[i]=o,l.inherit=!1,l.modifiers=p,p[i]=function(){return _(c+d*h.ratio+m*h.ratio*h.ratio)},l.onUpdate=function(){re.cache++,a.tween&&Bi()},l.onComplete=function(){a.tween=0,u&&u.call(h)},h=a.tween=Rt.to(t,l),h};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},je(t,"wheel",n.wheelHandler),ae.isTouch&&je(t,"touchmove",n.wheelHandler),s},ae=(function(){function r(e,n){ms||r.register(Rt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),wu(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!ua){this.update=this.refresh=this.kill=gi;return}n=qf(Fn(n)||fa(n)||n.nodeType?{trigger:n}:n,Co);var s=n,a=s.onUpdate,o=s.toggleClass,l=s.id,c=s.onToggle,d=s.onRefresh,m=s.scrub,h=s.trigger,u=s.pin,p=s.pinSpacing,_=s.invalidateOnRefresh,v=s.anticipatePin,f=s.onScrubComplete,x=s.onSnapComplete,S=s.once,g=s.snap,E=s.pinReparent,A=s.pinSpacer,b=s.containerAnimation,w=s.fastScrollEnd,y=s.preventOverlaps,M=n.horizontal||n.containerAnimation&&n.horizontal!==!1?gn:Xe,P=!m&&m!==0,N=Mn(n.scroller||ie),B=Rt.core.getCache(N),Y=Xr(N),j=("pinType"in n?n.pinType:lr(N,"pinType")||Y&&"fixed")==="fixed",K=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],$=P&&n.toggleActions.split(" "),G="markers"in n?n.markers:Co.markers,Q=Y?0:parseFloat(ni(N)["border"+M.p2+Gs])||0,k=this,ht=n.onRefreshInit&&function(){return n.onRefreshInit(k)},Et=uM(N,Y,M),Vt=hM(N,Y),nt=0,ut=0,vt=0,ft=pr(N,M),Ct,Dt,Gt,qt,kt,Lt,z,fe,Ht,q,bt,te,wt,O,D,tt,ot,at,st,yt,_t,xt,Zt,dt,mt,rt,F,I,T,C,U,R,Z,H,J,lt,pt,Ft,oe;if(k._startClamp=k._endClamp=!1,k._dir=M,v*=45,k.scroller=N,k.scroll=b?b.time.bind(b):ft,qt=ft(),k.vars=n,i=i||n.animation,"refreshPriority"in n&&(Xp=1,n.refreshPriority===-9999&&(Aa=k)),B.tweenScroll=B.tweenScroll||{top:ed(N,Xe),left:ed(N,gn)},k.tweenTo=Ct=B.tweenScroll[M.p],k.scrubDuration=function(St){Z=fa(St)&&St,Z?R?R.duration(St):R=Rt.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Z,paused:!0,onComplete:function(){return f&&f(k)}}):(R&&R.progress(1).kill(),R=0)},i&&(i.vars.lazy=!1,i._initted&&!k.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),k.animation=i.pause(),i.scrollTrigger=k,k.scrubDuration(m),C=0,l||(l=i.vars.id)),g&&((!Rr(g)||g.push)&&(g={snapTo:g}),"scrollBehavior"in me.style&&Rt.set(Y?[me,Bn]:N,{scrollBehavior:"auto"}),re.forEach(function(St){return on(St)&&St.target===(Y?_e.scrollingElement||Bn:N)&&(St.smooth=!1)}),Gt=on(g.snapTo)?g.snapTo:g.snapTo==="labels"?dM(i):g.snapTo==="labelsDirectional"?pM(i):g.directional!==!1?function(St,Yt){return mh(g.snapTo)(St,sn()-ut<500?0:Yt.direction)}:Rt.utils.snap(g.snapTo),H=g.duration||{min:.1,max:2},H=Rr(H)?Sa(H.min,H.max):Sa(H,H),J=Rt.delayedCall(g.delay||Z/2||.1,function(){var St=ft(),Yt=sn()-ut<500,Ut=Ct.tween;if((Yt||Math.abs(k.getVelocity())<10)&&!Ut&&!xl&&nt!==St){var Xt=(St-Lt)/O,Ie=i&&!P?i.totalProgress():Xt,ee=Yt?0:(Ie-U)/(sn()-ca)*1e3||0,Me=Rt.utils.clamp(-Xt,1-Xt,fs(ee/2)*ee/.185),Ve=Xt+(g.inertia===!1?0:Me),ve,ye,de=g,Ln=de.onStart,Te=de.onInterrupt,cn=de.onComplete;if(ve=Gt(Ve,k),fa(ve)||(ve=Ve),ye=Math.max(0,Math.round(Lt+ve*O)),St<=z&&St>=Lt&&ye!==St){if(Ut&&!Ut._initted&&Ut.data<=fs(ye-St))return;g.inertia===!1&&(Me=ve-Xt),Ct(ye,{duration:H(fs(Math.max(fs(Ve-Ie),fs(ve-Ie))*.185/ee/.05||0)),ease:g.ease||"power3",data:fs(ye-St),onInterrupt:function(){return J.restart(!0)&&Te&&hs(k,Te)},onComplete:function(){k.update(),nt=ft(),i&&!P&&(R?R.resetTo("totalProgress",ve,i._tTime/i._tDur):i.progress(ve)),C=U=i&&!P?i.totalProgress():k.progress,x&&x(k),cn&&hs(k,cn)}},St,Me*O,ye-St-Me*O),Ln&&hs(k,Ln,Ct.tween)}}else k.isActive&&nt!==St&&J.restart(!0)}).pause()),l&&(Cu[l]=k),h=k.trigger=Mn(h||u!==!0&&u),oe=h&&h._gsap&&h._gsap.stRevert,oe&&(oe=oe(k)),u=u===!0?h:Mn(u),Fn(o)&&(o={targets:h,className:o}),u&&(p===!1||p===ei||(p=!p&&u.parentNode&&u.parentNode.style&&ni(u.parentNode).display==="flex"?!1:Be),k.pin=u,Dt=Rt.core.getCache(u),Dt.spacer?D=Dt.pinState:(A&&(A=Mn(A),A&&!A.nodeType&&(A=A.current||A.nativeElement),Dt.spacerIsNative=!!A,A&&(Dt.spacerState=Po(A))),Dt.spacer=at=A||_e.createElement("div"),at.classList.add("pin-spacer"),l&&at.classList.add("pin-spacer-"+l),Dt.pinState=D=Po(u)),n.force3D!==!1&&Rt.set(u,{force3D:!0}),k.spacer=at=Dt.spacer,T=ni(u),dt=T[p+M.os2],yt=Rt.getProperty(u),_t=Rt.quickSetter(u,M.a,We),_c(u,at,T),ot=Po(u)),G){te=Rr(G)?qf(G,$f):$f,q=Ro("scroller-start",l,N,M,te,0),bt=Ro("scroller-end",l,N,M,te,0,q),st=q["offset"+M.op.d2];var Pe=Mn(lr(N,"content")||N);fe=this.markerStart=Ro("start",l,Pe,M,te,st,0,b),Ht=this.markerEnd=Ro("end",l,Pe,M,te,st,0,b),b&&(Ft=Rt.quickSetter([fe,Ht],M.a,We)),!j&&!(Ti.length&&lr(N,"fixedMarkers")===!0)&&(fM(Y?me:N),Rt.set([q,bt],{force3D:!0}),rt=Rt.quickSetter(q,M.a,We),I=Rt.quickSetter(bt,M.a,We))}if(b){var Tt=b.vars.onUpdate,It=b.vars.onUpdateParams;b.eventCallback("onUpdate",function(){k.update(0,0,1),Tt&&Tt.apply(b,It||[])})}if(k.previous=function(){return Qt[Qt.indexOf(k)-1]},k.next=function(){return Qt[Qt.indexOf(k)+1]},k.revert=function(St,Yt){if(!Yt)return k.kill(!0);var Ut=St!==!1||!k.enabled,Xt=rn;Ut!==k.isReverted&&(Ut&&(lt=Math.max(ft(),k.scroll.rec||0),vt=k.progress,pt=i&&i.progress()),fe&&[fe,Ht,q,bt].forEach(function(Ie){return Ie.style.display=Ut?"none":"block"}),Ut&&(rn=k,k.update(Ut)),u&&(!E||!k.isActive)&&(Ut?gM(u,at,D):_c(u,at,ni(u),mt)),Ut||k.update(Ut),rn=Xt,k.isReverted=Ut)},k.refresh=function(St,Yt,Ut,Xt){if(!((rn||!k.enabled)&&!Yt)){if(u&&St&&ai){je(r,"scrollEnd",nm);return}!_n&&ht&&ht(k),rn=k,Ct.tween&&!Ut&&(Ct.tween.kill(),Ct.tween=0),R&&R.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(Jt){return Jt.vars.immediateRender&&Jt.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),k.isReverted||k.revert(!0,!0),k._subPinOffset=!1;var Ie=Et(),ee=Vt(),Me=b?b.duration():Mi(N,M),Ve=O<=.01||!O,ve=0,ye=Xt||0,de=Rr(Ut)?Ut.end:n.end,Ln=n.endTrigger||h,Te=Rr(Ut)?Ut.start:n.start||(n.start===0||!h?0:u?"0 0":"0 100%"),cn=k.pinnedContainer=n.pinnedContainer&&Mn(n.pinnedContainer,k),qn=h&&Math.max(0,Qt.indexOf(k))||0,Ge=qn,L,V,et,it,X,ct,gt,At,Pt,Bt,Nt,Ot,ne;for(G&&Rr(Ut)&&(Ot=Rt.getProperty(q,M.p),ne=Rt.getProperty(bt,M.p));Ge-- >0;)ct=Qt[Ge],ct.end||ct.refresh(0,1)||(rn=k),gt=ct.pin,gt&&(gt===h||gt===u||gt===cn)&&!ct.isReverted&&(Bt||(Bt=[]),Bt.unshift(ct),ct.revert(!0,!0)),ct!==Qt[Ge]&&(qn--,Ge--);for(on(Te)&&(Te=Te(k)),Te=Wf(Te,"start",k),Lt=Qf(Te,h,Ie,M,ft(),fe,q,k,ee,Q,j,Me,b,k._startClamp&&"_startClamp")||(u?-.001:0),on(de)&&(de=de(k)),Fn(de)&&!de.indexOf("+=")&&(~de.indexOf(" ")?de=(Fn(Te)?Te.split(" ")[0]:"")+de:(ve=Go(de.substr(2),Ie),de=Fn(Te)?Te:(b?Rt.utils.mapRange(0,b.duration(),b.scrollTrigger.start,b.scrollTrigger.end,Lt):Lt)+ve,Ln=h)),de=Wf(de,"end",k),z=Math.max(Lt,Qf(de||(Ln?"100% 0":Me),Ln,Ie,M,ft()+ve,Ht,bt,k,ee,Q,j,Me,b,k._endClamp&&"_endClamp"))||-.001,ve=0,Ge=qn;Ge--;)ct=Qt[Ge]||{},gt=ct.pin,gt&&ct.start-ct._pinPush<=Lt&&!b&&ct.end>0&&(L=ct.end-(k._startClamp?Math.max(0,ct.start):ct.start),(gt===h&&ct.start-ct._pinPush<Lt||gt===cn)&&isNaN(Te)&&(ve+=L*(1-ct.progress)),gt===u&&(ye+=L));if(Lt+=ve,z+=ve,k._startClamp&&(k._startClamp+=ve),k._endClamp&&!_n&&(k._endClamp=z||-.001,z=Math.min(z,Mi(N,M))),O=z-Lt||(Lt-=.01)&&.001,Ve&&(vt=Rt.utils.clamp(0,1,Rt.utils.normalize(Lt,z,lt))),k._pinPush=ye,fe&&ve&&(L={},L[M.a]="+="+ve,cn&&(L[M.p]="-="+ft()),Rt.set([fe,Ht],L)),u&&!(Au&&k.end>=Mi(N,M)))L=ni(u),it=M===Xe,et=ft(),xt=parseFloat(yt(M.a))+ye,!Me&&z>1&&(Nt=(Y?_e.scrollingElement||Bn:N).style,Nt={style:Nt,value:Nt["overflow"+M.a.toUpperCase()]},Y&&ni(me)["overflow"+M.a.toUpperCase()]!=="scroll"&&(Nt.style["overflow"+M.a.toUpperCase()]="scroll")),_c(u,at,L),ot=Po(u),V=Ui(u,!0),At=j&&pr(N,it?gn:Xe)(),p?(mt=[p+M.os2,O+ye+We],mt.t=at,Ge=p===Be?cl(u,M)+O+ye:0,Ge&&(mt.push(M.d,Ge+We),at.style.flexBasis!=="auto"&&(at.style.flexBasis=Ge+We)),Ps(mt),cn&&Qt.forEach(function(Jt){Jt.pin===cn&&Jt.vars.pinSpacing!==!1&&(Jt._subPinOffset=!0)}),j&&ft(lt)):(Ge=cl(u,M),Ge&&at.style.flexBasis!=="auto"&&(at.style.flexBasis=Ge+We)),j&&(X={top:V.top+(it?et-Lt:At)+We,left:V.left+(it?At:et-Lt)+We,boxSizing:"border-box",position:"fixed"},X[zr]=X["max"+Gs]=Math.ceil(V.width)+We,X[Hr]=X["max"+ph]=Math.ceil(V.height)+We,X[ei]=X[ei+ba]=X[ei+Ta]=X[ei+wa]=X[ei+Ea]="0",X[Be]=L[Be],X[Be+ba]=L[Be+ba],X[Be+Ta]=L[Be+Ta],X[Be+wa]=L[Be+wa],X[Be+Ea]=L[Be+Ea],tt=yM(D,X,E),_n&&ft(0)),i?(Pt=i._initted,fc(1),i.render(i.duration(),!0,!0),Zt=yt(M.a)-xt+O+ye,F=Math.abs(O-Zt)>1,j&&F&&tt.splice(tt.length-2,2),i.render(0,!0,!0),Pt||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),fc(0)):Zt=O,Nt&&(Nt.value?Nt.style["overflow"+M.a.toUpperCase()]=Nt.value:Nt.style.removeProperty("overflow-"+M.a));else if(h&&ft()&&!b)for(V=h.parentNode;V&&V!==me;)V._pinOffset&&(Lt-=V._pinOffset,z-=V._pinOffset),V=V.parentNode;Bt&&Bt.forEach(function(Jt){return Jt.revert(!1,!0)}),k.start=Lt,k.end=z,qt=kt=_n?lt:ft(),!b&&!_n&&(qt<lt&&ft(lt),k.scroll.rec=0),k.revert(!1,!0),ut=sn(),J&&(nt=-1,J.restart(!0)),rn=0,i&&P&&(i._initted||pt)&&i.progress()!==pt&&i.progress(pt||0,!0).render(i.time(),!0,!0),(Ve||vt!==k.progress||b||_||i&&!i._initted)&&(i&&!P&&(i._initted||vt||i.vars.immediateRender!==!1)&&i.totalProgress(b&&Lt<-.001&&!vt?Rt.utils.normalize(Lt,z,0):vt,!0),k.progress=Ve||(qt-Lt)/O===vt?0:vt),u&&p&&(at._pinOffset=Math.round(k.progress*Zt)),R&&R.invalidate(),isNaN(Ot)||(Ot-=Rt.getProperty(q,M.p),ne-=Rt.getProperty(bt,M.p),Do(q,M,Ot),Do(fe,M,Ot-(Xt||0)),Do(bt,M,ne),Do(Ht,M,ne-(Xt||0))),Ve&&!_n&&k.update(),d&&!_n&&!wt&&(wt=!0,d(k),wt=!1)}},k.getVelocity=function(){return(ft()-kt)/(sn()-ca)*1e3||0},k.endAnimation=function(){ra(k.callbackAnimation),i&&(R?R.progress(1):i.paused()?P||ra(i,k.direction<0,1):ra(i,i.reversed()))},k.labelToScroll=function(St){return i&&i.labels&&(Lt||k.refresh()||Lt)+i.labels[St]/i.duration()*O||0},k.getTrailing=function(St){var Yt=Qt.indexOf(k),Ut=k.direction>0?Qt.slice(0,Yt).reverse():Qt.slice(Yt+1);return(Fn(St)?Ut.filter(function(Xt){return Xt.vars.preventOverlaps===St}):Ut).filter(function(Xt){return k.direction>0?Xt.end<=Lt:Xt.start>=z})},k.update=function(St,Yt,Ut){if(!(b&&!Ut&&!St)){var Xt=_n===!0?lt:k.scroll(),Ie=St?0:(Xt-Lt)/O,ee=Ie<0?0:Ie>1?1:Ie||0,Me=k.progress,Ve,ve,ye,de,Ln,Te,cn,qn;if(Yt&&(kt=qt,qt=b?ft():Xt,g&&(U=C,C=i&&!P?i.totalProgress():ee)),v&&u&&!rn&&!Eo&&ai&&(!ee&&Lt<Xt+(Xt-kt)/(sn()-ca)*v?ee=1e-4:ee===1&&z>Xt+(Xt-kt)/(sn()-ca)*v&&(ee=.9999)),ee!==Me&&k.enabled){if(Ve=k.isActive=!!ee&&ee<1,ve=!!Me&&Me<1,Te=Ve!==ve,Ln=Te||!!ee!=!!Me,k.direction=ee>Me?1:-1,k.progress=ee,Ln&&!rn&&(ye=ee&&!Me?0:ee===1?1:Me===1?2:3,P&&(de=!Te&&$[ye+1]!=="none"&&$[ye+1]||$[ye],qn=i&&(de==="complete"||de==="reset"||de in i))),y&&(Te||qn)&&(qn||m||!i)&&(on(y)?y(k):k.getTrailing(y).forEach(function(et){return et.endAnimation()})),P||(R&&!rn&&!Eo?(R._dp._time-R._start!==R._time&&R.render(R._dp._time-R._start),R.resetTo?R.resetTo("totalProgress",ee,i._tTime/i._tDur):(R.vars.totalProgress=ee,R.invalidate().restart())):i&&i.totalProgress(ee,!!(rn&&(ut||St)))),u){if(St&&p&&(at.style[p+M.os2]=dt),!j)_t(ha(xt+Zt*ee));else if(Ln){if(cn=!St&&ee>Me&&z+1>Xt&&Xt+1>=Mi(N,M),E)if(!St&&(Ve||cn)){var Ge=Ui(u,!0),L=Xt-Lt;td(u,me,Ge.top+(M===Xe?L:0)+We,Ge.left+(M===Xe?0:L)+We)}else td(u,at);Ps(Ve||cn?tt:ot),F&&ee<1&&Ve||_t(xt+(ee===1&&!cn?Zt:0))}}g&&!Ct.tween&&!rn&&!Eo&&J.restart(!0),o&&(Te||S&&ee&&(ee<1||!dc))&&Fa(o.targets).forEach(function(et){return et.classList[Ve||S?"add":"remove"](o.className)}),a&&!P&&!St&&a(k),Ln&&!rn?(P&&(qn&&(de==="complete"?i.pause().totalProgress(1):de==="reset"?i.restart(!0).pause():de==="restart"?i.restart(!0):i[de]()),a&&a(k)),(Te||!dc)&&(c&&Te&&hs(k,c),K[ye]&&hs(k,K[ye]),S&&(ee===1?k.kill(!1,1):K[ye]=0),Te||(ye=ee===1?1:3,K[ye]&&hs(k,K[ye]))),w&&!Ve&&Math.abs(k.getVelocity())>(fa(w)?w:2500)&&(ra(k.callbackAnimation),R?R.progress(1):ra(i,de==="reverse"?1:!ee,1))):P&&a&&!rn&&a(k)}if(I){var V=b?Xt/b.duration()*(b._caScrollDist||0):Xt;rt(V+(q._isFlipped?1:0)),I(V)}Ft&&Ft(-Xt/b.duration()*(b._caScrollDist||0))}},k.enable=function(St,Yt){k.enabled||(k.enabled=!0,je(N,"resize",da),Y||je(N,"scroll",ds),ht&&je(r,"refreshInit",ht),St!==!1&&(k.progress=vt=0,qt=kt=nt=ft()),Yt!==!1&&k.refresh())},k.getTween=function(St){return St&&Ct?Ct.tween:R},k.setPositions=function(St,Yt,Ut,Xt){if(b){var Ie=b.scrollTrigger,ee=b.duration(),Me=Ie.end-Ie.start;St=Ie.start+Me*St/ee,Yt=Ie.start+Me*Yt/ee}k.refresh(!1,!1,{start:Xf(St,Ut&&!!k._startClamp),end:Xf(Yt,Ut&&!!k._endClamp)},Xt),k.update()},k.adjustPinSpacing=function(St){if(mt&&St){var Yt=mt.indexOf(M.d)+1;mt[Yt]=parseFloat(mt[Yt])+St+We,mt[1]=parseFloat(mt[1])+St+We,Ps(mt)}},k.disable=function(St,Yt){if(St!==!1&&k.revert(!0,!0),k.enabled&&(k.enabled=k.isActive=!1,Yt||R&&R.pause(),lt=0,Dt&&(Dt.uncache=1),ht&&$e(r,"refreshInit",ht),J&&(J.pause(),Ct.tween&&Ct.tween.kill()&&(Ct.tween=0)),!Y)){for(var Ut=Qt.length;Ut--;)if(Qt[Ut].scroller===N&&Qt[Ut]!==k)return;$e(N,"resize",da),Y||$e(N,"scroll",ds)}},k.kill=function(St,Yt){k.disable(St,Yt),R&&!Yt&&R.kill(),l&&delete Cu[l];var Ut=Qt.indexOf(k);Ut>=0&&Qt.splice(Ut,1),Ut===mn&&Xo>0&&mn--,Ut=0,Qt.forEach(function(Xt){return Xt.scroller===k.scroller&&(Ut=1)}),Ut||_n||(k.scroll.rec=0),i&&(i.scrollTrigger=null,St&&i.revert({kill:!1}),Yt||i.kill()),fe&&[fe,Ht,q,bt].forEach(function(Xt){return Xt.parentNode&&Xt.parentNode.removeChild(Xt)}),Aa===k&&(Aa=0),u&&(Dt&&(Dt.uncache=1),Ut=0,Qt.forEach(function(Xt){return Xt.pin===u&&Ut++}),Ut||(Dt.spacer=0)),n.onKill&&n.onKill(k)},Qt.push(k),k.enable(!1,!1),oe&&oe(k),i&&i.add&&!O){var $t=k.update;k.update=function(){k.update=$t,re.cache++,Lt||z||k.refresh()},Rt.delayedCall(.01,k.update),O=.01,Lt=z=0}else k.refresh();u&&_M()},r.register=function(n){return ms||(Rt=n||jp(),$p()&&window.document&&r.enable(),ms=ua),ms},r.defaults=function(n){if(n)for(var i in n)Co[i]=n[i];return Co},r.disable=function(n,i){ua=0,Qt.forEach(function(a){return a[i?"kill":"disable"](n)}),$e(ie,"wheel",ds),$e(_e,"scroll",ds),clearInterval(To),$e(_e,"touchcancel",gi),$e(me,"touchstart",gi),wo($e,_e,"pointerdown,touchstart,mousedown",Yf),wo($e,_e,"pointerup,touchend,mouseup",Zf),ll.kill(),bo($e);for(var s=0;s<re.length;s+=3)Ao($e,re[s],re[s+1]),Ao($e,re[s],re[s+2])},r.enable=function(){if(ie=window,_e=document,Bn=_e.documentElement,me=_e.body,Rt){if(Fa=Rt.utils.toArray,Sa=Rt.utils.clamp,wu=Rt.core.context||gi,fc=Rt.core.suppressOverwrites||gi,uh=ie.history.scrollRestoration||"auto",Ru=ie.pageYOffset||0,Rt.core.globals("ScrollTrigger",r),me){ua=1,Rs=document.createElement("div"),Rs.style.height="100vh",Rs.style.position="absolute",am(),cM(),Ne.register(Rt),r.isTouch=Ne.isTouch,Ki=Ne.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),bu=Ne.isTouch===1,je(ie,"wheel",ds),ch=[ie,_e,Bn,me],Rt.matchMedia?(r.matchMedia=function(d){var m=Rt.matchMedia(),h;for(h in d)m.add(h,d[h]);return m},Rt.addEventListener("matchMediaInit",function(){rm(),_h()}),Rt.addEventListener("matchMediaRevert",function(){return im()}),Rt.addEventListener("matchMedia",function(){Or(0,1),Zr("matchMedia")}),Rt.matchMedia().add("(orientation: portrait)",function(){return mc(),mc})):console.warn("Requires GSAP 3.11.0 or later"),mc(),je(_e,"scroll",ds);var n=me.hasAttribute("style"),i=me.style,s=i.borderTopStyle,a=Rt.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",o=Ui(me),Xe.m=Math.round(o.top+Xe.sc())||0,gn.m=Math.round(o.left+gn.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(me.setAttribute("style",""),me.removeAttribute("style")),To=setInterval(jf,250),Rt.delayedCall(.5,function(){return Eo=0}),je(_e,"touchcancel",gi),je(me,"touchstart",gi),wo(je,_e,"pointerdown,touchstart,mousedown",Yf),wo(je,_e,"pointerup,touchend,mouseup",Zf),Eu=Rt.utils.checkPrefix("transform"),Yo.push(Eu),ms=sn(),ll=Rt.delayedCall(.2,Or).pause(),_s=[_e,"visibilitychange",function(){var d=ie.innerWidth,m=ie.innerHeight;_e.hidden?(Vf=d,Gf=m):(Vf!==d||Gf!==m)&&da()},_e,"DOMContentLoaded",Or,ie,"load",Or,ie,"resize",da],bo(je),Qt.forEach(function(d){return d.enable(0,1)}),l=0;l<re.length;l+=3)Ao($e,re[l],re[l+1]),Ao($e,re[l],re[l+2])}else if(_e){var c=function d(){r.enable(),_e.removeEventListener("DOMContentLoaded",d)};_e.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(dc=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(To)||(To=i)&&setInterval(jf,i),"ignoreMobileResize"in n&&(bu=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(bo($e)||bo(je,n.autoRefreshEvents||"none"),Yp=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Mn(n),a=re.indexOf(s),o=Xr(s);~a&&re.splice(a,o?6:2),i&&(o?Ti.unshift(ie,i,me,i,Bn,i):Ti.unshift(s,i))},r.clearMatchMedia=function(n){Qt.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var a=(Fn(n)?Mn(n):n).getBoundingClientRect(),o=a[s?zr:Hr]*i||0;return s?a.right-o>0&&a.left+o<ie.innerWidth:a.bottom-o>0&&a.top+o<ie.innerHeight},r.positionInViewport=function(n,i,s){Fn(n)&&(n=Mn(n));var a=n.getBoundingClientRect(),o=a[s?zr:Hr],l=i==null?o/2:i in ul?ul[i]*o:~i.indexOf("%")?parseFloat(i)*o/100:parseFloat(i)||0;return s?(a.left+l)/ie.innerWidth:(a.top+l)/ie.innerHeight},r.killAll=function(n){if(Qt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Yr.killAll||[];Yr={},i.forEach(function(s){return s()})}},r})();ae.version="3.15.0";ae.saveStyles=function(r){return r?Fa(r).forEach(function(t){if(t&&t.style){var e=Nn.indexOf(t);e>=0&&Nn.splice(e,5),Nn.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Rt.core.getCache(t),wu())}}):Nn};ae.revert=function(r,t){return _h(!r,t)};ae.create=function(r,t){return new ae(r,t)};ae.refresh=function(r){return r?da(!0):(ms||ae.register())&&Or(!0)};ae.update=function(r){return++re.cache&&Bi(r===!0?2:0)};ae.clearScrollMemory=sm;ae.maxScroll=function(r,t){return Mi(r,t?gn:Xe)};ae.getScrollFunc=function(r,t){return pr(Mn(r),t?gn:Xe)};ae.getById=function(r){return Cu[r]};ae.getAll=function(){return Qt.filter(function(r){return r.vars.id!=="ScrollSmoother"})};ae.isScrolling=function(){return!!ai};ae.snapDirectional=mh;ae.addEventListener=function(r,t){var e=Yr[r]||(Yr[r]=[]);~e.indexOf(t)||e.push(t)};ae.removeEventListener=function(r,t){var e=Yr[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};ae.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,a=function(c,d){var m=[],h=[],u=Rt.delayedCall(i,function(){d(m,h),m=[],h=[]}).pause();return function(p){m.length||u.restart(!0),m.push(p.trigger),h.push(p),s<=m.length&&u.progress(1)}},o;for(o in t)n[o]=o.substr(0,2)==="on"&&on(t[o])&&o!=="onRefreshInit"?a(o,t[o]):t[o];return on(s)&&(s=s(),je(ae,"refresh",function(){return s=t.batchMax()})),Fa(r).forEach(function(l){var c={};for(o in n)c[o]=n[o];c.trigger=l,e.push(ae.create(c))}),e};var nd=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},gc=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Ne.isTouch?" pinch-zoom":""):"none",t===Bn&&r(me,e)},Lo={auto:1,scroll:1},SM=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,a=s._gsap||Rt.core.getCache(s),o=sn(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;s&&s!==me&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Lo[(l=ni(s)).overflowY]||Lo[l.overflowX]));)s=s.parentNode;a._isScroll=s&&s!==n&&!Xr(s)&&(Lo[(l=ni(s)).overflowY]||Lo[l.overflowX]),a._isScrollT=o}(a._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},lm=function(t,e,n,i){return Ne.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&SM,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&je(_e,Ne.eventTypes[0],rd,!1,!0)},onDisable:function(){return $e(_e,Ne.eventTypes[0],rd,!0)}})},MM=/(input|label|select|textarea)/i,id,rd=function(t){var e=MM.test(t.target.tagName);(e||id)&&(t._gsapAllow=!0,id=e)},TM=function(t){Rr(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,a=e.onRelease,o,l,c=Mn(t.target)||Bn,d=Rt.core.globals().ScrollSmoother,m=d&&d.get(),h=Ki&&(t.content&&Mn(t.content)||m&&t.content!==!1&&!m.smooth()&&m.content()),u=pr(c,Xe),p=pr(c,gn),_=1,v=(Ne.isTouch&&ie.visualViewport?ie.visualViewport.scale*ie.visualViewport.width:ie.outerWidth)/ie.innerWidth,f=0,x=on(i)?function(){return i(o)}:function(){return i||2.8},S,g,E=lm(c,t.type,!0,s),A=function(){return g=!1},b=gi,w=gi,y=function(){l=Mi(c,Xe),w=Sa(Ki?1:0,l),n&&(b=Sa(0,Mi(c,gn))),S=Vr},M=function(){h._gsap.y=ha(parseFloat(h._gsap.y)+u.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},P=function(){if(g){requestAnimationFrame(A);var G=ha(o.deltaY/2),Q=w(u.v-G);if(h&&Q!==u.v+u.offset){u.offset=Q-u.v;var k=ha((parseFloat(h&&h._gsap.y)||0)-u.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+k+", 0, 1)",h._gsap.y=k+"px",u.cacheID=re.cache,Bi()}return!0}u.offset&&M(),g=!0},N,B,Y,j,K=function(){y(),N.isActive()&&N.vars.scrollY>l&&(u()>l?N.progress(1)&&u(l):N.resetTo("scrollY",l))};return h&&Rt.set(h,{y:"+=0"}),t.ignoreCheck=function($){return Ki&&$.type==="touchmove"&&P()||_>1.05&&$.type!=="touchstart"||o.isGesturing||$.touches&&$.touches.length>1},t.onPress=function(){g=!1;var $=_;_=ha((ie.visualViewport&&ie.visualViewport.scale||1)/v),N.pause(),$!==_&&gc(c,_>1.01?!0:n?!1:"x"),B=p(),Y=u(),y(),S=Vr},t.onRelease=t.onGestureStart=function($,G){if(u.offset&&M(),!G)j.restart(!0);else{re.cache++;var Q=x(),k,ht;n&&(k=p(),ht=k+Q*.05*-$.velocityX/.227,Q*=nd(p,k,ht,Mi(c,gn)),N.vars.scrollX=b(ht)),k=u(),ht=k+Q*.05*-$.velocityY/.227,Q*=nd(u,k,ht,Mi(c,Xe)),N.vars.scrollY=w(ht),N.invalidate().duration(Q).play(.01),(Ki&&N.vars.scrollY>=l||k>=l-1)&&Rt.to({},{onUpdate:K,duration:Q})}a&&a($)},t.onWheel=function(){N._ts&&N.pause(),sn()-f>1e3&&(S=0,f=sn())},t.onChange=function($,G,Q,k,ht){if(Vr!==S&&y(),G&&n&&p(b(k[2]===G?B+($.startX-$.x):p()+G-k[1])),Q){u.offset&&M();var Et=ht[2]===Q,Vt=Et?Y+$.startY-$.y:u()+Q-ht[1],nt=w(Vt);Et&&Vt!==nt&&(Y+=nt-Vt),u(nt)}(Q||G)&&Bi()},t.onEnable=function(){gc(c,n?!1:"x"),ae.addEventListener("refresh",K),je(ie,"resize",K),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=p.smooth=!1),E.enable()},t.onDisable=function(){gc(c,!0),$e(ie,"resize",K),ae.removeEventListener("refresh",K),E.kill()},t.lockAxis=t.lockAxis!==!1,o=new Ne(t),o.iOS=Ki,Ki&&!u()&&u(1),Ki&&Rt.ticker.add(gi),j=o._dc,N=Rt.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:om(u,u(),function(){return N.pause()})},onUpdate:Bi,onComplete:j.vars.onComplete}),o};ae.sort=function(r){if(on(r))return Qt.sort(r);var t=ie.pageYOffset||0;return ae.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+ie.innerHeight}),Qt.sort(r||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};ae.observe=function(r){return new Ne(r)};ae.normalizeScroll=function(r){if(typeof r>"u")return pn;if(r===!0&&pn)return pn.enable();if(r===!1){pn&&pn.kill(),pn=r;return}var t=r instanceof Ne?r:TM(r);return pn&&pn.target===t.target&&pn.kill(),Xr(t.target)&&(pn=t),t};ae.core={_getVelocityProp:Tu,_inputObserver:lm,_scrollers:re,_proxies:Ti,bridge:{ss:function(){ai||Zr("scrollStart"),ai=sn()},ref:function(){return rn}}};jp()&&Rt.registerPlugin(ae);function EM(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var vc={exports:{}};/*!
  @mojs/core – The motion graphics toolbelt for the web
  Oleg Solomka @legomushroom 2023 MIT
  1.7.1
*/var sd;function bM(){return sd||(sd=1,(function(r,t){var e;e=()=>(()=>{var n={50:(o,l,c)=>{c.d(l,{Z:()=>h});var d=c(2),m={_sample:function(u){var p=arguments.length>1&&arguments[1]!==void 0?arguments[1]:4,_=(0,d.Z)(p),v={};if(_==="number"){var f=0,x=Math.pow(10,p),S=1/x;v[0]=u(0);for(var g=0;g<x-1;g++)f+=S,v[parseFloat(f.toFixed(p))]=u(f);v[1]=u(1),v.base=p}else _==="object"?v=p:_==="string"&&(v=JSON.parse(p));return m._sample._proximate(v)},_proximate:function(u){var p=u.base,_=1/Math.pow(10,p),v=function(f){var x,S,g=(function(b,w){w=+w||0;var y=Math.pow(10,w);return Math.round(b*y)/y})(f,p),E=u[g.toString()];if(Math.abs(f-g)<_)return E;var A=(S=f>g?u[x=g+_]:u[x=g-_])-E;return A<_?E:E+(f-g)/(x-g)*(S>E?-1:1)*A};return v.getSamples=function(){return u},v}};m._sample._proximate=m._proximate;const h=m._sample},973:(o,l,c)=>{c.d(l,{Z:()=>_});var d=c(2),m=c(671),h=c(144),u=c(52),p=c.n(u);const _=(function(){function v(){var f=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(0,m.Z)(this,v),this._o=f,this._index=this._o.index||0,this._arrayPropertyMap={strokeDashoffset:1,strokeDasharray:1,origin:1},this._skipPropsDelta={timeline:1,prevChainModule:1,callbacksContext:1},this._declareDefaults(),this._extendDefaults(),this._vars(),this._render()}return(0,h.Z)(v,[{key:"_declareDefaults",value:function(){this._defaults={}}},{key:"_vars",value:function(){this._progress=0,this._strokeDasharrayBuffer=[]}},{key:"_render",value:function(){}},{key:"_setProp",value:function(f,x){if((0,d.Z)(f)==="object")for(var S in f)this._assignProp(S,f[S]);else this._assignProp(f,x)}},{key:"_assignProp",value:function(f,x){this._props[f]=x}},{key:"_show",value:function(){var f=this._props;this.el&&(f.isSoftHide?this._showByTransform():this.el.style.display="block",this._isShown=!0)}},{key:"_hide",value:function(){this.el&&(this._props.isSoftHide?p().setPrefixedStyle(this.el,"transform","scale(0)"):this.el.style.display="none",this._isShown=!1)}},{key:"_showByTransform",value:function(){}},{key:"_parseOptionString",value:function(f){return typeof f=="string"&&f.match(/stagger/)&&(f=p().parseStagger(f,this._index)),typeof f=="string"&&f.match(/rand/)&&(f=p().parseRand(f)),f}},{key:"_parsePositionOption",value:function(f,x){return p().unitOptionMap[f]&&(x=p().parseUnit(x).string),x}},{key:"_parseStrokeDashOption",value:function(f,x){var S=x;if(this._arrayPropertyMap[f])switch(S=[],(0,d.Z)(x)){case"number":S.push(p().parseUnit(x));break;case"string":for(var g=x.split(" "),E=0;E<g.length;E++)S.push(p().parseUnit(g[E]))}return S}},{key:"_isDelta",value:function(f){var x=p().isObject(f);return!(!(x=x&&!f.unit)||p().isArray(f)||p().isDOM(f))}},{key:"_getDelta",value:function(f,x){var S;if(f!=="left"&&f!=="top"||this._o.ctx||p().warn(`Consider to animate x/y properties instead of left/top,
        as it would be much more performant`,x),!this._skipPropsDelta||!this._skipPropsDelta[f]){(S=p().parseDelta(f,x,this._index)).type!=null&&(this._deltas[f]=S);var g=(0,d.Z)(S.end)==="object"?S.end.value===0?0:S.end.string:S.end;this._props[f]=g}}},{key:"_extendDefaults",value:function(){for(var f in this._props={},this._deltas={},this._defaults){var x=this._o[f]!=null?this._o[f]:this._defaults[f];this._parseOption(f,x)}}},{key:"_tuneNewOptions",value:function(f){for(var x in this._hide(),f)f&&delete this._deltas[x],this._o[x]=f[x],this._parseOption(x,f[x])}},{key:"_parseOption",value:function(f,x){if(this._isDelta(x)&&!this._skipPropsDelta[f]){this._getDelta(f,x);var S=p().getDeltaEnd(x);return this._assignProp(f,this._parseProperty(f,S))}this._assignProp(f,this._parseProperty(f,x))}},{key:"_parsePreArrayProperty",value:function(f,x){return x=this._parseOptionString(x),this._parsePositionOption(f,x)}},{key:"_parseProperty",value:function(f,x){return f==="parent"?p().parseEl(x):(x=this._parsePreArrayProperty(f,x),this._parseStrokeDashOption(f,x))}},{key:"_parseDeltaValues",value:function(f,x){var S={};for(var g in x){var E=x[g],A=this._parsePreArrayProperty(f,E);S[this._parsePreArrayProperty(f,g)]=A}return S}},{key:"_preparsePropValue",value:function(f,x){return this._isDelta(x)?this._parseDeltaValues(f,x):this._parsePreArrayProperty(f,x)}},{key:"_calcCurrentProps",value:function(f,x){for(var S in this._deltas){var g=this._deltas[S],E=!!g.curve,A=g.easing==null||E?f:g.easing(x);if(g.type==="array"){var b;p().isArray(this._props[S])?(b=this._props[S]).length=0:b=[];for(var w=E?g.curve(x):null,y=0;y<g.delta.length;y++){var M=g.delta[y],P=E?w*(g.start[y].value+x*M.value):g.start[y].value+A*M.value;b.push({string:"".concat(P).concat(M.unit),value:P,unit:M.unit})}this._props[S]=b}else if(g.type==="number")this._props[S]=E?g.curve(x)*(g.start+x*g.delta):g.start+A*g.delta;else if(g.type==="unit"){var N=E?g.curve(x)*(g.start.value+x*g.delta):g.start.value+A*g.delta;this._props[S]="".concat(N).concat(g.end.unit)}else if(g.type==="color"){var B,Y,j,K;if(E){var $=g.curve(x);B=parseInt($*(g.start.r+x*g.delta.r),10),Y=parseInt($*(g.start.g+x*g.delta.g),10),j=parseInt($*(g.start.b+x*g.delta.b),10),K=parseFloat($*(g.start.a+x*g.delta.a))}else B=parseInt(g.start.r+A*g.delta.r,10),Y=parseInt(g.start.g+A*g.delta.g,10),j=parseInt(g.start.b+A*g.delta.b,10),K=parseFloat(g.start.a+A*g.delta.a);this._props[S]="rgba(".concat(B,",").concat(Y,",").concat(j,",").concat(K,")")}}}},{key:"_setProgress",value:function(f,x){this._progress=f,this._calcCurrentProps(f,x)}}]),v})()},623:(o,l,c)=>{c.d(l,{Z:()=>S});var d=c(2),m=c(671),h=c(144),u=c(340),p=c(963),_=c(120),v=c(52),f=c.n(v);function x(g){var E=(function(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch{return!1}})();return function(){var A,b=(0,_.Z)(g);if(E){var w=(0,_.Z)(this).constructor;A=Reflect.construct(b,arguments,w)}else A=b.apply(this,arguments);return(0,p.Z)(this,A)}}const S=(function(g){(0,u.Z)(A,g);var E=x(A);function A(){return(0,m.Z)(this,A),E.apply(this,arguments)}return(0,h.Z)(A,[{key:"_declareDefaults",value:function(){this._defaults={ns:"http://www.w3.org/2000/svg",tag:"ellipse",parent:document.body,ratio:1,radius:50,radiusX:null,radiusY:null,stroke:"hotpink","stroke-dasharray":"","stroke-dashoffset":"","stroke-linecap":"","stroke-width":2,"stroke-opacity":1,fill:"transparent","fill-opacity":1,width:0,height:0},this._drawMap=["stroke","stroke-width","stroke-opacity","stroke-dasharray","fill","stroke-dashoffset","stroke-linecap","fill-opacity","transform"]}},{key:"_vars",value:function(){this._state={},this._drawMapLength=this._drawMap.length}},{key:"_render",value:function(){this._isRendered||(this._isRendered=!0,this._createSVGCanvas(),this._setCanvasSize(),this._props.parent.appendChild(this._canvas))}},{key:"_createSVGCanvas",value:function(){var b=this._props;this._canvas=document.createElementNS(b.ns,"svg"),this.el=document.createElementNS(b.ns,b.tag),this._canvas.appendChild(this.el)}},{key:"_setCanvasSize",value:function(){var b=this._canvas.style;b.display="block",b.width="100%",b.height="100%",b.left="0px",b.top="0px"}},{key:"_draw",value:function(){this._props.length=this._getLength();for(var b=this._drawMapLength;b--;){var w=this._drawMap[b];switch(w){case"stroke-dasharray":case"stroke-dashoffset":this.castStrokeDash(w)}this._setAttrIfChanged(w,this._props[w])}this._state.radius=this._props.radius}},{key:"castStrokeDash",value:function(b){var w=this._props;if(f().isArray(w[b])){for(var y="",M=0;M<w[b].length;M++){var P=w[b][M],N=P.unit==="%"?this.castPercent(P.value):P.value;y+="".concat(N," ")}return w[b]=y==="0 "?y="":y,w[b]=y}(0,d.Z)(w[b])==="object"&&(y=w[b].unit==="%"?this.castPercent(w[b].value):w[b].value,w[b]=y===0?y="":y)}},{key:"castPercent",value:function(b){return b*(this._props.length/100)}},{key:"_setAttrIfChanged",value:function(b,w){this._state[b]!==w&&(this.el.setAttribute(b,w),this._state[b]=w)}},{key:"_getLength",value:function(){var b=this._props;return this.el&&this.el.getTotalLength&&this.el.getAttribute("d")?this.el.getTotalLength():2*(b.radiusX!=null?b.radiusX:b.radius)}},{key:"_getPointsPerimiter",value:function(b){for(var w=0,y=1;y<b.length;y++)w+=this._pointsDelta(b[y-1],b[y]);return w+=this._pointsDelta(b[0],f().getLastItem(b))}},{key:"_pointsDelta",value:function(b,w){var y=Math.abs(b.x-w.x),M=Math.abs(b.y-w.y);return Math.sqrt(y*y+M*M)}},{key:"_setSize",value:function(b,w){var y=this._props;y.width=b,y.height=w,this._draw()}}]),A})(c(973).Z)},472:(o,l,c)=>{c.d(l,{Z:()=>f});var d=c(671),m=c(144),h=c(752),u=c(340),p=c(963),_=c(120);function v(x){var S=(function(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch{return!1}})();return function(){var g,E=(0,_.Z)(x);if(S){var A=(0,_.Z)(this).constructor;g=Reflect.construct(E,arguments,A)}else g=E.apply(this,arguments);return(0,p.Z)(this,g)}}const f=(function(x){(0,u.Z)(g,x);var S=v(g);function g(){return(0,d.Z)(this,g),S.apply(this,arguments)}return(0,m.Z)(g,[{key:"_declareDefaults",value:function(){(0,h.Z)((0,_.Z)(g.prototype),"_declareDefaults",this).call(this),this._defaults.tag="path"}},{key:"_draw",value:function(){(0,h.Z)((0,_.Z)(g.prototype),"_draw",this).call(this);var E=this._props,A=E.radiusX!=null?E.radiusX:E.radius,b=E.radiusY!=null?E.radiusY:E.radius,w=A===this._prevRadiusX,y=b===this._prevRadiusY,M=E.points===this._prevPoints;if(!(w&&y&&M)){var P=E.width/2,N=E.height/2,B=P+A,Y="M".concat(P-A," ").concat(N," Q ").concat(P," ").concat(N-2*b," ").concat(B," ").concat(N);this.el.setAttribute("d",Y),this._prevPoints=E.points,this._prevRadiusX=A,this._prevRadiusY=b}}},{key:"_getLength",value:function(){var E=this._props,A=E.radiusX!=null?E.radiusX:E.radius,b=E.radiusY!=null?E.radiusY:E.radius,w=A+b,y=Math.sqrt((3*A+b)*(A+3*b));return .5*Math.PI*(3*w-y)}}]),g})(c(623).Z)},854:(o,l,c)=>{c.d(l,{Z:()=>f});var d=c(671),m=c(144),h=c(752),u=c(340),p=c(963),_=c(120);function v(x){var S=(function(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch{return!1}})();return function(){var g,E=(0,_.Z)(x);if(S){var A=(0,_.Z)(this).constructor;g=Reflect.construct(E,arguments,A)}else g=E.apply(this,arguments);return(0,p.Z)(this,g)}}const f=(function(x){(0,u.Z)(g,x);var S=v(g);function g(){return(0,d.Z)(this,g),S.apply(this,arguments)}return(0,m.Z)(g,[{key:"_declareDefaults",value:function(){(0,h.Z)((0,_.Z)(g.prototype),"_declareDefaults",this).call(this),this._defaults.tag="path",this._defaults.parent=null;for(var E=0;E<this._drawMap.length;E++)this._drawMap[E]==="stroke-width"&&this._drawMap.splice(E,1)}},{key:"getShape",value:function(){return""}},{key:"getLength",value:function(){return 100}},{key:"_draw",value:function(){var E=this._props,A=this._state,b=A.radiusX!==E.radiusX,w=A.radiusY!==E.radiusY,y=A.radius!==E.radius;(b||w||y)&&(this.el.setAttribute("transform",this._getScale()),A.radiusX=E.radiusX,A.radiusY=E.radiusY,A.radius=E.radius),this._setAttrIfChanged("stroke-width",E["stroke-width"]/E.maxScale),(0,h.Z)((0,_.Z)(g.prototype),"_draw",this).call(this)}},{key:"_render",value:function(){if(!this._isRendered){this._isRendered=!0,this._length=this.getLength();var E=this._props;E.parent.innerHTML='<svg id="js-mojs-shape-canvas" xmlns="http://www.w3.org/2000/svg" xlink="http://www.w3.org/1999/xlink"><g id="js-mojs-shape-el">'.concat(this.getShape(),"</g></svg>"),this._canvas=E.parent.querySelector("#js-mojs-shape-canvas"),this.el=E.parent.querySelector("#js-mojs-shape-el"),this._setCanvasSize()}}},{key:"_getScale",value:function(){var E=this._props,A=E.radiusX?E.radiusX:E.radius,b=E.radiusY?E.radiusY:E.radius;E.scaleX=2*A/100,E.scaleY=2*b/100,E.maxScale=Math.max(E.scaleX,E.scaleY),E.shiftX=E.width/2-50*E.scaleX,E.shiftY=E.height/2-50*E.scaleY;var w="translate(".concat(E.shiftX,", ").concat(E.shiftY,")");return"".concat(w," scale(").concat(E.scaleX,", ").concat(E.scaleY,")")}},{key:"_getLength",value:function(){return this._length}}]),g})(c(623).Z)},342:(o,l,c)=>{c.d(l,{Z:()=>g});var d=c(671),m=c(144),h=c(340),u=c(963),p=c(752),_=c(120),v=c(52),f=c.n(v),x=c(755);function S(E){var A=(function(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch{return!1}})();return function(){var b,w=(0,_.Z)(E);if(A){var y=(0,_.Z)(this).constructor;b=Reflect.construct(w,arguments,y)}else b=w.apply(this,arguments);return(0,u.Z)(this,b)}}const g=(function(E){(0,h.Z)(b,E);var A=S(b);function b(){var w=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return(0,d.Z)(this,b),A.call(this,w)}return(0,m.Z)(b,[{key:"add",value:function(){for(var w=arguments.length,y=new Array(w),M=0;M<w;M++)y[M]=arguments[M];return this._pushTimelineArray(y),this._calcDimentions(),this}},{key:"append",value:function(){for(var w=arguments.length,y=new Array(w),M=0;M<w;M++)y[M]=arguments[M];for(var P=0,N=y;P<N.length;P++){var B=N[P];f().isArray(B)?this._appendTimelineArray(B):this._appendTimeline(B,this._timelines.length),this._calcDimentions()}return this}},{key:"stop",value:function(w){return(0,p.Z)((0,_.Z)(b.prototype),"stop",this).call(this,w),this._stopChildren(w),this}},{key:"reset",value:function(){return(0,p.Z)((0,_.Z)(b.prototype),"reset",this).call(this),this._resetChildren(),this}},{key:"_resetChildren",value:function(){for(var w=0;w<this._timelines.length;w++)this._timelines[w].reset()}},{key:"_stopChildren",value:function(w){for(var y=this._timelines.length-1;y>=0;y--)this._timelines[y].stop(w)}},{key:"_appendTimelineArray",value:function(w){for(var y=w.length,M=this._props.repeatTime-this._props.delay,P=this._timelines.length;y--;)this._appendTimeline(w[y],P,M)}},{key:"_appendTimeline",value:function(w,y,M){w.timeline instanceof b&&(w=w.timeline),w.tween instanceof x.Z&&(w=w.tween);var P=M??this._props.duration;P+=w._props.shiftTime||0,w.index=y,this._pushTimeline(w,P)}},{key:"_pushTimelineArray",value:function(w){for(var y=0;y<w.length;y++){var M=w[y];f().isArray(M)?this._pushTimelineArray(M):this._pushTimeline(M)}}},{key:"_pushTimeline",value:function(w,y){w.timeline instanceof b&&(w=w.timeline),w.tween instanceof x.Z&&(w=w.tween),y!=null&&w._setProp({shiftTime:y}),this._timelines.push(w),this._recalcDuration(w)}},{key:"_setProgress",value:function(w,y,M){this._updateChildren(w,y,M),x.Z.prototype._setProgress.call(this,w,y)}},{key:"_updateChildren",value:function(w,y,M){var P=y>this._prevTime?-1:1;this._props.isYoyo&&M&&(P*=-1);for(var N=this._props.startTime+w*this._props.duration,B=N+P,Y=this._timelines.length,j=0;j<Y;j++){var K=N>B?j:Y-1-j;this._timelines[K]._update(N,B,this._prevYoyo,this._onEdge)}this._prevYoyo=M}},{key:"_recalcDuration",value:function(w){var y=w._props,M=y.repeatTime/y.speed+(y.shiftTime||0)+w._negativeShift;this._props.duration=Math.max(M,this._props.duration)}},{key:"_recalcTotalDuration",value:function(){var w=this._timelines.length;for(this._props.duration=0;w--;){var y=this._timelines[w];y._recalcTotalDuration&&y._recalcTotalDuration(),this._recalcDuration(y)}this._calcDimentions()}},{key:"_setStartTime",value:function(w){var y=!(arguments.length>1&&arguments[1]!==void 0)||arguments[1];(0,p.Z)((0,_.Z)(b.prototype),"_setStartTime",this).call(this,w),this._startTimelines(this._props.startTime,y)}},{key:"_startTimelines",value:function(w){var y=!(arguments.length>1&&arguments[1]!==void 0)||arguments[1],M=this._state==="stop";w==null&&(w=this._props.startTime);for(var P=0;P<this._timelines.length;P++){var N=this._timelines[P];N._setStartTime(w,y),y||N._prevTime==null||M||(N._prevTime=N._normPrevTimeForward())}}},{key:"_refresh",value:function(w){for(var y=this._timelines.length,M=0;M<y;M++)this._timelines[M]._refresh(w);(0,p.Z)((0,_.Z)(b.prototype),"_refresh",this).call(this,w)}},{key:"_declareDefaults",value:function(){this._o.duration!=null&&(f().error('Duration can not be declared on Timeline, but "'.concat(this._o.duration,'" is. You probably want to use Tween instead.')),this._o.duration=0),(0,p.Z)((0,_.Z)(b.prototype),"_declareDefaults",this).call(this),this._defaults.duration=0,this._defaults.easing="Linear.None",this._defaults.backwardEasing="Linear.None",this._defaults.nameBase="Timeline"}},{key:"_vars",value:function(){this._timelines=[],(0,p.Z)((0,_.Z)(b.prototype),"_vars",this).call(this)}}]),b})(x.Z)},755:(o,l,c)=>{c.d(l,{Z:()=>E});var d=c(671),m=c(144),h=c(326),u=c(752),p=c(340),_=c(963),v=c(120),f=c(47),x=c(283),S=c.n(x);function g(A){var b=(function(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch{return!1}})();return function(){var w,y=(0,v.Z)(A);if(b){var M=(0,v.Z)(this).constructor;w=Reflect.construct(y,arguments,M)}else w=y.apply(this,arguments);return(0,_.Z)(this,w)}}const E=(function(A){(0,p.Z)(w,A);var b=g(w);function w(){var y,M=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return(0,d.Z)(this,w),(y=b.call(this,M))._props.name==null&&y._setSelfName(),(0,_.Z)(y,(0,h.Z)(y))}return(0,m.Z)(w,[{key:"_declareDefaults",value:function(){this._defaults={duration:350,delay:0,repeat:0,speed:1,isYoyo:!1,easing:"Sin.Out",backwardEasing:null,name:null,nameBase:"Tween",onProgress:null,onStart:null,onRefresh:null,onComplete:null,onRepeatStart:null,onRepeatComplete:null,onFirstUpdate:null,onUpdate:null,isChained:!1,onPlaybackStart:null,onPlaybackPause:null,onPlaybackStop:null,onPlaybackComplete:null,callbacksContext:null}}},{key:"play",value:function(){var y=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return this._state==="play"&&this._isRunning||(this._props.isReversed=!1,this._subPlay(y,"play"),this._setPlaybackState("play")),this}},{key:"playBackward",value:function(){var y=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return this._state==="reverse"&&this._isRunning||(this._props.isReversed=!0,this._subPlay(y,"reverse"),this._setPlaybackState("reverse")),this}},{key:"pause",value:function(){return this._state==="pause"||this._state==="stop"||(this._removeFromTweener(),this._setPlaybackState("pause")),this}},{key:"stop",value:function(y){if(this._state==="stop")return this;this._wasUknownUpdate=void 0;var M=y??(this._state==="reverse"?1:0);return this.setProgress(M),this.reset(),this}},{key:"replay",value:function(){var y=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return this.reset(),this.play(y),this}},{key:"replayBackward",value:function(){var y=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return this.reset(),this.playBackward(y),this}},{key:"resume",value:function(){var y=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;if(this._state!=="pause")return this;switch(this._prevState){case"play":this.play(y);break;case"reverse":this.playBackward(y)}return this}},{key:"setProgress",value:function(y){var M=this._props;return!M.startTime&&this._setStartTime(),this._playTime=null,y<0&&(y=0),y>1&&(y=1),this._update(M.startTime-M.delay+y*M.repeatTime),this}},{key:"setSpeed",value:function(y){return this._props.speed=y,this._state!=="play"&&this._state!=="reverse"||this._setResumeTime(this._state),this}},{key:"reset",value:function(){return this._removeFromTweener(),this._setPlaybackState("stop"),this._progressTime=0,this._isCompleted=!1,this._isStarted=!1,this._isFirstUpdate=!1,this._wasUknownUpdate=void 0,this._prevTime=void 0,this._prevYoyo=void 0,this._props.isReversed=!1,this}},{key:"_subPlay",value:function(){var y=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0,M=arguments.length>1?arguments[1]:void 0,P=this._props,N=this._state,B=this._prevState,Y=N==="pause",j=(N==="play"||Y&&B==="play")&&M==="reverse"||(N==="reverse"||Y&&B==="reverse")&&M==="play";return this._progressTime=this._progressTime>=P.repeatTime?0:this._progressTime,j&&(this._progressTime=P.repeatTime-this._progressTime),this._setResumeTime(M,y),f.Z.add(this),this}},{key:"_setResumeTime",value:function(y){var M=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;this._resumeTime=performance.now();var P=this._resumeTime-Math.abs(M)-this._progressTime;this._setStartTime(P,!1),this._prevTime!=null&&(this._prevTime=y==="play"?this._normPrevTimeForward():this._props.endTime-this._progressTime)}},{key:"_normPrevTimeForward",value:function(){var y=this._props;return y.startTime+this._progressTime-y.delay}},{key:"_setSelfName",value:function(){var y="_".concat(this._props.nameBase,"s");f.Z[y]=f.Z[y]==null?1:++f.Z[y],this._props.name="".concat(this._props.nameBase," ").concat(f.Z[y])}},{key:"_setPlaybackState",value:function(y){this._prevState=this._state,this._state=y;var M=this._prevState==="pause",P=this._prevState==="stop",N=this._prevState==="play",B=this._prevState==="reverse",Y=N||B;y!=="play"&&y!=="reverse"||!(P||M)||this._playbackStart(),y==="pause"&&Y&&this._playbackPause(),y==="stop"&&(Y||M)&&this._playbackStop()}},{key:"_vars",value:function(){return this.progress=0,this._prevTime=void 0,this._progressTime=0,this._negativeShift=0,this._state="stop",this._props.delay<0&&(this._negativeShift=this._props.delay,this._props.delay=0),this._calcDimentions()}},{key:"_calcDimentions",value:function(){this._props.time=this._props.duration+this._props.delay,this._props.repeatTime=this._props.time*(this._props.repeat+1)}},{key:"_extendDefaults",value:function(){this._callbackOverrides=this._o.callbackOverrides||{},delete this._o.callbackOverrides,(0,u.Z)((0,v.Z)(w.prototype),"_extendDefaults",this).call(this);var y=this._props;y.easing=S().parseEasing(y.easing),y.easing._parent=this,y.backwardEasing!=null&&(y.backwardEasing=S().parseEasing(y.backwardEasing),y.backwardEasing._parent=this)}},{key:"_setStartTime",value:function(y){var M=!(arguments.length>1&&arguments[1]!==void 0)||arguments[1],P=this._props,N=P.shiftTime||0;M&&(this._isCompleted=!1,this._isRepeatCompleted=!1,this._isStarted=!1);var B=y??performance.now();return P.startTime=B+P.delay+this._negativeShift+N,P.endTime=P.startTime+P.repeatTime-P.delay,this._playTime=this._resumeTime!=null?this._resumeTime:B+N,this._resumeTime=null,this}},{key:"_update",value:function(y,M,P,N){var B=this._props;this._prevTime==null&&M!=null&&(this._props.speed&&this._playTime&&(this._prevTime=this._playTime+this._props.speed*(M-this._playTime)),this._wasUknownUpdate=!0);var Y=B.startTime-B.delay;if(B.speed&&this._playTime&&(y=this._playTime+B.speed*(y-this._playTime)),Math.abs(B.endTime-y)<1e-8&&(y=B.endTime),N&&P!=null){var j=this._getPeriod(y),K=!(!B.isYoyo||!this._props.repeat||j%2!=1);if(this._timelines)for(var $=0;$<this._timelines.length;$++)this._timelines[$]._update(y,M,P,N);N===1?P?(this._prevTime=y+1,this._repeatStart(y,K),this._start(y,K)):(this._prevTime=y-1,this._repeatComplete(y,K),this._complete(y,K)):N===-1&&(P?(this._prevTime=y-1,this._repeatComplete(y,K),this._complete(y,K)):this._prevTime>=B.startTime&&this._prevTime<=B.endTime&&(this._prevTime=y+1,this._repeatStart(y,K),this._start(y,K),this._isCompleted=!0)),this._prevTime=void 0}return y>Y&&y<B.endTime?this._progressTime=y-Y:y<=Y?this._progressTime=0:y>=B.endTime&&(this._progressTime=B.repeatTime+1e-11),B.isReversed&&(y=B.endTime-this._progressTime),this._prevTime==null?(this._prevTime=y,this._wasUknownUpdate=!0,!1):(y>=Y&&y<=B.endTime&&this._progress((y-Y)/B.repeatTime,y),y>=B.startTime&&y<=B.endTime?this._updateInActiveArea(y):this._isInActiveArea?this._updateInInactiveArea(y):this._isRefreshed||y<B.startTime&&this.progress!==0&&(this._refresh(!0),this._isRefreshed=!0),this._prevTime=y,y>=B.endTime||y<=Y)}},{key:"_updateInInactiveArea",value:function(y){if(this._isInActiveArea){var M=this._props;if(y>M.endTime&&!this._isCompleted){this._progress(1,y);var P=this._getPeriod(M.endTime),N=M.isYoyo&&P%2==0;this._setProgress(N?0:1,y,N),this._repeatComplete(y,N),this._complete(y,N)}y<this._prevTime&&y<M.startTime&&!this._isStarted&&!this._isCompleted&&(this._progress(0,y,!1),this._setProgress(0,y,!1),this._isRepeatStart=!1,this._repeatStart(y,!1),this._start(y,!1)),this._isInActiveArea=!1}}},{key:"_updateInActiveArea",value:function(y){var M=this._props,P=M.delay+M.duration,N=M.startTime-M.delay,B=(y-M.startTime+M.delay)%P,Y=Math.round((M.endTime-M.startTime+M.delay)/P),j=this._getPeriod(y),K=this._delayT,$=this._getPeriod(this._prevTime),G=this._delayT,Q=M.isYoyo&&j%2==1,k=M.isYoyo&&$%2==1,ht=Q?1:0;if(y===M.endTime)return this._wasUknownUpdate=!1,Q=M.isYoyo&&(j-1)%2==1,this._setProgress(Q?0:1,y,Q),y>this._prevTime&&(this._isRepeatCompleted=!1),this._repeatComplete(y,Q),this._complete(y,Q);if(this._isCompleted=!1,this._isRefreshed=!1,N+B>=M.startTime){this._isInActiveArea=!0,this._isRepeatCompleted=!1,this._isRepeatStart=!1,this._isStarted=!1;var Et=(y-M.startTime)%P/M.duration,Vt=j>0&&$<j,nt=$>j;if(this._onEdge=0,Vt&&(this._onEdge=1),nt&&(this._onEdge=-1),this._wasUknownUpdate&&(y>this._prevTime&&(this._start(y,Q),this._repeatStart(y,Q),this._firstUpdate(y,Q)),y<this._prevTime&&(this._complete(y,Q),this._repeatComplete(y,Q),this._firstUpdate(y,Q),this._isCompleted=!1)),Vt){if(this.progress!==1){var ut=M.isYoyo&&(j-1)%2==1;this._repeatComplete(y,ut)}$>=0&&this._repeatStart(y,Q)}y>this._prevTime&&(!this._isStarted&&this._prevTime<=M.startTime&&(this._start(y,Q),this._repeatStart(y,Q),this._isStarted=!1,this._isRepeatStart=!1),this._firstUpdate(y,Q)),nt&&(this.progress!==0&&this.progress!==1&&$!=Y&&this._repeatStart(y,k),$!==Y||this._wasUknownUpdate||(this._complete(y,Q),this._repeatComplete(y,Q),this._firstUpdate(y,Q),this._isCompleted=!1),this._repeatComplete(y,Q)),$==="delay"&&(j<G&&this._repeatComplete(y,Q),j===G&&j>0&&this._repeatStart(y,Q)),y>this._prevTime?(Et===0&&this._repeatStart(y,Q),y!==M.endTime&&this._setProgress(Q?1-Et:Et,y,Q)):(y!==M.endTime&&this._setProgress(Q?1-Et:Et,y,Q),Et===0&&this._repeatStart(y,Q)),y===M.startTime&&this._start(y,Q)}else if(this._isInActiveArea){var vt=j==="delay"?K:j,ft=y>this._prevTime;ft&&vt--,ht=M.isYoyo&&vt%2==1?1:0,y<this._prevTime&&(this._setProgress(ht,y,ht===1),this._repeatStart(y,ht===1)),this._setProgress(ft?1-ht:ht,y,ht===1),y>this._prevTime&&(this.progress===0&&ht!==1||this._repeatComplete(y,ht===1)),this._isInActiveArea=!1}this._wasUknownUpdate=!1}},{key:"_removeFromTweener",value:function(){return f.Z.remove(this),this}},{key:"_getPeriod",value:function(y){var M=this._props,P=M.delay+M.duration,N=M.delay+y-M.startTime,B=N/P,Y=y<M.endTime?N%P:0;return B=y>=M.endTime?Math.round(B):Math.floor(B),y>M.endTime?B=Math.round((M.endTime-M.startTime+M.delay)/P):Y>0&&Y<M.delay&&(this._delayT=B,B="delay"),B}},{key:"_setProgress",value:function(y,M,P){var N=this._props,B=N.wasYoyo!==P,Y=M>this._prevTime;if(this.progress=y,Y&&!P||!Y&&P)this.easedProgress=N.easing(y);else if(!Y&&!P||Y&&P){var j=N.backwardEasing!=null?N.backwardEasing:N.easing;this.easedProgress=j(y)}return(N.prevEasedProgress!==this.easedProgress||B)&&N.onUpdate!=null&&typeof N.onUpdate=="function"&&N.onUpdate.call(N.callbacksContext||this,this.easedProgress,this.progress,Y,P),N.prevEasedProgress=this.easedProgress,N.wasYoyo=P,this}},{key:"_start",value:function(y,M){if(!this._isStarted){var P=this._props;P.onStart!=null&&typeof P.onStart=="function"&&P.onStart.call(P.callbacksContext||this,y>this._prevTime,M),this._isCompleted=!1,this._isStarted=!0,this._isFirstUpdate=!1}}},{key:"_playbackStart",value:function(){var y=this._props;y.onPlaybackStart!=null&&typeof y.onPlaybackStart=="function"&&y.onPlaybackStart.call(y.callbacksContext||this)}},{key:"_playbackPause",value:function(){var y=this._props;y.onPlaybackPause!=null&&typeof y.onPlaybackPause=="function"&&y.onPlaybackPause.call(y.callbacksContext||this)}},{key:"_playbackStop",value:function(){var y=this._props;y.onPlaybackStop!=null&&typeof y.onPlaybackStop=="function"&&y.onPlaybackStop.call(y.callbacksContext||this)}},{key:"_playbackComplete",value:function(){var y=this._props;y.onPlaybackComplete!=null&&typeof y.onPlaybackComplete=="function"&&y.onPlaybackComplete.call(y.callbacksContext||this)}},{key:"_complete",value:function(y,M){if(!this._isCompleted){var P=this._props;P.onComplete!=null&&typeof P.onComplete=="function"&&P.onComplete.call(P.callbacksContext||this,y>this._prevTime,M),this._isCompleted=!0,this._isStarted=!1,this._isFirstUpdate=!1,this._prevYoyo=void 0}}},{key:"_firstUpdate",value:function(y,M){if(!this._isFirstUpdate){var P=this._props;P.onFirstUpdate!=null&&typeof P.onFirstUpdate=="function"&&(P.onFirstUpdate.tween=this,P.onFirstUpdate.call(P.callbacksContext||this,y>this._prevTime,M)),this._isFirstUpdate=!0}}},{key:"_repeatComplete",value:function(y,M){if(!this._isRepeatCompleted){var P=this._props;P.onRepeatComplete!=null&&typeof P.onRepeatComplete=="function"&&P.onRepeatComplete.call(P.callbacksContext||this,y>this._prevTime,M),this._isRepeatCompleted=!0}}},{key:"_repeatStart",value:function(y,M){if(!this._isRepeatStart){var P=this._props;P.onRepeatStart!=null&&typeof P.onRepeatStart=="function"&&P.onRepeatStart.call(P.callbacksContext||this,y>this._prevTime,M),this._isRepeatStart=!0}}},{key:"_progress",value:function(y,M){var P=this._props;P.onProgress!=null&&typeof P.onProgress=="function"&&P.onProgress.call(P.callbacksContext||this,y,M>this._prevTime)}},{key:"_refresh",value:function(y){var M=this._props;if(M.onRefresh!=null){var P=M.callbacksContext||this,N=y?0:1;M.onRefresh.call(P,y,M.easing(N),N)}}},{key:"_onTweenerRemove",value:function(){}},{key:"_onTweenerFinish",value:function(){this._setPlaybackState("stop"),this._playbackComplete()}},{key:"_setProp",value:function(y,M){(0,u.Z)((0,v.Z)(w.prototype),"_setProp",this).call(this,y,M),this._calcDimentions()}},{key:"_assignProp",value:function(y,M){M==null&&(M=this._defaults[y]),y==="easing"&&((M=S().parseEasing(M))._parent=this);var P=this._callbackOverrides[y],N=!M||!M.isMojsCallbackOverride;P&&N&&(M=this._overrideCallback(M,P)),(0,u.Z)((0,v.Z)(w.prototype),"_assignProp",this).call(this,y,M)}},{key:"_overrideCallback",value:function(y,M){var P=y&&typeof y=="function",N=function(){P&&y.apply(this,arguments),M.apply(this,arguments)};return N.isMojsCallbackOverride=!0,N}}]),w})(c(973).Z)},47:(o,l,c)=>{c.d(l,{Z:()=>h});var d=c(671),m=c(144);const h=new((function(){function u(){return(0,d.Z)(this,u),this._vars(),this._listenVisibilityChange(),this}return(0,m.Z)(u,[{key:"_vars",value:function(){this.tweens=[],this._savedTweens=[],this._loop=this._loop.bind(this),this._onVisibilityChange=this._onVisibilityChange.bind(this)}},{key:"_loop",value:function(){return!!this._isRunning&&(this._update(window.performance.now()),this.tweens.length?(requestAnimationFrame(this._loop),this):this._isRunning=!1)}},{key:"_startLoop",value:function(){this._isRunning||(this._isRunning=!0,requestAnimationFrame(this._loop))}},{key:"_stopLoop",value:function(){this._isRunning=!1}},{key:"_update",value:function(p){for(var _=this.tweens.length;_--;){var v=this.tweens[_];v&&v._update(p)===!0&&(this.remove(v),v._onTweenerFinish(),v._prevTime=void 0)}}},{key:"add",value:function(p){p._isRunning||(p._isRunning=!0,this.tweens.push(p),this._startLoop())}},{key:"removeAll",value:function(){this.tweens.length=0}},{key:"remove",value:function(p){var _=typeof p=="number"?p:this.tweens.indexOf(p);_!==-1&&(p=this.tweens[_])&&(p._isRunning=!1,this.tweens.splice(_,1),p._onTweenerRemove())}},{key:"_listenVisibilityChange",value:function(){document.hidden!==void 0?(this._visibilityHidden="hidden",this._visibilityChange="visibilitychange"):document.mozHidden!==void 0?(this._visibilityHidden="mozHidden",this._visibilityChange="mozvisibilitychange"):document.msHidden!==void 0?(this._visibilityHidden="msHidden",this._visibilityChange="msvisibilitychange"):document.webkitHidden!==void 0&&(this._visibilityHidden="webkitHidden",this._visibilityChange="webkitvisibilitychange"),document.addEventListener(this._visibilityChange,this._onVisibilityChange,!1)}},{key:"_onVisibilityChange",value:function(){document[this._visibilityHidden]?this._savePlayingTweens():this._restorePlayingTweens()}},{key:"_savePlayingTweens",value:function(){this._savedTweens=this.tweens.slice(0);for(var p=0;p<this._savedTweens.length;p++)this._savedTweens[p].pause()}},{key:"_restorePlayingTweens",value:function(){for(var p=0;p<this._savedTweens.length;p++)this._savedTweens[p].resume()}}]),u})())},977:(o,l,c)=>{var d,m;m=c(52),d=new class{constructor(h){return this.vars(),this.generate}vars(){return this.generate=m.bind(this.generate,this)}generate(h,u,p,_){var v,f,x,S,g,E,A,b,w,y,M,P,N,B,Y,j,K,$;if(arguments.length<4)return this.error("Bezier function expects 4 arguments");for(P=N=0;N<4;P=++N)if(typeof(S=arguments[P])!="number"||isNaN(S)||!isFinite(S))return this.error("Bezier function expects 4 arguments");return h<0||h>1||p<0||p>1?this.error("Bezier x values should be > 0 and < 1"):(B=.1,w=!!Float32Array,v=function(G,Q){return 1-3*Q+3*G},f=function(G,Q){return 3*Q-6*G},x=function(G){return 3*G},E=function(G,Q,k){return((v(Q,k)*G+f(Q,k))*G+x(Q))*G},y=function(G,Q,k){return 3*v(Q,k)*G*G+2*f(Q,k)*G+x(Q)},j=function(G,Q){var k;for(P=0;P<4;){if((k=y(Q,h,p))===0)return Q;Q-=(E(Q,h,p)-G)/k,++P}return Q},A=function(){for(P=0;P<11;)Y[P]=E(P*B,h,p),++P},g=function(G,Q,k){var ht,Et;for(Et=void 0,ht=void 0,P=0;(Et=E(ht=Q+(k-Q)/2,h,p)-G)>0?k=ht:Q=ht,Math.abs(Et)>1e-7&&++P<10;);return ht},M=function(G){var Q,k,ht,Et,Vt,nt;for(nt=0,Q=1;Q!==10&&Y[Q]<=G;)nt+=B,++Q;return--Q,k=Y[Q+1]-Y[Q],ht=(G-Y[Q])/k,(Vt=y(Et=nt+ht*B,h,p))>=.001?j(G,Et):Vt===0?Et:g(G,nt,nt+B)},K=function(){if(h!==u||p!==_)return A()},Y=w?new Float32Array(11):new Array(11),$="bezier("+[h,u,p,_]+")",(b=function(G){return K(),h===u&&p===_?G:G===0?0:G===1?1:E(M(G),u,_)}).toStr=function(){return $},b)}error(h){return m.error(h)}},o.exports=d},283:function(o,l,c){var d,m,h,u,p,_,v,f,x;v=c(52),p=c(977),h=c(162),f=c(440),u=c(50).Z,x=Math.sin,m=Math.PI,d=(function(){class S{inverse(E){return 1-E}parseEasing(E){var A;return E==null&&(E="linear.none"),typeof E=="string"?E.charAt(0).toLowerCase()==="m"?this.path(E):(A=this[(E=this._splitEasing(E))[0]])?A[E[1]]:(v.error(`Easing with name "${E[0]}" was not found, fallback to "linear.none" instead`),this.linear.none):v.isArray(E)?this.bezier.apply(this,E):E}_splitEasing(E){var A;return typeof E=="function"?E:typeof E=="string"&&E.length?[(A=E.split("."))[0].toLowerCase()||"linear",A[1].toLowerCase()||"none"]:["linear","none"]}}return S.prototype.bezier=p,S.prototype.PathEasing=h,S.prototype.path=new h("creator").create,S.prototype.approximate=u,S.prototype.linear={none:function(g){return g}},S.prototype.ease={in:p.apply(S,[.42,0,1,1]),out:p.apply(S,[0,0,.58,1]),inout:p.apply(S,[.42,0,.58,1])},S.prototype.sin={in:function(g){return 1-Math.cos(g*m/2)},out:function(g){return x(g*m/2)},inout:function(g){return .5*(1-Math.cos(m*g))}},S.prototype.quad={in:function(g){return g*g},out:function(g){return g*(2-g)},inout:function(g){return(g*=2)<1?.5*g*g:-.5*(--g*(g-2)-1)}},S.prototype.cubic={in:function(g){return g*g*g},out:function(g){return--g*g*g+1},inout:function(g){return(g*=2)<1?.5*g*g*g:.5*((g-=2)*g*g+2)}},S.prototype.quart={in:function(g){return g*g*g*g},out:function(g){return 1- --g*g*g*g},inout:function(g){return(g*=2)<1?.5*g*g*g*g:-.5*((g-=2)*g*g*g-2)}},S.prototype.quint={in:function(g){return g*g*g*g*g},out:function(g){return--g*g*g*g*g+1},inout:function(g){return(g*=2)<1?.5*g*g*g*g*g:.5*((g-=2)*g*g*g*g+2)}},S.prototype.expo={in:function(g){return g===0?0:Math.pow(1024,g-1)},out:function(g){return g===1?1:1-Math.pow(2,-10*g)},inout:function(g){return g===0?0:g===1?1:(g*=2)<1?.5*Math.pow(1024,g-1):.5*(2-Math.pow(2,-10*(g-1)))}},S.prototype.circ={in:function(g){return 1-Math.sqrt(1-g*g)},out:function(g){return Math.sqrt(1- --g*g)},inout:function(g){return(g*=2)<1?-.5*(Math.sqrt(1-g*g)-1):.5*(Math.sqrt(1-(g-=2)*g)+1)}},S.prototype.back={in:function(g){var E;return g*g*((1+(E=1.70158))*g-E)},out:function(g){var E;return--g*g*((1+(E=1.70158))*g+E)+1},inout:function(g){var E;return E=2.5949095,(g*=2)<1?g*g*((E+1)*g-E)*.5:.5*((g-=2)*g*((E+1)*g+E)+2)}},S.prototype.elastic={in:function(g){return g===0?0:g===1?1:-1*Math.pow(2,10*(g-=1))*Math.sin((g-.1)*(2*Math.PI)/.4)},out:function(g){return g===0?0:g===1?1:1*Math.pow(2,-10*g)*Math.sin((g-.1)*(2*Math.PI)/.4)+1},inout:function(g){return g===0?0:g===1?1:(g*=2)<1?1*Math.pow(2,10*(g-=1))*Math.sin((g-.1)*(2*Math.PI)/.4)*-.5:1*Math.pow(2,-10*(g-=1))*Math.sin((g-.1)*(2*Math.PI)/.4)*.5+1}},S.prototype.bounce={in:function(g){return 1-_.bounce.out(1-g)},out:function(g){return g<.36363636363636365?7.5625*g*g:g<.7272727272727273?7.5625*(g-=.5454545454545454)*g+.75:g<.9090909090909091?7.5625*(g-=.8181818181818182)*g+.9375:7.5625*(g-=.9545454545454546)*g+.984375},inout:function(g){return g<.5?.5*_.bounce.in(2*g):.5*_.bounce.out(2*g-1)+.5}},S}).call(this),(_=new d).mix=f(_),o.exports=_},440:o=>{var l,c,d,m,h,u;c=null,h=function(p){return typeof p.value=="number"?p.value:c.parseEasing(p.value)},u=function(p,_){var v;return p.value=h(p),_.value=h(_),v=0,p.to<_.to&&(v=-1),p.to>_.to&&(v=1),v},d=function(p,_){var v,f,x;for(v=f=0,x=p.length;f<x;v=++f)if(p[v].to>_)return v},m=function(...p){return p.length>1?p=p.sort(u):p[0].value=h(p[0]),function(_){var v,f;return(v=d(p,_))===void 0?1:v!==-1?(f=p[v].value,v===p.length-1&&_>p[v].to?1:typeof f=="function"?f(_):f):void 0}},l=function(p){return c=p,m},o.exports=l},162:(o,l,c)=>{var d,m;m=c(52),d=class cm{_vars(){return this._precompute=m.clamp(this.o.precompute||1450,100,1e4),this._step=1/this._precompute,this._rect=this.o.rect||100,this._approximateMax=this.o.approximateMax||5,this._eps=this.o.eps||.001,this._boundsPrevProgress=-1}constructor(u,p={}){if(this.o=p,u!=="creator"){if(this.path=m.parsePath(u),this.path==null)return m.error("Error while parsing the path");this._vars(),this.path.setAttribute("d",this._normalizePath(this.path.getAttribute("d"))),this.pathLength=this.path.getTotalLength(),this.sample=m.bind(this.sample,this),this._hardSample=m.bind(this._hardSample,this),this._preSample()}}_preSample(){var u,p,_,v,f,x,S;for(this._samples=[],S=[],u=p=0,x=this._precompute;0<=x?p<=x:p>=x;u=0<=x?++p:--p)f=u*this._step,_=this.pathLength*f,v=this.path.getPointAtLength(_),S.push(this._samples[u]={point:v,length:_,progress:f});return S}_findBounds(u,p){var _,v,f,x,S,g,E,A,b,w,y,M,P;if(p===this._boundsPrevProgress)return this._prevBounds;for(this._boundsStartIndex==null&&(this._boundsStartIndex=0),g=u.length,this._boundsPrevProgress>p?(E=0,v="reverse"):(E=g,v="forward"),v==="forward"?(M=u[0],f=u[u.length-1]):(M=u[u.length-1],f=u[0]),x=S=w=this._boundsStartIndex,y=E;w<=y?S<y:S>y;x=w<=y?++S:--S){if(b=(P=u[x]).point.x/this._rect,A=p,v==="reverse"&&(_=b,b=A,A=_),!(b<A)){f=P;break}M=P,this._boundsStartIndex=x}return this._boundsPrevProgress=p,this._prevBounds={start:M,end:f}}sample(u){var p,_;return u=m.clamp(u,0,1),p=this._findBounds(this._samples,u),(_=this._checkIfBoundsCloseEnough(u,p))!=null?_:this._findApproximate(u,p.start,p.end)}_checkIfBoundsCloseEnough(u,p){var _;return(_=this._checkIfPointCloseEnough(u,p.start.point))!=null?_:this._checkIfPointCloseEnough(u,p.end.point)}_checkIfPointCloseEnough(u,p){if(m.closeEnough(u,p.x/this._rect,this._eps))return this._resolveY(p)}_approximate(u,p,_){var v,f;return v=p.point.x-u.point.x,f=(_-u.point.x/this._rect)/(v/this._rect),u.length+f*(p.length-u.length)}_findApproximate(u,p,_,v=this._approximateMax){var f,x,S,g,E;return f=this._approximate(p,_,u),E=(g=this.path.getPointAtLength(f)).x/this._rect,m.closeEnough(u,E,this._eps)||--v<1?this._resolveY(g):(S={point:g,length:f},x=u<E?[u,p,S,v]:[u,S,_,v],this._findApproximate.apply(this,x))}_resolveY(u){return 1-u.y/this._rect}_normalizePath(u){var p,_,v,f;return f=/[M|L|H|V|C|S|Q|T|A]/gim,(v=u.split(f)).shift(),p=u.match(f),v[0]=this._normalizeSegment(v[0]),v[_=v.length-1]=this._normalizeSegment(v[_],this._rect||100),this._joinNormalizedPath(p,v)}_joinNormalizedPath(u,p){var _,v,f,x;for(x="",_=v=0,f=u.length;v<f;_=++v)x+=`${_===0?"":" "}${u[_]}${p[_].trim()}`;return x}_normalizeSegment(u,p=0){var _,v,f,x,S,g,E,A;if(u=u.trim(),S=/(-|\+)?((\d+(\.(\d|\e(-|\+)?)+)?)|(\.?(\d|\e|(\-|\+))+))/gim,A=(f=(g=this._getSegmentPairs(u.match(S)))[g.length-1])[0],Number(A)!==p)for(u="",f[0]=p,_=v=0,x=g.length;v<x;_=++v)u+=`${_===0?"":" "}${(E=g[_])[0]},${E[1]}`;return u}_getSegmentPairs(u){var p,_,v,f,x;for(u.length%2!=0&&m.error("Failed to parse the path - segment pairs are not even.",u),f=[],p=_=0,v=u.length;_<v;p=_+=2)u[p],x=[u[p],u[p+1]],f.push(x);return f}create(u,p){var _;return(_=new cm(u,p)).sample.path=_.path,_.sample}},o.exports=d},52:function(o){var l,c;l=(function(){class d{constructor(){this.vars()}vars(){var h;return this.prefix=this.getPrefix(),this.getRemBase(),this.isFF=this.prefix.lowercase==="moz",this.isIE=this.prefix.lowercase==="ms",h=navigator.userAgent,this.isOldOpera=h.match(/presto/gim),this.isSafari=h.indexOf("Safari")>-1,this.isChrome=h.indexOf("Chrome")>-1,this.isOpera=h.toLowerCase().indexOf("op")>-1,this.isChrome&&this.isSafari&&(this.isSafari=!1),h.match(/PhantomJS/gim)&&(this.isSafari=!1),this.isChrome&&this.isOpera&&(this.isChrome=!1),this.is3d=this.checkIf3d(),this.uniqIDs=-1,this.div=document.createElement("div"),document.body.appendChild(this.div),this.defaultStyles=this.computedStyle(this.div)}cloneObj(h,u){var p,_,v,f;for(f={},p=(v=Object.keys(h)).length;p--;)_=v[p],u!=null&&u[_]||(f[_]=h[_]);return f}extend(h,u){var p;for(p in u)u[p],h[p]==null&&(h[p]=u[p]);return h}getRemBase(){var h,u;return h=document.querySelector("html"),u=getComputedStyle(h),this.remBase=parseFloat(u.fontSize)}clamp(h,u,p){return h<u?u:h>p?p:h}setPrefixedStyle(h,u,p){return u==="transform"&&(h.style[`${this.prefix.css}${u}`]=p),h.style[u]=p}style(h,u,p){var _,v,f,x;if(typeof u=="object"){for(f=(v=Object.keys(u)).length,x=[];f--;)p=u[_=v[f]],x.push(this.setPrefixedStyle(h,_,p));return x}return this.setPrefixedStyle(h,u,p)}prepareForLog(h){return(h=Array.prototype.slice.apply(h)).unshift("::"),h.unshift(this.logBadgeCss),h.unshift("%cmo·js%c"),h}log(){if(mojs.isDebug!==!1)return console.log.apply(console,this.prepareForLog(arguments))}warn(){if(mojs.isDebug!==!1)return console.warn.apply(console,this.prepareForLog(arguments))}error(){if(mojs.isDebug!==!1)return console.error.apply(console,this.prepareForLog(arguments))}parseUnit(h){var u,p,_,v,f;return typeof h=="number"?{unit:"px",isStrict:!1,value:h,string:h===0?`${h}`:`${h}px`}:typeof h=="string"?(v=/px|%|rem|em|ex|cm|ch|mm|in|pt|pc|vh|vw|vmin|deg/gim,p=!0,(f=(_=h.match(v))!=null?_[0]:void 0)||(f="px",p=!1),{unit:f,isStrict:p,value:u=parseFloat(h),string:u===0?`${u}`:`${u}${f}`}):h}bind(h,u){var p,_;return _=function(){var v,f;return v=Array.prototype.slice.call(arguments),f=p.concat(v),h.apply(u,f)},p=Array.prototype.slice.call(arguments,2),_}getRadialPoint(h={}){var u,p,_;return u=.017453292519943295*(h.rotate-90),p=h.radiusX!=null?h.radiusX:h.radius,_=h.radiusY!=null?h.radiusY:h.radius,{x:h.center.x+Math.cos(u)*p,y:h.center.y+Math.sin(u)*_}}getPrefix(){var h,u,p;return p=window.getComputedStyle(document.documentElement,""),h=(Array.prototype.slice.call(p).join("").match(/-(moz|webkit|ms)-/)||p.OLink===""&&["","o"])[1],{dom:(u="WebKit|Moz|MS|O".match(new RegExp("("+h+")","i")))!=null?u[1]:void 0,lowercase:h,css:"-"+h+"-",js:(h!=null?h[0].toUpperCase():void 0)+(h!=null?h.substr(1):void 0)}}strToArr(h){var u;return u=[],typeof h!="number"||isNaN(h)?(h.trim().split(/\s+/gim).forEach((p=>u.push(this.parseUnit(this.parseIfRand(p))))),u):(u.push(this.parseUnit(h)),u)}calcArrDelta(h,u){var p,_,v,f;for(p=[],_=v=0,f=h.length;v<f;_=++v)h[_],p[_]=this.parseUnit(`${u[_].value-h[_].value}${u[_].unit}`);return p}isArray(h){return h instanceof Array}normDashArrays(h,u){var p,_,v,f,x,S,g,E,A,b;if((p=h.length)>(_=u.length))for(g=p-_,b=u.length,f=x=0,E=g;0<=E?x<E:x>E;f=0<=E?++x:--x)v=f+b,u.push(this.parseUnit(`0${h[v].unit}`));else if(_>p)for(g=_-p,b=h.length,f=S=0,A=g;0<=A?S<A:S>A;f=0<=A?++S:--S)v=f+b,h.push(this.parseUnit(`0${u[v].unit}`));return[h,u]}makeColorObj(h){var u,p,_,v,f,x,S,g;return h[0]==="#"&&(_={},(S=/^#?([a-f\d]{1,2})([a-f\d]{1,2})([a-f\d]{1,2})$/i.exec(h))&&(x=S[1].length===2?S[1]:S[1]+S[1],v=S[2].length===2?S[2]:S[2]+S[2],p=S[3].length===2?S[3]:S[3]+S[3],_={r:parseInt(x,16),g:parseInt(v,16),b:parseInt(p,16),a:1})),h[0]!=="#"&&((f=h[0]==="r"&&h[1]==="g"&&h[2]==="b")&&(g=h),f||(g=this.shortColors[h]?this.shortColors[h]:(this.div.style.color=h,this.computedStyle(this.div).color)),S=new RegExp("^rgba?\\((\\d{1,3}),\\s?(\\d{1,3}),\\s?(\\d{1,3}),?\\s?(\\d{1}|0?\\.\\d{1,})?\\)$","gi").exec(g),_={},u=parseFloat(S[4]||1),S&&(_={r:parseInt(S[1],10),g:parseInt(S[2],10),b:parseInt(S[3],10),a:u==null||isNaN(u)?1:u})),_}computedStyle(h){return getComputedStyle(h)}capitalize(h){if(typeof h!="string")throw Error("String expected - nothing to capitalize");return h.charAt(0).toUpperCase()+h.substring(1)}parseRand(h){var u,p,_;return p=h.split(/rand\(|\,|\)/),_=this.parseUnit(p[2]),u=this.rand(parseFloat(p[1]),parseFloat(p[2])),_.unit&&p[2].match(_.unit)?u+_.unit:u}parseStagger(h,u){var p,_,v,f,x,S;return v=(S=h.split(/stagger\(|\)$/)[1].toLowerCase()).split(/(rand\(.*?\)|[^\(,\s]+)(?=\s*,|\s*$)/gim),S=v.length>3?(p=this.parseUnit(this.parseIfRand(v[1])),v[3]):(p=this.parseUnit(0),v[1]),S=this.parseIfRand(S),_=u*(x=this.parseUnit(S)).value+p.value,(f=p.isStrict?p.unit:x.isStrict?x.unit:"")?`${_}${f}`:_}parseIfStagger(h,u){return typeof h=="string"&&h.match(/stagger/g)?this.parseStagger(h,u):h}parseIfRand(h){return typeof h=="string"&&h.match(/rand\(/)?this.parseRand(h):h}parseDelta(h,u,p){var _,v,f,x,S,g,E,A,b,w,y,M;if((f=(u=this.cloneObj(u)).easing)!=null&&(f=mojs.easing.parseEasing(f)),delete u.easing,(_=u.curve)!=null&&(_=mojs.easing.parseEasing(_)),delete u.curve,x=u[w=Object.keys(u)[0]],v={start:w},!isNaN(parseFloat(w))||w.match(/rand\(/)||w.match(/stagger\(/))if(h==="strokeDasharray"||h==="strokeDashoffset"||h==="origin"){for(y=this.strToArr(w),S=this.strToArr(x),this.normDashArrays(y,S),E=A=0,b=y.length;A<b;E=++A)w=y[E],x=S[E],this.mergeUnits(w,x,h);v={type:"array",name:h,start:y,end:S,delta:this.calcArrDelta(y,S),easing:f,curve:_}}else this.callbacksMap[h]||this.tweenOptionMap[h]||(this.unitOptionMap[h]?(x=this.parseUnit(this.parseStringOption(x,p)),w=this.parseUnit(this.parseStringOption(w,p)),this.mergeUnits(w,x,h),v={type:"unit",name:h,start:w,end:x,delta:x.value-w.value,easing:f,curve:_}):(x=parseFloat(this.parseStringOption(x,p)),v={type:"number",name:h,start:w=parseFloat(this.parseStringOption(w,p)),end:x,delta:x-w,easing:f,curve:_}));else{if(h==="strokeLinecap")return this.warn(`Sorry, stroke-linecap property is not animatable yet, using the start(${w}) value instead`,u),v;v={type:"color",name:h,start:M=this.makeColorObj(w),end:g=this.makeColorObj(x),easing:f,curve:_,delta:{r:g.r-M.r,g:g.g-M.g,b:g.b-M.b,a:g.a-M.a}}}return v}mergeUnits(h,u,p){return!u.isStrict&&h.isStrict?(u.unit=h.unit,u.string=`${u.value}${u.unit}`):u.isStrict&&!h.isStrict?(h.unit=u.unit,h.string=`${h.value}${h.unit}`):u.isStrict&&h.isStrict&&u.unit!==h.unit?(h.unit=u.unit,h.string=`${h.value}${h.unit}`,this.warn(`Two different units were specified on "${p}" delta property, mo · js will fallback to end "${u.unit}" unit `)):void 0}rand(h,u){return Math.random()*(u-h)+h}isDOM(h){var u;return h!=null&&(u=typeof h.nodeType=="number"&&typeof h.nodeName=="string",typeof h=="object"&&u)}getChildElements(h){var u,p,_;for(p=[],_=(u=h.childNodes).length;_--;)u[_].nodeType===1&&p.unshift(u[_]);return p}delta(h,u){var p,_,v,f,x;if(x=typeof u,p=(f=typeof h)=="string"||f==="number"&&!isNaN(h),_=x==="string"||x==="number"&&!isNaN(u),p&&_)return(v={})[h]=u,v;this.error(`delta method expects Strings or Numbers at input but got - ${h}, ${u}`)}getUniqID(){return++this.uniqIDs}parsePath(h){var u;return typeof h=="string"?h.charAt(0).toLowerCase()==="m"?((u=document.createElementNS(this.NS,"path")).setAttributeNS(null,"d",h),u):document.querySelector(h):h.style?h:void 0}closeEnough(h,u,p){return Math.abs(h-u)<p}checkIf3d(){var h,u,p;return h=document.createElement("div"),this.style(h,"transform","translateZ(0)"),((p=h.style)[u=`${this.prefix.css}transform`]!=null?p[u]:p.transform)!==""}isObject(h){return h!==null&&typeof h=="object"}getDeltaEnd(h){return h[Object.keys(h)[0]]}getDeltaStart(h){return Object.keys(h)[0]}isTweenProp(h){return this.tweenOptionMap[h]||this.callbacksMap[h]}parseStringOption(h,u=0){return typeof h=="string"&&(h=this.parseIfStagger(h,u),h=this.parseIfRand(h)),h}getLastItem(h){return h[h.length-1]}parseEl(h){return c.isDOM(h)||(typeof h=="string"&&(h=document.querySelector(h)),h===null&&c.error("Can't parse HTML element: ",h)),h}force3d(h){return this.setPrefixedStyle(h,"backface-visibility","hidden"),h}isDelta(h){return!(!this.isObject(h)||h.unit||this.isArray(h)||this.isDOM(h))}}return d.prototype.NS="http://www.w3.org/2000/svg",d.prototype.logBadgeCss="background:#3A0839;color:#FF512F;border-radius:5px; padding: 1px 5px 2px; border: 1px solid #FF512F;",d.prototype.shortColors={transparent:"rgba(0,0,0,0)",none:"rgba(0,0,0,0)",aqua:"rgb(0,255,255)",black:"rgb(0,0,0)",blue:"rgb(0,0,255)",fuchsia:"rgb(255,0,255)",gray:"rgb(128,128,128)",green:"rgb(0,128,0)",lime:"rgb(0,255,0)",maroon:"rgb(128,0,0)",navy:"rgb(0,0,128)",olive:"rgb(128,128,0)",purple:"rgb(128,0,128)",red:"rgb(255,0,0)",silver:"rgb(192,192,192)",teal:"rgb(0,128,128)",white:"rgb(255,255,255)",yellow:"rgb(255,255,0)",orange:"rgb(255,128,0)"},d.prototype.chainOptionMap={},d.prototype.callbacksMap={onRefresh:1,onStart:1,onComplete:1,onFirstUpdate:1,onUpdate:1,onProgress:1,onRepeatStart:1,onRepeatComplete:1,onPlaybackStart:1,onPlaybackPause:1,onPlaybackStop:1,onPlaybackComplete:1},d.prototype.tweenOptionMap={duration:1,delay:1,speed:1,repeat:1,easing:1,backwardEasing:1,isYoyo:1,shiftTime:1,isReversed:1,callbacksContext:1},d.prototype.unitOptionMap={left:1,top:1,x:1,y:1,rx:1,ry:1},d.prototype.RAD_TO_DEG=180/Math.PI,d}).call(this),c=new l,o.exports=c},291:function(o,l,c){var d,m,h,u,p;u=c(52),p=c(247),h=c(755).Z,m=c(342).Z,d=(function(){class _{constructor(f={}){this.calcHeight=this.calcHeight.bind(this),this.o=f,this.vars()||this.createTween()}vars(){return this.getScaler=u.bind(this.getScaler,this),this.resize=p,this.props=u.cloneObj(this.defaults),this.extendOptions(this.o),this.isMotionBlurReset=u.isSafari||u.isIE,this.isMotionBlurReset&&(this.props.motionBlur=0),this.history=[u.cloneObj(this.props)],this.postVars()}curveToPath(f){var x,S,g,E,A,b,w,y,M,P,N,B;return M=document.createElementNS(u.NS,"path"),y={x:(B=f.start).x+f.shift.x,y:B.x+f.shift.y},x=f.curvature,b=f.shift.x,w=f.shift.y,P=Math.sqrt(b*b+w*w)/100,N=Math.atan(w/b)*(180/Math.PI)+90,f.shift.x<0&&(N+=180),S=(S=u.parseUnit(x.x)).unit==="%"?S.value*P:S.value,A=u.getRadialPoint({center:{x:B.x,y:B.y},radius:S,rotate}),g=(g=u.parseUnit(x.y)).unit==="%"?g.value*P:g.value,E=u.getRadialPoint({center:{x:A.x,y:A.y},radius:g,rotate:N+90}),M.setAttribute("d",`M${B.x},${B.y} Q${E.x},${E.y} ${y.x},${y.y}`),M}postVars(){return this.props.pathStart=u.clamp(this.props.pathStart,0,1),this.props.pathEnd=u.clamp(this.props.pathEnd,this.props.pathStart,1),this.rotate=0,this.speedX=0,this.speedY=0,this.blurX=0,this.blurY=0,this.prevCoords={},this.blurAmount=20,this.props.motionBlur=u.clamp(this.props.motionBlur,0,1),this.onUpdate=this.props.onUpdate,this.o.el?(this.el=this.parseEl(this.props.el),this.props.motionBlur>0&&this.createFilter(),this.path=this.getPath(),this.path.getAttribute("d")?(this.len=this.path.getTotalLength(),this.slicedLen=this.len*(this.props.pathEnd-this.props.pathStart),this.startLen=this.props.pathStart*this.len,this.fill=this.props.fill,this.fill!=null&&(this.container=this.parseEl(this.props.fill.container),this.fillRule=this.props.fill.fillRule||"all",this.getScaler(),this.container!=null)?(this.removeEvent(this.container,"onresize",this.getScaler),this.addEvent(this.container,"onresize",this.getScaler)):void 0):(u.error("Path has no coordinates to work with, aborting"),!0)):(u.error('Missed "el" option. It could be a selector, DOMNode or another module.'),!0)}addEvent(f,x,S){return f.addEventListener(x,S,!1)}removeEvent(f,x,S){return f.removeEventListener(x,S,!1)}createFilter(){var f,x;return f=document.createElement("div"),this.filterID=`filter-${u.getUniqID()}`,f.innerHTML=`<svg id="svg-${this.filterID}"
    style="visibility:hidden; width:0px; height:0px">
  <filter id="${this.filterID}" y="-20" x="-20" width="40" height="40">
    <feOffset
      id="blur-offset" in="SourceGraphic"
      dx="0" dy="0" result="offset2"></feOffset>
    <feGaussianblur
      id="blur" in="offset2"
      stdDeviation="0,0" result="blur2"></feGaussianblur>
    <feMerge>
      <feMergeNode in="SourceGraphic"></feMergeNode>
      <feMergeNode in="blur2"></feMergeNode>
    </feMerge>
  </filter>
</svg>`,x=f.querySelector(`#svg-${this.filterID}`),this.filter=x.querySelector("#blur"),this.filterOffset=x.querySelector("#blur-offset"),document.body.insertBefore(x,document.body.firstChild),this.el.style.filter=`url(#${this.filterID})`,this.el.style[`${u.prefix.css}filter`]=`url(#${this.filterID})`}parseEl(f){return typeof f=="string"?document.querySelector(f):f instanceof HTMLElement?f:f._setProp!=null?(this.isModule=!0,f):void 0}getPath(){return u.parsePath(this.props.path)||(this.props.path.x||this.props.path.y?this.curveToPath({start:{x:0,y:0},shift:{x:this.props.path.x||0,y:this.props.path.y||0},curvature:{x:this.props.curvature.x||this.defaults.curvature.x,y:this.props.curvature.y||this.defaults.curvature.y}}):void 0)}getScaler(){var f,x,S;switch(this.cSize={width:this.container.offsetWidth||0,height:this.container.offsetHeight||0},S=this.path.getPointAtLength(0),f=this.path.getPointAtLength(this.len),x={},this.scaler={},x.width=f.x>=S.x?f.x-S.x:S.x-f.x,x.height=f.y>=S.y?f.y-S.y:S.y-f.y,this.fillRule){case"all":return this.calcWidth(x),this.calcHeight(x);case"width":return this.calcWidth(x),this.scaler.y=this.scaler.x;case"height":return this.calcHeight(x),this.scaler.x=this.scaler.y}}calcWidth(f){return this.scaler.x=this.cSize.width/f.width,!isFinite(this.scaler.x)&&(this.scaler.x=1)}calcHeight(f){return this.scaler.y=this.cSize.height/f.height,!isFinite(this.scaler.y)&&(this.scaler.y=1)}run(f){var x,S;if(f){for(x in this.history[0],f)S=f[x],u.callbacksMap[x]||u.tweenOptionMap[x]?(u.warn(`the property "${x}" property can not be overridden on run yet`),delete f[x]):this.history[0][x]=S;this.tuneOptions(f)}return this.startTween()}createTween(){return this.tween=new h({duration:this.props.duration,delay:this.props.delay,yoyo:this.props.yoyo,repeat:this.props.repeat,easing:this.props.easing,onStart:()=>{var f;return(f=this.props.onStart)!=null?f.apply(this):void 0},onComplete:()=>{var f;return this.props.motionBlur&&this.setBlur({blur:{x:0,y:0},offset:{x:0,y:0}}),(f=this.props.onComplete)!=null?f.apply(this):void 0},onUpdate:f=>this.setProgress(f),onFirstUpdate:(f,x)=>{if(!f)return this.history.length>1&&this.tuneOptions(this.history[0])}}),this.timeline=new m,this.timeline.add(this.tween),!this.props.isRunLess&&this.startTween(),this.props.isPresetPosition&&this.setProgress(0,!0)}startTween(){return setTimeout((()=>{var f;return(f=this.timeline)!=null?f.play():void 0}),1)}setProgress(f,x){var S,g,E,A;return S=this.startLen+(this.props.isReverse?(1-f)*this.slicedLen:f*this.slicedLen),E=(g=this.path.getPointAtLength(S)).x+this.props.offsetX,A=g.y+this.props.offsetY,this._getCurrentRotation(g,S,f),this._setTransformOrigin(f),this._setTransform(E,A,f,x),this.props.motionBlur&&this.makeMotionBlur(E,A)}setElPosition(f,x,S){var g;return g=`translate(${f}px,${x}px) ${this.rotate!==0?`rotate(${this.rotate}deg)`:""} ${this.props.isCompositeLayer&&u.is3d?"translateZ(0)":""}`,u.setPrefixedStyle(this.el,"transform",g)}setModulePosition(f,x){return this.el._setProp({shiftX:`${f}px`,shiftY:`${x}px`,rotate:this.rotate}),this.el._draw()}_getCurrentRotation(f,x,S){var g,E,A,b,w;return E=typeof this.props.transformOrigin=="function",this.props.isRotation||this.props.rotationOffset!=null||E?(A=this.path.getPointAtLength(x-1),b=f.y-A.y,w=f.x-A.x,g=Math.atan(b/w),!isFinite(g)&&(g=0),this.rotate=g*u.RAD_TO_DEG,typeof this.props.rotationOffset!="function"?this.rotate+=this.props.rotationOffset||0:this.rotate=this.props.rotationOffset.call(this,this.rotate,S)):this.rotate=0}_setTransform(f,x,S,g){var E;return this.scaler&&(f*=this.scaler.x,x*=this.scaler.y),E=null,g||(E=typeof this.onUpdate=="function"?this.onUpdate(S,{x:f,y:x,rotate:this.rotate}):void 0),this.isModule?this.setModulePosition(f,x):typeof E!="string"?this.setElPosition(f,x,S):u.setPrefixedStyle(this.el,"transform",E)}_setTransformOrigin(f){var x;if(this.props.transformOrigin)return x=typeof this.props.transformOrigin=="function"?this.props.transformOrigin(this.rotate,f):this.props.transformOrigin,u.setPrefixedStyle(this.el,"transform-origin",x)}makeMotionBlur(f,x){var S,g,E,A,b,w,y;return y=0,b=1,w=1,this.prevCoords.x==null||this.prevCoords.y==null?(this.speedX=0,this.speedY=0):(E=f-this.prevCoords.x,A=x-this.prevCoords.y,E>0&&(b=-1),b<0&&(w=-1),this.speedX=Math.abs(E),this.speedY=Math.abs(A),y=Math.atan(A/E)*(180/Math.PI)+90),S=y-this.rotate,g=this.rotToCoords(S),this.blurX=u.clamp(this.speedX/16*this.props.motionBlur,0,1),this.blurY=u.clamp(this.speedY/16*this.props.motionBlur,0,1),this.setBlur({blur:{x:3*this.blurX*this.blurAmount*Math.abs(g.x),y:3*this.blurY*this.blurAmount*Math.abs(g.y)},offset:{x:3*b*this.blurX*g.x*this.blurAmount,y:3*w*this.blurY*g.y*this.blurAmount}}),this.prevCoords.x=f,this.prevCoords.y=x}setBlur(f){if(!this.isMotionBlurReset)return this.filter.setAttribute("stdDeviation",`${f.blur.x},${f.blur.y}`),this.filterOffset.setAttribute("dx",f.offset.x),this.filterOffset.setAttribute("dy",f.offset.y)}extendDefaults(f){var x,S,g;for(x in S=[],f)g=f[x],S.push(this[x]=g);return S}extendOptions(f){var x,S,g;for(x in S=[],f)g=f[x],S.push(this.props[x]=g);return S}then(f){var x,S,g,E,A;for(S in g={},E=this.history[this.history.length-1])A=E[S],!u.callbacksMap[S]&&!u.tweenOptionMap[S]||S==="duration"?f[S]==null&&(f[S]=A):f[S]==null&&(f[S]=void 0),u.tweenOptionMap[S]&&(g[S]=S!=="duration"||f[S]!=null?f[S]:E[S]);return this.history.push(f),x=this,g.onUpdate=b=>this.setProgress(b),g.onStart=()=>{var b;return(b=this.props.onStart)!=null?b.apply(this):void 0},g.onComplete=()=>{var b;return(b=this.props.onComplete)!=null?b.apply(this):void 0},g.onFirstUpdate=function(){return x.tuneOptions(x.history[this.index])},g.isChained=!f.delay,this.timeline.append(new h(g)),this}tuneOptions(f){return this.extendOptions(f),this.postVars()}rotToCoords(f){var x,S,g;return x=((f%=360)-90)*Math.PI/180,S=Math.cos(x),g=Math.sin(x),{x:1.428571429*(S=S<0?Math.max(S,-.7):Math.min(S,.7)),y:1.428571429*(g=g<0?Math.max(g,-.7):Math.min(g,.7))}}}return _.prototype.defaults={path:null,curvature:{x:"75%",y:"50%"},isCompositeLayer:!0,delay:0,duration:1e3,easing:null,repeat:0,yoyo:!1,onStart:null,onComplete:null,onUpdate:null,offsetX:0,offsetY:0,rotationOffset:null,pathStart:0,pathEnd:1,motionBlur:0,transformOrigin:null,isRotation:!1,isReverse:!1,isRunLess:!1,isPresetPosition:!0},_}).call(this),o.exports=d},785:(o,l,c)=>{var d,m;d=c(623).Z,m=class extends d{_declareDefaults(){return super._declareDefaults(),this._defaults.shape="ellipse"}_draw(){var h,u;return h=this._props.radiusX!=null?this._props.radiusX:this._props.radius,u=this._props.radiusY!=null?this._props.radiusY:this._props.radius,this._setAttrIfChanged("rx",h),this._setAttrIfChanged("ry",u),this._setAttrIfChanged("cx",this._props.width/2),this._setAttrIfChanged("cy",this._props.height/2),super._draw()}_getLength(){var h,u;return h=this._props.radiusX!=null?this._props.radiusX:this._props.radius,u=this._props.radiusY!=null?this._props.radiusY:this._props.radius,2*Math.PI*Math.sqrt((h*h+u*u)/2)}},o.exports=m},158:(o,l,c)=>{var d,m;d=c(623).Z,m=class extends d{_declareDefaults(){return super._declareDefaults(),this._defaults.tag="path"}_draw(){var h,u,p,_,v,f,x;if(super._draw(),this._props,_=this._props.radiusX!=null?this._props.radiusX:this._props.radius,v=this._props.radiusY!=null?this._props.radiusY:this._props.radius,u=_===this._prevRadiusX,p=v===this._prevRadiusY,!u||!p)return h=`M${(f=this._props.width/2)-_},${x=this._props.height/2} L${f+_},${x} M${f},${x-v} L${f},${x+v}`,this.el.setAttribute("d",h),this._prevRadiusX=_,this._prevRadiusY=v}_getLength(){return 2*((this._props.radiusX!=null?this._props.radiusX:this._props.radius)+(this._props.radiusY!=null?this._props.radiusY:this._props.radius))}},o.exports=m},153:(o,l,c)=>{var d,m;d=c(623).Z,m=class extends d{_declareDefaults(){return super._declareDefaults(),this._defaults.tag="path",this._defaults.points=2}_draw(){var h,u,p,_,v,f,x,S,g,E,A,b,w,y,M,P;if(super._draw(),x=this._props,this._props.points&&(S=this._props.radiusX!=null?this._props.radiusX:this._props.radius,g=this._props.radiusY!=null?this._props.radiusY:this._props.radius,_=S===this._prevRadiusX,v=g===this._prevRadiusY,p=x.points===this._prevPoints,!(_&&v&&p))){for(A=this._props.width/2,y=this._props.height/2,b=A-S,w=A+S,h="",P=2*g/(this._props.points-1),M=y-g,u=f=0,E=this._props.points;0<=E?f<E:f>E;u=0<=E?++f:--f)h+=`M${b}, ${y=`${u*P+M}`} L${w}, ${y} `;return this.el.setAttribute("d",h),this._prevPoints=x.points,this._prevRadiusX=S,this._prevRadiusY=g}}_getLength(){return 2*(this._props.radiusX!=null?this._props.radiusX:this._props.radius)}},o.exports=m},786:(o,l,c)=>{var d,m;d=c(623).Z,m=class extends d{_declareDefaults(){return super._declareDefaults(),this._defaults.tag="line"}_draw(){var h,u,p;return h=this._props.radiusX!=null?this._props.radiusX:this._props.radius,u=this._props.width/2,p=this._props.height/2,this._setAttrIfChanged("x1",u-h),this._setAttrIfChanged("x2",u+h),this._setAttrIfChanged("y1",p),this._setAttrIfChanged("y2",p),super._draw()}},o.exports=m},878:(o,l,c)=>{var d,m,h;h=c(52),d=c(623).Z,m=class extends d{_declareDefaults(){return super._declareDefaults(),this._defaults.tag="path",this._defaults.points=3}_draw(){var u,p,_,v,f,x,S,g,E,A,b,w,y,M,P;if(E=this._props,b=this._props.radiusX!=null?this._props.radiusX:this._props.radius,w=this._props.radiusY!=null?this._props.radiusY:this._props.radius,v=b===this._prevRadiusX,f=w===this._prevRadiusY,_=E.points===this._prevPoints,!(v&&f&&_)){for(P=360/this._props.points,this._radialPoints==null?this._radialPoints=[]:this._radialPoints.length=0,p=x=0,y=this._props.points;0<=y?x<y:x>y;p=0<=y?++x:--x)this._radialPoints.push(h.getRadialPoint({radius:this._props.radius,radiusX:this._props.radiusX,radiusY:this._props.radiusY,rotate:p*P,center:{x:E.width/2,y:E.height/2}}));for(u="",p=S=0,g=(M=this._radialPoints).length;S<g;p=++S)u+=`${p===0?"M":"L"}${(A=M[p]).x.toFixed(4)},${A.y.toFixed(4)} `;this._prevPoints=E.points,this._prevRadiusX=b,this._prevRadiusY=w,this.el.setAttribute("d",u+="z")}return super._draw()}_getLength(){return this._getPointsPerimiter(this._radialPoints)}},o.exports=m},979:(o,l,c)=>{var d,m;d=c(623).Z,m=class extends d{_declareDefaults(){return super._declareDefaults(),this._defaults.tag="rect",this._defaults.rx=0,this._defaults.ry=0}_draw(){var h,u,p;return super._draw(),u=(h=this._props).radiusX!=null?h.radiusX:h.radius,p=h.radiusY!=null?h.radiusY:h.radius,this._setAttrIfChanged("width",2*u),this._setAttrIfChanged("height",2*p),this._setAttrIfChanged("x",h.width/2-u),this._setAttrIfChanged("y",h.height/2-p),this._setAttrIfChanged("rx",h.rx),this._setAttrIfChanged("ry",h.ry)}_getLength(){return 2*(2*(this._props.radiusX!=null?this._props.radiusX:this._props.radius)+2*(this._props.radiusY!=null?this._props.radiusY:this._props.radius))}},o.exports=m},806:function(o,l,c){var d,m,h,u,p,_,v,f,x,S,g,E;E=c(52),d=c(623).Z,_=c(854).Z,h=c(785),f=c(786),g=c(322),S=c(979),x=c(878),u=c(158),p=c(472).Z,v=c(153),m=(function(){class A{constructor(){this.addShape=E.bind(this.addShape,this)}getShape(w){return this[w]||E.error(`no "${w}" shape available yet, please choose from this list:`,["circle","line","zigzag","rect","polygon","cross","equal","curve"])}addShape(w,y){return this[w]=y}}return A.prototype.bit=d,A.prototype.custom=_,A.prototype.circle=h,A.prototype.line=f,A.prototype.zigzag=g,A.prototype.rect=S,A.prototype.polygon=x,A.prototype.cross=u,A.prototype.equal=v,A.prototype.curve=p,A}).call(this),o.exports=new m},322:(o,l,c)=>{var d,m;d=c(623).Z,m=class extends d{_declareDefaults(){return super._declareDefaults(),this._defaults.tag="path",this._defaults.points=3}_draw(){var h,u,p,_,v,f,x,S,g,E,A,b,w,y,M,P;if(super._draw(),g=this._props,this._props.points&&(A=this._props.radiusX!=null?this._props.radiusX:this._props.radius,b=this._props.radiusY!=null?this._props.radiusY:this._props.radius,v=A===this._prevRadiusX,f=b===this._prevRadiusY,_=g.points===this._prevPoints,!(v&&f&&_))){for(h=g.width/2-A,u=M=g.height/2,y=2*A/(g.points-1),P=-1,S=-(p=Math.sqrt(y*y+b*b)),E=`M${h}, ${M} `,x=0,w=g.points;0<=w?x<w:x>w;0<=w?++x:--x)E+=`L${h}, ${u} `,h+=y,S+=p,u=P===-1?M-b:M,P=-P;return this._length=S,this.el.setAttribute("d",E),this._prevPoints=g.points,this._prevRadiusX=A,this._prevRadiusY=b}}_getLength(){return this._length}},o.exports=m},247:(o,l)=>{var c,d;d=class{constructor(m={}){this.o=m,window.isAnyResizeEventInited||(this.vars(),this.redefineProto())}vars(){return window.isAnyResizeEventInited=!0,this.allowedProtos=[HTMLDivElement,HTMLFormElement,HTMLLinkElement,HTMLBodyElement,HTMLParagraphElement,HTMLFieldSetElement,HTMLLegendElement,HTMLLabelElement,HTMLButtonElement,HTMLUListElement,HTMLOListElement,HTMLLIElement,HTMLHeadingElement,HTMLQuoteElement,HTMLPreElement,HTMLBRElement,HTMLFontElement,HTMLHRElement,HTMLModElement,HTMLParamElement,HTMLMapElement,HTMLTableElement,HTMLTableCaptionElement,HTMLImageElement,HTMLTableCellElement,HTMLSelectElement,HTMLInputElement,HTMLTextAreaElement,HTMLAnchorElement,HTMLObjectElement,HTMLTableColElement,HTMLTableSectionElement,HTMLTableRowElement],this.timerElements={img:1,textarea:1,input:1,embed:1,object:1,svg:1,canvas:1,tr:1,tbody:1,thead:1,tfoot:1,a:1,select:1,option:1,optgroup:1,dl:1,dt:1,br:1,basefont:1,font:1,col:1,iframe:1}}redefineProto(){var m,h,u;return h=this,(function(){var p,_,v,f;for(v=this.allowedProtos,f=[],m=p=0,_=v.length;p<_;m=++p)(u=v[m]).prototype!=null&&f.push((function(x){return(function(S){var g;g=function(){return this===window&&this===document||arguments[0]==="onresize"&&!this.isAnyResizeEventInited&&h.handleResize({args:arguments,that:this}),S.apply(this,arguments)},x.prototype.addEventListener?x.prototype.addEventListener=g:x.prototype.attachEvent&&(x.prototype.attachEvent=g)})(x.prototype.addEventListener||x.prototype.attachEvent),(function(S){var g;return g=function(){return this.isAnyResizeEventInited=!1,this.iframe&&this.removeChild(this.iframe),S.apply(this,arguments)},x.prototype.removeEventListener?x.prototype.removeEventListener=g:x.prototype.detachEvent?x.prototype.detachEvent=wrappedListener:void 0})(x.prototype.removeEventListener||x.prototype.detachEvent)})(u));return f}).call(this)}handleResize(m){var h,u,p,_,v,f,x;return u=m.that,this.timerElements[u.tagName.toLowerCase()]?this.initTimer(u):(p=document.createElement("iframe"),u.appendChild(p),p.style.width="100%",p.style.height="100%",p.style.position="absolute",p.style.zIndex=-999,p.style.opacity=0,p.style.top=0,p.style.left=0,h=window.getComputedStyle?getComputedStyle(u):u.currentStyle,v=u.style.position==="",f=h.position==="static"&&v,_=h.position===""&&u.style.position==="",(f||_)&&(u.style.position="relative"),(x=p.contentWindow)!=null&&(x.onresize=S=>this.dispatchEvent(u)),u.iframe=p),u.isAnyResizeEventInited=!0}initTimer(m){var h,u;return u=0,h=0,this.interval=setInterval((()=>{var p,_;if(_=m.offsetWidth,p=m.offsetHeight,_!==u||p!==h)return this.dispatchEvent(m),u=_,h=p}),this.o.interval||62.5)}dispatchEvent(m){var h;return document.createEvent?((h=document.createEvent("HTMLEvents")).initEvent("onresize",!1,!1),m.dispatchEvent(h)):!!document.createEventObject&&(h=document.createEventObject(),m.fireEvent("onresize",h))}destroy(){var m,h,u,p,_,v;for(clearInterval(this.interval),this.interval=null,window.isAnyResizeEventInited=!1,v=[],m=h=0,u=(_=this.allowedProtos).length;h<u;m=++h)(p=_[m]).prototype!=null&&v.push((function(f){return f.prototype.addEventListener||f.prototype.attachEvent,f.prototype.addEventListener?f.prototype.addEventListener=Element.prototype.addEventListener:f.prototype.attachEvent&&(f.prototype.attachEvent=Element.prototype.attachEvent),f.prototype.removeEventListener?f.prototype.removeEventListener=Element.prototype.removeEventListener:f.prototype.detachEvent?f.prototype.detachEvent=Element.prototype.detachEvent:void 0})(p));return v}},(c=(function(){return new d}).apply(l,[]))===void 0||(o.exports=c)},326:(o,l,c)=>{function d(m){if(m===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return m}c.d(l,{Z:()=>d})},671:(o,l,c)=>{function d(m,h){if(!(m instanceof h))throw new TypeError("Cannot call a class as a function")}c.d(l,{Z:()=>d})},144:(o,l,c)=>{c.d(l,{Z:()=>h});var d=c(142);function m(u,p){for(var _=0;_<p.length;_++){var v=p[_];v.enumerable=v.enumerable||!1,v.configurable=!0,"value"in v&&(v.writable=!0),Object.defineProperty(u,(0,d.Z)(v.key),v)}}function h(u,p,_){return p&&m(u.prototype,p),_&&m(u,_),Object.defineProperty(u,"prototype",{writable:!1}),u}},752:(o,l,c)=>{c.d(l,{Z:()=>m});var d=c(120);function m(){return m=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(h,u,p){var _=(function(f,x){for(;!Object.prototype.hasOwnProperty.call(f,x)&&(f=(0,d.Z)(f))!==null;);return f})(h,u);if(_){var v=Object.getOwnPropertyDescriptor(_,u);return v.get?v.get.call(arguments.length<3?h:p):v.value}},m.apply(this,arguments)}},120:(o,l,c)=>{function d(m){return d=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(h){return h.__proto__||Object.getPrototypeOf(h)},d(m)}c.d(l,{Z:()=>d})},340:(o,l,c)=>{function d(h,u){return d=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(p,_){return p.__proto__=_,p},d(h,u)}function m(h,u){if(typeof u!="function"&&u!==null)throw new TypeError("Super expression must either be null or a function");h.prototype=Object.create(u&&u.prototype,{constructor:{value:h,writable:!0,configurable:!0}}),Object.defineProperty(h,"prototype",{writable:!1}),u&&d(h,u)}c.d(l,{Z:()=>m})},963:(o,l,c)=>{c.d(l,{Z:()=>h});var d=c(2),m=c(326);function h(u,p){if(p&&((0,d.Z)(p)==="object"||typeof p=="function"))return p;if(p!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return(0,m.Z)(u)}},142:(o,l,c)=>{c.d(l,{Z:()=>m});var d=c(2);function m(h){var u=(function(p,_){if((0,d.Z)(p)!=="object"||p===null)return p;var v=p[Symbol.toPrimitive];if(v!==void 0){var f=v.call(p,_);if((0,d.Z)(f)!=="object")return f;throw new TypeError("@@toPrimitive must return a primitive value.")}return(_==="string"?String:Number)(p)})(h,"string");return(0,d.Z)(u)==="symbol"?u:String(u)}},2:(o,l,c)=>{function d(m){return d=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(h){return typeof h}:function(h){return h&&typeof Symbol=="function"&&h.constructor===Symbol&&h!==Symbol.prototype?"symbol":typeof h},d(m)}c.d(l,{Z:()=>d})}},i={};function s(o){var l=i[o];if(l!==void 0)return l.exports;var c=i[o]={exports:{}};return n[o].call(c.exports,c,c.exports,s),c.exports}s.n=o=>{var l=o&&o.__esModule?()=>o.default:()=>o;return s.d(l,{a:l}),l},s.d=(o,l)=>{for(var c in l)s.o(l,c)&&!s.o(o,c)&&Object.defineProperty(o,c,{enumerable:!0,get:l[c]})},s.o=(o,l)=>Object.prototype.hasOwnProperty.call(o,l);var a={};return(()=>{s.d(a,{default:()=>mt});var o=s(52),l=s.n(o),c=s(806),d=s.n(c),m=s(671),h=s(144),u=s(340),p=s(963),_=s(120),v=s(342),f=s(142);function x(rt,F,I){return(F=(0,f.Z)(F))in rt?Object.defineProperty(rt,F,{value:I,enumerable:!0,configurable:!0,writable:!0}):rt[F]=I,rt}var S=s(752),g=s(755),E=s(973);function A(rt){var F=(function(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch{return!1}})();return function(){var I,T=(0,_.Z)(rt);if(F){var C=(0,_.Z)(this).constructor;I=Reflect.construct(T,arguments,C)}else I=T.apply(this,arguments);return(0,p.Z)(this,I)}}const b=(function(rt){(0,u.Z)(I,rt);var F=A(I);function I(){var T,C=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return(0,m.Z)(this,I),(T=F.call(this,C))._transformTweenOptions(),!T._o.isTweenLess&&T._makeTween(),!T._o.isTimelineLess&&T._makeTimeline(),T}return(0,h.Z)(I,[{key:"play",value:function(){return this.timeline.play.apply(this.timeline,arguments),this}},{key:"playBackward",value:function(){return this.timeline.playBackward.apply(this.timeline,arguments),this}},{key:"pause",value:function(){return this.timeline.pause.apply(this.timeline,arguments),this}},{key:"stop",value:function(){return this.timeline.stop.apply(this.timeline,arguments),this}},{key:"reset",value:function(){return this.timeline.reset.apply(this.timeline,arguments),this}},{key:"replay",value:function(){return this.timeline.replay.apply(this.timeline,arguments),this}},{key:"replayBackward",value:function(){return this.timeline.replayBackward.apply(this.timeline,arguments),this}},{key:"resume",value:function(){return this.timeline.resume.apply(this.timeline,arguments),this}},{key:"setProgress",value:function(){return this.timeline.setProgress.apply(this.timeline,arguments),this}},{key:"setSpeed",value:function(){return this.timeline.setSpeed.apply(this.timeline,arguments),this}},{key:"_transformTweenOptions",value:function(){}},{key:"_makeTween",value:function(){this._o.callbacksContext=this._o.callbacksContext||this,this.tween=new g.Z(this._o),this._o.isTimelineLess&&(this.timeline=this.tween)}},{key:"_makeTimeline",value:function(){this._o.timeline=this._o.timeline||{},this._o.timeline.callbacksContext=this._o.callbacksContext||this,this.timeline=new v.Z(this._o.timeline),this._isTimeline=!0,this.tween&&this.timeline.add(this.tween)}}]),I})(E.Z);function w(rt){var F=(function(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch{return!1}})();return function(){var I,T=(0,_.Z)(rt);if(F){var C=(0,_.Z)(this).constructor;I=Reflect.construct(T,arguments,C)}else I=T.apply(this,arguments);return(0,p.Z)(this,I)}}var y=(function(rt){(0,u.Z)(I,rt);var F=w(I);function I(){return(0,m.Z)(this,I),F.apply(this,arguments)}return(0,h.Z)(I,[{key:"then",value:function(T){if(T==null||!Object.keys(T).length)return 1;var C=this._history[this._history.length-1],U=this._mergeThenOptions(C,T);this._resetMergedFlags(U);var R=new this.constructor(U);return R._masterModule=this,this._modules.push(R),this.timeline.append(R),this}},{key:"_resetMergedFlags",value:function(T){return T.isTimelineLess=!0,T.isShowStart=!1,T.isRefreshState=!1,T.callbacksContext=this._props.callbacksContext||this,T.prevChainModule=l().getLastItem(this._modules),T.masterModule=this,T}},{key:"_vars",value:function(){(0,S.Z)((0,_.Z)(I.prototype),"_vars",this).call(this),this._masterModule=this._o.masterModule,this._isChained=!!this._masterModule;var T=l().cloneObj(this._props);for(var C in this._arrayPropertyMap)if(this._o[C]){var U=this._parsePreArrayProperty(C,this._o[C]);T[C]=U}this._history=[T],this._modules=[this],this._nonMergeProps={shape:1}}},{key:"_mergeThenOptions",value:function(T,C){var U={};return this._mergeStartLoop(U,T),this._mergeEndLoop(U,T,C),this._history.push(U),U}},{key:"_checkStartValue",value:function(T,C){return C}},{key:"_mergeStartLoop",value:function(T,C){for(var U in C){var R=C[U];C[U]!=null&&(l().isTweenProp(U)&&U!=="duration"||(this._isDelta(R)?T[U]=l().getDeltaEnd(R):T[U]=R))}}},{key:"_mergeEndLoop",value:function(T,C,U){for(var R in U)if(R!="parent"){var Z=U[R],H=C[R]!=null?C[R]:this._defaults[R];if(H=this._checkStartValue(R,H),Z!=null){var J=R==="radiusX"||R==="radiusY";J&&H==null&&(H=C.radius),(J=R==="scaleX"||R==="scaleY")&&H==null&&(H=C.scale),T[R]=this._mergeThenProperty(R,H,Z)}}else T[R]=U[R]}},{key:"_mergeThenProperty",value:function(T,C,U){var R,Z,H=typeof U=="boolean";if(l().isTweenProp(T)||this._nonMergeProps[T]||H)return U;if(l().isObject(U)&&U.to!=null&&(R=U.curve,Z=U.easing,U=U.to),this._isDelta(U))return this._parseDeltaValues(T,U);var J,lt,pt=this._parsePreArrayProperty(T,U);return this._isDelta(C)?(x(J={},l().getDeltaEnd(C),pt),x(J,"easing",Z),x(J,"curve",R),J):(x(lt={},C,pt),x(lt,"easing",Z),x(lt,"curve",R),lt)}},{key:"_getArrayLength",value:function(T){return l().isArray(T)?T.length:-1}},{key:"_isDelta",value:function(T){var C=l().isObject(T);return!(!(C=C&&!T.unit)||l().isArray(T)||l().isDOM(T))}},{key:"_isFirstInChain",value:function(){return!this._masterModule}},{key:"_isLastInChain",value:function(){var T=this._masterModule;return T?this===l().getLastItem(T._modules):this._modules.length===1}}]),I})(b);const M=y;function P(rt){var F=(function(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch{return!1}})();return function(){var I,T=(0,_.Z)(rt);if(F){var C=(0,_.Z)(this).constructor;I=Reflect.construct(T,arguments,C)}else I=T.apply(this,arguments);return(0,p.Z)(this,I)}}var N=(function(rt){(0,u.Z)(I,rt);var F=P(I);function I(){return(0,m.Z)(this,I),F.apply(this,arguments)}return(0,h.Z)(I,[{key:"tune",value:function(T){if(T&&Object.keys(T).length){for(var C in this._transformHistory(T),this._tuneNewOptions(T),this._history[0]=l().cloneObj(this._props),this._arrayPropertyMap)T[C]!=null&&(this._history[0][C]=this._preparsePropValue(C,T[C]));this._tuneSubModules(),this._resetTweens()}return this}},{key:"generate",value:function(){return this.tune(this._o)}},{key:"_transformHistory",value:function(T){for(var C in T){var U=T[C];this._transformHistoryFor(C,this._preparsePropValue(C,U))}}},{key:"_transformHistoryFor",value:function(T,C){for(var U=0;U<this._history.length&&(C=this._transformHistoryRecord(U,T,C))!=null;U++);}},{key:"_transformHistoryRecord",value:function(T,C,U,R,Z){if(U==null)return null;R=R??this._history[T],Z=Z??this._history[T+1];var H=R[C],J=Z==null?null:Z[C];if(T===0){if(R[C]=U,l().isTweenProp(C)&&C!=="duration")return null;var lt=this._isRewriteNext(H,J),pt=this._isDelta(U)?l().getDeltaEnd(U):U;return lt?pt:null}return this._isDelta(H)?(R[C]=x({},U,l().getDeltaEnd(H)),null):(R[C]=U,this._isRewriteNext(H,J)?U:null)}},{key:"_isRewriteNext",value:function(T,C){if(C==null&&T!=null)return!1;var U=T===C,R=this._isDelta(C),Z=!1,H=!1;return this._isDelta(T)&&R?l().getDeltaEnd(T)==l().getDeltaStart(C)&&(H=!0):R&&(Z=l().getDeltaStart(C)==="".concat(T)),U||Z||H}},{key:"_tuneSubModules",value:function(){for(var T=1;T<this._modules.length;T++)this._modules[T]._tuneNewOptions(this._history[T])}},{key:"_resetTweens",value:function(){var T=0,C=this.timeline._timelines;if(C!=null){for(var U=0;U<C.length;U++){var R=C[U],Z=C[U-1];T+=Z?Z._props.repeatTime:0,this._resetTween(R,this._history[U],T)}this.timeline._setProp(this._props.timeline),this.timeline._recalcTotalDuration()}}},{key:"_resetTween",value:function(T,C){var U=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0;C.shiftTime=U,T._setProp(C)}}]),I})(M);const B=N;function Y(rt){var F=(function(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch{return!1}})();return function(){var I,T=(0,_.Z)(rt);if(F){var C=(0,_.Z)(this).constructor;I=Reflect.construct(T,arguments,C)}else I=T.apply(this,arguments);return(0,p.Z)(this,I)}}var j=(function(rt){(0,u.Z)(I,rt);var F=Y(I);function I(T,C){var U;return(0,m.Z)(this,I),U=F.call(this),(0,p.Z)(U,U._init(T,C))}return(0,h.Z)(I,[{key:"then",value:function(T){if(T==null)return this;for(var C=0;C<this._modules.length;C++)this._modules[C].then(this._getOptionByIndex(C,T));return this.timeline._recalcTotalDuration(),this}},{key:"tune",value:function(T){if(T==null)return this;for(var C=0;C<this._modules.length;C++)this._modules[C].tune(this._getOptionByIndex(C,T));return this.timeline._recalcTotalDuration(),this}},{key:"generate",value:function(){for(var T=0;T<this._modules.length;T++)this._modules[T].generate();return this.timeline._recalcTotalDuration(),this}},{key:"_getOptionByMod",value:function(T,C,U){var R=U[T];R+""!="[object NodeList]"&&R+""!="[object HTMLCollection]"||(R=Array.prototype.slice.call(R,0));var Z=l().isArray(R)?R[C%R.length]:R;return l().parseIfStagger(Z,C)}},{key:"_getOptionByIndex",value:function(T,C){var U=this,R={};return Object.keys(C).forEach((function(Z){return R[Z]=U._getOptionByMod(Z,T,C)})),R}},{key:"_getChildQuantity",value:function(T,C){if(typeof T=="number")return T;var U=C[T];return l().isArray(U)||U+""=="[object NodeList]"?U.length:U+""=="[object HTMLCollection]"?Array.prototype.slice.call(U,0).length:U instanceof HTMLElement||typeof U=="string"?1:void 0}},{key:"_init",value:function(T,C){var U=this._getChildQuantity(T.quantifier||"el",T);this._createTimeline(T),this._modules=[];for(var R=0;R<U;R++){var Z=this._getOptionByIndex(R,T);Z.isRunLess=!0,Z.index=R;var H=new C(Z);this._modules.push(H),this.timeline.add(H)}return this}},{key:"_createTimeline",value:function(){var T=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};this.timeline=new v.Z(T.timeline)}},{key:"_makeTween",value:function(){}},{key:"_makeTimeline",value:function(){}}]),I})(B),K=s(47),$=s(283),G=s.n($);function Q(rt){var F=(function(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch{return!1}})();return function(){var I,T=(0,_.Z)(rt);if(F){var C=(0,_.Z)(this).constructor;I=Reflect.construct(T,arguments,C)}else I=T.apply(this,arguments);return(0,p.Z)(this,I)}}var k=(function(rt){(0,u.Z)(I,rt);var F=Q(I);function I(){return(0,m.Z)(this,I),F.apply(this,arguments)}return(0,h.Z)(I,[{key:"_declareDefaults",value:function(){this._defaults={parent:document.body,className:"",shape:"circle",stroke:"transparent",strokeOpacity:1,strokeLinecap:"",strokeWidth:2,strokeDasharray:0,strokeDashoffset:0,fill:"deeppink",fillOpacity:1,isSoftHide:!0,isForce3d:!1,left:"50%",top:"50%",x:0,y:0,rotate:0,scale:1,scaleX:null,scaleY:null,origin:"50% 50%",opacity:1,rx:0,ry:0,points:3,radius:50,radiusX:null,radiusY:null,isShowStart:!1,isShowEnd:!0,isRefreshState:!0,duration:400,width:null,height:null,isWithShape:!0,callbacksContext:this}}},{key:"tune",value:function(T){return(0,S.Z)((0,_.Z)(I.prototype),"tune",this).call(this,T),this._getMaxSizeInChain(),this}},{key:"then",value:function(T){return(0,S.Z)((0,_.Z)(I.prototype),"then",this).call(this,T),this._getMaxSizeInChain(),this}},{key:"_vars",value:function(){return(0,S.Z)((0,_.Z)(I.prototype),"_vars",this).call(this),this._lastSet={},this._prevChainModule=this._o.prevChainModule,this.isForeign=!!this._o.ctx,this.isForeignBit=!!this._o.shape}},{key:"_render",value:function(){return this._isRendered||this._isChained?this._isChained&&(this.el=this._masterModule.el,this.shapeModule=this._masterModule.shapeModule):(this.el=document.createElement("div"),this.el.setAttribute("data-name","mojs-shape"),this.el.setAttribute("class",this._props.className),this._createShape(),this._props.parent.appendChild(this.el),this._setElStyles(),this._setProgress(0,0),this._props.isShowStart?this._show():this._hide(),this._isRendered=!0),this}},{key:"_setElStyles",value:function(){if(this.el){var T=this._props,C=this.el.style,U=T.shapeWidth,R=T.shapeHeight;if(C.position="absolute",this._setElSizeStyles(U,R),T.isForce3d){var Z="backface-visibility";C["".concat(Z)]="hidden",C["".concat(l().prefix.css).concat(Z)]="hidden"}}}},{key:"_setElSizeStyles",value:function(T,C){var U=this.el.style;U.width="".concat(T,"px"),U.height="".concat(C,"px"),U["margin-left"]="".concat(-T/2,"px"),U["margin-top"]="".concat(-C/2,"px")}},{key:"_draw",value:function(){if(this.shapeModule){var T=this._props,C=this.shapeModule._props;C.rx=T.rx,C.ry=T.ry,C.stroke=T.stroke,C["stroke-width"]=T.strokeWidth,C["stroke-opacity"]=T.strokeOpacity,C["stroke-dasharray"]=T.strokeDasharray,C["stroke-dashoffset"]=T.strokeDashoffset,C["stroke-linecap"]=T.strokeLinecap,C.fill=T.fill,C["fill-opacity"]=T.fillOpacity,C.radius=T.radius,C.radiusX=T.radiusX,C.radiusY=T.radiusY,C.points=T.points,this.shapeModule._draw(),this._drawEl()}}},{key:"_drawEl",value:function(){if(this.el==null)return!0;var T=this._props,C=this.el.style;if(this._isPropChanged("opacity")&&(C.opacity=T.opacity),!this.isForeign){this._isPropChanged("left")&&(C.left=T.left),this._isPropChanged("top")&&(C.top=T.top);var U=this._isPropChanged("x"),R=this._isPropChanged("y"),Z=U||R,H=this._isPropChanged("scaleX"),J=this._isPropChanged("scaleY"),lt=this._isPropChanged("scale"),pt=this._isPropChanged("rotate");if(lt=lt||H||J,Z||lt||pt){var Ft=this._fillTransform();C["".concat(l().prefix.css,"transform")]=Ft,C.transform=Ft}if(this._isPropChanged("origin")||this._deltas.origin){var oe=this._fillOrigin();C["".concat(l().prefix.css,"transform-origin")]=oe,C["transform-origin"]=oe}}}},{key:"_isPropChanged",value:function(T){return this._lastSet[T]==null&&(this._lastSet[T]={}),this._lastSet[T].value!==this._props[T]&&(this._lastSet[T].value=this._props[T],!0)}},{key:"_tuneNewOptions",value:function(T){if((0,S.Z)((0,_.Z)(I.prototype),"_tuneNewOptions",this).call(this,T),T==null||!Object.keys(T).length)return 1;this._setElStyles()}},{key:"_getMaxRadius",value:function(T){var C;return C=this._getRadiusSize("radius"),this._getRadiusSize(T,C)}},{key:"_increaseSizeWithEasing",value:function(){var T=this._props,C=this._o.easing;switch(C&&typeof C=="string"&&C.toLowerCase()){case"elastic.out":case"elastic.inout":T.size*=1.25;break;case"back.out":case"back.inout":T.size*=1.1}}},{key:"_getRadiusSize",value:function(T){var C=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,U=this._deltas[T];return U!=null?Math.max(Math.abs(U.end),Math.abs(U.start)):this._props[T]!=null?parseFloat(this._props[T]):C}},{key:"_getShapeSize",value:function(){var T=this._props,C=this._getMaxStroke();T.shapeWidth=T.width!=null?T.width:2*this._getMaxRadius("radiusX")+C,T.shapeHeight=T.height!=null?T.height:2*this._getMaxRadius("radiusY")+C}},{key:"_createShape",value:function(){if(this._getShapeSize(),this._props.isWithShape){var T=this._props,C=d().getShape(this._props.shape);this.shapeModule=new C({width:T.shapeWidth,height:T.shapeHeight,parent:this.el})}}},{key:"_getMaxSizeInChain",value:function(){for(var T=0,C=0,U=0;U<this._modules.length;U++)this._modules[U]._getShapeSize(),T=Math.max(T,this._modules[U]._props.shapeWidth),C=Math.max(C,this._modules[U]._props.shapeHeight);this.shapeModule&&this.shapeModule._setSize(T,C),this._setElSizeStyles(T,C)}},{key:"_getMaxStroke",value:function(){var T=this._props,C=this._deltas.strokeWidth;return C!=null?Math.max(C.start,C.end):T.strokeWidth}},{key:"_setProgress",value:function(T,C){E.Z.prototype._setProgress.call(this,T,C),this._draw(T)}},{key:"_applyCallbackOverrides",value:function(T){var C=this,U=this._props;T.callbackOverrides={onUpdate:function(R,Z){return C._setProgress(R,Z)},onStart:function(R){C._isChained||(R?C._show():U.isShowStart||C._hide())},onComplete:function(R){C._isLastInChain()&&(R?U.isShowEnd||C._hide():C._show())},onRefresh:function(R){U.isRefreshState&&R&&C._refreshBefore()}}}},{key:"_transformTweenOptions",value:function(){this._applyCallbackOverrides(this._o)}},{key:"_fillTransform",value:function(){var T=this._props,C=T.scaleX!=null?T.scaleX:T.scale,U=T.scaleY!=null?T.scaleY:T.scale,R="".concat(C,", ").concat(U);return"translate(".concat(T.x,", ").concat(T.y,") rotate(").concat(T.rotate,"deg) scale(").concat(R,")")}},{key:"_fillOrigin",value:function(){for(var T=this._props,C="",U=0;U<T.origin.length;U++)C+="".concat(T.origin[U].string," ");return C}},{key:"_refreshBefore",value:function(){this._setProgress(this.tween._props.easing(0),0),this._props.isShowStart?this._show():this._hide()}},{key:"_showByTransform",value:function(){this._lastSet.scale=null,this._drawEl()}}]),I})(B);const ht=k;function Et(rt){var F=(function(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch{return!1}})();return function(){var I,T=(0,_.Z)(rt);if(F){var C=(0,_.Z)(this).constructor;I=Reflect.construct(T,arguments,C)}else I=T.apply(this,arguments);return(0,p.Z)(this,I)}}const Vt=(function(rt){(0,u.Z)(I,rt);var F=Et(I);function I(){return(0,m.Z)(this,I),F.apply(this,arguments)}return(0,h.Z)(I,[{key:"_declareDefaults",value:function(){(0,S.Z)((0,_.Z)(I.prototype),"_declareDefaults",this).call(this),this._defaults.isSwirl=!0,this._defaults.swirlSize=10,this._defaults.swirlFrequency=3,this._defaults.pathScale=1,this._defaults.degreeShift=0,this._defaults.radius=5,this._defaults.x=0,this._defaults.y=0,this._defaults.scale={1:0},this._defaults.direction=1}},{key:"_extendDefaults",value:function(){(0,S.Z)((0,_.Z)(I.prototype),"_extendDefaults",this).call(this),this._calcPosData()}},{key:"_tuneNewOptions",value:function(T){T!=null&&((0,S.Z)((0,_.Z)(I.prototype),"_tuneNewOptions",this).call(this,T),T.x==null&&T.y==null||this._calcPosData())}},{key:"_calcPosData",value:function(){var T=this._getPosValue("x"),C=this._getPosValue("y"),U=90+Math.atan(C.delta/T.delta||0)*l().RAD_TO_DEG;this._posData={radius:Math.sqrt(T.delta*T.delta+C.delta*C.delta),rotate:T.delta<0?U+180:U,x:T,y:C}}},{key:"_getPosValue",value:function(T){var C=this._deltas[T];if(C)return delete this._deltas[T],{start:C.start.value,end:C.end.value,delta:C.delta,units:C.end.unit};var U=l().parseUnit(this._props[T]);return{start:U.value,end:U.value,delta:0,units:U.unit}}},{key:"_setProgress",value:function(T,C){this._progress=T,this._calcCurrentProps(T,C),this._calcSwirlXY(T),this._draw(T)}},{key:"_calcSwirlXY",value:function(T){var C=this._props,U=this._posData.rotate+C.degreeShift,R=l().getRadialPoint({rotate:C.isSwirl?U+this._getSwirl(T):U,radius:T*this._posData.radius*C.pathScale,center:{x:this._posData.x.start,y:this._posData.y.start}}),Z=R.x,H=R.y,J=1e-6;Z>0&&Z<J&&(Z=J),H>0&&H<J&&(H=J),Z<0&&Z>-1e-6&&(Z=-1e-6),H<0&&H>-1e-6&&(H=-1e-6),C.x=this._o.ctx?Z:"".concat(Z).concat(this._posData.x.units),C.y=this._o.ctx?H:"".concat(H).concat(this._posData.y.units)}},{key:"_getSwirl",value:function(T){var C=this._props;return C.direction*C.swirlSize*Math.sin(C.swirlFrequency*T)}},{key:"_draw",value:function(){var T=this._props.isWithShape?"_draw":"_drawEl";ht.prototype[T].call(this)}}]),I})(ht);function nt(rt){var F=(function(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch{return!1}})();return function(){var I,T=(0,_.Z)(rt);if(F){var C=(0,_.Z)(this).constructor;I=Reflect.construct(T,arguments,C)}else I=T.apply(this,arguments);return(0,p.Z)(this,I)}}var ut=(function(rt){(0,u.Z)(I,rt);var F=nt(I);function I(){return(0,m.Z)(this,I),F.apply(this,arguments)}return(0,h.Z)(I,[{key:"_declareDefaults",value:function(){this._defaults={count:5,degree:360,radius:{0:50},radiusX:null,radiusY:null,width:0,height:0}}},{key:"then",value:function(T){this._removeTweenProperties(T);var C=this._masterThen(T),U=this._childThen(T);return this._setSwirlDuration(C,this._calcPackTime(U)),this.timeline._recalcTotalDuration(),this}},{key:"tune",value:function(T){return T==null||(this._saveTimelineOptions(T),this.timeline._setProp(this._timelineOptions),this._removeTweenProperties(T),this._tuneNewOptions(T),this.masterSwirl.tune(T),this._tuneSwirls(T),this._recalcModulesTime()),this}},{key:"_extendDefaults",value:function(){this._removeTweenProperties(this._o),(0,S.Z)((0,_.Z)(I.prototype),"_extendDefaults",this).call(this)}},{key:"_removeTweenProperties",value:function(T){for(var C in l().tweenOptionMap)this._defaults[C]==null&&delete T[C]}},{key:"_recalcModulesTime",value:function(){for(var T=this.masterSwirl._modules,C=this._swirls,U=0,R=0;R<T.length;R++){var Z=T[R].tween,H=this._calcPackTime(C[R]);Z._setProp({duration:H,shiftTime:U}),U+=H}this.timeline._recalcTotalDuration()}},{key:"_tuneSwirls",value:function(T){for(var C=this._swirls[0],U=0;U<C.length;U++){var R=C[U],Z=this._getChildOption(T||{},U),H=Z.degreeShift!=null;H||(Z.degreeShift=this._swirls[0][U]._props.degreeShift),this._addBurstProperties(Z,U),H||delete Z.degreeShift,R.tune(Z),this._refreshBurstOptions(R._modules,U)}}},{key:"_refreshBurstOptions",value:function(T,C){for(var U=1;U<T.length;U++){var R=T[U],Z={};this._addBurstProperties(Z,C,U),R._tuneNewOptions(Z)}}},{key:"_masterThen",value:function(T){this.masterSwirl.then(T);var C=l().getLastItem(this.masterSwirl._modules);return this._masterSwirls.push(C),C}},{key:"_childThen",value:function(T){for(var C=this._swirls[0],U=[],R=0;R<C.length;R++){var Z=this._getChildOption(T,R),H=C[R];Z.parent=this.el,this._addBurstProperties(Z,R,this._masterSwirls.length-1),H.then(Z),U.push(l().getLastItem(H._modules))}return this._swirls[this._masterSwirls.length-1]=U,U}},{key:"_vars",value:function(){(0,S.Z)((0,_.Z)(I.prototype),"_vars",this).call(this),this._bufferTimeline=new v.Z}},{key:"_render",value:function(){this._o.isWithShape=!1,this._o.isSwirl=this._props.isSwirl,this._o.callbacksContext=this,this._saveTimelineOptions(this._o),this.masterSwirl=new ft(this._o),this._masterSwirls=[this.masterSwirl],this.el=this.masterSwirl.el,this._renderSwirls()}},{key:"_renderSwirls",value:function(){for(var T=this._props,C=[],U=0;U<T.count;U++){var R=this._getChildOption(this._o,U);C.push(new vt(this._addOptionalProps(R,U)))}this._swirls={0:C},this._setSwirlDuration(this.masterSwirl,this._calcPackTime(C))}},{key:"_saveTimelineOptions",value:function(T){this._timelineOptions=T.timeline,delete T.timeline}},{key:"_calcPackTime",value:function(T){for(var C=0,U=0;U<T.length;U++){var R=T[U].tween._props;C=Math.max(R.repeatTime/R.speed,C)}return C}},{key:"_setSwirlDuration",value:function(T,C){T.tween._setProp("duration",C),T.timeline&&T.timeline._recalcTotalDuration&&T.timeline._recalcTotalDuration()}},{key:"_getChildOption",value:function(T,C){var U={};for(var R in T.children)U[R]=this._getPropByMod(R,C,T.children);return U}},{key:"_getPropByMod",value:function(T,C){var U=(arguments.length>2&&arguments[2]!==void 0?arguments[2]:{})[T];return l().isArray(U)?U[C%U.length]:U}},{key:"_addOptionalProps",value:function(T,C){return T.index=C,T.parent=this.masterSwirl.el,this._addBurstProperties(T,C),T}},{key:"_addBurstProperties",value:function(T,C,U){var R=this._index;this._index=C;var Z=this._parseProperty("degreeShift",T.degreeShift||0);this._index=R;var H=this._props,J=H.degree%360==0?H.count:H.count-1||1,lt=H.degree/J,pt=this._getSidePoint("start",C*lt+Z,U),Ft=this._getSidePoint("end",C*lt+Z,U);T.x=this._getDeltaFromPoints("x",pt,Ft),T.y=this._getDeltaFromPoints("y",pt,Ft),T.rotate=this._getBitRotation(T.rotate||0,Z,C)}},{key:"_getBitRotation",value:function(){var T=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0,C=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,U=arguments.length>2?arguments[2]:void 0,R=this._props,Z=R.degree%360==0?R.count:R.count-1||1,H=U*(R.degree/Z)+90;if(H+=C,this._isDelta(T)){var J={},lt=Object.keys(T)[0],pt=T[lt];lt=l().parseStringOption(lt,U),pt=l().parseStringOption(pt,U),J[parseFloat(lt)+H]=parseFloat(pt)+H,T=J}else T+=H;return T}},{key:"_getSidePoint",value:function(T,C,U){var R=this._getSideRadius(T,U);return l().getRadialPoint({radius:R.radius,radiusX:R.radiusX,radiusY:R.radiusY,rotate:C,center:{x:0,y:0}})}},{key:"_getSideRadius",value:function(T,C){return{radius:this._getRadiusByKey("radius",T,C),radiusX:this._getRadiusByKey("radiusX",T,C),radiusY:this._getRadiusByKey("radiusY",T,C)}}},{key:"_getRadiusByKey",value:function(T,C){var U=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,R=this._masterSwirls[U],Z=R._deltas,H=R._props;return Z[T]!=null?Z[T][C]:H[T]!=null?H[T]:void 0}},{key:"_getDeltaFromPoints",value:function(T,C,U){var R={};return C[T]===U[T]?R=C[T]:R[C[T]]=U[T],R}},{key:"_makeTimeline",value:function(){this._o.timeline=this._timelineOptions,(0,S.Z)((0,_.Z)(I.prototype),"_makeTimeline",this).call(this),this.timeline.add(this.masterSwirl,this._swirls[0])}},{key:"_makeTween",value:function(){}},{key:"_hide",value:function(){}},{key:"_show",value:function(){}}]),I})(B),vt=(function(rt){(0,u.Z)(I,rt);var F=nt(I);function I(){return(0,m.Z)(this,I),F.apply(this,arguments)}return(0,h.Z)(I,[{key:"_declareDefaults",value:function(){(0,S.Z)((0,_.Z)(I.prototype),"_declareDefaults",this).call(this),this._defaults.isSwirl=!1,this._o.duration=this._o.duration!=null?this._o.duration:700}},{key:"_calcSwirlXY",value:function(T){var C=this._props.degreeShift;this._props.degreeShift=0,(0,S.Z)((0,_.Z)(I.prototype),"_calcSwirlXY",this).call(this,T),this._props.degreeShift=C}}]),I})(Vt),ft=(function(rt){(0,u.Z)(I,rt);var F=nt(I);function I(){return(0,m.Z)(this,I),F.apply(this,arguments)}return(0,h.Z)(I,[{key:"_declareDefaults",value:function(){(0,S.Z)((0,_.Z)(I.prototype),"_declareDefaults",this).call(this),this._defaults.scale=1,this._defaults.width=0,this._defaults.height=0,this._defaults.radius={25:75}}}]),I})(vt);ut.ChildSwirl=vt,ut.MainSwirl=ft;const Ct=ut;var Dt=(function(){function rt(){var F=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(0,m.Z)(this,rt),this._o=F,this._createTween(F.tweenOptions),!this._o.isChained&&this.refresh(!0)}return(0,h.Z)(rt,[{key:"refresh",value:function(F){this._previousValues=[];for(var I=this._o.deltas,T=0;T<I.length;T++){var C=I[T].name;this._previousValues.push({name:C,value:this._o.props[C]})}return this.tween._refresh(F),this}},{key:"restore",value:function(){for(var F=this._previousValues,I=0;I<F.length;I++){var T=F[I];this._o.props[T.name]=T.value}return this}},{key:"_createTween",value:function(){var F=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},I=this;F.callbackOverrides={onUpdate:function(T,C){I._calcCurrentProps(T,C)}},this._o.isChained||(F.callbackOverrides.onRefresh=function(T,C,U){I._calcCurrentProps(C,U)}),F.callbacksContext=this._o.callbacksContext,this.tween=new g.Z(F)}},{key:"_calcCurrentProps",value:function(F,I){for(var T=this._o.deltas,C=0;C<T.length;C++){var U=T[C].type;this["_calcCurrent_".concat(U)](T[C],F,I)}}},{key:"_calcCurrent_color",value:function(F,I,T){var C,U,R,Z,H=F.start,J=F.delta;if(F.curve){var lt=F.curve(T);C=parseInt(lt*(H.r+T*J.r),10),U=parseInt(lt*(H.g+T*J.g),10),R=parseInt(lt*(H.b+T*J.b),10),Z=parseFloat(lt*(H.a+T*J.a))}else C=parseInt(H.r+I*J.r,10),U=parseInt(H.g+I*J.g,10),R=parseInt(H.b+I*J.b,10),Z=parseFloat(H.a+I*J.a);this._o.props[F.name]="rgba(".concat(C,",").concat(U,",").concat(R,",").concat(Z,")")}},{key:"_calcCurrent_number",value:function(F,I,T){this._o.props[F.name]=F.curve?F.curve(T)*(F.start+T*F.delta):F.start+I*F.delta}},{key:"_calcCurrent_unit",value:function(F,I,T){var C=F.curve?F.curve(T)*(F.start.value+T*F.delta):F.start.value+I*F.delta;this._o.props[F.name]="".concat(C).concat(F.end.unit)}},{key:"_calcCurrent_array",value:function(F,I,T){for(var C=F.name,U=this._o.props,R="",Z=F.curve?F.curve(T):null,H=0;H<F.delta.length;H++){var J=F.delta[H],lt=F.curve?Z*(F.start[H].value+T*J.value):F.start[H].value+I*J.value;R+="".concat(lt).concat(J.unit," ")}U[C]=R}}]),rt})();const Gt=Dt;function qt(rt,F){var I=Object.keys(rt);if(Object.getOwnPropertySymbols){var T=Object.getOwnPropertySymbols(rt);F&&(T=T.filter((function(C){return Object.getOwnPropertyDescriptor(rt,C).enumerable}))),I.push.apply(I,T)}return I}function kt(rt){for(var F=1;F<arguments.length;F++){var I=arguments[F]!=null?arguments[F]:{};F%2?qt(Object(I),!0).forEach((function(T){x(rt,T,I[T])})):Object.getOwnPropertyDescriptors?Object.defineProperties(rt,Object.getOwnPropertyDescriptors(I)):qt(Object(I)).forEach((function(T){Object.defineProperty(rt,T,Object.getOwnPropertyDescriptor(I,T))}))}return rt}var Lt={};g.Z.prototype._declareDefaults.call(Lt);for(var z=Object.keys(Lt._defaults),fe=0;fe<z.length;fe++)Lt._defaults[z[fe]]=1;Lt._defaults.timeline=1;var Ht=Lt._defaults,q=(function(){function rt(){var F=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(0,m.Z)(this,rt),this._o=F,this._shortColors={transparent:"rgba(0,0,0,0)",none:"rgba(0,0,0,0)",aqua:"rgb(0,255,255)",black:"rgb(0,0,0)",blue:"rgb(0,0,255)",fuchsia:"rgb(255,0,255)",gray:"rgb(128,128,128)",green:"rgb(0,128,0)",lime:"rgb(0,255,0)",maroon:"rgb(128,0,0)",navy:"rgb(0,0,128)",olive:"rgb(128,128,0)",purple:"rgb(128,0,128)",red:"rgb(255,0,0)",silver:"rgb(192,192,192)",teal:"rgb(0,128,128)",white:"rgb(255,255,255)",yellow:"rgb(255,255,0)",orange:"rgb(255,128,0)"},this._ignoreDeltasMap={prevChainModule:1,masterModule:1},this._parseDeltas(F.options),this._createDeltas(),this._createTimeline(this._mainTweenOptions)}return(0,h.Z)(rt,[{key:"refresh",value:function(F){for(var I=0;I<this._deltas.length;I++)this._deltas[I].refresh(F);return this}},{key:"restore",value:function(){for(var F=0;F<this._deltas.length;F++)this._deltas[F].restore();return this}},{key:"_createTimeline",value:function(){this.timeline=new v.Z,this.timeline.add(this._deltas)}},{key:"_createDeltas",value:function(){this._deltas=[],this._deltas.push(this._createDelta(this._mainDeltas,this._mainTweenOptions));for(var F=0;F<this._childDeltas.length;F++){var I=this._childDeltas[F];this._deltas.push(this._createDelta([I.delta],I.tweenOptions))}}},{key:"_createDelta",value:function(F,I){var T=this._o;return new Gt({deltas:F,tweenOptions:I,props:T.props,isChained:T.isChained,callbacksContext:T.callbacksContext})}},{key:"_parseDeltas",value:function(F){var I=this._splitTweenOptions(F),T=I.delta;this._mainTweenOptions=I.tweenOptions,this._mainDeltas=[],this._childDeltas=[];for(var C=Object.keys(T),U=0;U<C.length;U++){var R=C[U];if(this._isDelta(T[R])&&!this._ignoreDeltasMap[R]){var Z=this._splitAndParseDelta(R,T[R]);Z.tweenOptions?this._childDeltas.push(Z):this._mainDeltas.push(Z.delta)}}}},{key:"_splitAndParseDelta",value:function(F,I){var T=this._splitTweenOptions(I);return T.delta=this._parseDelta(F,T.delta),T}},{key:"_parseDelta",value:function(F,I,T){return this._o.customProps&&this._o.customProps[F]!=null?this._parseDeltaByCustom(F,I,T):this._parseDeltaByGuess(F,I,T)}},{key:"_parseDeltaByCustom",value:function(F,I,T){return this._parseNumberDelta(F,I,T)}},{key:"_parseDeltaByGuess",value:function(F,I,T){var C=this._preparseDelta(I).start,U=this._o;return!isNaN(parseFloat(C))||C.match(/rand\(/)||C.match(/stagger\(/)?U.arrayPropertyMap&&U.arrayPropertyMap[F]?this._parseArrayDelta(F,I):U.numberPropertyMap&&U.numberPropertyMap[F]?this._parseNumberDelta(F,I,T):this._parseUnitDelta(F,I,T):this._parseColorDelta(F,I)}},{key:"_splitTweenOptions",value:function(F){F=kt({},F);for(var I=Object.keys(F),T={},C=null,U=0;U<I.length;U++){var R=I[U];Ht[R]&&(F[R]!=null&&(T[R]=F[R],C=!0),delete F[R])}return{delta:F,tweenOptions:C?T:void 0}}},{key:"_isDelta",value:function(F){var I=l().isObject(F);return!(!(I=I&&!F.unit)||l().isArray(F)||l().isDOM(F))}},{key:"_parseColorDelta",value:function(F,I){if(F==="strokeLinecap")return l().warn("Sorry, stroke-linecap property is not animatable yet, using the start(#{start}) value instead",I),{};var T=this._preparseDelta(I),C=this._makeColorObj(T.start),U=this._makeColorObj(T.end);return{type:"color",name:F,start:C,end:U,curve:T.curve,delta:{r:U.r-C.r,g:U.g-C.g,b:U.b-C.b,a:U.a-C.a}}}},{key:"_parseArrayDelta",value:function(F,I){var T=this._preparseDelta(I),C=this._strToArr(T.start),U=this._strToArr(T.end);l().normDashArrays(C,U);for(var R=0;R<C.length;R++){var Z=U[R];l().mergeUnits(C[R],Z,F)}return{type:"array",name:F,start:C,end:U,delta:l().calcArrDelta(C,U),curve:T.curve}}},{key:"_parseUnitDelta",value:function(F,I,T){var C=this._preparseDelta(I),U=l().parseUnit(l().parseStringOption(C.end,T)),R=l().parseUnit(l().parseStringOption(C.start,T));return l().mergeUnits(R,U,F),{type:"unit",name:F,start:R,end:U,delta:U.value-R.value,curve:C.curve}}},{key:"_parseNumberDelta",value:function(F,I,T){var C=this._preparseDelta(I),U=parseFloat(l().parseStringOption(C.end,T)),R=parseFloat(l().parseStringOption(C.start,T));return{type:"number",name:F,start:R,end:U,delta:U-R,curve:C.curve}}},{key:"_preparseDelta",value:function(F){var I=(F=kt({},F)).curve;I!=null&&((I=G().parseEasing(I))._parent=this),delete F.curve;var T=Object.keys(F)[0];return{start:T,end:F[T],curve:I}}},{key:"_makeColorObj",value:function(F){var I={};if(F[0]==="#"){var T=/^#?([a-f\d]{1,2})([a-f\d]{1,2})([a-f\d]{1,2})$/i.exec(F);if(T){var C=T[1].length===2?T[1]:T[1]+T[1],U=T[2].length===2?T[2]:T[2]+T[2],R=T[3].length===2?T[3]:T[3]+T[3];I={r:parseInt(C,16),g:parseInt(U,16),b:parseInt(R,16),a:1}}}if(F[0]!=="#"){var Z,H=F[0]==="r"&&F[1]==="g"&&F[2]==="b";H&&(Z=F),H||(this._shortColors[F]?Z=this._shortColors[F]:(l().div.style.color=F,Z=l().computedStyle(l().div).color));var J=new RegExp("^rgba?\\((\\d{1,3}),\\s?(\\d{1,3}),\\s?(\\d{1,3}),?\\s?(\\d{1}|0?\\.\\d{1,})?\\)$","gi").exec(Z),lt=parseFloat(J[4]||1);J&&(I={r:parseInt(J[1],10),g:parseInt(J[2],10),b:parseInt(J[3],10),a:lt==null||isNaN(lt)?1:lt})}return I}},{key:"_strToArr",value:function(F){var I=[];return typeof F!="number"||isNaN(F)?(F.trim().split(/\s+/gim).forEach((function(T){I.push(l().parseUnit(l().parseIfRand(T)))})),I):(I.push(l().parseUnit(F)),I)}}]),rt})();const bt=q;function te(rt,F){var I=Object.keys(rt);if(Object.getOwnPropertySymbols){var T=Object.getOwnPropertySymbols(rt);F&&(T=T.filter((function(C){return Object.getOwnPropertyDescriptor(rt,C).enumerable}))),I.push.apply(I,T)}return I}function wt(rt){for(var F=1;F<arguments.length;F++){var I=arguments[F]!=null?arguments[F]:{};F%2?te(Object(I),!0).forEach((function(T){x(rt,T,I[T])})):Object.getOwnPropertyDescriptors?Object.defineProperties(rt,Object.getOwnPropertyDescriptors(I)):te(Object(I)).forEach((function(T){Object.defineProperty(rt,T,Object.getOwnPropertyDescriptor(I,T))}))}return rt}function O(rt){var F=(function(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch{return!1}})();return function(){var I,T=(0,_.Z)(rt);if(F){var C=(0,_.Z)(this).constructor;I=Reflect.construct(T,arguments,C)}else I=T.apply(this,arguments);return(0,p.Z)(this,I)}}var D={};g.Z.prototype._declareDefaults.call(D);for(var tt=Object.keys(D._defaults),ot=0;ot<tt.length;ot++)D._defaults[tt[ot]]=1;D._defaults.timeline=1;var at=D._defaults,st=(function(rt){(0,u.Z)(I,rt);var F=O(I);function I(){return(0,m.Z)(this,I),F.apply(this,arguments)}return(0,h.Z)(I,[{key:"_declareDefaults",value:function(){this._defaults={x:0,y:0,z:0,skewX:0,skewY:0,rotateX:0,rotateY:0,rotateZ:0,scale:1,scaleX:1,scaleY:1,isSoftHide:!0,isShowStart:!0,isShowEnd:!0,isForce3d:!1,isRefreshState:!0},this._drawExclude={el:1},this._3dProperties=["rotateX","rotateY","z"],this._arrayPropertyMap={transformOrigin:1,backgroundPosition:1},this._numberPropertyMap={opacity:1,scale:1,scaleX:1,scaleY:1,rotateX:1,rotateY:1,rotateZ:1,skewX:1,skewY:1},this._prefixPropertyMap={transform:1,transformOrigin:1},this._prefix=l().prefix.css}},{key:"then",value:function(T){if(T==null||!Object.keys(T).length)return 1;var C=l().getLastItem(this._modules);return C.deltas.refresh(!1),this._history[this._history.length-1]=C._o,(0,S.Z)((0,_.Z)(I.prototype),"then",this).call(this,T),C.deltas.restore(),this}},{key:"_checkStartValue",value:function(T,C){return C??(this._defaults[T]!=null?this._defaults[T]:this._customProps[T]!=null?this._customProps[T]:l().defaultStyles[T]!=null?l().defaultStyles[T]:0)}},{key:"_draw",value:function(){for(var T=this._props,C=0;C<this._drawProps.length;C++){var U=this._drawProps[C];this._setStyle(U,T[U])}this._drawTransform(),this._customDraw&&this._customDraw(this._props.el,this._props)}},{key:"_drawTransform",value:function(){var T=this._props,C=this._is3d?"translate3d(".concat(T.x,", ").concat(T.y,", ").concat(T.z,") rotateX(").concat(T.rotateX,"deg) rotateY(").concat(T.rotateY,"deg) rotateZ(").concat(T.rotateZ,"deg) skew(").concat(T.skewX,"deg, ").concat(T.skewY,"deg) scale(").concat(T.scaleX,", ").concat(T.scaleY,")"):"translate(".concat(T.x,", ").concat(T.y,") rotate(").concat(T.rotateZ,"deg) skew(").concat(T.skewX,"deg, ").concat(T.skewY,"deg) scale(").concat(T.scaleX,", ").concat(T.scaleY,")");this._setStyle("transform",C)}},{key:"_render",value:function(){if(!this._o.prevChainModule){for(var T=this._props,C=0;C<this._renderProps.length;C++){var U=this._renderProps[C],R=T[U];R=typeof R=="number"?"".concat(R,"px"):R,this._setStyle(U,R)}this._draw(),T.isShowStart||this._hide()}}},{key:"_setStyle",value:function(T,C){if(this._state[T]!==C){var U=this._props.el.style;U[T]=C,this._prefixPropertyMap[T]&&(U["".concat(this._prefix).concat(T)]=C),this._state[T]=C}}},{key:"_extendDefaults",value:function(){this._props=this._o.props||{},this._renderProps=[],this._drawProps=[],this._saveCustomProperties(this._o);var T=wt({},this._o);T=this._addDefaults(T);for(var C=Object.keys(T),U=0;U<C.length;U++){var R=C[U],Z=!this._drawExclude[R]&&this._defaults[R]==null&&!at[R],H=this._customProps[R];l().isDelta(T[R])||at[R]?Z&&!H&&this._drawProps.push(R):(this._parseOption(R,T[R]),R==="el"&&(this._props.el=l().parseEl(T.el),this.el=this._props.el),Z&&!H&&this._renderProps.push(R))}this._createDeltas(T)}},{key:"_saveCustomProperties",value:function(){var T=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};this._customProps=T.customProperties||{},this._customProps=wt({},this._customProps),this._customDraw=this._customProps.draw,delete this._customProps.draw,delete T.customProperties,this._copyDefaultCustomProps()}},{key:"_copyDefaultCustomProps",value:function(){for(var T in this._customProps)this._o[T]==null&&(this._o[T]=this._customProps[T])}},{key:"_resetMergedFlags",value:function(T){return(0,S.Z)((0,_.Z)(I.prototype),"_resetMergedFlags",this).call(this,T),T.props=this._props,T.customProperties=this._customProps,T}},{key:"_parseOption",value:function(T,C){(0,S.Z)((0,_.Z)(I.prototype),"_parseOption",this).call(this,T,C);var U=this._props[T];l().isArray(U)&&(this._props[T]=this._arrToString(U))}},{key:"_arrToString",value:function(T){for(var C="",U=0;U<T.length;U++)C+="".concat(T[U].string," ");return C}},{key:"_addDefaults",value:function(T){for(var C in this._is3d=!1,this._defaults)T[C]==null?T[C]=C==="scaleX"||C==="scaleY"?T.scale!=null?T.scale:this._defaults.scale:this._defaults[C]:this._3dProperties.indexOf(C)!==-1&&(this._is3d=!0);return this._o.isForce3d&&(this._is3d=!0),T}},{key:"_vars",value:function(){this.deltas.refresh(!1),(0,S.Z)((0,_.Z)(I.prototype),"_vars",this).call(this),this._state={},this.deltas.restore(!1)}},{key:"_createDeltas",value:function(T){this.deltas=new bt({options:T,props:this._props,arrayPropertyMap:this._arrayPropertyMap,numberPropertyMap:this._numberPropertyMap,customProps:this._customProps,callbacksContext:T.callbacksContext||this,isChained:!!this._o.prevChainModule}),this._o.prevChainModule&&(this.timeline=this.deltas.timeline)}},{key:"_makeTween",value:function(){}},{key:"_makeTimeline",value:function(){this._o.prevChainModule||(this._o.timeline=this._o.timeline||{},this._addCallbackOverrides(this._o.timeline),(0,S.Z)((0,_.Z)(I.prototype),"_makeTimeline",this).call(this),this.timeline.add(this.deltas))}},{key:"_addCallbackOverrides",value:function(T){var C=this,U=this._props;T.callbackOverrides={onUpdate:this._draw,onRefresh:this._props.isRefreshState?this._draw:void 0,onStart:function(R){C._isChained||(R&&!U.isShowStart?C._show():U.isShowStart||C._hide())},onComplete:function(R){C._isChained||(R?U.isShowEnd||C._hide():U.isShowEnd||C._show())}}}},{key:"_showByTransform",value:function(){this._drawTransform()}},{key:"_mergeThenProperty",value:function(T,C,U){var R=typeof U=="boolean";if(l().isTweenProp(T)||this._nonMergeProps[T]||R)return U;var Z={};if(l().isObject(U)&&U.to!=null){for(var H in U)(at[H]||H==="curve")&&(Z[H]=U[H],delete U[H]);U=U.to}if(this._isDelta(U)){var J={};for(var lt in U)(at[lt]||lt==="curve")&&(J[lt]=U[lt],delete U[lt]);return wt(wt({},this._parseDeltaValues(T,U)),J)}var pt=this._parsePreArrayProperty(T,U);return this._isDelta(C)?wt(x({},l().getDeltaEnd(C),pt),Z):wt(x({},C,pt),Z)}}]),I})(M);const yt=st,_t=(function(){function rt(){var F=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return(0,m.Z)(this,rt),this.o=F,this.o.el?(this._vars(),this._declareDefaults(),this._extendDefaults(),this._parseFrames(),this._frames.length<=2&&l().warn("Spriter: only ".concat(this._frames.length," frames found")),this._frames.length<1&&l().error("Spriter: there is no frames to animate, aborting"),this._createTween(),this):l().error('No "el" option specified, aborting')}return(0,h.Z)(rt,[{key:"_declareDefaults",value:function(){this._defaults={duration:500,delay:0,easing:"linear.none",repeat:0,yoyo:!1,isRunLess:!1,isShowEnd:!1,onStart:null,onUpdate:null,onComplete:null}}},{key:"_vars",value:function(){this._props=l().cloneObj(this.o),this.el=this.o.el,this._frames=[]}},{key:"run",value:function(){return this.timeline.play()}},{key:"_extendDefaults",value:function(){return l().extend(this._props,this._defaults)}},{key:"_parseFrames",value:function(){this._frames=Array.prototype.slice.call(this.el.children,0),this._frames.forEach((function(F){return F.style.opacity=0})),this._frameStep=1/this._frames.length}},{key:"_createTween",value:function(){var F=this;this._tween=new g.Z({duration:this._props.duration,delay:this._props.delay,yoyo:this._props.yoyo,repeat:this._props.repeat,easing:this._props.easing,onStart:function(){return F._props.onStart&&F._props.onStart()},onComplete:function(){return F._props.onComplete&&F._props.onComplete()},onUpdate:function(I){return F._setProgress(I)}}),this.timeline=new v.Z,this.timeline.add(this._tween),this._props.isRunLess||this._startTween()}},{key:"_startTween",value:function(){var F=this;setTimeout((function(){return F.timeline.play()}),1)}},{key:"_setProgress",value:function(F){var I=Math.floor(F/this._frameStep);if(this._prevFrame!=this._frames[I]){this._prevFrame&&(this._prevFrame.style.opacity=0);var T=F===1&&this._props.isShowEnd?I-1:I;this._frames[T]&&(this._frames[T].style.opacity=1),this._prevFrame=this._frames[I]}this._props.onUpdate&&this._props.onUpdate(F)}}]),rt})();var xt=s(291),Zt=s.n(xt),dt={revision:"1.7.1",isDebug:!1,helpers:l(),Shape:ht,ShapeSwirl:Vt,Burst:Ct,Html:yt,stagger:function(rt){return function(F){return new j(F,rt)}},Spriter:_t,MotionPath:Zt(),Tween:g.Z,Timeline:v.Z,Tweenable:b,Thenable:M,Tunable:B,Module:E.Z,tweener:K.Z,easing:G(),shapesMap:d(),_pool:{Delta:Gt,Deltas:bt},h:l(),delta:l().delta,addShape:d().addShape,CustomShape:d().custom,Transit:ht,Swirl:Vt};typeof window<"u"&&(window.mojs=dt);const mt=dt})(),a=a.default})(),r.exports=e()})(vc)),vc.exports}var wM=bM();const AM=EM(wM),CM="/assets/%D0%92%D1%81%D1%82%D0%B0%D0%B2%D0%BB%D0%B5%D0%BD%D0%BD%D0%BE%D0%B5%20%D0%B8%D0%B7%D0%BE%D0%B1%D1%80%D0%B0%D0%B6%D0%B5%D0%BD%D0%B8%D0%B5-CpRX2XdQ.png";Zn.registerPlugin(ae);const Sn={telegram:"https://t.me/+79112144170",max:"https://max.ru/+79112144170",phone:"tel:+79112144170",phoneLabel:"+7 911 214-41-70"},RM=[{value:"97",label:"баллов ЕГЭ",text:"Личный высокий результат и понимание экзамена изнутри."},{value:"0",label:"шаблонов",text:"Разбираем методы по темам, чтобы ученик видел задачу, а не заученную маску."},{value:"1",label:"бесплатный старт",text:"На первом занятии определяем пробелы, цель и короткий план подготовки."}],PM=[["Диагностика","Быстро нахожу слабые темы и показываю, какие задания дают самый быстрый прирост баллов."],["Методы","Ученик учится выбирать путь решения: график, преобразование, оценку, замену или геометрию."],["Практика ЕГЭ","Закрепляем тему на экзаменационных задачах, но не превращаем урок в механическое прорешивание."]];document.querySelector("#app").innerHTML=`
  <header class="site-header" data-animate="fade-down">
    <a class="brand" href="#top" aria-label="На первый экран">
      <span class="brand-mark">∑</span>
      <span>Математика<br />по методам</span>
    </a>
    <nav class="nav-links" aria-label="Разделы сайта">
      <a href="#method">Метод</a>
      <a href="#trial">Пробный урок</a>
      <a href="#contacts">Контакты</a>
    </nav>
    <a class="header-action js-burst" href="${Sn.telegram}">Написать</a>
  </header>

  <main id="top">
    <section class="hero">
      <div class="hero-copy">
        <p class="hero-name" data-animate="fade-up">Родыгин Даниил</p>
        <p class="eyebrow" data-animate="fade-up">Репетитор по математике для ЕГЭ и старшей школы</p>
        <h1 data-animate="headline">Разберем математику как систему, а не набор шаблонов.</h1>
        <p class="hero-lead" data-animate="fade-up">
          Готовлю к экзаменам через методы решения тем: ученик понимает, почему работает ход,
          и переносит его на новые задачи.
        </p>
        <div class="identity-ribbon" data-animate="fade-up">
          <span>ИТМО</span>
          <strong>студент факультета информационной безопасности</strong>
        </div>
        <div class="hero-actions" data-animate="fade-up">
          <a class="button primary js-burst" href="${Sn.telegram}">
            <span>Telegram</span>
            <i>→</i>
          </a>
          <a class="button secondary js-burst" href="${Sn.max}">
            <span>MAX</span>
            <i>↗</i>
          </a>
          <a class="button ghost" href="${Sn.phone}">
            <span>${Sn.phoneLabel}</span>
          </a>
        </div>
        <div class="proof-strip" data-animate="fade-up">
          <span><strong>Родыгин Даниил</strong></span>
          <span>ЕГЭ: <strong>97 баллов</strong></span>
          <span>студент <strong>ИТМО</strong></span>
          <span>первое занятие бесплатно</span>
          <span>онлайн формат</span>
        </div>
      </div>

      <div class="hero-visual" data-animate="scale-in">
        <div class="formula-orbit" aria-hidden="true">
          <span>x² + y² = r²</span>
          <span>sin α</span>
          <span>log₂ x</span>
          <span>f′(x)</span>
        </div>
        <div class="portrait-shell">
          <img src="${CM}" alt="Репетитор по математике" />
          <div class="name-card">
            <strong>Даниил</strong>
            <span>ИТМО · инфобез</span>
          </div>
          <div class="score-card">
            <strong>97</strong>
            <span>баллов ЕГЭ</span>
          </div>
        </div>
      </div>
    </section>

    <section class="stats-band" aria-label="Преимущества">
      ${RM.map(r=>`
            <article class="stat-card" data-animate="card">
              <div class="stat-value">${r.value}</div>
              <h2>${r.label}</h2>
              <p>${r.text}</p>
            </article>
          `).join("")}
    </section>

    <section class="method-section" id="method">
      <div class="section-heading" data-animate="fade-up">
        <p class="eyebrow">Как идут занятия</p>
        <h2>Каждая тема превращается в набор рабочих инструментов.</h2>
      </div>
      <div class="method-grid">
        ${PM.map(([r,t],e)=>`
              <article class="method-card" data-animate="card">
                <span class="method-index">0${e+1}</span>
                <h3>${r}</h3>
                <p>${t}</p>
              </article>
            `).join("")}
      </div>
    </section>

    <section class="trial-section" id="trial">
      <div class="trial-panel" data-animate="panel">
        <div>
          <p class="eyebrow">Первое занятие бесплатно</p>
          <h2>За 45 минут станет ясно, где теряются баллы и какой план даст прогресс.</h2>
        </div>
        <ul class="trial-list">
          <li><span>01</span> мини-диагностика по ключевым темам</li>
          <li><span>02</span> разбор одной задачи несколькими подходами</li>
          <li><span>03</span> персональная траектория подготовки</li>
        </ul>
        <div class="trial-actions">
          <a class="button primary js-burst" href="${Sn.telegram}">
            <span>Записаться в Telegram</span>
            <i>→</i>
          </a>
          <a class="button secondary js-burst" href="${Sn.max}">
            <span>Написать в MAX</span>
            <i>↗</i>
          </a>
        </div>
      </div>
    </section>

    <section class="contacts-section" id="contacts">
      <div class="contacts-copy" data-animate="fade-up">
        <p class="eyebrow">Быстрая связь</p>
        <h2>Напишите, какой класс и цель: ЕГЭ, подтянуть тему или выйти на уверенную базу.</h2>
      </div>
      <div class="contact-buttons" data-animate="fade-up">
        <a class="contact-tile js-burst" href="${Sn.telegram}">
          <strong>Telegram</strong>
          <span>быстрее всего отвечаю здесь</span>
        </a>
        <a class="contact-tile js-burst" href="${Sn.max}">
          <strong>MAX</strong>
          <span>альтернативный мессенджер</span>
        </a>
        <a class="contact-tile" href="${Sn.phone}">
          <strong>${Sn.phoneLabel}</strong>
          <span>звонок или SMS</span>
        </a>
      </div>
    </section>
  </main>

  <aside class="floating-cta" aria-label="Быстрая запись">
    <a class="js-burst" href="${Sn.telegram}">TG</a>
    <a class="js-burst" href="${Sn.max}">MAX</a>
    <a href="${Sn.phone}">☎</a>
  </aside>
`;const DM=document.querySelector("#math-scene"),Sl=new P_,hl=new ti(50,window.innerWidth/window.innerHeight,.1,100),Ml=new Bx({canvas:DM,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),fl=new Wt(0,0),LM=new eg;Ml.setPixelRatio(Math.min(window.devicePixelRatio,2));Ml.setSize(window.innerWidth,window.innerHeight);hl.position.set(0,0,8.4);const Ws=new sa;Sl.add(Ws);const qs=new ng(24,36,2806271,2240582);qs.rotation.x=Math.PI/2.05;qs.position.z=-4.5;qs.material.transparent=!0;qs.material.opacity=.18;Sl.add(qs);const dl=new ii(new Vu(1.45,.085,240,18,2,5),new Wa({color:4511743,wireframe:!0,transparent:!0,opacity:.72}));dl.position.set(2.4,.05,-.6);Ws.add(dl);const gh=new ii(new Hu(1.1,2),new Wa({color:16736599,wireframe:!0,transparent:!0,opacity:.48}));gh.position.set(-3.1,-1.25,-1.4);Ws.add(gh);const um=[];for(let r=0;r<180;r+=1){const t=r/179*Math.PI*4;um.push(new W((t-Math.PI*2)*.34,Math.sin(t)*.62,Math.cos(t)*.24))}const IM=new Od(um),vh=new ii(new Gu(IM,180,.025,8,!1),new Wa({color:16238920,transparent:!0,opacity:.92}));vh.position.set(-.55,1.65,-.9);Ws.add(vh);const hm=new Dn,fm=320,qo=new Float32Array(fm*3);for(let r=0;r<fm;r+=1){const t=3.5+Math.random()*5.5,e=Math.random()*Math.PI*2;qo[r*3]=Math.cos(e)*t,qo[r*3+1]=(Math.random()-.5)*6,qo[r*3+2]=Math.sin(e)*t-3}hm.setAttribute("position",new mi(qo,3));const dm=new O_(hm,new Ld({color:16777215,size:.018,transparent:!0,opacity:.46}));Sl.add(dm);function UM(){const r=window.innerWidth,t=window.innerHeight;hl.aspect=r/t,hl.updateProjectionMatrix(),Ml.setSize(r,t)}function pm(){const r=LM.getElapsedTime();Ws.rotation.y=r*.12+fl.x*.18,Ws.rotation.x=fl.y*.08,dl.rotation.x=r*.35,dl.rotation.z=r*.22,gh.rotation.y=-r*.2,vh.rotation.z=Math.sin(r*.45)*.18,dm.rotation.y=r*.025,qs.position.y=Math.sin(r*.4)*.08,Ml.render(Sl,hl),requestAnimationFrame(pm)}window.addEventListener("resize",UM);window.addEventListener("pointermove",r=>{fl.x=r.clientX/window.innerWidth-.5,fl.y=r.clientY/window.innerHeight-.5});pm();Zn.set("[data-animate]",{opacity:0});Zn.fromTo('[data-animate="headline"]',{opacity:0,y:36,filter:"blur(16px)"},{opacity:1,y:0,filter:"blur(0px)",duration:1.05,ease:"power4.out",delay:.2});Zn.utils.toArray('[data-animate="fade-up"]').forEach((r,t)=>{Zn.fromTo(r,{opacity:0,y:28,filter:"blur(10px)"},{opacity:1,y:0,filter:"blur(0px)",duration:.85,delay:Math.min(t*.08,.3),ease:"power3.out",scrollTrigger:{trigger:r,start:"top 88%"}})});Zn.utils.toArray('[data-animate="card"]').forEach(r=>{Zn.fromTo(r,{opacity:0,y:38,rotateX:12},{opacity:1,y:0,rotateX:0,duration:.9,ease:"power3.out",scrollTrigger:{trigger:r,start:"top 86%"}})});Zn.fromTo('[data-animate="fade-down"]',{opacity:0,y:-18},{opacity:1,y:0,duration:.8,ease:"power3.out",delay:.05});Zn.fromTo('[data-animate="scale-in"]',{opacity:0,scale:.9,rotate:-2},{opacity:1,scale:1,rotate:0,duration:1.1,ease:"elastic.out(1, 0.72)",delay:.42});Zn.fromTo('[data-animate="panel"]',{opacity:0,y:44,scale:.96},{opacity:1,y:0,scale:1,duration:1,ease:"power3.out",scrollTrigger:{trigger:".trial-panel",start:"top 80%"}});Zn.to(".formula-orbit span",{y:r=>r%2===0?-14:14,rotate:r=>r%2===0?4:-4,duration:2.8,repeat:-1,yoyo:!0,stagger:.16,ease:"sine.inOut"});Zn.to(".portrait-shell",{y:-10,duration:3.4,repeat:-1,yoyo:!0,ease:"sine.inOut"});document.querySelectorAll(".js-burst").forEach(r=>{const t=new AM.Burst({parent:r,radius:{0:48},count:10,children:{shape:"polygon",points:3,radius:{8:0},fill:["#44d7ff","#ff6157","#f7c948","#ffffff"],duration:780,easing:"quad.out"}});r.addEventListener("mouseenter",()=>t.replay()),r.addEventListener("focus",()=>t.replay()),r.addEventListener("click",()=>t.replay())});document.querySelectorAll(".button, .contact-tile, .method-card, .stat-card").forEach(r=>{r.addEventListener("pointermove",t=>{const e=r.getBoundingClientRect();r.style.setProperty("--mx",`${t.clientX-e.left}px`),r.style.setProperty("--my",`${t.clientY-e.top}px`)})});
