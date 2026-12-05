(()=>{var Mu=0;var Nd=0,pc=1,$r=2;var bu=5,ln=100,Od=101,kd=102;var xa=200,Qr=201,Bd=202,Fd=203,Ur=204,Go=205,zd=206,Hd=207,Vd=208,Gd=209,Wd=210,Xd=211,jd=212,qd=213,Yd=214,Zd=0,Jd=1,Kd=2,$d=3,Qd=4,ep=5,tp=6,ip=7;var Su=300,jn=301,qn=302,Wo=303,Xo=304,_a=306,Dr=1e3,Nr=1001,jo=1002,bt=1003,np=1004;var cs=1005;var Ii=1006,oo=1007;var Vn=1008;var _i=1009,wu=1010,Tu=1011,Or=1012,fc=1013,un=1014,vi=1015,vn=1016,mc=1017,gc=1018,Yn=1020,Eu=35902,Au=1021,Ru=1022,xi=1023,Cu=1024,Iu=1025,kr=1026,Zn=1027,es=1028,vc=1029,Pu=1030,xc=1031;var _c=1033,zs=33776,Hs=33777,Vs=33778,Gs=33779,qo=35840,Yo=35841,Zo=35842,Jo=35843,Ko=36196,$o=37492,Qo=37496,el=37808,tl=37809,il=37810,nl=37811,rl=37812,sl=37813,al=37814,ol=37815,ll=37816,cl=37817,hl=37818,ul=37819,dl=37820,pl=37821,Ws=36492,fl=36494,ml=36495,Lu=36283,gl=36284,vl=36285,xl=36286;var js=2300,_l=2301,lo=2302,fh=2400,mh=2401,gh=2402;var Hn="",Tt="srgb",sr="srgb-linear",ya="linear",Ye="srgb";var An=7680;var rp=512,sp=513,ap=514,op=515,lp=516,cp=517,hp=518,up=519,vh=35044;var xh="300 es",Jn=2e3,qs=2001,Xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,s=i.length;n<s;n++)i[n].call(this,e);e.target=null}}},St=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xs=Math.PI/180,yl=180/Math.PI;function ar(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(St[255&r]+St[r>>8&255]+St[r>>16&255]+St[r>>24&255]+"-"+St[255&e]+St[e>>8&255]+"-"+St[e>>16&15|64]+St[e>>24&255]+"-"+St[63&t|128]+St[t>>8&255]+"-"+St[t>>16&255]+St[t>>24&255]+St[255&i]+St[i>>8&255]+St[i>>16&255]+St[i>>24&255]).toLowerCase()}function Mt(r,e,t){return Math.max(e,Math.min(t,r))}function dp(r,e){return(r%e+e)%e}function co(r,e,t){return(1-t)*r+t*e}function yr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Nt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var ne=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pe=class r{constructor(e,t,i,n,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],v=n[0],m=n[3],g=n[6],x=n[1],_=n[4],y=n[7],A=n[2],M=n[5],C=n[8];return s[0]=a*v+o*x+l*A,s[3]=a*m+o*_+l*M,s[6]=a*g+o*y+l*C,s[1]=c*v+h*x+u*A,s[4]=c*m+h*_+u*M,s[7]=c*g+h*y+u*C,s[2]=d*v+f*x+p*A,s[5]=d*m+f*_+p*M,s[8]=d*g+f*y+p*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,p=t*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(n*c-h*i)*v,e[2]=(o*i-n*a)*v,e[3]=d*v,e[4]=(h*t-n*l)*v,e[5]=(n*s-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ho.makeScale(e,t)),this}rotate(e){return this.premultiply(ho.makeRotation(-e)),this}translate(e,t){return this.premultiply(ho.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ho=new Pe;function Uu(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ys(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function pp(){let r=Ys("canvas");return r.style.display="block",r}var _h={};function Cr(r){r in _h||(_h[r]=!0,console.warn(r))}var Ge={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(r,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===Ye&&(r.r=Pi(r.r),r.g=Pi(r.g),r.b=Pi(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ye&&(r.r=Wn(r.r),r.g=Wn(r.g),r.b=Wn(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Hn?ya:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Pi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Wn(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var yh=[.64,.33,.3,.6,.15,.06],Mh=[.2126,.7152,.0722],bh=[.3127,.329],Sh=new Pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wh=new Pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Rn;Ge.define({[sr]:{primaries:yh,whitePoint:bh,transfer:ya,toXYZ:Sh,fromXYZ:wh,luminanceCoefficients:Mh,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:yh,whitePoint:bh,transfer:Ye,toXYZ:Sh,fromXYZ:wh,luminanceCoefficients:Mh,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}});var Ml=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Rn===void 0&&(Rn=Ys("canvas")),Rn.width=e.width,Rn.height=e.height;let i=Rn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Rn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ys("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=255*Pi(s[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Pi(t[i]/255)):t[i]=Pi(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fp=0,Zs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=ar(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(uo(n[a].image)):s.push(uo(n[a]))}else s=uo(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function uo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ml.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mp=0,Ot=class r extends Xi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=ar(),this.name="",this.source=new Zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Su)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dr:e.x=e.x-Math.floor(e.x);break;case Nr:e.x=e.x<0?0:1;break;case jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Dr:e.y=e.y-Math.floor(e.y);break;case Nr:e.y=e.y<0?0:1;break;case jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null,Ot.DEFAULT_MAPPING=Su,Ot.DEFAULT_ANISOTROPY=1;var nt=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(f+1)/2,A=(g+1)/2,M=(h+d)/4,C=(u+v)/4,D=(p+m)/4;return _>y&&_>A?_<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(_),n=M/i,s=C/i):y>A?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=M/n,s=D/n):A<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(A),i=C/s,n=D/s),this.set(i,n,s,t),this}let x=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bl=class extends Xi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);let n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Ot(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Zs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends bl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Js=class extends Ot{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=bt,this.minFilter=bt,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends Ot{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=bt,this.minFilter=bt,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qt=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=s[a+0],f=s[a+1],p=s[a+2],v=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=f,e[t+2]=p,void(e[t+3]=v);if(u!==v||l!==d||c!==f||h!==p){let m=1-o,g=l*d+c*f+h*p+u*v,x=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let A=Math.sqrt(_),M=Math.atan2(A,g*x);m=Math.sin(m*M)/A,o=Math.sin(o*M)/A}let y=o*x;if(l=l*m+d*y,c=c*m+f*y,h=h*m+p*y,u=u*m+v*y,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(s/2),d=l(i/2),f=l(n/2),p=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*n+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Th.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-s*n),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=n+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return po.copy(this).projectOnVector(e),this.sub(po)}reflect(e){return this.sub(po.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},po=new S,Th=new qt,ci=class{constructor(e=new S(1/0,1/0,1/0),t=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ri):ri.fromBufferAttribute(s,a),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hs.copy(i.boundingBox)),hs.applyMatrix4(e.matrixWorld),this.union(hs)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mr),us.subVectors(this.max,Mr),Cn.subVectors(e.a,Mr),In.subVectors(e.b,Mr),Pn.subVectors(e.c,Mr),ki.subVectors(In,Cn),Bi.subVectors(Pn,In),en.subVectors(Cn,Pn);let t=[0,-ki.z,ki.y,0,-Bi.z,Bi.y,0,-en.z,en.y,ki.z,0,-ki.x,Bi.z,0,-Bi.x,en.z,0,-en.x,-ki.y,ki.x,0,-Bi.y,Bi.x,0,-en.y,en.x,0];return!!fo(t,Cn,In,Pn,us)&&(t=[1,0,0,0,1,0,0,0,1],!!fo(t,Cn,In,Pn,us)&&(ds.crossVectors(ki,Bi),t=[ds.x,ds.y,ds.z],fo(t,Cn,In,Pn,us)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(ri).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},wi=[new S,new S,new S,new S,new S,new S,new S,new S],ri=new S,hs=new ci,Cn=new S,In=new S,Pn=new S,ki=new S,Bi=new S,en=new S,Mr=new S,us=new S,ds=new S,tn=new S;function fo(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){tn.fromArray(r,s);let o=n.x*Math.abs(tn.x)+n.y*Math.abs(tn.y)+n.z*Math.abs(tn.z),l=e.dot(tn),c=t.dot(tn),h=i.dot(tn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var gp=new ci,br=new S,mo=new S,hi=class{constructor(e=new S,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):gp.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);let t=br.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(br,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(mo)),this.expandByPoint(br.copy(e.center).sub(mo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ti=new S,go=new S,ps=new S,Fi=new S,vo=new S,fs=new S,xo=new S,Kn=class{constructor(e=new S,t=new S(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){go.copy(e).add(t).multiplyScalar(.5),ps.copy(t).sub(e).normalize(),Fi.copy(this.origin).sub(go);let s=.5*e.distanceTo(t),a=-this.direction.dot(ps),o=Fi.dot(this.direction),l=-Fi.dot(ps),c=Fi.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(go).addScaledVector(ps,d),f}intersectSphere(e,t){Ti.subVectors(e.center,this.origin);let i=Ti.dot(this.direction),n=Ti.dot(Ti)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>n?null:((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,i,n,s){vo.subVectors(t,e),fs.subVectors(i,e),xo.crossVectors(vo,fs);let a,o=this.direction.dot(xo);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Fi.subVectors(this.origin,e);let l=a*this.direction.dot(fs.crossVectors(Fi,fs));if(l<0)return null;let c=a*this.direction.dot(vo.cross(Fi));if(c<0||l+c>o)return null;let h=-a*Fi.dot(xo);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class r{constructor(e,t,i,n,s,a,o,l,c,h,u,d,f,p,v,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,h,u,d,f,p,v,m)}set(e,t,i,n,s,a,o,l,c,h,u,d,f,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/Ln.setFromMatrixColumn(e,0).length(),s=1/Ln.setFromMatrixColumn(e,1).length(),a=1/Ln.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d+v*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,v=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vp,e,xp)}lookAt(e,t,i){let n=this.elements;return Bt.subVectors(e,t),Bt.lengthSq()===0&&(Bt.z=1),Bt.normalize(),zi.crossVectors(i,Bt),zi.lengthSq()===0&&(Math.abs(i.z)===1?Bt.x+=1e-4:Bt.z+=1e-4,Bt.normalize(),zi.crossVectors(i,Bt)),zi.normalize(),ms.crossVectors(Bt,zi),n[0]=zi.x,n[4]=ms.x,n[8]=Bt.x,n[1]=zi.y,n[5]=ms.y,n[9]=Bt.y,n[2]=zi.z,n[6]=ms.z,n[10]=Bt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],v=i[6],m=i[10],g=i[14],x=i[3],_=i[7],y=i[11],A=i[15],M=n[0],C=n[4],D=n[8],N=n[12],z=n[1],G=n[5],H=n[9],q=n[13],V=n[2],Z=n[6],K=n[10],re=n[14],ie=n[3],ge=n[7],be=n[11],te=n[15];return s[0]=a*M+o*z+l*V+c*ie,s[4]=a*C+o*G+l*Z+c*ge,s[8]=a*D+o*H+l*K+c*be,s[12]=a*N+o*q+l*re+c*te,s[1]=h*M+u*z+d*V+f*ie,s[5]=h*C+u*G+d*Z+f*ge,s[9]=h*D+u*H+d*K+f*be,s[13]=h*N+u*q+d*re+f*te,s[2]=p*M+v*z+m*V+g*ie,s[6]=p*C+v*G+m*Z+g*ge,s[10]=p*D+v*H+m*K+g*be,s[14]=p*N+v*q+m*re+g*te,s[3]=x*M+_*z+y*V+A*ie,s[7]=x*C+_*G+y*Z+A*ge,s[11]=x*D+_*H+y*K+A*be,s[15]=x*N+_*q+y*re+A*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14];return e[3]*(+s*l*u-n*c*u-s*o*d+i*c*d+n*o*f-i*l*f)+e[7]*(+t*l*f-t*c*d+s*a*d-n*a*f+n*c*h-s*l*h)+e[11]*(+t*c*u-t*o*f-s*a*u+i*a*f+s*o*h-i*c*h)+e[15]*(-n*o*h-t*l*u+t*o*d+n*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],x=u*m*c-v*d*c+v*l*f-o*m*f-u*l*g+o*d*g,_=p*d*c-h*m*c-p*l*f+a*m*f+h*l*g-a*d*g,y=h*v*c-p*u*c+p*o*f-a*v*f-h*o*g+a*u*g,A=p*u*l-h*v*l-p*o*d+a*v*d+h*o*m-a*u*m,M=t*x+i*_+n*y+s*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/M;return e[0]=x*C,e[1]=(v*d*s-u*m*s-v*n*f+i*m*f+u*n*g-i*d*g)*C,e[2]=(o*m*s-v*l*s+v*n*c-i*m*c-o*n*g+i*l*g)*C,e[3]=(u*l*s-o*d*s-u*n*c+i*d*c+o*n*f-i*l*f)*C,e[4]=_*C,e[5]=(h*m*s-p*d*s+p*n*f-t*m*f-h*n*g+t*d*g)*C,e[6]=(p*l*s-a*m*s-p*n*c+t*m*c+a*n*g-t*l*g)*C,e[7]=(a*d*s-h*l*s+h*n*c-t*d*c-a*n*f+t*l*f)*C,e[8]=y*C,e[9]=(p*u*s-h*v*s-p*i*f+t*v*f+h*i*g-t*u*g)*C,e[10]=(a*v*s-p*o*s+p*i*c-t*v*c-a*i*g+t*o*g)*C,e[11]=(h*o*s-a*u*s-h*i*c+t*u*c+a*i*f-t*o*f)*C,e[12]=A*C,e[13]=(h*v*n-p*u*n+p*i*d-t*v*d-h*i*m+t*u*m)*C,e[14]=(p*o*n-a*v*n-p*i*l+t*v*l+a*i*m-t*o*m)*C,e[15]=(a*u*n-h*o*n+h*i*l-t*u*l-a*i*d+t*o*d)*C,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,p=s*u,v=a*h,m=a*u,g=o*u,x=l*c,_=l*h,y=l*u,A=i.x,M=i.y,C=i.z;return n[0]=(1-(v+g))*A,n[1]=(f+y)*A,n[2]=(p-_)*A,n[3]=0,n[4]=(f-y)*M,n[5]=(1-(d+g))*M,n[6]=(m+x)*M,n[7]=0,n[8]=(p+_)*C,n[9]=(m-x)*C,n[10]=(1-(d+v))*C,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=Ln.set(n[0],n[1],n[2]).length(),a=Ln.set(n[4],n[5],n[6]).length(),o=Ln.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],si.copy(this);let l=1/s,c=1/a,h=1/o;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=c,si.elements[5]*=c,si.elements[6]*=c,si.elements[8]*=h,si.elements[9]*=h,si.elements[10]*=h,t.setFromRotationMatrix(si),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(i-n),u=(t+e)/(t-e),d=(i+n)/(i-n),f,p;if(o===Jn)f=-(a+s)/(a-s),p=-2*a*s/(a-s);else{if(o!==qs)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-s),p=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-n),u=1/(a-s),d=(t+e)*c,f=(i+n)*h,p,v;if(o===Jn)p=(a+s)*u,v=-2*u;else{if(o!==qs)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);p=s*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ln=new S,si=new Ae,vp=new S(0,0,0),xp=new S(1,1,1),zi=new S,ms=new S,Bt=new S,Eh=new Ae,Ah=new qt,ui=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Eh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ah.setFromEuler(this),this.setFromQuaternion(Ah,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},_p=0,Rh=new S,Un=new qt,Ei=new Ae,gs=new S,Sr=new S,yp=new S,Mp=new qt,Ch=new S(1,0,0),Ih=new S(0,1,0),Ph=new S(0,0,1),Lh={type:"added"},bp={type:"removed"},Dn={type:"childadded",child:null},_o={type:"childremoved",child:null},Et=class r extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new S,t=new ui,i=new qt,n=new S(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Pe}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Un.setFromAxisAngle(e,t),this.quaternion.multiply(Un),this}rotateOnWorldAxis(e,t){return Un.setFromAxisAngle(e,t),this.quaternion.premultiply(Un),this}rotateX(e){return this.rotateOnAxis(Ch,e)}rotateY(e){return this.rotateOnAxis(Ih,e)}rotateZ(e){return this.rotateOnAxis(Ph,e)}translateOnAxis(e,t){return Rh.copy(e).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ch,e)}translateY(e){return this.translateOnAxis(Ih,e)}translateZ(e){return this.translateOnAxis(Ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?gs.copy(e):gs.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Sr,gs,this.up):Ei.lookAt(gs,Sr,this.up),this.quaternion.setFromRotationMatrix(Ei),n&&(Ei.extractRotation(n.matrixWorld),Un.setFromRotationMatrix(Ei),this.quaternion.premultiply(Un.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lh),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bp),_o.child=e,this.dispatchEvent(_o),_o.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lh),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,yp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,Mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};Et.DEFAULT_UP=new S(0,1,0),Et.DEFAULT_MATRIX_AUTO_UPDATE=!0,Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new S,Ai=new S,yo=new S,Ri=new S,Nn=new S,On=new S,Uh=new S,Mo=new S,bo=new S,So=new S,wo=new nt,To=new nt,Eo=new nt,Gi=class r{constructor(e=new S,t=new S,i=new S){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),ai.subVectors(e,t),n.cross(ai);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){ai.subVectors(n,t),Ai.subVectors(i,t),yo.subVectors(e,t);let a=ai.dot(ai),o=ai.dot(Ai),l=ai.dot(yo),c=Ai.dot(Ai),h=Ai.dot(yo),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Ri)!==null&&Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ri.x),l.addScaledVector(a,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(e,t,i,n,s,a){return wo.setScalar(0),To.setScalar(0),Eo.setScalar(0),wo.fromBufferAttribute(e,t),To.fromBufferAttribute(e,i),Eo.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(wo,s.x),a.addScaledVector(To,s.y),a.addScaledVector(Eo,s.z),a}static isFrontFacing(e,t,i,n){return ai.subVectors(i,t),Ai.subVectors(e,t),ai.cross(Ai).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),.5*ai.cross(Ai).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;Nn.subVectors(n,i),On.subVectors(s,i),Mo.subVectors(e,i);let l=Nn.dot(Mo),c=On.dot(Mo);if(l<=0&&c<=0)return t.copy(i);bo.subVectors(e,n);let h=Nn.dot(bo),u=On.dot(bo);if(h>=0&&u<=h)return t.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Nn,a);So.subVectors(e,s);let f=Nn.dot(So),p=On.dot(So);if(p>=0&&f<=p)return t.copy(s);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(On,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Uh.subVectors(s,n),o=(u-h)/(u-h+(f-p)),t.copy(n).addScaledVector(Uh,o);let g=1/(m+v+d);return a=v*g,o=d*g,t.copy(i).addScaledVector(Nn,a).addScaledVector(On,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},vs={h:0,s:0,l:0};function Ao(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Me=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ge.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=Ge.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ge.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=Ge.workingColorSpace){if(e=dp(e,1),t=Mt(t,0,1),i=Mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ao(a,s,e+1/3),this.g=Ao(a,s,e),this.b=Ao(a,s,e-1/3)}return Ge.toWorkingColorSpace(this,n),this}setStyle(e,t=Tt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let i=Du[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return Ge.fromWorkingColorSpace(wt.copy(this),e),65536*Math.round(Mt(255*wt.r,0,255))+256*Math.round(Mt(255*wt.g,0,255))+Math.round(Mt(255*wt.b,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ge.workingColorSpace){Ge.fromWorkingColorSpace(wt.copy(this),t);let i=wt.r,n=wt.g,s=wt.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ge.workingColorSpace){return Ge.fromWorkingColorSpace(wt.copy(this),t),e.r=wt.r,e.g=wt.g,e.b=wt.b,e}getStyle(e=Tt){Ge.fromWorkingColorSpace(wt.copy(this),e);let t=wt.r,i=wt.g,n=wt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(vs);let i=co(Hi.h,vs.h,t),n=co(Hi.s,vs.s,t),s=co(Hi.l,vs.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wt=new Me;Me.NAMES=Du;var Sp=0,ji=class extends Xi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=ar(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ur,this.blendDst=Go,this.blendEquation=ln,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=An,this.stencilZFail=An,this.stencilZPass=An,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ur&&(i.blendSrc=this.blendSrc),this.blendDst!==Go&&(i.blendDst=this.blendDst),this.blendEquation!==ln&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==An&&(i.stencilFail=this.stencilFail),this.stencilZFail!==An&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==An&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Yt=class extends ji{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},o0=wp();function wp(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,n[l]=-c-1,n[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,n[l]=13,n[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}var ht=new S,xs=new ne,qe=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=vh,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xs.fromBufferAttribute(this,t),xs.applyMatrix3(e),this.setXY(t,xs.x,xs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix3(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix4(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ht.fromBufferAttribute(this,t),ht.applyNormalMatrix(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ht.fromBufferAttribute(this,t),ht.transformDirection(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=yr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Nt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),n=Nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),n=Nt(n,this.array),s=Nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vh&&(e.usage=this.usage),e}};var $s=class extends qe{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Qs=class extends qe{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var we=class extends qe{constructor(e,t,i){super(new Float32Array(e),t,i)}},Tp=0,jt=new Ae,Ro=new Et,kn=new S,Ft=new ci,wr=new ci,gt=new S,He=class r extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uu(e)?Qs:$s)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Pe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jt.makeRotationFromQuaternion(e),this.applyMatrix4(jt),this}rotateX(e){return jt.makeRotationX(e),this.applyMatrix4(jt),this}rotateY(e){return jt.makeRotationY(e),this.applyMatrix4(jt),this}rotateZ(e){return jt.makeRotationZ(e),this.applyMatrix4(jt),this}translate(e,t,i){return jt.makeTranslation(e,t,i),this.applyMatrix4(jt),this}scale(e,t,i){return jt.makeScale(e,t,i),this.applyMatrix4(jt),this}lookAt(e){return Ro.lookAt(e),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kn).negate(),this.translate(kn.x,kn.y,kn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new we(i,3))}else{for(let i=0,n=t.count;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Ft.setFromBufferAttribute(s),this.morphTargetsRelative?(gt.addVectors(this.boundingBox.min,Ft.min),this.boundingBox.expandByPoint(gt),gt.addVectors(this.boundingBox.max,Ft.max),this.boundingBox.expandByPoint(gt)):(this.boundingBox.expandByPoint(Ft.min),this.boundingBox.expandByPoint(Ft.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new S,1/0);if(e){let i=this.boundingSphere.center;if(Ft.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];wr.setFromBufferAttribute(o),this.morphTargetsRelative?(gt.addVectors(Ft.min,wr.min),Ft.expandByPoint(gt),gt.addVectors(Ft.max,wr.max),Ft.expandByPoint(gt)):(Ft.expandByPoint(wr.min),Ft.expandByPoint(wr.max))}Ft.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)gt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(gt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)gt.fromBufferAttribute(o,c),l&&(kn.fromBufferAttribute(e,c),gt.add(kn)),n=Math.max(n,i.distanceToSquared(gt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<i.count;D++)o[D]=new S,l[D]=new S;let c=new S,h=new S,u=new S,d=new ne,f=new ne,p=new ne,v=new S,m=new S;function g(D,N,z){c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,N),u.fromBufferAttribute(i,z),d.fromBufferAttribute(s,D),f.fromBufferAttribute(s,N),p.fromBufferAttribute(s,z),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let G=1/(f.x*p.y-p.x*f.y);isFinite(G)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(G),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(G),o[D].add(v),o[N].add(v),o[z].add(v),l[D].add(m),l[N].add(m),l[z].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let D=0,N=x.length;D<N;++D){let z=x[D],G=z.start;for(let H=G,q=G+z.count;H<q;H+=3)g(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let _=new S,y=new S,A=new S,M=new S;function C(D){A.fromBufferAttribute(n,D),M.copy(A);let N=o[D];_.copy(N),_.sub(A.multiplyScalar(A.dot(N))).normalize(),y.crossVectors(M,N);let z=y.dot(l[D])<0?-1:1;a.setXYZW(D,_.x,_.y,_.z,z)}for(let D=0,N=x.length;D<N;++D){let z=x[D],G=z.start;for(let H=G,q=G+z.count;H<q;H+=3)C(e.getX(H+0)),C(e.getX(H+1)),C(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qe(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new S,s=new S,a=new S,o=new S,l=new S,c=new S,h=new S,u=new S;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)gt.fromBufferAttribute(e,t),gt.normalize(),e.setXYZ(t,gt.x,gt.y,gt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let v=0,m=l.length;v<m;v++){f=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dh=new Ae,nn=new Kn,_s=new hi,Nh=new S,ys=new S,Ms=new S,bs=new S,Co=new S,Ss=new S,Oh=new S,ws=new S,Le=class extends Et{constructor(e=new He,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){Ss.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Co.fromBufferAttribute(u,e),a?Ss.addScaledVector(Co,h):Ss.addScaledVector(Co.sub(t),h))}t.add(Ss)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),_s.copy(i.boundingSphere),_s.applyMatrix4(s),nn.copy(e.ray).recast(e.near),_s.containsPoint(nn.origin)===!1&&(nn.intersectSphere(_s,Nh)===null||nn.origin.distanceToSquared(Nh)>(e.far-e.near)**2))return;Dh.copy(s).invert(),nn.copy(e.ray).applyMatrix4(Dh),i.boundingBox!==null&&nn.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,nn)}}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex];for(let x=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));x<_;x+=3)n=Ts(this,g,e,i,c,h,u,o.getX(x),o.getX(x+1),o.getX(x+2)),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);p<v;p+=3)n=Ts(this,a,e,i,c,h,u,o.getX(p),o.getX(p+1),o.getX(p+2)),n&&(n.faceIndex=Math.floor(p/3),t.push(n));else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex];for(let x=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));x<_;x+=3)n=Ts(this,g,e,i,c,h,u,x,x+1,x+2),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);p<v;p+=3)n=Ts(this,a,e,i,c,h,u,p,p+1,p+2),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}};function Ts(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,ys),r.getVertexPosition(l,Ms),r.getVertexPosition(c,bs);let h=(function(u,d,f,p,v,m,g,x){let _;if(_=d.side===1?p.intersectTriangle(g,m,v,!0,x):p.intersectTriangle(v,m,g,d.side===0,x),_===null)return null;ws.copy(x),ws.applyMatrix4(u.matrixWorld);let y=f.ray.origin.distanceTo(ws);return y<f.near||y>f.far?null:{distance:y,point:ws.clone(),object:u}})(r,e,t,i,ys,Ms,bs,Oh);if(h){let u=new S;Gi.getBarycoord(Oh,ys,Ms,bs,u),n&&(h.uv=Gi.getInterpolatedAttribute(n,o,l,c,u,new ne)),s&&(h.uv1=Gi.getInterpolatedAttribute(s,o,l,c,u,new ne)),a&&(h.normal=Gi.getInterpolatedAttribute(a,o,l,c,u,new S),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new S,materialIndex:0};Gi.getNormal(ys,Ms,bs,d.normal),h.face=d,h.barycoord=u}return h}var qi=class r extends He{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;function p(v,m,g,x,_,y,A,M,C,D,N){let z=y/C,G=A/D,H=y/2,q=A/2,V=M/2,Z=C+1,K=D+1,re=0,ie=0,ge=new S;for(let be=0;be<K;be++){let te=be*G-q;for(let ae=0;ae<Z;ae++){let pe=ae*z-H;ge[v]=pe*x,ge[m]=te*_,ge[g]=V,c.push(ge.x,ge.y,ge.z),ge[v]=0,ge[m]=0,ge[g]=M>0?1:-1,h.push(ge.x,ge.y,ge.z),u.push(ae/C),u.push(1-be/D),re+=1}}for(let be=0;be<D;be++)for(let te=0;te<C;te++){let ae=d+te+Z*be,pe=d+te+Z*(be+1),fe=d+(te+1)+Z*(be+1),ce=d+(te+1)+Z*be;l.push(ae,pe,ce),l.push(pe,fe,ce),ie+=6}o.addGroup(f,ie,N),f+=ie,d+=re}p("z","y","x",-1,-1,i,t,e,a,s,0),p("z","y","x",1,-1,i,t,-e,a,s,1),p("x","z","y",1,1,e,i,t,n,a,2),p("x","z","y",1,-1,e,i,-t,n,a,3),p("x","y","z",1,-1,e,t,i,n,s,4),p("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $n(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Lt(r){let e={};for(let t=0;t<r.length;t++){let i=$n(r[t]);for(let n in i)e[n]=i[n]}return e}function Nu(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ge.workingColorSpace}var Ep={clone:$n,merge:Lt},At=class extends ji{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$n(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Br=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=new S,kh=new ne,Bh=new ne,Ut=class extends Br{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*yl*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Xs*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*yl*Math.atan(Math.tan(.5*Xs*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,kh,Bh),t.subVectors(Bh,kh)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Xs*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bn=-90,wl=class extends Et{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ut(Bn,1,e,t);n.layers=this.layers,this.add(n);let s=new Ut(Bn,1,e,t);s.layers=this.layers,this.add(s);let a=new Ut(Bn,1,e,t);a.layers=this.layers,this.add(a);let o=new Ut(Bn,1,e,t);o.layers=this.layers,this.add(o);let l=new Ut(Bn,1,e,t);l.layers=this.layers,this.add(l);let c=new Ut(Bn,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Jn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==qs)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ea=class extends Ot{constructor(e,t,i,n,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:jn,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tl=class extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new ea(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ii}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new qi(5,5,5),s=new At({name:"CubemapFromEquirect",uniforms:$n(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Le(n,s),o=t.minFilter;return t.minFilter===Vn&&(t.minFilter=Ii),new wl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},Io=new S,Ap=new S,Rp=new Pe,Ci=class{constructor(e=new S(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Io.subVectors(i,t).cross(Ap.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Io),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Rp.getNormalMatrix(e),n=this.coplanarPoint(Io).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},rn=new hi,Es=new S,Qn=class{constructor(e=new Ci,t=new Ci,i=new Ci,n=new Ci,s=new Ci,a=new Ci){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,s=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],p=n[9],v=n[10],m=n[11],g=n[12],x=n[13],_=n[14],y=n[15];if(i[0].setComponents(l-s,d-c,m-f,y-g).normalize(),i[1].setComponents(l+s,d+c,m+f,y+g).normalize(),i[2].setComponents(l+a,d+h,m+p,y+x).normalize(),i[3].setComponents(l-a,d-h,m-p,y-x).normalize(),i[4].setComponents(l-o,d-u,m-v,y-_).normalize(),t===Jn)i[5].setComponents(l+o,d+u,m+v,y+_).normalize();else{if(t!==qs)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,v,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rn)}intersectsSprite(e){return rn.center.set(0,0,0),rn.radius=.7071067811865476,rn.applyMatrix4(e.matrixWorld),this.intersectsSphere(rn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Es.x=n.normal.x>0?e.max.x:e.min.x,Es.y=n.normal.y>0?e.max.y:e.min.y,Es.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Es)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ou(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Cp(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(r.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let n=e.get(t);if(n===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,i));else if(n.version<t.version){if(n.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],f=c[u];f.start<=d.start+d.count+1?d.count=Math.max(d.count,f.start+f.count-d.start):(++h,c[h]=f)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let f=c[u];r.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}a.clearUpdateRanges()}a.onUploadCallback()})(n.buffer,t,i),n.version=t.version}}}}var Li=class r extends He{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let x=g*d-a;for(let _=0;_<c;_++){let y=_*u-s;p.push(y,-x,0),v.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let _=x+c*g,y=x+c*(g+1),A=x+1+c*(g+1),M=x+1+c*g;f.push(_,y,M),f.push(y,A,M)}this.setIndex(f),this.setAttribute("position",new we(p,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},De={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},oe={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pe}},envmap:{envMap:{value:null},envMapRotation:{value:new Pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pe},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0},uvTransform:{value:new Pe}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}}},gi={basic:{uniforms:Lt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:Lt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Me(0)}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:Lt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:Lt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:Lt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Me(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:Lt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:Lt([oe.points,oe.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:Lt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:Lt([oe.common,oe.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:Lt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:Lt([oe.sprite,oe.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pe}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distanceRGBA:{uniforms:Lt([oe.common,oe.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distanceRGBA_vert,fragmentShader:De.distanceRGBA_frag},shadow:{uniforms:Lt([oe.lights,oe.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};gi.physical={uniforms:Lt([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pe},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pe},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pe},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pe},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pe},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pe}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var As={r:0,b:0,g:0},sn=new ui,Ip=new Ae;function Pp(r,e,t,i,n,s,a){let o=new Me(0),l,c,h=s===!0?0:1,u=null,d=0,f=null;function p(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function v(m,g){m.getRGB(As,Nu(r)),i.buffers.color.setClear(As.r,As.g,As.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,v(o,h)},render:function(m){let g=!1,x=p(m);x===null?v(o,h):x&&x.isColor&&(v(x,1),g=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,g){let x=p(g);x&&(x.isCubeTexture||x.mapping===_a)?(c===void 0&&(c=new Le(new qi(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:$n(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,y,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),sn.copy(g.backgroundRotation),sn.x*=-1,sn.y*=-1,sn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(sn.y*=-1,sn.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ip.makeRotationFromEuler(sn)),c.material.toneMapped=Ge.getTransfer(x.colorSpace)!==Ye,u===x&&d===x.version&&f===r.toneMapping||(c.material.needsUpdate=!0,u=x,d=x.version,f=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Le(new Li(2,2),new At({name:"BackgroundMaterial",uniforms:$n(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Ge.getTransfer(x.colorSpace)!==Ye,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===x.version&&f===r.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,f=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function Lp(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=c(null),s=n,a=!1;function o(g){return r.bindVertexArray(g)}function l(g){return r.deleteVertexArray(g)}function c(g){let x=[],_=[],y=[];for(let A=0;A<t;A++)x[A]=0,_[A]=0,y[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:_,attributeDivisors:y,object:g,attributes:{},index:null}}function h(){let g=s.newAttributes;for(let x=0,_=g.length;x<_;x++)g[x]=0}function u(g){d(g,0)}function d(g,x){let _=s.newAttributes,y=s.enabledAttributes,A=s.attributeDivisors;_[g]=1,y[g]===0&&(r.enableVertexAttribArray(g),y[g]=1),A[g]!==x&&(r.vertexAttribDivisor(g,x),A[g]=x)}function f(){let g=s.newAttributes,x=s.enabledAttributes;for(let _=0,y=x.length;_<y;_++)x[_]!==g[_]&&(r.disableVertexAttribArray(_),x[_]=0)}function p(g,x,_,y,A,M,C){C===!0?r.vertexAttribIPointer(g,x,_,A,M):r.vertexAttribPointer(g,x,_,y,A,M)}function v(){m(),a=!0,s!==n&&(s=n,o(s.object))}function m(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(g,x,_,y,A){let M=!1,C=(function(D,N,z){let G=z.wireframe===!0,H=i[D.id];H===void 0&&(H={},i[D.id]=H);let q=H[N.id];q===void 0&&(q={},H[N.id]=q);let V=q[G];return V===void 0&&(V=c(r.createVertexArray()),q[G]=V),V})(y,_,x);s!==C&&(s=C,o(s.object)),M=(function(D,N,z,G){let H=s.attributes,q=N.attributes,V=0,Z=z.getAttributes();for(let K in Z)if(Z[K].location>=0){let re=H[K],ie=q[K];if(ie===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(ie=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(ie=D.instanceColor)),re===void 0||re.attribute!==ie||ie&&re.data!==ie.data)return!0;V++}return s.attributesNum!==V||s.index!==G})(g,y,_,A),M&&(function(D,N,z,G){let H={},q=N.attributes,V=0,Z=z.getAttributes();for(let K in Z)if(Z[K].location>=0){let re=q[K];re===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(re=D.instanceColor));let ie={};ie.attribute=re,re&&re.data&&(ie.data=re.data),H[K]=ie,V++}s.attributes=H,s.attributesNum=V,s.index=G})(g,y,_,A),A!==null&&e.update(A,r.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(D,N,z,G){h();let H=G.attributes,q=z.getAttributes(),V=N.defaultAttributeValues;for(let Z in q){let K=q[Z];if(K.location>=0){let re=H[Z];if(re===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(re=D.instanceColor)),re!==void 0){let ie=re.normalized,ge=re.itemSize,be=e.get(re);if(be===void 0)continue;let te=be.buffer,ae=be.type,pe=be.bytesPerElement,fe=ae===r.INT||ae===r.UNSIGNED_INT||re.gpuType===fc;if(re.isInterleavedBufferAttribute){let ce=re.data,E=ce.stride,T=re.offset;if(ce.isInstancedInterleavedBuffer){for(let U=0;U<K.locationSize;U++)d(K.location+U,ce.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let U=0;U<K.locationSize;U++)u(K.location+U);r.bindBuffer(r.ARRAY_BUFFER,te);for(let U=0;U<K.locationSize;U++)p(K.location+U,ge/K.locationSize,ae,ie,E*pe,(T+ge/K.locationSize*U)*pe,fe)}else{if(re.isInstancedBufferAttribute){for(let ce=0;ce<K.locationSize;ce++)d(K.location+ce,re.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ce=0;ce<K.locationSize;ce++)u(K.location+ce);r.bindBuffer(r.ARRAY_BUFFER,te);for(let ce=0;ce<K.locationSize;ce++)p(K.location+ce,ge/K.locationSize,ae,ie,ge*pe,ge/K.locationSize*ce*pe,fe)}}else if(V!==void 0){let ie=V[Z];if(ie!==void 0)switch(ie.length){case 2:r.vertexAttrib2fv(K.location,ie);break;case 3:r.vertexAttrib3fv(K.location,ie);break;case 4:r.vertexAttrib4fv(K.location,ie);break;default:r.vertexAttrib1fv(K.location,ie)}}}}f()})(g,x,_,y),A!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in i){let x=i[g];for(let _ in x){let y=x[_];for(let A in y)l(y[A].object),delete y[A];delete x[_]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let x=i[g.id];for(let _ in x){let y=x[_];for(let A in y)l(y[A].object),delete y[A];delete x[_]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let x in i){let _=i[x];if(_[g.id]===void 0)continue;let y=_[g.id];for(let A in y)l(y[A].object),delete y[A];delete _[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:f}}function Up(r,e,t){let i;function n(s,a,o){o!==0&&(r.drawArraysInstanced(i,s,a,o),t.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){r.drawArrays(i,s,a),t.update(a,i,1)},this.renderInstances=n,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)n(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,i,1)}}}function Dp(r,e,t,i){let n;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:s,textureFormatReadable:function(d){return d===xi||i.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let f=d===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==_i&&i.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==vi&&!f)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function Np(r){let e=this,t=null,i=0,n=!1,s=!1,a=new Ci,o=new Pe,l={value:null,needsUpdate:!1};function c(h,u,d,f){let p=h!==null?h.length:0,v=null;if(p!==0){if(v=l.value,f!==!0||v===null){let m=d+4*p,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let x=0,_=d;x!==p;++x,_+=4)a.copy(h[x]).applyMatrix4(g,o),a.normal.toArray(v,_),v[_+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||n;return n=u,i=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let f=h.clippingPlanes,p=h.clipIntersection,v=h.clipShadows,m=r.get(h);if(!n||f===null||f.length===0||s&&!v)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=s?0:i,x=4*g,_=m.clippingState||null;l.value=_,_=c(f,u,x,d);for(let y=0;y!==x;++y)_[y]=t[y];m.clippingState=_,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=g}}}function Op(r){let e=new WeakMap;function t(n,s){return s===Wo?n.mapping=jn:s===Xo&&(n.mapping=qn),n}function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping;if(s===Wo||s===Xo){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new Tl(a.height);return o.fromEquirectangularTexture(r,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var er=class extends Br{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fh=[.125,.215,.35,.446,.526,.582],Tr=20,Po=new er,zh=new Me,Lo=null,Uo=0,Do=0,No=!1,on=(1+Math.sqrt(5))/2,Fn=1/on,Hh=[new S(-on,Fn,0),new S(on,Fn,0),new S(-Fn,0,on),new S(Fn,0,on),new S(0,on,-Fn),new S(0,on,Fn),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)],ta=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){Lo=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),Do=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lo,Uo,Do),this._renderer.xr.enabled=No,e.scissorTest=!1,Rs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===jn||e.mapping===qn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lo=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),Do=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:vn,format:xi,colorSpace:sr,depthBuffer:!1},n=Vh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vh(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+Fh.length;for(let d=0;d<u;d++){let f=Math.pow(2,h);l.push(f);let p=1/f;d>a-4?p=Fh[d-a+4-1]:d===0&&(p=0),c.push(p);let v=1/(f-2),m=-v,g=1+v,x=[m,m,g,m,g,g,m,m,g,g,m,g],_=6,y=6,A=3,M=2,C=1,D=new Float32Array(A*y*_),N=new Float32Array(M*y*_),z=new Float32Array(C*y*_);for(let H=0;H<_;H++){let q=H%3*2/3-1,V=H>2?0:-1,Z=[q,V,0,q+2/3,V,0,q+2/3,V+1,0,q,V,0,q+2/3,V+1,0,q,V+1,0];D.set(Z,A*y*H),N.set(x,M*y*H);let K=[H,H,H,H,H,H];z.set(K,C*y*H)}let G=new He;G.setAttribute("position",new qe(D,A)),G.setAttribute("uv",new qe(N,M)),G.setAttribute("faceIndex",new qe(z,C)),o.push(G),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Tr),h=new S(0,1,0);return new At({name:"SphericalGaussianBlur",defines:{n:Tr,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:yc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return n}_compileMaterial(e){let t=new Le(this._lodPlanes[0],e);this._renderer.compile(t,Po)}_sceneToCubeUV(e,t,i,n){let s=new Ut(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(zh),l.toneMapping=0,l.autoClear=!1;let u=new Yt({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new Le(new qi,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(zh),f=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(s.up.set(0,a[v],0),s.lookAt(o[v],0,0)):m===1?(s.up.set(0,0,a[v]),s.lookAt(0,o[v],0)):(s.up.set(0,a[v],0),s.lookAt(0,0,o[v]));let g=this._cubeSize;Rs(n,m*g,v>2?g:0,g,g),l.setRenderTarget(n),f&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===jn||e.mapping===qn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gh());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new Le(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Rs(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,Po)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Hh[(n-s-1)%Hh.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Le(this._lodPlanes[n],c),u=c.uniforms,d=this._sizeLods[i]-1,f=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,p=s/f,v=isFinite(s)?1+Math.floor(3*p):Tr;v>Tr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],g=0;for(let y=0;y<Tr;++y){let A=y/p,M=Math.exp(-A*A/2);m.push(M),y===0?g+=M:y<v&&(g+=2*M)}for(let y=0;y<m.length;y++)m[y]=m[y]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=f,u.mipInt.value=x-i;let _=this._sizeLods[n];Rs(t,3*_*(n>x-4?n-x+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(h,Po)}};function Vh(r,e,t){let i=new li(r,e,t);return i.texture.mapping=_a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Rs(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function Gh(){return new At({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Wh(){return new At({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function yc(){return`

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
	`}function kp(r){let e=new WeakMap,t=null;function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping,a=s===Wo||s===Xo,o=s===jn||s===qn;if(a||o){let l=e.get(n),c=l!==void 0?l.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==c)return t===null&&(t=new ta(r)),l=a?t.fromEquirectangular(n,l):t.fromCubemap(n,l),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),l.texture;if(l!==void 0)return l.texture;{let h=n.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,f=6;for(let p=0;p<f;p++)u[p]!==void 0&&d++;return d===f})(h)?(t===null&&(t=new ta(r)),l=a?t.fromEquirectangular(n):t.fromCubemap(n),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),n.addEventListener("dispose",i),l.texture):null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Bp(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Cr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Fp(r,e,t,i){let n={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let f=0,p=d.length;f<p;f++)e.remove(d[f])}c.removeEventListener("dispose",a),delete n[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let m=0,g=v.length;m<g;m+=3){let x=v[m+0],_=v[m+1],y=v[m+2];c.push(x,_,_,y,y,x)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let m=0,g=v.length/3-1;m<g;m+=3){let x=m+0,_=m+1,y=m+2;c.push(x,_,_,y,y,x)}}}let f=new(Uu(c)?Qs:$s)(c,1);f.version=d;let p=s.get(l);p&&e.remove(p),s.set(l,f)}return{get:function(l,c){return n[c.id]===!0||(c.addEventListener("dispose",a),n[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let f=0,p=d.length;f<p;f++)e.update(d[f],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function zp(r,e,t){let i,n,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(i,l,n,o*s,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){n=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(i,l,n,o*s),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,n,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,n,o,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=l[f]*h[f];t.update(d,i,1)}}}function Hp(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Vp(r,e,t){let i=new WeakMap,n=new nt;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(a);if(u===void 0||u.count!==h){let D=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],x=0;d===!0&&(x=1),f===!0&&(x=2),p===!0&&(x=3);let _=a.attributes.position.count*x,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*y*4*h),M=new Js(A,_,y,h);M.type=vi,M.needsUpdate=!0;let C=4*x;for(let N=0;N<h;N++){let z=v[N],G=m[N],H=g[N],q=_*y*4*N;for(let V=0;V<z.count;V++){let Z=V*C;d===!0&&(n.fromBufferAttribute(z,V),A[q+Z+0]=n.x,A[q+Z+1]=n.y,A[q+Z+2]=n.z,A[q+Z+3]=0),f===!0&&(n.fromBufferAttribute(G,V),A[q+Z+4]=n.x,A[q+Z+5]=n.y,A[q+Z+6]=n.z,A[q+Z+7]=0),p===!0&&(n.fromBufferAttribute(H,V),A[q+Z+8]=n.x,A[q+Z+9]=n.y,A[q+Z+10]=n.z,A[q+Z+11]=H.itemSize===4?n.w:1)}}u={count:h,texture:M,size:new ne(_,y)},i.set(a,u),a.addEventListener("dispose",D)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let p=0;p<l.length;p++)d+=l[p];let f=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",f),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function Gp(r,e,t,i){let n=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(n.get(c)!==o&&(e.update(c),n.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),n.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return c},dispose:function(){n=new WeakMap}}}var tr=class extends Ot{constructor(e,t,i,n,s,a,o,l,c,h=1026){if(h!==kr&&h!==Zn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===kr&&(i=un),i===void 0&&h===Zn&&(i=Yn),super(null,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:bt,this.minFilter=l!==void 0?l:bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ku=new Ot,Xh=new tr(1,1),Bu=new Js,Fu=new Sl,zu=new ea,jh=[],qh=[],Yh=new Float32Array(16),Zh=new Float32Array(9),Jh=new Float32Array(4);function or(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=jh[n];if(s===void 0&&(s=new Float32Array(n),jh[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function pt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function ft(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Ma(r,e){let t=qh[e];t===void 0&&(t=new Int32Array(e),qh[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Wp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Xp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;r.uniform2fv(this.addr,e),ft(t,e)}}function jp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pt(t,e))return;r.uniform3fv(this.addr,e),ft(t,e)}}function qp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;r.uniform4fv(this.addr,e),ft(t,e)}}function Yp(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(pt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),ft(t,e)}else{if(pt(t,i))return;Jh.set(i),r.uniformMatrix2fv(this.addr,!1,Jh),ft(t,i)}}function Zp(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(pt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),ft(t,e)}else{if(pt(t,i))return;Zh.set(i),r.uniformMatrix3fv(this.addr,!1,Zh),ft(t,i)}}function Jp(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(pt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),ft(t,e)}else{if(pt(t,i))return;Yh.set(i),r.uniformMatrix4fv(this.addr,!1,Yh),ft(t,i)}}function Kp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function $p(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;r.uniform2iv(this.addr,e),ft(t,e)}}function Qp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;r.uniform3iv(this.addr,e),ft(t,e)}}function ef(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;r.uniform4iv(this.addr,e),ft(t,e)}}function tf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function nf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;r.uniform2uiv(this.addr,e),ft(t,e)}}function rf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;r.uniform3uiv(this.addr,e),ft(t,e)}}function sf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;r.uniform4uiv(this.addr,e),ft(t,e)}}function af(r,e,t){let i=this.cache,n=t.allocateTextureUnit(),s;i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),this.type===r.SAMPLER_2D_SHADOW?(Xh.compareFunction=515,s=Xh):s=ku,t.setTexture2D(e||s,n)}function of(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Fu,n)}function lf(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||zu,n)}function cf(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Bu,n)}function hf(r,e){r.uniform1fv(this.addr,e)}function uf(r,e){let t=or(e,this.size,2);r.uniform2fv(this.addr,t)}function df(r,e){let t=or(e,this.size,3);r.uniform3fv(this.addr,t)}function pf(r,e){let t=or(e,this.size,4);r.uniform4fv(this.addr,t)}function ff(r,e){let t=or(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function mf(r,e){let t=or(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function gf(r,e){let t=or(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function vf(r,e){r.uniform1iv(this.addr,e)}function xf(r,e){r.uniform2iv(this.addr,e)}function _f(r,e){r.uniform3iv(this.addr,e)}function yf(r,e){r.uniform4iv(this.addr,e)}function Mf(r,e){r.uniform1uiv(this.addr,e)}function bf(r,e){r.uniform2uiv(this.addr,e)}function Sf(r,e){r.uniform3uiv(this.addr,e)}function wf(r,e){r.uniform4uiv(this.addr,e)}function Tf(r,e,t){let i=this.cache,n=e.length,s=Ma(t,n);pt(i,s)||(r.uniform1iv(this.addr,s),ft(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||ku,s[a])}function Ef(r,e,t){let i=this.cache,n=e.length,s=Ma(t,n);pt(i,s)||(r.uniform1iv(this.addr,s),ft(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Fu,s[a])}function Af(r,e,t){let i=this.cache,n=e.length,s=Ma(t,n);pt(i,s)||(r.uniform1iv(this.addr,s),ft(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||zu,s[a])}function Rf(r,e,t){let i=this.cache,n=e.length,s=Ma(t,n);pt(i,s)||(r.uniform1iv(this.addr,s),ft(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Bu,s[a])}var El=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return Wp;case 35664:return Xp;case 35665:return jp;case 35666:return qp;case 35674:return Yp;case 35675:return Zp;case 35676:return Jp;case 5124:case 35670:return Kp;case 35667:case 35671:return $p;case 35668:case 35672:return Qp;case 35669:case 35673:return ef;case 5125:return tf;case 36294:return nf;case 36295:return rf;case 36296:return sf;case 35678:case 36198:case 36298:case 36306:case 35682:return af;case 35679:case 36299:case 36307:return of;case 35680:case 36300:case 36308:case 36293:return lf;case 36289:case 36303:case 36311:case 36292:return cf}})(t.type)}},Al=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return hf;case 35664:return uf;case 35665:return df;case 35666:return pf;case 35674:return ff;case 35675:return mf;case 35676:return gf;case 5124:case 35670:return vf;case 35667:case 35671:return xf;case 35668:case 35672:return _f;case 35669:case 35673:return yf;case 5125:return Mf;case 36294:return bf;case 36295:return Sf;case 36296:return wf;case 35678:case 36198:case 36298:case 36306:case 35682:return Tf;case 35679:case 36299:case 36307:return Ef;case 35680:case 36300:case 36308:case 36293:return Af;case 36289:case 36303:case 36311:case 36292:return Rf}})(t.type)}},Rl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},Oo=/(\w+)(\])?(\[|\.)?/g;function Kh(r,e){r.seq.push(e),r.map[e.id]=e}function Cf(r,e,t){let i=r.name,n=i.length;for(Oo.lastIndex=0;;){let s=Oo.exec(i),a=Oo.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===n){Kh(t,c===void 0?new El(o,r,e):new Al(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Rl(o),Kh(t,h)),t=h}}}var Xn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);Cf(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function $h(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var If=0,Qh=new Pe;function eu(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let f=u;f<d;f++){let p=f+1;h.push(`${p===l?">":" "} ${p}: ${c[f]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return n}function Pf(r,e){let t=(function(i){Ge._getMatrix(Qh,Ge.workingColorSpace,i);let n=`mat3( ${Qh.elements.map((s=>s.toFixed(4)))} )`;switch(Ge.getTransfer(i)){case ya:return[n,"LinearTransferOETF"];case Ye:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[n,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Lf(r,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cs=new S;function Uf(){return Ge.getLuminanceCoefficients(Cs),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Cs.x.toFixed(4)}, ${Cs.y.toFixed(4)}, ${Cs.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Er(r){return r!==""}function tu(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function iu(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Df=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(r){return r.replace(Df,Of)}var Nf=new Map;function Of(r,e){let t=De[e];if(t===void 0){let i=Nf.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=De[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Cl(t)}var kf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nu(r){return r.replace(kf,Bf)}function Bf(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function ru(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function Ff(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(G){let H="SHADOWMAP_TYPE_BASIC";return G.shadowMapType===1?H="SHADOWMAP_TYPE_PCF":G.shadowMapType===2?H="SHADOWMAP_TYPE_PCF_SOFT":G.shadowMapType===3&&(H="SHADOWMAP_TYPE_VSM"),H})(t),c=(function(G){let H="ENVMAP_TYPE_CUBE";if(G.envMap)switch(G.envMapMode){case jn:case qn:H="ENVMAP_TYPE_CUBE";break;case _a:H="ENVMAP_TYPE_CUBE_UV"}return H})(t),h=(function(G){let H="ENVMAP_MODE_REFLECTION";return G.envMap&&G.envMapMode===qn&&(H="ENVMAP_MODE_REFRACTION"),H})(t),u=(function(G){let H="ENVMAP_BLENDING_NONE";if(G.envMap)switch(G.combine){case 0:H="ENVMAP_BLENDING_MULTIPLY";break;case 1:H="ENVMAP_BLENDING_MIX";break;case 2:H="ENVMAP_BLENDING_ADD"}return H})(t),d=(function(G){let H=G.envMapCubeUVHeight;if(H===null)return null;let q=Math.log2(H)-2,V=1/H;return{texelWidth:1/(3*Math.max(Math.pow(2,q),112)),texelHeight:V,maxMip:q}})(t),f=(function(G){return[G.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",G.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)})(t),p=(function(G){let H=[];for(let q in G){let V=G[q];V!==!1&&H.push("#define "+q+" "+V)}return H.join(`
`)})(s),v=n.createProgram(),m,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Er).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Er).join(`
`),g.length>0&&(g+=`
`)):(m=[ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),g=[ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?De.tonemapping_pars_fragment:"",t.toneMapping!==0?Lf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,Pf("linearToOutputTexel",t.outputColorSpace),Uf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Er).join(`
`)),a=Cl(a),a=tu(a,t),a=iu(a,t),o=Cl(o),o=tu(o,t),o=iu(o,t),a=nu(a),o=nu(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+m+a,y=x+g+o,A=$h(n,n.VERTEX_SHADER,_),M=$h(n,n.FRAGMENT_SHADER,y);function C(G){if(r.debug.checkShaderErrors){let H=n.getProgramInfoLog(v).trim(),q=n.getShaderInfoLog(A).trim(),V=n.getShaderInfoLog(M).trim(),Z=!0,K=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(Z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,v,A,M);else{let re=eu(n,A,"vertex"),ie=eu(n,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+H+`
`+re+`
`+ie)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):q!==""&&V!==""||(K=!1);K&&(G.diagnostics={runnable:Z,programLog:H,vertexShader:{log:q,prefix:m},fragmentShader:{log:V,prefix:g}})}n.deleteShader(A),n.deleteShader(M),D=new Xn(n,v),N=(function(H,q){let V={},Z=H.getProgramParameter(q,H.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let re=H.getActiveAttrib(q,K),ie=re.name,ge=1;re.type===H.FLOAT_MAT2&&(ge=2),re.type===H.FLOAT_MAT3&&(ge=3),re.type===H.FLOAT_MAT4&&(ge=4),V[ie]={type:re.type,location:H.getAttribLocation(q,ie),locationSize:ge}}return V})(n,v)}let D,N;n.attachShader(v,A),n.attachShader(v,M),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v),this.getUniforms=function(){return D===void 0&&C(this),D},this.getAttributes=function(){return N===void 0&&C(this),N};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=n.getProgramParameter(v,37297)),z},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=If++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=M,this}var zf=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Pl(e),t.set(e,i)),i}},Pl=class{constructor(e){this.id=zf++,this.code=e,this.usedTimes=0}};function Hf(r,e,t,i,n,s,a){let o=new Ks,l=new Il,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,x,_,y){let A=_.fog,M=y.geometry,C=m.isMeshStandardMaterial?_.environment:null,D=(m.isMeshStandardMaterial?t:e).get(m.envMap||C),N=D&&D.mapping===_a?D.image.height:null,z=p[m.type];m.precision!==null&&(f=n.getMaxPrecision(m.precision),f!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",f,"instead."));let G=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,H=G!==void 0?G.length:0,q,V,Z,K,re=0;if(M.morphAttributes.position!==void 0&&(re=1),M.morphAttributes.normal!==void 0&&(re=2),M.morphAttributes.color!==void 0&&(re=3),z){let vr=gi[z];q=vr.vertexShader,V=vr.fragmentShader}else q=m.vertexShader,V=m.fragmentShader,l.update(m),Z=l.getVertexShaderID(m),K=l.getFragmentShaderID(m);let ie=r.getRenderTarget(),ge=r.state.buffers.depth.getReversed(),be=y.isInstancedMesh===!0,te=y.isBatchedMesh===!0,ae=!!m.map,pe=!!m.matcap,fe=!!D,ce=!!m.aoMap,E=!!m.lightMap,T=!!m.bumpMap,U=!!m.normalMap,L=!!m.displacementMap,R=!!m.emissiveMap,P=!!m.metalnessMap,b=!!m.roughnessMap,I=m.anisotropy>0,k=m.clearcoat>0,Q=m.dispersion>0,O=m.iridescence>0,J=m.sheen>0,Y=m.transmission>0,ee=I&&!!m.anisotropyMap,ue=k&&!!m.clearcoatMap,he=k&&!!m.clearcoatNormalMap,_e=k&&!!m.clearcoatRoughnessMap,Re=O&&!!m.iridescenceMap,Ve=O&&!!m.iridescenceThicknessMap,Oe=J&&!!m.sheenColorMap,ye=J&&!!m.sheenRoughnessMap,je=!!m.specularMap,Ke=!!m.specularColorMap,st=!!m.specularIntensityMap,me=Y&&!!m.transmissionMap,Be=Y&&!!m.thicknessMap,Je=!!m.gradientMap,Tn=!!m.alphaMap,as=m.alphaTest>0,ei=!!m.alphaHash,fi=!!m.extensions,Ji=0;m.toneMapped&&(ie!==null&&ie.isXRRenderTarget!==!0||(Ji=r.toneMapping));let B={shaderID:z,shaderType:m.type,shaderName:m.name,vertexShader:q,fragmentShader:V,defines:m.defines,customVertexShaderID:Z,customFragmentShaderID:K,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:f,batching:te,batchingColor:te&&y._colorsTexture!==null,instancing:be,instancingColor:be&&y.instanceColor!==null,instancingMorph:be&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?r.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:sr,alphaToCoverage:!!m.alphaToCoverage,map:ae,matcap:pe,envMap:fe,envMapMode:fe&&D.mapping,envMapCubeUVHeight:N,aoMap:ce,lightMap:E,bumpMap:T,normalMap:U,displacementMap:d&&L,emissiveMap:R,normalMapObjectSpace:U&&m.normalMapType===1,normalMapTangentSpace:U&&m.normalMapType===0,metalnessMap:P,roughnessMap:b,anisotropy:I,anisotropyMap:ee,clearcoat:k,clearcoatMap:ue,clearcoatNormalMap:he,clearcoatRoughnessMap:_e,dispersion:Q,iridescence:O,iridescenceMap:Re,iridescenceThicknessMap:Ve,sheen:J,sheenColorMap:Oe,sheenRoughnessMap:ye,specularMap:je,specularColorMap:Ke,specularIntensityMap:st,transmission:Y,transmissionMap:me,thicknessMap:Be,gradientMap:Je,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:Tn,alphaTest:as,alphaHash:ei,combine:m.combine,mapUv:ae&&v(m.map.channel),aoMapUv:ce&&v(m.aoMap.channel),lightMapUv:E&&v(m.lightMap.channel),bumpMapUv:T&&v(m.bumpMap.channel),normalMapUv:U&&v(m.normalMap.channel),displacementMapUv:L&&v(m.displacementMap.channel),emissiveMapUv:R&&v(m.emissiveMap.channel),metalnessMapUv:P&&v(m.metalnessMap.channel),roughnessMapUv:b&&v(m.roughnessMap.channel),anisotropyMapUv:ee&&v(m.anisotropyMap.channel),clearcoatMapUv:ue&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:he&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:ye&&v(m.sheenRoughnessMap.channel),specularMapUv:je&&v(m.specularMap.channel),specularColorMapUv:Ke&&v(m.specularColorMap.channel),specularIntensityMapUv:st&&v(m.specularIntensityMap.channel),transmissionMapUv:me&&v(m.transmissionMap.channel),thicknessMapUv:Be&&v(m.thicknessMap.channel),alphaMapUv:Tn&&v(m.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(U||I),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!M.attributes.uv&&(ae||Tn),fog:!!A,useFog:m.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ge,skinning:y.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:re,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&x.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ji,decodeVideoTexture:ae&&m.map.isVideoTexture===!0&&Ge.getTransfer(m.map.colorSpace)===Ye,decodeVideoTextureEmissive:R&&m.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(m.emissiveMap.colorSpace)===Ye,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:fi&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fi&&m.extensions.multiDraw===!0||te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return B.vertexUv1s=c.has(1),B.vertexUv2s=c.has(2),B.vertexUv3s=c.has(3),c.clear(),B},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)g.push(x),g.push(m.defines[x]);return m.isRawShaderMaterial===!1&&((function(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)})(g,m),(function(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)})(g,m),g.push(r.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=p[m.type],x;if(g){let _=gi[g];x=Ep.clone(_.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,g){let x;for(let _=0,y=h.length;_<y;_++){let A=h[_];if(A.cacheKey===g){x=A,++x.usedTimes;break}}return x===void 0&&(x=new Ff(r,g,m,s),h.push(x)),x},releaseProgram:function(m){if(--m.usedTimes==0){let g=h.indexOf(m);h[g]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function Vf(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function Gf(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function su(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function au(){let r=[],e=0,t=[],i=[],n=[];function s(a,o,l,c,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?n.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?n.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Gf),i.length>1&&i.sort(o||su),n.length>1&&n.sort(o||su)}}}function Wf(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new au,r.set(e,[n])):t>=i.length?(n=new au,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function Xf(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new S,color:new Me};break;case"SpotLight":t={position:new S,direction:new S,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new S,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new S,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new S,halfWidth:new S,halfHeight:new S}}return r[e.id]=t,t}}}var jf=0;function qf(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Yf(r){let e=new Xf,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new S);let n=new S,s=new Ae,a=new Ae;return{setup:function(o){let l=0,c=0,h=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let u=0,d=0,f=0,p=0,v=0,m=0,g=0,x=0,_=0,y=0,A=0;o.sort(qf);for(let C=0,D=o.length;C<D;C++){let N=o[C],z=N.color,G=N.intensity,H=N.distance,q=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)l+=z.r*G,c+=z.g*G,h+=z.b*G;else if(N.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(N.sh.coefficients[V],G);A++}else if(N.isDirectionalLight){let V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Z=N.shadow,K=t.get(N);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,i.directionalShadow[u]=K,i.directionalShadowMap[u]=q,i.directionalShadowMatrix[u]=N.shadow.matrix,m++}i.directional[u]=V,u++}else if(N.isSpotLight){let V=e.get(N);V.position.setFromMatrixPosition(N.matrixWorld),V.color.copy(z).multiplyScalar(G),V.distance=H,V.coneCos=Math.cos(N.angle),V.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),V.decay=N.decay,i.spot[f]=V;let Z=N.shadow;if(N.map&&(i.spotLightMap[_]=N.map,_++,Z.updateMatrices(N),N.castShadow&&y++),i.spotLightMatrix[f]=Z.matrix,N.castShadow){let K=t.get(N);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,i.spotShadow[f]=K,i.spotShadowMap[f]=q,x++}f++}else if(N.isRectAreaLight){let V=e.get(N);V.color.copy(z).multiplyScalar(G),V.halfWidth.set(.5*N.width,0,0),V.halfHeight.set(0,.5*N.height,0),i.rectArea[p]=V,p++}else if(N.isPointLight){let V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),V.distance=N.distance,V.decay=N.decay,N.castShadow){let Z=N.shadow,K=t.get(N);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,K.shadowCameraNear=Z.camera.near,K.shadowCameraFar=Z.camera.far,i.pointShadow[d]=K,i.pointShadowMap[d]=q,i.pointShadowMatrix[d]=N.shadow.matrix,g++}i.point[d]=V,d++}else if(N.isHemisphereLight){let V=e.get(N);V.skyColor.copy(N.color).multiplyScalar(G),V.groundColor.copy(N.groundColor).multiplyScalar(G),i.hemi[v]=V,v++}}p>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let M=i.hash;M.directionalLength===u&&M.pointLength===d&&M.spotLength===f&&M.rectAreaLength===p&&M.hemiLength===v&&M.numDirectionalShadows===m&&M.numPointShadows===g&&M.numSpotShadows===x&&M.numSpotMaps===_&&M.numLightProbes===A||(i.directional.length=u,i.spot.length=f,i.rectArea.length=p,i.point.length=d,i.hemi.length=v,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=x+_-y,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=A,M.directionalLength=u,M.pointLength=d,M.spotLength=f,M.rectAreaLength=p,M.hemiLength=v,M.numDirectionalShadows=m,M.numPointShadows=g,M.numSpotShadows=x,M.numSpotMaps=_,M.numLightProbes=A,i.version=jf++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,f=0,p=l.matrixWorldInverse;for(let v=0,m=o.length;v<m;v++){let g=o[v];if(g.isDirectionalLight){let x=i.directional[c];x.direction.setFromMatrixPosition(g.matrixWorld),n.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(p),c++}else if(g.isSpotLight){let x=i.spot[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(g.matrixWorld),n.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(p),u++}else if(g.isRectAreaLight){let x=i.rectArea[d];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(p),a.identity(),s.copy(g.matrixWorld),s.premultiply(p),a.extractRotation(s),x.halfWidth.set(.5*g.width,0,0),x.halfHeight.set(0,.5*g.height,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),d++}else if(g.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(p),h++}else if(g.isHemisphereLight){let x=i.hemi[f];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(p),f++}}},state:i}}function ou(r){let e=new Yf(r),t=[],i=[],n={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){n.camera=s,t.length=0,i.length=0},state:n,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){i.push(s)}}}function Zf(r){let e=new WeakMap;return{get:function(t,i=0){let n=e.get(t),s;return n===void 0?(s=new ou(r),e.set(t,[s])):i>=n.length?(s=new ou(r),n.push(s)):s=n[i],s},dispose:function(){e=new WeakMap}}}var Ll=class extends ji{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ul=class extends ji{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Jf(r,e,t){let i=new Qn,n=new ne,s=new ne,a=new nt,o=new Ll({depthPacking:3201}),l=new Ul,c={},h=t.maxTextureSize,u={[Nd]:1,[pc]:0,[$r]:2},d=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new He;p.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Le(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function x(M,C){let D=e.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new li(n.x,n.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(C,null,D,d,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(C,null,D,f,v,null)}function _(M,C,D,N){let z=null,G=D.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(G!==void 0)z=G;else if(z=D.isPointLight===!0?l:o,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let H=z.uuid,q=C.uuid,V=c[H];V===void 0&&(V={},c[H]=V);let Z=V[q];Z===void 0&&(Z=z.clone(),V[q]=Z,C.addEventListener("dispose",A)),z=Z}return z.visible=C.visible,z.wireframe=C.wireframe,z.side=N===3?C.shadowSide!==null?C.shadowSide:C.side:C.shadowSide!==null?C.shadowSide:u[C.side],z.alphaMap=C.alphaMap,z.alphaTest=C.alphaTest,z.map=C.map,z.clipShadows=C.clipShadows,z.clippingPlanes=C.clippingPlanes,z.clipIntersection=C.clipIntersection,z.displacementMap=C.displacementMap,z.displacementScale=C.displacementScale,z.displacementBias=C.displacementBias,z.wireframeLinewidth=C.wireframeLinewidth,z.linewidth=C.linewidth,D.isPointLight===!0&&z.isMeshDistanceMaterial===!0&&(r.properties.get(z).light=D),z}function y(M,C,D,N,z){if(M.visible===!1)return;if(M.layers.test(C.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&z===3)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,M.matrixWorld);let H=e.update(M),q=M.material;if(Array.isArray(q)){let V=H.groups;for(let Z=0,K=V.length;Z<K;Z++){let re=V[Z],ie=q[re.materialIndex];if(ie&&ie.visible){let ge=_(M,ie,N,z);M.onBeforeShadow(r,M,C,D,H,ge,re),r.renderBufferDirect(D,null,H,ge,M,re),M.onAfterShadow(r,M,C,D,H,ge,re)}}}else if(q.visible){let V=_(M,q,N,z);M.onBeforeShadow(r,M,C,D,H,V,null),r.renderBufferDirect(D,null,H,V,M,null),M.onAfterShadow(r,M,C,D,H,V,null)}}let G=M.children;for(let H=0,q=G.length;H<q;H++)y(G[H],C,D,N,z)}function A(M){M.target.removeEventListener("dispose",A);for(let C in c){let D=c[C],N=M.target.uuid;N in D&&(D[N].dispose(),delete D[N])}}this.render=function(M,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let N=r.getRenderTarget(),z=r.getActiveCubeFace(),G=r.getActiveMipmapLevel(),H=r.state;H.setBlending(0),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let q=g!==3&&this.type===3,V=g===3&&this.type!==3;for(let Z=0,K=M.length;Z<K;Z++){let re=M[Z],ie=re.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;n.copy(ie.mapSize);let ge=ie.getFrameExtents();if(n.multiply(ge),s.copy(ie.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/ge.x),n.x=s.x*ge.x,ie.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/ge.y),n.y=s.y*ge.y,ie.mapSize.y=s.y)),ie.map===null||q===!0||V===!0){let te=this.type!==3?{minFilter:bt,magFilter:bt}:{};ie.map!==null&&ie.map.dispose(),ie.map=new li(n.x,n.y,te),ie.map.texture.name=re.name+".shadowMap",ie.camera.updateProjectionMatrix()}r.setRenderTarget(ie.map),r.clear();let be=ie.getViewportCount();for(let te=0;te<be;te++){let ae=ie.getViewport(te);a.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),H.viewport(a),ie.updateMatrices(re,te),i=ie.getFrustum(),y(C,D,ie.camera,re,this.type)}ie.isPointLightShadow!==!0&&this.type===3&&x(ie,D),ie.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(N,z,G)}}var Kf={[Zd]:1,[Kd]:6,[Qd]:7,[$d]:5,[Jd]:0,[tp]:2,[ip]:4,[ep]:3};function $f(r,e){let t=new function(){let b=!1,I=new nt,k=null,Q=new nt(0,0,0,0);return{setMask:function(O){k===O||b||(r.colorMask(O,O,O,O),k=O)},setLocked:function(O){b=O},setClear:function(O,J,Y,ee,ue){ue===!0&&(O*=ee,J*=ee,Y*=ee),I.set(O,J,Y,ee),Q.equals(I)===!1&&(r.clearColor(O,J,Y,ee),Q.copy(I))},reset:function(){b=!1,k=null,Q.set(-1,0,0,0)}}},i=new function(){let b=!1,I=!1,k=null,Q=null,O=null;return{setReversed:function(J){if(I!==J){let Y=e.get("EXT_clip_control");I?Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.ZERO_TO_ONE_EXT):Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.NEGATIVE_ONE_TO_ONE_EXT);let ee=O;O=null,this.setClear(ee)}I=J},getReversed:function(){return I},setTest:function(J){J?fe(r.DEPTH_TEST):ce(r.DEPTH_TEST)},setMask:function(J){k===J||b||(r.depthMask(J),k=J)},setFunc:function(J){if(I&&(J=Kf[J]),Q!==J){switch(J){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}Q=J}},setLocked:function(J){b=J},setClear:function(J){O!==J&&(I&&(J=1-J),r.clearDepth(J),O=J)},reset:function(){b=!1,k=null,Q=null,O=null,I=!1}}},n=new function(){let b=!1,I=null,k=null,Q=null,O=null,J=null,Y=null,ee=null,ue=null;return{setTest:function(he){b||(he?fe(r.STENCIL_TEST):ce(r.STENCIL_TEST))},setMask:function(he){I===he||b||(r.stencilMask(he),I=he)},setFunc:function(he,_e,Re){k===he&&Q===_e&&O===Re||(r.stencilFunc(he,_e,Re),k=he,Q=_e,O=Re)},setOp:function(he,_e,Re){J===he&&Y===_e&&ee===Re||(r.stencilOp(he,_e,Re),J=he,Y=_e,ee=Re)},setLocked:function(he){b=he},setClear:function(he){ue!==he&&(r.clearStencil(he),ue=he)},reset:function(){b=!1,I=null,k=null,Q=null,O=null,J=null,Y=null,ee=null,ue=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,p=null,v=null,m=null,g=null,x=null,_=null,y=new Me(0,0,0),A=0,M=!1,C=null,D=null,N=null,z=null,G=null,H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,V=0,Z=r.getParameter(r.VERSION);Z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=V>=1):Z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=V>=2);let K=null,re={},ie=r.getParameter(r.SCISSOR_BOX),ge=r.getParameter(r.VIEWPORT),be=new nt().fromArray(ie),te=new nt().fromArray(ge);function ae(b,I,k,Q){let O=new Uint8Array(4),J=r.createTexture();r.bindTexture(b,J),r.texParameteri(b,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(b,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Y=0;Y<k;Y++)b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?r.texImage3D(I,0,r.RGBA,1,1,Q,0,r.RGBA,r.UNSIGNED_BYTE,O):r.texImage2D(I+Y,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,O);return J}let pe={};function fe(b){o[b]!==!0&&(r.enable(b),o[b]=!0)}function ce(b){o[b]!==!1&&(r.disable(b),o[b]=!1)}pe[r.TEXTURE_2D]=ae(r.TEXTURE_2D,r.TEXTURE_2D,1),pe[r.TEXTURE_CUBE_MAP]=ae(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[r.TEXTURE_2D_ARRAY]=ae(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),pe[r.TEXTURE_3D]=ae(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),n.setClear(0),fe(r.DEPTH_TEST),i.setFunc(3),L(!1),R(1),fe(r.CULL_FACE),U(0);let E={[ln]:r.FUNC_ADD,[Od]:r.FUNC_SUBTRACT,[kd]:r.FUNC_REVERSE_SUBTRACT};E[103]=r.MIN,E[104]=r.MAX;let T={[xa]:r.ZERO,[Qr]:r.ONE,[Bd]:r.SRC_COLOR,[Ur]:r.SRC_ALPHA,[Wd]:r.SRC_ALPHA_SATURATE,[Vd]:r.DST_COLOR,[zd]:r.DST_ALPHA,[Fd]:r.ONE_MINUS_SRC_COLOR,[Go]:r.ONE_MINUS_SRC_ALPHA,[Gd]:r.ONE_MINUS_DST_COLOR,[Hd]:r.ONE_MINUS_DST_ALPHA,[Xd]:r.CONSTANT_COLOR,[jd]:r.ONE_MINUS_CONSTANT_COLOR,[qd]:r.CONSTANT_ALPHA,[Yd]:r.ONE_MINUS_CONSTANT_ALPHA};function U(b,I,k,Q,O,J,Y,ee,ue,he){if(b!==0){if(d===!1&&(fe(r.BLEND),d=!0),b===5)O=O||I,J=J||k,Y=Y||Q,I===p&&O===g||(r.blendEquationSeparate(E[I],E[O]),p=I,g=O),k===v&&Q===m&&J===x&&Y===_||(r.blendFuncSeparate(T[k],T[Q],T[J],T[Y]),v=k,m=Q,x=J,_=Y),ee.equals(y)!==!1&&ue===A||(r.blendColor(ee.r,ee.g,ee.b,ue),y.copy(ee),A=ue),f=b,M=!1;else if(b!==f||he!==M){if(p===ln&&g===ln||(r.blendEquation(r.FUNC_ADD),p=ln,g=ln),he)switch(b){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}else switch(b){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}v=null,m=null,x=null,_=null,y.set(0,0,0),A=0,f=b,M=he}}else d===!0&&(ce(r.BLEND),d=!1)}function L(b){C!==b&&(b?r.frontFace(r.CW):r.frontFace(r.CCW),C=b)}function R(b){b!==0?(fe(r.CULL_FACE),b!==D&&(b===1?r.cullFace(r.BACK):b===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ce(r.CULL_FACE),D=b}function P(b,I,k){b?(fe(r.POLYGON_OFFSET_FILL),z===I&&G===k||(r.polygonOffset(I,k),z=I,G=k)):ce(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:n},enable:fe,disable:ce,bindFramebuffer:function(b,I){return l[b]!==I&&(r.bindFramebuffer(b,I),l[b]=I,b===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=I),b===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=I),!0)},drawBuffers:function(b,I){let k=h,Q=!1;if(b){k=c.get(I),k===void 0&&(k=[],c.set(I,k));let O=b.textures;if(k.length!==O.length||k[0]!==r.COLOR_ATTACHMENT0){for(let J=0,Y=O.length;J<Y;J++)k[J]=r.COLOR_ATTACHMENT0+J;k.length=O.length,Q=!0}}else k[0]!==r.BACK&&(k[0]=r.BACK,Q=!0);Q&&r.drawBuffers(k)},useProgram:function(b){return u!==b&&(r.useProgram(b),u=b,!0)},setBlending:U,setMaterial:function(b,I){b.side===2?ce(r.CULL_FACE):fe(r.CULL_FACE);let k=b.side===1;I&&(k=!k),L(k),b.blending===1&&b.transparent===!1?U(0):U(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),i.setFunc(b.depthFunc),i.setTest(b.depthTest),i.setMask(b.depthWrite),t.setMask(b.colorWrite);let Q=b.stencilWrite;n.setTest(Q),Q&&(n.setMask(b.stencilWriteMask),n.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),n.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),P(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?fe(r.SAMPLE_ALPHA_TO_COVERAGE):ce(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:L,setCullFace:R,setLineWidth:function(b){b!==N&&(q&&r.lineWidth(b),N=b)},setPolygonOffset:P,setScissorTest:function(b){b?fe(r.SCISSOR_TEST):ce(r.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=r.TEXTURE0+H-1),K!==b&&(r.activeTexture(b),K=b)},bindTexture:function(b,I,k){k===void 0&&(k=K===null?r.TEXTURE0+H-1:K);let Q=re[k];Q===void 0&&(Q={type:void 0,texture:void 0},re[k]=Q),Q.type===b&&Q.texture===I||(K!==k&&(r.activeTexture(k),K=k),r.bindTexture(b,I||pe[b]),Q.type=b,Q.texture=I)},unbindTexture:function(){let b=re[K];b!==void 0&&b.type!==void 0&&(r.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},updateUBOMapping:function(b,I){let k=a.get(I);k===void 0&&(k=new WeakMap,a.set(I,k));let Q=k.get(b);Q===void 0&&(Q=r.getUniformBlockIndex(I,b.name),k.set(b,Q))},uniformBlockBinding:function(b,I){let k=a.get(I).get(b);s.get(I)!==k&&(r.uniformBlockBinding(I,k,b.__bindingPointIndex),s.set(I,k))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},scissor:function(b){be.equals(b)===!1&&(r.scissor(b.x,b.y,b.z,b.w),be.copy(b))},viewport:function(b){te.equals(b)===!1&&(r.viewport(b.x,b.y,b.z,b.w),te.copy(b))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),i.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},K=null,re={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,p=null,v=null,m=null,g=null,x=null,_=null,y=new Me(0,0,0),A=0,M=!1,C=null,D=null,N=null,z=null,G=null,be.set(0,0,r.canvas.width,r.canvas.height),te.set(0,0,r.canvas.width,r.canvas.height),t.reset(),i.reset(),n.reset()}}}function lu(r,e,t,i){let n=(function(s){switch(s){case _i:case wu:return{byteLength:1,components:1};case Or:case Tu:case vn:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case un:case fc:case vi:return{byteLength:4,components:1};case Eu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(t){case Au:case Cu:return r*e;case Iu:return r*e*2;case es:case vc:return r*e/n.components*n.byteLength;case Pu:case xc:return r*e*2/n.components*n.byteLength;case Ru:return r*e*3/n.components*n.byteLength;case xi:case _c:return r*e*4/n.components*n.byteLength;case zs:case Hs:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Vs:case Gs:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Yo:case Jo:return Math.max(r,16)*Math.max(e,8)/4;case qo:case Zo:return Math.max(r,8)*Math.max(e,8)/2;case Ko:case $o:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Qo:case el:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case il:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case nl:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case rl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case sl:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case al:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case ol:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case ll:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case cl:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case hl:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case ul:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case dl:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case pl:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Ws:case fl:case ml:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Lu:case gl:return Math.ceil(r/4)*Math.ceil(e/4)*8;case vl:case xl:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qf(r,e,t,i,n,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,T){return f?new OffscreenCanvas(E,T):Ys("canvas")}function v(E,T,U){let L=1,R=ce(E);if((R.width>U||R.height>U)&&(L=U/Math.max(R.width,R.height)),L<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let P=Math.floor(L*R.width),b=Math.floor(L*R.height);u===void 0&&(u=p(P,b));let I=T?p(P,b):u;return I.width=P,I.height=b,I.getContext("2d").drawImage(E,0,0,P,b),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+P+"x"+b+")."),I}return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),E}return E}function m(E){return E.generateMipmaps}function g(E){r.generateMipmap(E)}function x(E){return E.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?r.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(E,T,U,L,R=!1){if(E!==null){if(r[E]!==void 0)return r[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let P=T;if(T===r.RED&&(U===r.FLOAT&&(P=r.R32F),U===r.HALF_FLOAT&&(P=r.R16F),U===r.UNSIGNED_BYTE&&(P=r.R8)),T===r.RED_INTEGER&&(U===r.UNSIGNED_BYTE&&(P=r.R8UI),U===r.UNSIGNED_SHORT&&(P=r.R16UI),U===r.UNSIGNED_INT&&(P=r.R32UI),U===r.BYTE&&(P=r.R8I),U===r.SHORT&&(P=r.R16I),U===r.INT&&(P=r.R32I)),T===r.RG&&(U===r.FLOAT&&(P=r.RG32F),U===r.HALF_FLOAT&&(P=r.RG16F),U===r.UNSIGNED_BYTE&&(P=r.RG8)),T===r.RG_INTEGER&&(U===r.UNSIGNED_BYTE&&(P=r.RG8UI),U===r.UNSIGNED_SHORT&&(P=r.RG16UI),U===r.UNSIGNED_INT&&(P=r.RG32UI),U===r.BYTE&&(P=r.RG8I),U===r.SHORT&&(P=r.RG16I),U===r.INT&&(P=r.RG32I)),T===r.RGB_INTEGER&&(U===r.UNSIGNED_BYTE&&(P=r.RGB8UI),U===r.UNSIGNED_SHORT&&(P=r.RGB16UI),U===r.UNSIGNED_INT&&(P=r.RGB32UI),U===r.BYTE&&(P=r.RGB8I),U===r.SHORT&&(P=r.RGB16I),U===r.INT&&(P=r.RGB32I)),T===r.RGBA_INTEGER&&(U===r.UNSIGNED_BYTE&&(P=r.RGBA8UI),U===r.UNSIGNED_SHORT&&(P=r.RGBA16UI),U===r.UNSIGNED_INT&&(P=r.RGBA32UI),U===r.BYTE&&(P=r.RGBA8I),U===r.SHORT&&(P=r.RGBA16I),U===r.INT&&(P=r.RGBA32I)),T===r.RGB&&U===r.UNSIGNED_INT_5_9_9_9_REV&&(P=r.RGB9_E5),T===r.RGBA){let b=R?ya:Ge.getTransfer(L);U===r.FLOAT&&(P=r.RGBA32F),U===r.HALF_FLOAT&&(P=r.RGBA16F),U===r.UNSIGNED_BYTE&&(P=b===Ye?r.SRGB8_ALPHA8:r.RGBA8),U===r.UNSIGNED_SHORT_4_4_4_4&&(P=r.RGBA4),U===r.UNSIGNED_SHORT_5_5_5_1&&(P=r.RGB5_A1)}return P!==r.R16F&&P!==r.R32F&&P!==r.RG16F&&P!==r.RG32F&&P!==r.RGBA16F&&P!==r.RGBA32F||e.get("EXT_color_buffer_float"),P}function y(E,T){let U;return E?T===null||T===un||T===Yn?U=r.DEPTH24_STENCIL8:T===vi?U=r.DEPTH32F_STENCIL8:T===Or&&(U=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===un||T===Yn?U=r.DEPTH_COMPONENT24:T===vi?U=r.DEPTH_COMPONENT32F:T===Or&&(U=r.DEPTH_COMPONENT16),U}function A(E,T){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==bt&&E.minFilter!==Ii?Math.log2(Math.max(T.width,T.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?T.mipmaps.length:1}function M(E){let T=E.target;T.removeEventListener("dispose",M),(function(U){let L=i.get(U);if(L.__webglInit===void 0)return;let R=U.source,P=d.get(R);if(P){let b=P[L.__cacheKey];b.usedTimes--,b.usedTimes===0&&D(U),Object.keys(P).length===0&&d.delete(R)}i.remove(U)})(T),T.isVideoTexture&&h.delete(T)}function C(E){let T=E.target;T.removeEventListener("dispose",C),(function(U){let L=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let P=0;P<6;P++){if(Array.isArray(L.__webglFramebuffer[P]))for(let b=0;b<L.__webglFramebuffer[P].length;b++)r.deleteFramebuffer(L.__webglFramebuffer[P][b]);else r.deleteFramebuffer(L.__webglFramebuffer[P]);L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer[P])}else{if(Array.isArray(L.__webglFramebuffer))for(let P=0;P<L.__webglFramebuffer.length;P++)r.deleteFramebuffer(L.__webglFramebuffer[P]);else r.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&r.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let P=0;P<L.__webglColorRenderbuffer.length;P++)L.__webglColorRenderbuffer[P]&&r.deleteRenderbuffer(L.__webglColorRenderbuffer[P]);L.__webglDepthRenderbuffer&&r.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let R=U.textures;for(let P=0,b=R.length;P<b;P++){let I=i.get(R[P]);I.__webglTexture&&(r.deleteTexture(I.__webglTexture),a.memory.textures--),i.remove(R[P])}i.remove(U)})(T)}function D(E){let T=i.get(E);r.deleteTexture(T.__webglTexture);let U=E.source;delete d.get(U)[T.__cacheKey],a.memory.textures--}let N=0;function z(E,T){let U=i.get(E);if(E.isVideoTexture&&(function(L){let R=a.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())})(E),E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){let L=E.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(L.complete!==!1)return void K(U,E,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,U.__webglTexture,r.TEXTURE0+T)}let G={[Dr]:r.REPEAT,[Nr]:r.CLAMP_TO_EDGE,[jo]:r.MIRRORED_REPEAT},H={[bt]:r.NEAREST,[np]:r.NEAREST_MIPMAP_NEAREST,[cs]:r.NEAREST_MIPMAP_LINEAR,[Ii]:r.LINEAR,[oo]:r.LINEAR_MIPMAP_NEAREST,[Vn]:r.LINEAR_MIPMAP_LINEAR},q={[rp]:r.NEVER,[up]:r.ALWAYS,[sp]:r.LESS,[op]:r.LEQUAL,[ap]:r.EQUAL,[hp]:r.GEQUAL,[lp]:r.GREATER,[cp]:r.NOTEQUAL};function V(E,T){if(T.type!==vi||e.has("OES_texture_float_linear")!==!1||T.magFilter!==Ii&&T.magFilter!==oo&&T.magFilter!==cs&&T.magFilter!==Vn&&T.minFilter!==Ii&&T.minFilter!==oo&&T.minFilter!==cs&&T.minFilter!==Vn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(E,r.TEXTURE_WRAP_S,G[T.wrapS]),r.texParameteri(E,r.TEXTURE_WRAP_T,G[T.wrapT]),E!==r.TEXTURE_3D&&E!==r.TEXTURE_2D_ARRAY||r.texParameteri(E,r.TEXTURE_WRAP_R,G[T.wrapR]),r.texParameteri(E,r.TEXTURE_MAG_FILTER,H[T.magFilter]),r.texParameteri(E,r.TEXTURE_MIN_FILTER,H[T.minFilter]),T.compareFunction&&(r.texParameteri(E,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(E,r.TEXTURE_COMPARE_FUNC,q[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===bt||T.minFilter!==cs&&T.minFilter!==Vn||T.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");r.texParameterf(E,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Z(E,T){let U=!1;E.__webglInit===void 0&&(E.__webglInit=!0,T.addEventListener("dispose",M));let L=T.source,R=d.get(L);R===void 0&&(R={},d.set(L,R));let P=(function(b){let I=[];return I.push(b.wrapS),I.push(b.wrapT),I.push(b.wrapR||0),I.push(b.magFilter),I.push(b.minFilter),I.push(b.anisotropy),I.push(b.internalFormat),I.push(b.format),I.push(b.type),I.push(b.generateMipmaps),I.push(b.premultiplyAlpha),I.push(b.flipY),I.push(b.unpackAlignment),I.push(b.colorSpace),I.join()})(T);if(P!==E.__cacheKey){R[P]===void 0&&(R[P]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,U=!0),R[P].usedTimes++;let b=R[E.__cacheKey];b!==void 0&&(R[E.__cacheKey].usedTimes--,b.usedTimes===0&&D(T)),E.__cacheKey=P,E.__webglTexture=R[P].texture}return U}function K(E,T,U){let L=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(L=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(L=r.TEXTURE_3D);let R=Z(E,T),P=T.source;t.bindTexture(L,E.__webglTexture,r.TEXTURE0+U);let b=i.get(P);if(P.version!==b.__version||R===!0){t.activeTexture(r.TEXTURE0+U);let I=Ge.getPrimaries(Ge.workingColorSpace),k=T.colorSpace===Hn?null:Ge.getPrimaries(T.colorSpace),Q=T.colorSpace===Hn||I===k?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let O=v(T.image,!1,n.maxTextureSize);O=fe(T,O);let J=s.convert(T.format,T.colorSpace),Y=s.convert(T.type),ee,ue=_(T.internalFormat,J,Y,T.colorSpace,T.isVideoTexture);V(L,T);let he=T.mipmaps,_e=T.isVideoTexture!==!0,Re=b.__version===void 0||R===!0,Ve=P.dataReady,Oe=A(T,O);if(T.isDepthTexture)ue=y(T.format===Zn,T.type),Re&&(_e?t.texStorage2D(r.TEXTURE_2D,1,ue,O.width,O.height):t.texImage2D(r.TEXTURE_2D,0,ue,O.width,O.height,0,J,Y,null));else if(T.isDataTexture)if(he.length>0){_e&&Re&&t.texStorage2D(r.TEXTURE_2D,Oe,ue,he[0].width,he[0].height);for(let ye=0,je=he.length;ye<je;ye++)ee=he[ye],_e?Ve&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,ee.width,ee.height,J,Y,ee.data):t.texImage2D(r.TEXTURE_2D,ye,ue,ee.width,ee.height,0,J,Y,ee.data);T.generateMipmaps=!1}else _e?(Re&&t.texStorage2D(r.TEXTURE_2D,Oe,ue,O.width,O.height),Ve&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,O.width,O.height,J,Y,O.data)):t.texImage2D(r.TEXTURE_2D,0,ue,O.width,O.height,0,J,Y,O.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){_e&&Re&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Oe,ue,he[0].width,he[0].height,O.depth);for(let ye=0,je=he.length;ye<je;ye++)if(ee=he[ye],T.format!==xi)if(J!==null)if(_e){if(Ve)if(T.layerUpdates.size>0){let Ke=lu(ee.width,ee.height,T.format,T.type);for(let st of T.layerUpdates){let me=ee.data.subarray(st*Ke/ee.data.BYTES_PER_ELEMENT,(st+1)*Ke/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,st,ee.width,ee.height,1,J,me)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,ee.width,ee.height,O.depth,J,ee.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ye,ue,ee.width,ee.height,O.depth,0,ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Ve&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,ee.width,ee.height,O.depth,J,Y,ee.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ye,ue,ee.width,ee.height,O.depth,0,J,Y,ee.data)}else{_e&&Re&&t.texStorage2D(r.TEXTURE_2D,Oe,ue,he[0].width,he[0].height);for(let ye=0,je=he.length;ye<je;ye++)ee=he[ye],T.format!==xi?J!==null?_e?Ve&&t.compressedTexSubImage2D(r.TEXTURE_2D,ye,0,0,ee.width,ee.height,J,ee.data):t.compressedTexImage2D(r.TEXTURE_2D,ye,ue,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Ve&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,ee.width,ee.height,J,Y,ee.data):t.texImage2D(r.TEXTURE_2D,ye,ue,ee.width,ee.height,0,J,Y,ee.data)}else if(T.isDataArrayTexture)if(_e){if(Re&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Oe,ue,O.width,O.height,O.depth),Ve)if(T.layerUpdates.size>0){let ye=lu(O.width,O.height,T.format,T.type);for(let je of T.layerUpdates){let Ke=O.data.subarray(je*ye/O.data.BYTES_PER_ELEMENT,(je+1)*ye/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,je,O.width,O.height,1,J,Y,Ke)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,J,Y,O.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ue,O.width,O.height,O.depth,0,J,Y,O.data);else if(T.isData3DTexture)_e?(Re&&t.texStorage3D(r.TEXTURE_3D,Oe,ue,O.width,O.height,O.depth),Ve&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,J,Y,O.data)):t.texImage3D(r.TEXTURE_3D,0,ue,O.width,O.height,O.depth,0,J,Y,O.data);else if(T.isFramebufferTexture){if(Re)if(_e)t.texStorage2D(r.TEXTURE_2D,Oe,ue,O.width,O.height);else{let ye=O.width,je=O.height;for(let Ke=0;Ke<Oe;Ke++)t.texImage2D(r.TEXTURE_2D,Ke,ue,ye,je,0,J,Y,null),ye>>=1,je>>=1}}else if(he.length>0){if(_e&&Re){let ye=ce(he[0]);t.texStorage2D(r.TEXTURE_2D,Oe,ue,ye.width,ye.height)}for(let ye=0,je=he.length;ye<je;ye++)ee=he[ye],_e?Ve&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,J,Y,ee):t.texImage2D(r.TEXTURE_2D,ye,ue,J,Y,ee);T.generateMipmaps=!1}else if(_e){if(Re){let ye=ce(O);t.texStorage2D(r.TEXTURE_2D,Oe,ue,ye.width,ye.height)}Ve&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,J,Y,O)}else t.texImage2D(r.TEXTURE_2D,0,ue,J,Y,O);m(T)&&g(L),b.__version=P.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function re(E,T,U,L,R,P){let b=s.convert(U.format,U.colorSpace),I=s.convert(U.type),k=_(U.internalFormat,b,I,U.colorSpace),Q=i.get(T),O=i.get(U);if(O.__renderTarget=T,!Q.__hasExternalTextures){let J=Math.max(1,T.width>>P),Y=Math.max(1,T.height>>P);R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY?t.texImage3D(R,P,k,J,Y,T.depth,0,b,I,null):t.texImage2D(R,P,k,J,Y,0,b,I,null)}t.bindFramebuffer(r.FRAMEBUFFER,E),pe(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,L,R,O.__webglTexture,0,ae(T)):(R===r.TEXTURE_2D||R>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&R<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,L,R,O.__webglTexture,P),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ie(E,T,U){if(r.bindRenderbuffer(r.RENDERBUFFER,E),T.depthBuffer){let L=T.depthTexture,R=L&&L.isDepthTexture?L.type:null,P=y(T.stencilBuffer,R),b=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,I=ae(T);pe(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,I,P,T.width,T.height):U?r.renderbufferStorageMultisample(r.RENDERBUFFER,I,P,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,P,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,b,r.RENDERBUFFER,E)}else{let L=T.textures;for(let R=0;R<L.length;R++){let P=L[R],b=s.convert(P.format,P.colorSpace),I=s.convert(P.type),k=_(P.internalFormat,b,I,P.colorSpace),Q=ae(T);U&&pe(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,k,T.width,T.height):pe(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Q,k,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,k,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ge(E){let T=i.get(E),U=E.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==E.depthTexture){let L=E.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),L){let R=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,L.removeEventListener("dispose",R)};L.addEventListener("dispose",R),T.__depthDisposeCallback=R}T.__boundDepthTexture=L}if(E.depthTexture&&!T.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");(function(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,L),!R.depthTexture||!R.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let P=i.get(R.depthTexture);P.__renderTarget=R,P.__webglTexture&&R.depthTexture.image.width===R.width&&R.depthTexture.image.height===R.height||(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),z(R.depthTexture,0);let b=P.__webglTexture,I=ae(R);if(R.depthTexture.format===kr)pe(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,b,0,I):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,b,0);else{if(R.depthTexture.format!==Zn)throw new Error("Unknown depthTexture format");pe(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,b,0,I):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,b,0)}})(T.__webglFramebuffer,E)}else if(U){T.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[L]),T.__webglDepthbuffer[L]===void 0)T.__webglDepthbuffer[L]=r.createRenderbuffer(),ie(T.__webglDepthbuffer[L],E,!1);else{let R=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,P=T.__webglDepthbuffer[L];r.bindRenderbuffer(r.RENDERBUFFER,P),r.framebufferRenderbuffer(r.FRAMEBUFFER,R,r.RENDERBUFFER,P)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),ie(T.__webglDepthbuffer,E,!1);else{let L=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,R=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,R),r.framebufferRenderbuffer(r.FRAMEBUFFER,L,r.RENDERBUFFER,R)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let be=[],te=[];function ae(E){return Math.min(n.maxSamples,E.samples)}function pe(E){let T=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function fe(E,T){let U=E.colorSpace,L=E.format,R=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||U!==sr&&U!==Hn&&(Ge.getTransfer(U)===Ye?L===xi&&R===_i||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),T}function ce(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=function(){let E=N;return E>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+n.maxTextures),N+=1,E},this.resetTextureUnits=function(){N=0},this.setTexture2D=z,this.setTexture2DArray=function(E,T){let U=i.get(E);E.version>0&&U.__version!==E.version?K(U,E,T):t.bindTexture(r.TEXTURE_2D_ARRAY,U.__webglTexture,r.TEXTURE0+T)},this.setTexture3D=function(E,T){let U=i.get(E);E.version>0&&U.__version!==E.version?K(U,E,T):t.bindTexture(r.TEXTURE_3D,U.__webglTexture,r.TEXTURE0+T)},this.setTextureCube=function(E,T){let U=i.get(E);E.version>0&&U.__version!==E.version?(function(L,R,P){if(R.image.length!==6)return;let b=Z(L,R),I=R.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+P);let k=i.get(I);if(I.version!==k.__version||b===!0){t.activeTexture(r.TEXTURE0+P);let Q=Ge.getPrimaries(Ge.workingColorSpace),O=R.colorSpace===Hn?null:Ge.getPrimaries(R.colorSpace),J=R.colorSpace===Hn||Q===O?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let Y=R.isCompressedTexture||R.image[0].isCompressedTexture,ee=R.image[0]&&R.image[0].isDataTexture,ue=[];for(let me=0;me<6;me++)ue[me]=Y||ee?ee?R.image[me].image:R.image[me]:v(R.image[me],!0,n.maxCubemapSize),ue[me]=fe(R,ue[me]);let he=ue[0],_e=s.convert(R.format,R.colorSpace),Re=s.convert(R.type),Ve=_(R.internalFormat,_e,Re,R.colorSpace),Oe=R.isVideoTexture!==!0,ye=k.__version===void 0||b===!0,je=I.dataReady,Ke,st=A(R,he);if(V(r.TEXTURE_CUBE_MAP,R),Y){Oe&&ye&&t.texStorage2D(r.TEXTURE_CUBE_MAP,st,Ve,he.width,he.height);for(let me=0;me<6;me++){Ke=ue[me].mipmaps;for(let Be=0;Be<Ke.length;Be++){let Je=Ke[Be];R.format!==xi?_e!==null?Oe?je&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be,0,0,Je.width,Je.height,_e,Je.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be,Ve,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?je&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be,0,0,Je.width,Je.height,_e,Re,Je.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be,Ve,Je.width,Je.height,0,_e,Re,Je.data)}}}else{if(Ke=R.mipmaps,Oe&&ye){Ke.length>0&&st++;let me=ce(ue[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,st,Ve,me.width,me.height)}for(let me=0;me<6;me++)if(ee){Oe?je&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ue[me].width,ue[me].height,_e,Re,ue[me].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ve,ue[me].width,ue[me].height,0,_e,Re,ue[me].data);for(let Be=0;Be<Ke.length;Be++){let Je=Ke[Be].image[me].image;Oe?je&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be+1,0,0,Je.width,Je.height,_e,Re,Je.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be+1,Ve,Je.width,Je.height,0,_e,Re,Je.data)}}else{Oe?je&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,_e,Re,ue[me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ve,_e,Re,ue[me]);for(let Be=0;Be<Ke.length;Be++){let Je=Ke[Be];Oe?je&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be+1,0,0,_e,Re,Je.image[me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be+1,Ve,_e,Re,Je.image[me])}}}m(R)&&g(r.TEXTURE_CUBE_MAP),k.__version=I.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version})(U,E,T):t.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+T)},this.rebindTextures=function(E,T,U){let L=i.get(E);T!==void 0&&re(L.__webglFramebuffer,E,E.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),U!==void 0&&ge(E)},this.setupRenderTarget=function(E){let T=E.texture,U=i.get(E),L=i.get(T);E.addEventListener("dispose",C);let R=E.textures,P=E.isWebGLCubeRenderTarget===!0,b=R.length>1;if(b||(L.__webglTexture===void 0&&(L.__webglTexture=r.createTexture()),L.__version=T.version,a.memory.textures++),P){U.__webglFramebuffer=[];for(let I=0;I<6;I++)if(T.mipmaps&&T.mipmaps.length>0){U.__webglFramebuffer[I]=[];for(let k=0;k<T.mipmaps.length;k++)U.__webglFramebuffer[I][k]=r.createFramebuffer()}else U.__webglFramebuffer[I]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){U.__webglFramebuffer=[];for(let I=0;I<T.mipmaps.length;I++)U.__webglFramebuffer[I]=r.createFramebuffer()}else U.__webglFramebuffer=r.createFramebuffer();if(b)for(let I=0,k=R.length;I<k;I++){let Q=i.get(R[I]);Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture(),a.memory.textures++)}if(E.samples>0&&pe(E)===!1){U.__webglMultisampledFramebuffer=r.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let I=0;I<R.length;I++){let k=R[I];U.__webglColorRenderbuffer[I]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,U.__webglColorRenderbuffer[I]);let Q=s.convert(k.format,k.colorSpace),O=s.convert(k.type),J=_(k.internalFormat,Q,O,k.colorSpace,E.isXRRenderTarget===!0),Y=ae(E);r.renderbufferStorageMultisample(r.RENDERBUFFER,Y,J,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+I,r.RENDERBUFFER,U.__webglColorRenderbuffer[I])}r.bindRenderbuffer(r.RENDERBUFFER,null),E.depthBuffer&&(U.__webglDepthRenderbuffer=r.createRenderbuffer(),ie(U.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(P){t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture),V(r.TEXTURE_CUBE_MAP,T);for(let I=0;I<6;I++)if(T.mipmaps&&T.mipmaps.length>0)for(let k=0;k<T.mipmaps.length;k++)re(U.__webglFramebuffer[I][k],E,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+I,k);else re(U.__webglFramebuffer[I],E,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);m(T)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(b){for(let I=0,k=R.length;I<k;I++){let Q=R[I],O=i.get(Q);t.bindTexture(r.TEXTURE_2D,O.__webglTexture),V(r.TEXTURE_2D,Q),re(U.__webglFramebuffer,E,Q,r.COLOR_ATTACHMENT0+I,r.TEXTURE_2D,0),m(Q)&&g(r.TEXTURE_2D)}t.unbindTexture()}else{let I=r.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(I=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(I,L.__webglTexture),V(I,T),T.mipmaps&&T.mipmaps.length>0)for(let k=0;k<T.mipmaps.length;k++)re(U.__webglFramebuffer[k],E,T,r.COLOR_ATTACHMENT0,I,k);else re(U.__webglFramebuffer,E,T,r.COLOR_ATTACHMENT0,I,0);m(T)&&g(I),t.unbindTexture()}E.depthBuffer&&ge(E)},this.updateRenderTargetMipmap=function(E){let T=E.textures;for(let U=0,L=T.length;U<L;U++){let R=T[U];if(m(R)){let P=x(E),b=i.get(R).__webglTexture;t.bindTexture(P,b),g(P),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(pe(E)===!1){let T=E.textures,U=E.width,L=E.height,R=r.COLOR_BUFFER_BIT,P=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,b=i.get(E),I=T.length>1;if(I)for(let k=0;k<T.length;k++)t.bindFramebuffer(r.FRAMEBUFFER,b.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,b.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,b.__webglFramebuffer);for(let k=0;k<T.length;k++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(R|=r.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(R|=r.STENCIL_BUFFER_BIT)),I){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,b.__webglColorRenderbuffer[k]);let Q=i.get(T[k]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Q,0)}r.blitFramebuffer(0,0,U,L,0,0,U,L,R,r.NEAREST),l===!0&&(be.length=0,te.length=0,be.push(r.COLOR_ATTACHMENT0+k),E.depthBuffer&&E.resolveDepthBuffer===!1&&(be.push(P),te.push(P),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,te)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),I)for(let k=0;k<T.length;k++){t.bindFramebuffer(r.FRAMEBUFFER,b.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,b.__webglColorRenderbuffer[k]);let Q=i.get(T[k]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,Q,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,b.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let T=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=re,this.useMultisampledRTT=pe}function em(r,e){return{convert:function(t,i=""){let n,s=Ge.getTransfer(i);if(t===_i)return r.UNSIGNED_BYTE;if(t===mc)return r.UNSIGNED_SHORT_4_4_4_4;if(t===gc)return r.UNSIGNED_SHORT_5_5_5_1;if(t===Eu)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===wu)return r.BYTE;if(t===Tu)return r.SHORT;if(t===Or)return r.UNSIGNED_SHORT;if(t===fc)return r.INT;if(t===un)return r.UNSIGNED_INT;if(t===vi)return r.FLOAT;if(t===vn)return r.HALF_FLOAT;if(t===Au)return r.ALPHA;if(t===Ru)return r.RGB;if(t===xi)return r.RGBA;if(t===Cu)return r.LUMINANCE;if(t===Iu)return r.LUMINANCE_ALPHA;if(t===kr)return r.DEPTH_COMPONENT;if(t===Zn)return r.DEPTH_STENCIL;if(t===es)return r.RED;if(t===vc)return r.RED_INTEGER;if(t===Pu)return r.RG;if(t===xc)return r.RG_INTEGER;if(t===_c)return r.RGBA_INTEGER;if(t===zs||t===Hs||t===Vs||t===Gs)if(s===Ye){if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(t===zs)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Hs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Vs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Gs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=e.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(t===zs)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Hs)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Vs)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Gs)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===qo||t===Yo||t===Zo||t===Jo){if(n=e.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(t===qo)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Yo)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Zo)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Jo)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Ko||t===$o||t===Qo){if(n=e.get("WEBGL_compressed_texture_etc"),n===null)return null;if(t===Ko||t===$o)return s===Ye?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(t===Qo)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}if(t===el||t===tl||t===il||t===nl||t===rl||t===sl||t===al||t===ol||t===ll||t===cl||t===hl||t===ul||t===dl||t===pl){if(n=e.get("WEBGL_compressed_texture_astc"),n===null)return null;if(t===el)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===tl)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===il)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===nl)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===rl)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===sl)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===al)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===ol)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===ll)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===cl)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===hl)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===ul)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===dl)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===pl)return s===Ye?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Ws||t===fl||t===ml){if(n=e.get("EXT_texture_compression_bptc"),n===null)return null;if(t===Ws)return s===Ye?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===fl)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===ml)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Lu||t===gl||t===vl||t===xl){if(n=e.get("EXT_texture_compression_rgtc"),n===null)return null;if(t===Ws)return n.COMPRESSED_RED_RGTC1_EXT;if(t===gl)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===vl)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===xl)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Yn?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var Dl=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},dt=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},tm={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tm)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let n=new Ot;e.properties.get(n).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new At({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Le(new Li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ol=class extends Xi{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,v=new Nl,m=t.getContextAttributes(),g=null,x=null,_=[],y=[],A=new ne,M=null,C=new Ut;C.viewport=new nt;let D=new Ut;D.viewport=new nt;let N=[C,D],z=new Dl,G=null,H=null;function q(te){let ae=y.indexOf(te.inputSource);if(ae===-1)return;let pe=_[ae];pe!==void 0&&(pe.update(te.inputSource,te.frame,c||a),pe.dispatchEvent({type:te.type,data:te.inputSource}))}function V(){n.removeEventListener("select",q),n.removeEventListener("selectstart",q),n.removeEventListener("selectend",q),n.removeEventListener("squeeze",q),n.removeEventListener("squeezestart",q),n.removeEventListener("squeezeend",q),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",Z);for(let te=0;te<_.length;te++){let ae=y[te];ae!==null&&(y[te]=null,_[te].disconnect(ae))}G=null,H=null,v.reset(),e.setRenderTarget(g),f=null,d=null,u=null,n=null,x=null,be.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}function Z(te){for(let ae=0;ae<te.removed.length;ae++){let pe=te.removed[ae],fe=y.indexOf(pe);fe>=0&&(y[fe]=null,_[fe].disconnect(pe))}for(let ae=0;ae<te.added.length;ae++){let pe=te.added[ae],fe=y.indexOf(pe);if(fe===-1){for(let E=0;E<_.length;E++){if(E>=y.length){y.push(pe),fe=E;break}if(y[E]===null){y[E]=pe,fe=E;break}}if(fe===-1)break}let ce=_[fe];ce&&ce.connect(pe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ae=_[te];return ae===void 0&&(ae=new Ir,_[te]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(te){let ae=_[te];return ae===void 0&&(ae=new Ir,_[te]=ae),ae.getGripSpace()},this.getHand=function(te){let ae=_[te];return ae===void 0&&(ae=new Ir,_[te]=ae),ae.getHandSpace()},this.setFramebufferScaleFactor=function(te){s=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(te){if(n=te,n!==null){if(g=e.getRenderTarget(),n.addEventListener("select",q),n.addEventListener("selectstart",q),n.addEventListener("selectend",q),n.addEventListener("squeeze",q),n.addEventListener("squeezestart",q),n.addEventListener("squeezeend",q),n.addEventListener("end",V),n.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(A),n.renderState.layers===void 0){let ae={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,t,ae),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new li(f.framebufferWidth,f.framebufferHeight,{format:xi,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ae=null,pe=null,fe=null;m.depth&&(fe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=m.stencil?Zn:kr,pe=m.stencil?Yn:un);let ce={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};u=new XRWebGLBinding(n,t),d=u.createProjectionLayer(ce),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new li(d.textureWidth,d.textureHeight,{format:xi,type:_i,depthTexture:new tr(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),be.setContext(n),be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let K=new S,re=new S;function ie(te,ae){ae===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ae.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(n===null)return;let ae=te.near,pe=te.far;v.texture!==null&&(v.depthNear>0&&(ae=v.depthNear),v.depthFar>0&&(pe=v.depthFar)),z.near=D.near=C.near=ae,z.far=D.far=C.far=pe,G===z.near&&H===z.far||(n.updateRenderState({depthNear:z.near,depthFar:z.far}),G=z.near,H=z.far),C.layers.mask=2|te.layers.mask,D.layers.mask=4|te.layers.mask,z.layers.mask=C.layers.mask|D.layers.mask;let fe=te.parent,ce=z.cameras;ie(z,fe);for(let E=0;E<ce.length;E++)ie(ce[E],fe);ce.length===2?(function(E,T,U){K.setFromMatrixPosition(T.matrixWorld),re.setFromMatrixPosition(U.matrixWorld);let L=K.distanceTo(re),R=T.projectionMatrix.elements,P=U.projectionMatrix.elements,b=R[14]/(R[10]-1),I=R[14]/(R[10]+1),k=(R[9]+1)/R[5],Q=(R[9]-1)/R[5],O=(R[8]-1)/R[0],J=(P[8]+1)/P[0],Y=b*O,ee=b*J,ue=L/(-O+J),he=ue*-O;if(T.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(he),E.translateZ(ue),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),R[10]===-1)E.projectionMatrix.copy(T.projectionMatrix),E.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let _e=b+ue,Re=I+ue,Ve=Y-he,Oe=ee+(L-he),ye=k*I/Re*_e,je=Q*I/Re*_e;E.projectionMatrix.makePerspective(Ve,Oe,ye,je,_e,Re),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}})(z,C,D):z.projectionMatrix.copy(C.projectionMatrix),(function(E,T,U){U===null?E.matrix.copy(T.matrixWorld):(E.matrix.copy(U.matrixWorld),E.matrix.invert(),E.matrix.multiply(T.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(T.projectionMatrix),E.projectionMatrixInverse.copy(T.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*yl*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})(te,z,fe)},this.getCamera=function(){return z},this.getFoveation=function(){if(d!==null||f!==null)return l},this.setFoveation=function(te){l=te,d!==null&&(d.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(z)};let ge=null,be=new Ou;be.setAnimationLoop((function(te,ae){if(h=ae.getViewerPose(c||a),p=ae,h!==null){let pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let fe=!1;pe.length!==z.cameras.length&&(z.cameras.length=0,fe=!0);for(let E=0;E<pe.length;E++){let T=pe[E],U=null;if(f!==null)U=f.getViewport(T);else{let R=u.getViewSubImage(d,T);U=R.viewport,E===0&&(e.setRenderTargetTextures(x,R.colorTexture,d.ignoreDepthValues?void 0:R.depthStencilTexture),e.setRenderTarget(x))}let L=N[E];L===void 0&&(L=new Ut,L.layers.enable(E),L.viewport=new nt,N[E]=L),L.matrix.fromArray(T.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(T.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(U.x,U.y,U.width,U.height),E===0&&(z.matrix.copy(L.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),fe===!0&&z.cameras.push(L)}let ce=n.enabledFeatures;if(ce&&ce.includes("depth-sensing")){let E=u.getDepthInformation(pe[0]);E&&E.isValid&&E.texture&&v.init(e,E,n.renderState)}}for(let pe=0;pe<_.length;pe++){let fe=y[pe],ce=_[pe];fe!==null&&ce!==void 0&&ce.update(fe,ae,c||a)}ge&&ge(te,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),p=null})),this.setAnimationLoop=function(te){ge=te},this.dispose=function(){}}},an=new ui,im=new Ae;function nm(r,e){function t(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,t(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,t(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,t(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===1&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,t(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===1&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,t(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,t(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(n.envMap.value=o,an.copy(l),an.x*=-1,an.y*=-1,an.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(an.y*=-1,an.z*=-1),n.envMapRotation.value.setFromMatrix4(im.makeRotationFromEuler(an)),n.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap&&(n.lightMap.value=s.lightMap,n.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,n.lightMapTransform)),s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,Nu(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(n,s):s.isMeshToonMaterial?(i(n,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(n,s)):s.isMeshPhongMaterial?(i(n,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(n,s)):s.isMeshStandardMaterial?(i(n,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(n,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(n,s,l)):s.isMeshMatcapMaterial?(i(n,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(n,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(n,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function rm(r,e,t,i){let n={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,f,p){let v=u.value,m=d+"_"+f;if(p[m]===void 0)return p[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=p[m];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return p[m]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let f=a.indexOf(d.__bindingPointIndex);a.splice(f,1),r.deleteBuffer(n[d.id]),delete n[d.id],delete s[d.id]}return{bind:function(u,d){let f=d.program;i.uniformBlockBinding(u,f)},update:function(u,d){let f=n[u.id];f===void 0&&((function(m){let g=m.uniforms,x=0,_=16;for(let A=0,M=g.length;A<M;A++){let C=Array.isArray(g[A])?g[A]:[g[A]];for(let D=0,N=C.length;D<N;D++){let z=C[D],G=Array.isArray(z.value)?z.value:[z.value];for(let H=0,q=G.length;H<q;H++){let V=c(G[H]),Z=x%_,K=Z%V.boundary,re=Z+K;x+=K,re!==0&&_-re<V.storage&&(x+=_-re),z.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=V.storage}}}let y=x%_;y>0&&(x+=_-y),m.__size=x,m.__cache={}})(u),f=(function(m){let g=(function(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=g;let x=r.createBuffer(),_=m.__size,y=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,_,y),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,g,x),x})(u),n[u.id]=f,u.addEventListener("dispose",h));let p=d.program;i.updateUBOMapping(u,p);let v=e.render.frame;s[u.id]!==v&&((function(m){let g=n[m.id],x=m.uniforms,_=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,g);for(let y=0,A=x.length;y<A;y++){let M=Array.isArray(x[y])?x[y]:[x[y]];for(let C=0,D=M.length;C<D;C++){let N=M[C];if(l(N,y,C,_)===!0){let z=N.__offset,G=Array.isArray(N.value)?N.value:[N.value],H=0;for(let q=0;q<G.length;q++){let V=G[q],Z=c(V);typeof V=="number"||typeof V=="boolean"?(N.__data[0]=V,r.bufferSubData(r.UNIFORM_BUFFER,z+H,N.__data)):V.isMatrix3?(N.__data[0]=V.elements[0],N.__data[1]=V.elements[1],N.__data[2]=V.elements[2],N.__data[3]=0,N.__data[4]=V.elements[3],N.__data[5]=V.elements[4],N.__data[6]=V.elements[5],N.__data[7]=0,N.__data[8]=V.elements[6],N.__data[9]=V.elements[7],N.__data[10]=V.elements[8],N.__data[11]=0):(V.toArray(N.__data,H),H+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,z,N.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=v)},dispose:function(){for(let u in n)r.deleteBuffer(n[u]);a=[],n={},s={}}}}var ia=class{constructor(e={}){let{canvas:t=pp(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,f;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tt,this.toneMapping=0,this.toneMappingExposure=1;let y=this,A=!1,M=0,C=0,D=null,N=-1,z=null,G=new nt,H=new nt,q=null,V=new Me(0),Z=0,K=t.width,re=t.height,ie=1,ge=null,be=null,te=new nt(0,0,K,re),ae=new nt(0,0,K,re),pe=!1,fe=new Qn,ce=!1,E=!1,T=new Ae,U=new Ae,L=new S,R=new nt,P={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},b=!1;function I(){return D===null?ie:1}let k,Q,O,J,Y,ee,ue,he,_e,Re,Ve,Oe,ye,je,Ke,st,me,Be,Je,Tn,as,ei,fi,Ji,B=i;function vr(w,F){return t.getContext(w,F)}try{let w={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",$c,!1),t.addEventListener("webglcontextrestored",Qc,!1),t.addEventListener("webglcontextcreationerror",eh,!1),B===null){let F="webgl2";if(B=vr(F,w),B===null)throw vr(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}function Kc(){k=new Bp(B),k.init(),ei=new em(B,k),Q=new Dp(B,k,e,ei),O=new $f(B,k),Q.reverseDepthBuffer&&d&&O.buffers.depth.setReversed(!0),J=new Hp(B),Y=new Vf,ee=new Qf(B,k,O,Y,Q,ei,J),ue=new Op(y),he=new kp(y),_e=new Cp(B),fi=new Lp(B,_e),Re=new Fp(B,_e,J,fi),Ve=new Gp(B,Re,_e,J),Je=new Vp(B,Q,ee),st=new Np(Y),Oe=new Hf(y,ue,he,k,Q,fi,st),ye=new nm(y,Y),je=new Wf,Ke=new Zf(k),Be=new Pp(y,ue,he,O,Ve,f,l),me=new Jf(y,Ve,Q),Ji=new rm(B,J,Q,O),Tn=new Up(B,k,J),as=new zp(B,k,J),J.programs=Oe.programs,y.capabilities=Q,y.extensions=k,y.properties=Y,y.renderLists=je,y.shadowMap=me,y.state=O,y.info=J}Kc();let mt=new Ol(y,B);function $c(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Qc(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let w=J.autoReset,F=me.enabled,j=me.autoUpdate,$=me.needsUpdate,W=me.type;Kc(),J.autoReset=w,me.enabled=F,me.autoUpdate=j,me.needsUpdate=$,me.type=W}function eh(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function th(w){let F=w.target;F.removeEventListener("dispose",th),(function(j){(function($){let W=Y.get($).programs;W!==void 0&&(W.forEach((function(se){Oe.releaseProgram(se)})),$.isShaderMaterial&&Oe.releaseShaderCache($))})(j),Y.remove(j)})(F)}function ih(w,F,j){w.transparent===!0&&w.side===2&&w.forceSinglePass===!1?(w.side=1,w.needsUpdate=!0,ls(w,F,j),w.side=0,w.needsUpdate=!0,ls(w,F,j),w.side=2):ls(w,F,j)}this.xr=mt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=k.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=k.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(w){w!==void 0&&(ie=w,this.setSize(K,re,!1))},this.getSize=function(w){return w.set(K,re)},this.setSize=function(w,F,j=!0){mt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(K=w,re=F,t.width=Math.floor(w*ie),t.height=Math.floor(F*ie),j===!0&&(t.style.width=w+"px",t.style.height=F+"px"),this.setViewport(0,0,w,F))},this.getDrawingBufferSize=function(w){return w.set(K*ie,re*ie).floor()},this.setDrawingBufferSize=function(w,F,j){K=w,re=F,ie=j,t.width=Math.floor(w*j),t.height=Math.floor(F*j),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(G)},this.getViewport=function(w){return w.copy(te)},this.setViewport=function(w,F,j,$){w.isVector4?te.set(w.x,w.y,w.z,w.w):te.set(w,F,j,$),O.viewport(G.copy(te).multiplyScalar(ie).round())},this.getScissor=function(w){return w.copy(ae)},this.setScissor=function(w,F,j,$){w.isVector4?ae.set(w.x,w.y,w.z,w.w):ae.set(w,F,j,$),O.scissor(H.copy(ae).multiplyScalar(ie).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(w){O.setScissorTest(pe=w)},this.setOpaqueSort=function(w){ge=w},this.setTransparentSort=function(w){be=w},this.getClearColor=function(w){return w.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(w=!0,F=!0,j=!0){let $=0;if(w){let W=!1;if(D!==null){let se=D.texture.format;W=se===_c||se===xc||se===vc}if(W){let se=D.texture.type,de=se===_i||se===un||se===Or||se===Yn||se===mc||se===gc,xe=Be.getClearColor(),Se=Be.getClearAlpha(),Ie=xe.r,Ue=xe.g,Te=xe.b;de?(p[0]=Ie,p[1]=Ue,p[2]=Te,p[3]=Se,B.clearBufferuiv(B.COLOR,0,p)):(v[0]=Ie,v[1]=Ue,v[2]=Te,v[3]=Se,B.clearBufferiv(B.COLOR,0,v))}else $|=B.COLOR_BUFFER_BIT}F&&($|=B.DEPTH_BUFFER_BIT),j&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$c,!1),t.removeEventListener("webglcontextrestored",Qc,!1),t.removeEventListener("webglcontextcreationerror",eh,!1),je.dispose(),Ke.dispose(),Y.dispose(),ue.dispose(),he.dispose(),Ve.dispose(),fi.dispose(),Ji.dispose(),Oe.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",nh),mt.removeEventListener("sessionend",rh),Ki.stop()},this.renderBufferDirect=function(w,F,j,$,W,se){F===null&&(F=P);let de=W.isMesh&&W.matrixWorld.determinant()<0,xe=(function(ze,Pt,yt,Ne,Ce){Pt.isScene!==!0&&(Pt=P),ee.resetTextureUnits();let ti=Pt.fog,to=Ne.isMeshStandardMaterial?Pt.environment:null,xr=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:sr,En=(Ne.isMeshStandardMaterial?he:ue).get(Ne.envMap||to),io=Ne.vertexColors===!0&&!!yt.attributes.color&&yt.attributes.color.itemSize===4,no=!!yt.attributes.tangent&&(!!Ne.normalMap||Ne.anisotropy>0),ro=!!yt.morphAttributes.position,Ni=!!yt.morphAttributes.normal,Ld=!!yt.morphAttributes.color,hh=0;Ne.toneMapped&&(D!==null&&D.isXRRenderTarget!==!0||(hh=y.toneMapping));let uh=yt.morphAttributes.position||yt.morphAttributes.normal||yt.morphAttributes.color,Ud=uh!==void 0?uh.length:0,Fe=Y.get(Ne),Dd=g.state.lights;if(ce===!0&&(E===!0||ze!==z)){let Xt=ze===z&&Ne.id===N;st.setState(Ne,ze,Xt)}let ii=!1;Ne.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Dd.state.version||Fe.outputColorSpace!==xr||Ce.isBatchedMesh&&Fe.batching===!1?ii=!0:Ce.isBatchedMesh||Fe.batching!==!0?Ce.isBatchedMesh&&Fe.batchingColor===!0&&Ce.colorTexture===null||Ce.isBatchedMesh&&Fe.batchingColor===!1&&Ce.colorTexture!==null||Ce.isInstancedMesh&&Fe.instancing===!1?ii=!0:Ce.isInstancedMesh||Fe.instancing!==!0?Ce.isSkinnedMesh&&Fe.skinning===!1?ii=!0:Ce.isSkinnedMesh||Fe.skinning!==!0?Ce.isInstancedMesh&&Fe.instancingColor===!0&&Ce.instanceColor===null||Ce.isInstancedMesh&&Fe.instancingColor===!1&&Ce.instanceColor!==null||Ce.isInstancedMesh&&Fe.instancingMorph===!0&&Ce.morphTexture===null||Ce.isInstancedMesh&&Fe.instancingMorph===!1&&Ce.morphTexture!==null||Fe.envMap!==En||Ne.fog===!0&&Fe.fog!==ti?ii=!0:Fe.numClippingPlanes===void 0||Fe.numClippingPlanes===st.numPlanes&&Fe.numIntersection===st.numIntersection?(Fe.vertexAlphas!==io||Fe.vertexTangents!==no||Fe.morphTargets!==ro||Fe.morphNormals!==Ni||Fe.morphColors!==Ld||Fe.toneMapping!==hh||Fe.morphTargetsCount!==Ud)&&(ii=!0):ii=!0:ii=!0:ii=!0:ii=!0:(ii=!0,Fe.__version=Ne.version);let $i=Fe.currentProgram;ii===!0&&($i=ls(Ne,Pt,Ce));let dh=!1,_r=!1,so=!1,ct=$i.getUniforms(),Oi=Fe.uniforms;if(O.useProgram($i.program)&&(dh=!0,_r=!0,so=!0),Ne.id!==N&&(N=Ne.id,_r=!0),dh||z!==ze){O.buffers.depth.getReversed()?(T.copy(ze.projectionMatrix),(function(Qi){let tt=Qi.elements;tt[2]=.5*tt[2]+.5*tt[3],tt[6]=.5*tt[6]+.5*tt[7],tt[10]=.5*tt[10]+.5*tt[11],tt[14]=.5*tt[14]+.5*tt[15]})(T),(function(Qi){let tt=Qi.elements;tt[11]===-1?(tt[10]=-tt[10]-1,tt[14]=-tt[14]):(tt[10]=-tt[10],tt[14]=1-tt[14])})(T),ct.setValue(B,"projectionMatrix",T)):ct.setValue(B,"projectionMatrix",ze.projectionMatrix),ct.setValue(B,"viewMatrix",ze.matrixWorldInverse);let Xt=ct.map.cameraPosition;Xt!==void 0&&Xt.setValue(B,L.setFromMatrixPosition(ze.matrixWorld)),Q.logarithmicDepthBuffer&&ct.setValue(B,"logDepthBufFC",2/(Math.log(ze.far+1)/Math.LN2)),(Ne.isMeshPhongMaterial||Ne.isMeshToonMaterial||Ne.isMeshLambertMaterial||Ne.isMeshBasicMaterial||Ne.isMeshStandardMaterial||Ne.isShaderMaterial)&&ct.setValue(B,"isOrthographic",ze.isOrthographicCamera===!0),z!==ze&&(z=ze,_r=!0,so=!0)}if(Ce.isSkinnedMesh){ct.setOptional(B,Ce,"bindMatrix"),ct.setOptional(B,Ce,"bindMatrixInverse");let Xt=Ce.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),ct.setValue(B,"boneTexture",Xt.boneTexture,ee))}Ce.isBatchedMesh&&(ct.setOptional(B,Ce,"batchingTexture"),ct.setValue(B,"batchingTexture",Ce._matricesTexture,ee),ct.setOptional(B,Ce,"batchingIdTexture"),ct.setValue(B,"batchingIdTexture",Ce._indirectTexture,ee),ct.setOptional(B,Ce,"batchingColorTexture"),Ce._colorsTexture!==null&&ct.setValue(B,"batchingColorTexture",Ce._colorsTexture,ee));let ao=yt.morphAttributes;ao.position===void 0&&ao.normal===void 0&&ao.color===void 0||Je.update(Ce,yt,$i),(_r||Fe.receiveShadow!==Ce.receiveShadow)&&(Fe.receiveShadow=Ce.receiveShadow,ct.setValue(B,"receiveShadow",Ce.receiveShadow)),Ne.isMeshGouraudMaterial&&Ne.envMap!==null&&(Oi.envMap.value=En,Oi.flipEnvMap.value=En.isCubeTexture&&En.isRenderTargetTexture===!1?-1:1),Ne.isMeshStandardMaterial&&Ne.envMap===null&&Pt.environment!==null&&(Oi.envMapIntensity.value=Pt.environmentIntensity),_r&&(ct.setValue(B,"toneMappingExposure",y.toneMappingExposure),Fe.needsLights&&(ni=so,(mi=Oi).ambientLightColor.needsUpdate=ni,mi.lightProbe.needsUpdate=ni,mi.directionalLights.needsUpdate=ni,mi.directionalLightShadows.needsUpdate=ni,mi.pointLights.needsUpdate=ni,mi.pointLightShadows.needsUpdate=ni,mi.spotLights.needsUpdate=ni,mi.spotLightShadows.needsUpdate=ni,mi.rectAreaLights.needsUpdate=ni,mi.hemisphereLights.needsUpdate=ni),ti&&Ne.fog===!0&&ye.refreshFogUniforms(Oi,ti),ye.refreshMaterialUniforms(Oi,Ne,ie,re,g.state.transmissionRenderTarget[ze.id]),Xn.upload(B,lh(Fe),Oi,ee));var mi,ni;if(Ne.isShaderMaterial&&Ne.uniformsNeedUpdate===!0&&(Xn.upload(B,lh(Fe),Oi,ee),Ne.uniformsNeedUpdate=!1),Ne.isSpriteMaterial&&ct.setValue(B,"center",Ce.center),ct.setValue(B,"modelViewMatrix",Ce.modelViewMatrix),ct.setValue(B,"normalMatrix",Ce.normalMatrix),ct.setValue(B,"modelMatrix",Ce.matrixWorld),Ne.isShaderMaterial||Ne.isRawShaderMaterial){let Xt=Ne.uniformsGroups;for(let Qi=0,tt=Xt.length;Qi<tt;Qi++){let ph=Xt[Qi];Ji.update(ph,$i),Ji.bind(ph,$i)}}return $i})(w,F,j,$,W);O.setMaterial($,de);let Se=j.index,Ie=1;if($.wireframe===!0){if(Se=Re.getWireframeAttribute(j),Se===void 0)return;Ie=2}let Ue=j.drawRange,Te=j.attributes.position,ke=Ue.start*Ie,ot=(Ue.start+Ue.count)*Ie;se!==null&&(ke=Math.max(ke,se.start*Ie),ot=Math.min(ot,(se.start+se.count)*Ie)),Se!==null?(ke=Math.max(ke,0),ot=Math.min(ot,Se.count)):Te!=null&&(ke=Math.max(ke,0),ot=Math.min(ot,Te.count));let $e=ot-ke;if($e<0||$e===1/0)return;let ut;fi.setup(W,$,xe,j,Se);let Qe=Tn;if(Se!==null&&(ut=_e.get(Se),Qe=as,Qe.setIndex(ut)),W.isMesh)$.wireframe===!0?(O.setLineWidth($.wireframeLinewidth*I()),Qe.setMode(B.LINES)):Qe.setMode(B.TRIANGLES);else if(W.isLine){let ze=$.linewidth;ze===void 0&&(ze=1),O.setLineWidth(ze*I()),W.isLineSegments?Qe.setMode(B.LINES):W.isLineLoop?Qe.setMode(B.LINE_LOOP):Qe.setMode(B.LINE_STRIP)}else W.isPoints?Qe.setMode(B.POINTS):W.isSprite&&Qe.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Qe.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(k.get("WEBGL_multi_draw"))Qe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let ze=W._multiDrawStarts,Pt=W._multiDrawCounts,yt=W._multiDrawCount,Ne=Se?_e.get(Se).bytesPerElement:1,Ce=Y.get($).currentProgram.getUniforms();for(let ti=0;ti<yt;ti++)Ce.setValue(B,"_gl_DrawID",ti),Qe.render(ze[ti]/Ne,Pt[ti])}else if(W.isInstancedMesh)Qe.renderInstances(ke,$e,W.count);else if(j.isInstancedBufferGeometry){let ze=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Pt=Math.min(j.instanceCount,ze);Qe.renderInstances(ke,$e,Pt)}else Qe.render(ke,$e)},this.compile=function(w,F,j=null){j===null&&(j=w),g=Ke.get(j),g.init(F),_.push(g),j.traverseVisible((function(W){W.isLight&&W.layers.test(F.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))})),w!==j&&w.traverseVisible((function(W){W.isLight&&W.layers.test(F.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))})),g.setupLights();let $=new Set;return w.traverse((function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let se=W.material;if(se)if(Array.isArray(se))for(let de=0;de<se.length;de++){let xe=se[de];ih(xe,j,W),$.add(xe)}else ih(se,j,W),$.add(se)})),_.pop(),g=null,$},this.compileAsync=function(w,F,j=null){let $=this.compile(w,F,j);return new Promise((W=>{function se(){$.forEach((function(de){Y.get(de).currentProgram.isReady()&&$.delete(de)})),$.size!==0?setTimeout(se,10):W(w)}k.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)}))};let Qa=null;function nh(){Ki.stop()}function rh(){Ki.start()}let Ki=new Ou;function eo(w,F,j,$){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)g.pushLight(w),w.castShadow&&g.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||fe.intersectsSprite(w)){$&&R.setFromMatrixPosition(w.matrixWorld).applyMatrix4(U);let se=Ve.update(w),de=w.material;de.visible&&m.push(w,se,de,j,R.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||fe.intersectsObject(w))){let se=Ve.update(w),de=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),R.copy(w.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),R.copy(se.boundingSphere.center)),R.applyMatrix4(w.matrixWorld).applyMatrix4(U)),Array.isArray(de)){let xe=se.groups;for(let Se=0,Ie=xe.length;Se<Ie;Se++){let Ue=xe[Se],Te=de[Ue.materialIndex];Te&&Te.visible&&m.push(w,se,Te,j,R.z,Ue)}}else de.visible&&m.push(w,se,de,j,R.z,null)}}let W=w.children;for(let se=0,de=W.length;se<de;se++)eo(W[se],F,j,$)}function sh(w,F,j,$){let W=w.opaque,se=w.transmissive,de=w.transparent;g.setupLightsView(j),ce===!0&&st.setGlobalState(y.clippingPlanes,j),$&&O.viewport(G.copy($)),W.length>0&&os(W,F,j),se.length>0&&os(se,F,j),de.length>0&&os(de,F,j),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function ah(w,F,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[$.id]===void 0&&(g.state.transmissionRenderTarget[$.id]=new li(1,1,{generateMipmaps:!0,type:k.has("EXT_color_buffer_half_float")||k.has("EXT_color_buffer_float")?vn:_i,minFilter:Vn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ge.workingColorSpace}));let W=g.state.transmissionRenderTarget[$.id],se=$.viewport||G;W.setSize(se.z,se.w);let de=y.getRenderTarget();y.setRenderTarget(W),y.getClearColor(V),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),b&&Be.render(j);let xe=y.toneMapping;y.toneMapping=0;let Se=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),g.setupLightsView($),ce===!0&&st.setGlobalState(y.clippingPlanes,$),os(w,j,$),ee.updateMultisampleRenderTarget(W),ee.updateRenderTargetMipmap(W),k.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let Ue=0,Te=F.length;Ue<Te;Ue++){let ke=F[Ue],ot=ke.object,$e=ke.geometry,ut=ke.material,Qe=ke.group;if(ut.side===2&&ot.layers.test($.layers)){let ze=ut.side;ut.side=1,ut.needsUpdate=!0,oh(ot,j,$,$e,ut,Qe),ut.side=ze,ut.needsUpdate=!0,Ie=!0}}Ie===!0&&(ee.updateMultisampleRenderTarget(W),ee.updateRenderTargetMipmap(W))}y.setRenderTarget(de),y.setClearColor(V,Z),Se!==void 0&&($.viewport=Se),y.toneMapping=xe}function os(w,F,j){let $=F.isScene===!0?F.overrideMaterial:null;for(let W=0,se=w.length;W<se;W++){let de=w[W],xe=de.object,Se=de.geometry,Ie=$===null?de.material:$,Ue=de.group;xe.layers.test(j.layers)&&oh(xe,F,j,Se,Ie,Ue)}}function oh(w,F,j,$,W,se){w.onBeforeRender(y,F,j,$,W,se),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(y,F,j,$,w,se),W.transparent===!0&&W.side===2&&W.forceSinglePass===!1?(W.side=1,W.needsUpdate=!0,y.renderBufferDirect(j,F,$,W,w,se),W.side=0,W.needsUpdate=!0,y.renderBufferDirect(j,F,$,W,w,se),W.side=2):y.renderBufferDirect(j,F,$,W,w,se),w.onAfterRender(y,F,j,$,W,se)}function ls(w,F,j){F.isScene!==!0&&(F=P);let $=Y.get(w),W=g.state.lights,se=g.state.shadowsArray,de=W.state.version,xe=Oe.getParameters(w,W.state,se,F,j),Se=Oe.getProgramCacheKey(xe),Ie=$.programs;$.environment=w.isMeshStandardMaterial?F.environment:null,$.fog=F.fog,$.envMap=(w.isMeshStandardMaterial?he:ue).get(w.envMap||$.environment),$.envMapRotation=$.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Ie===void 0&&(w.addEventListener("dispose",th),Ie=new Map,$.programs=Ie);let Ue=Ie.get(Se);if(Ue!==void 0){if($.currentProgram===Ue&&$.lightsStateVersion===de)return ch(w,xe),Ue}else xe.uniforms=Oe.getUniforms(w),w.onBeforeCompile(xe,y),Ue=Oe.acquireProgram(xe,Se),Ie.set(Se,Ue),$.uniforms=xe.uniforms;let Te=$.uniforms;return(w.isShaderMaterial||w.isRawShaderMaterial)&&w.clipping!==!0||(Te.clippingPlanes=st.uniform),ch(w,xe),$.needsLights=(function(ke){return ke.isMeshLambertMaterial||ke.isMeshToonMaterial||ke.isMeshPhongMaterial||ke.isMeshStandardMaterial||ke.isShadowMaterial||ke.isShaderMaterial&&ke.lights===!0})(w),$.lightsStateVersion=de,$.needsLights&&(Te.ambientLightColor.value=W.state.ambient,Te.lightProbe.value=W.state.probe,Te.directionalLights.value=W.state.directional,Te.directionalLightShadows.value=W.state.directionalShadow,Te.spotLights.value=W.state.spot,Te.spotLightShadows.value=W.state.spotShadow,Te.rectAreaLights.value=W.state.rectArea,Te.ltc_1.value=W.state.rectAreaLTC1,Te.ltc_2.value=W.state.rectAreaLTC2,Te.pointLights.value=W.state.point,Te.pointLightShadows.value=W.state.pointShadow,Te.hemisphereLights.value=W.state.hemi,Te.directionalShadowMap.value=W.state.directionalShadowMap,Te.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Te.spotShadowMap.value=W.state.spotShadowMap,Te.spotLightMatrix.value=W.state.spotLightMatrix,Te.spotLightMap.value=W.state.spotLightMap,Te.pointShadowMap.value=W.state.pointShadowMap,Te.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=Ue,$.uniformsList=null,Ue}function lh(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Xn.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function ch(w,F){let j=Y.get(w);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}Ki.setAnimationLoop((function(w){Qa&&Qa(w)})),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(w){Qa=w,mt.setAnimationLoop(w),w===null?Ki.stop():Ki.start()},mt.addEventListener("sessionstart",nh),mt.addEventListener("sessionend",rh),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(F),F=mt.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,F,D),g=Ke.get(w,_.length),g.init(F),_.push(g),U.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),fe.setFromProjectionMatrix(U),E=this.localClippingEnabled,ce=st.init(this.clippingPlanes,E),m=je.get(w,x.length),m.init(),x.push(m),mt.enabled===!0&&mt.isPresenting===!0){let se=y.xr.getDepthSensingMesh();se!==null&&eo(se,F,-1/0,y.sortObjects)}eo(w,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ge,be),b=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,b&&Be.addToRenderList(m,w),this.info.render.frame++,ce===!0&&st.beginShadows();let j=g.state.shadowsArray;me.render(j,w,F),ce===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,W=m.transmissive;if(g.setupLights(),F.isArrayCamera){let se=F.cameras;if(W.length>0)for(let de=0,xe=se.length;de<xe;de++)ah($,W,w,se[de]);b&&Be.render(w);for(let de=0,xe=se.length;de<xe;de++){let Se=se[de];sh(m,w,Se,Se.viewport)}}else W.length>0&&ah($,W,w,F),b&&Be.render(w),sh(m,w,F);D!==null&&(ee.updateMultisampleRenderTarget(D),ee.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(y,w,F),fi.resetDefaultState(),N=-1,z=null,_.pop(),_.length>0?(g=_[_.length-1],ce===!0&&st.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,x.pop(),m=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,F,j){Y.get(w.texture).__webglTexture=F,Y.get(w.depthTexture).__webglTexture=j;let $=Y.get(w);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=j===void 0,$.__autoAllocateDepthBuffer||k.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){let j=Y.get(w);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,j=0){D=w,M=F,C=j;let $=!0,W=null,se=!1,de=!1;if(w){let xe=Y.get(w);if(xe.__useDefaultFramebuffer!==void 0)O.bindFramebuffer(B.FRAMEBUFFER,null),$=!1;else if(xe.__webglFramebuffer===void 0)ee.setupRenderTarget(w);else if(xe.__hasExternalTextures)ee.rebindTextures(w,Y.get(w.texture).__webglTexture,Y.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ue=w.depthTexture;if(xe.__boundDepthTexture!==Ue){if(Ue!==null&&Y.has(Ue)&&(w.width!==Ue.image.width||w.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(w)}}let Se=w.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(de=!0);let Ie=Y.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(W=Array.isArray(Ie[F])?Ie[F][j]:Ie[F],se=!0):W=w.samples>0&&ee.useMultisampledRTT(w)===!1?Y.get(w).__webglMultisampledFramebuffer:Array.isArray(Ie)?Ie[j]:Ie,G.copy(w.viewport),H.copy(w.scissor),q=w.scissorTest}else G.copy(te).multiplyScalar(ie).floor(),H.copy(ae).multiplyScalar(ie).floor(),q=pe;if(O.bindFramebuffer(B.FRAMEBUFFER,W)&&$&&O.drawBuffers(w,W),O.viewport(G),O.scissor(H),O.setScissorTest(q),se){let xe=Y.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,xe.__webglTexture,j)}else if(de){let xe=Y.get(w.texture),Se=F||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,xe.__webglTexture,j||0,Se)}N=-1},this.readRenderTargetPixels=function(w,F,j,$,W,se,de){if(!w||!w.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Y.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(xe=xe[de]),xe){O.bindFramebuffer(B.FRAMEBUFFER,xe);try{let Se=w.texture,Ie=Se.format,Ue=Se.type;if(!Q.textureFormatReadable(Ie))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Ue))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");F>=0&&F<=w.width-$&&j>=0&&j<=w.height-W&&B.readPixels(F,j,$,W,ei.convert(Ie),ei.convert(Ue),se)}finally{let Se=D!==null?Y.get(D).__webglFramebuffer:null;O.bindFramebuffer(B.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(w,F,j,$,W,se,de){if(!w||!w.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Y.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(xe=xe[de]),xe){let Se=w.texture,Ie=Se.format,Ue=Se.type;if(!Q.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-$&&j>=0&&j<=w.height-W){O.bindFramebuffer(B.FRAMEBUFFER,xe);let Te=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Te),B.bufferData(B.PIXEL_PACK_BUFFER,se.byteLength,B.STREAM_READ),B.readPixels(F,j,$,W,ei.convert(Ie),ei.convert(Ue),0);let ke=D!==null?Y.get(D).__webglFramebuffer:null;O.bindFramebuffer(B.FRAMEBUFFER,ke);let ot=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await(function($e,ut,Qe){return new Promise((function(ze,Pt){setTimeout((function yt(){switch($e.clientWaitSync(ut,$e.SYNC_FLUSH_COMMANDS_BIT,0)){case $e.WAIT_FAILED:Pt();break;case $e.TIMEOUT_EXPIRED:setTimeout(yt,Qe);break;default:ze()}}),Qe)}))})(B,ot,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Te),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,se),B.deleteBuffer(Te),B.deleteSync(ot),se}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,j=0){w.isTexture!==!0&&(Cr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);let $=Math.pow(2,-j),W=Math.floor(w.image.width*$),se=Math.floor(w.image.height*$),de=F!==null?F.x:0,xe=F!==null?F.y:0;ee.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,de,xe,W,se),O.unbindTexture()},this.copyTextureToTexture=function(w,F,j=null,$=null,W=0){let se,de,xe,Se,Ie,Ue,Te,ke,ot;w.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,w=arguments[1],F=arguments[2],W=arguments[3]||0,j=null);let $e=w.isCompressedTexture?w.mipmaps[W]:w.image;j!==null?(se=j.max.x-j.min.x,de=j.max.y-j.min.y,xe=j.isBox3?j.max.z-j.min.z:1,Se=j.min.x,Ie=j.min.y,Ue=j.isBox3?j.min.z:0):(se=$e.width,de=$e.height,xe=$e.depth||1,Se=0,Ie=0,Ue=0),$!==null?(Te=$.x,ke=$.y,ot=$.z):(Te=0,ke=0,ot=0);let ut=ei.convert(F.format),Qe=ei.convert(F.type),ze;F.isData3DTexture?(ee.setTexture3D(F,0),ze=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ee.setTexture2DArray(F,0),ze=B.TEXTURE_2D_ARRAY):(ee.setTexture2D(F,0),ze=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let Pt=B.getParameter(B.UNPACK_ROW_LENGTH),yt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Ne=B.getParameter(B.UNPACK_SKIP_PIXELS),Ce=B.getParameter(B.UNPACK_SKIP_ROWS),ti=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,$e.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,$e.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Se),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ie),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ue);let to=w.isDataArrayTexture||w.isData3DTexture,xr=F.isDataArrayTexture||F.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let En=Y.get(w),io=Y.get(F),no=Y.get(En.__renderTarget),ro=Y.get(io.__renderTarget);O.bindFramebuffer(B.READ_FRAMEBUFFER,no.__webglFramebuffer),O.bindFramebuffer(B.DRAW_FRAMEBUFFER,ro.__webglFramebuffer);for(let Ni=0;Ni<xe;Ni++)to&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Y.get(w).__webglTexture,W,Ue+Ni),w.isDepthTexture?(xr&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Y.get(F).__webglTexture,W,ot+Ni),B.blitFramebuffer(Se,Ie,se,de,Te,ke,se,de,B.DEPTH_BUFFER_BIT,B.NEAREST)):xr?B.copyTexSubImage3D(ze,W,Te,ke,ot+Ni,Se,Ie,se,de):B.copyTexSubImage2D(ze,W,Te,ke,ot+Ni,Se,Ie,se,de);O.bindFramebuffer(B.READ_FRAMEBUFFER,null),O.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else xr?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(ze,W,Te,ke,ot,se,de,xe,ut,Qe,$e.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(ze,W,Te,ke,ot,se,de,xe,ut,$e.data):B.texSubImage3D(ze,W,Te,ke,ot,se,de,xe,ut,Qe,$e):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,W,Te,ke,se,de,ut,Qe,$e.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,W,Te,ke,$e.width,$e.height,ut,$e.data):B.texSubImage2D(B.TEXTURE_2D,W,Te,ke,se,de,ut,Qe,$e);B.pixelStorei(B.UNPACK_ROW_LENGTH,Pt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,yt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ne),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ce),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ti),W===0&&F.generateMipmaps&&B.generateMipmap(ze),O.unbindTexture()},this.copyTextureToTexture3D=function(w,F,j=null,$=null,W=0){return w.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,$=arguments[1]||null,w=arguments[2],F=arguments[3],W=arguments[4]||0),Cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,F,j,$,W)},this.initRenderTarget=function(w){Y.get(w).__webglFramebuffer===void 0&&ee.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ee.setTextureCube(w,0):w.isData3DTexture?ee.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ee.setTexture2DArray(w,0):ee.setTexture2D(w,0),O.unbindTexture()},this.resetState=function(){M=0,C=0,D=null,O.reset(),fi.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ge._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ge._getUnpackColorSpace()}};var na=class r{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Me(e),this.near=t,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ir=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var l0=new S;var c0=new S,h0=new S,u0=new S,d0=new ne,p0=new ne,f0=new Ae,m0=new S,g0=new S,v0=new S,x0=new ne,_0=new ne,y0=new ne;var M0=new S,b0=new S;var S0=new S,w0=new nt,T0=new nt,E0=new S,A0=new Ae,R0=new S,C0=new hi,I0=new Ae,P0=new Kn;var Fr=class extends Ot{constructor(e=null,t=1,i=1,n,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},L0=new Ae,U0=new Ae;var zr=class extends qe{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zn=new Ae,cu=new Ae,Is=[],hu=new ci,sm=new Ae,Ar=new Le,Rr=new hi,ra=class extends Le{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zr(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,sm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zn),hu.copy(e.boundingBox).applyMatrix4(zn),this.boundingBox.union(hu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zn),Rr.copy(e.boundingSphere).applyMatrix4(zn),this.boundingSphere.union(Rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=n[s+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(i),e.ray.intersectsSphere(Rr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,zn),cu.multiplyMatrices(i,zn),Ar.matrixWorld=cu,Ar.raycast(e,Is);for(let a=0,o=Is.length;a<o;a++){let l=Is[a];l.instanceId=s,l.object=this,t.push(l)}Is.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zr(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(n*this.count),n,this.count,es,vi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var kl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,n){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},D0=new Ae,N0=new Me(1,1,1),O0=new Qn,k0=new ci,B0=new hi,F0=new S,z0=new S,H0=new S,V0=new kl,G0=new Le;var W0=new S,X0=new S,j0=new Ae,q0=new Kn,Y0=new hi,Z0=new S,J0=new S;var K0=new S,$0=new S;var Hr=class extends ji{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uu=new Ae,Bl=new Kn,Ps=new hi,Ls=new S,dn=class extends Et{constructor(e=new He,t=new Hr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ps.copy(i.boundingSphere),Ps.applyMatrix4(n),Ps.radius+=s,e.ray.intersectsSphere(Ps)===!1)return;uu.copy(n).invert(),Bl.copy(e.ray).applyMatrix4(uu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++){let f=c.getX(u);Ls.fromBufferAttribute(h,f),du(Ls,f,l,n,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)Ls.fromBufferAttribute(h,u),du(Ls,u,l,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function du(r,e,t,i,n,s,a){let o=Bl.distanceSqToPoint(r);if(o<t){let l=new S;Bl.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var nr=class extends Ot{constructor(e,t,i,n,s,a,o,l,c){super(e,t,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(n=Math.floor(l+(c-l)/2),o=i[n]-a,o<0)l=n+1;else{if(!(o>0)){c=n;break}c=n-1}if(n=c,i[n]===a)return n/(s-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=t||(a.isVector2?new ne:new S);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new S,n=[],s=[],a=[],o=new S,l=new Ae;for(let f=0;f<=e;f++){let p=f/e;n[f]=this.getTangentAt(p,new S)}s[0]=new S,a[0]=new S;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Mt(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(n[f],s[f])}if(t===!0){let f=Math.acos(Mt(s[0].dot(s[e]),-1,1));f/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),a[p].crossVectors(n[p],s[p])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Vr=class extends Zt{constructor(e=0,t=0,i=1,n=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ne){let i=t,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=a?0:n),this.aClockwise!==!0||a||(s===n?s=-n:s-=n);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fl=class extends Vr{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Mc(){let r=0,e=0,t=0,i=0;function n(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,n(a,o,d,f)},calc:function(s){let a=s*s;return r+e*s+t*a+i*(a*s)}}}var Us=new S,ko=new Mc,Bo=new Mc,Fo=new Mc,zl=class extends Zt{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new S){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=n[(c-1)%s]:(Us.subVectors(n[0],n[1]).add(n[0]),o=Us);let u=n[c%s],d=n[(c+1)%s];if(this.closed||c+2<s?l=n[(c+2)%s]:(Us.subVectors(n[s-1],n[s-2]).add(n[s-1]),l=Us),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(l),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),ko.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,p,v,m),Bo.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,p,v,m),Fo.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,p,v,m)}else this.curveType==="catmullrom"&&(ko.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Bo.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Fo.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(ko.calc(h),Bo.calc(h),Fo.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new S().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pu(r,e,t,i,n){let s=.5*(i-e),a=.5*(n-t),o=r*r;return(2*t-2*i+s+a)*(r*o)+(-3*t+3*i-2*s-a)*o+s*r+t}function Pr(r,e,t,i){return(function(n,s){let a=1-n;return a*a*s})(r,e)+(function(n,s){return 2*(1-n)*n*s})(r,t)+(function(n,s){return n*n*s})(r,i)}function Lr(r,e,t,i,n){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,i)+(function(s,a){return s*s*s*a})(r,n)}var sa=class extends Zt{constructor(e=new ne,t=new ne,i=new ne,n=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ne){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Lr(e,n.x,s.x,a.x,o.x),Lr(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hl=class extends Zt{constructor(e=new S,t=new S,i=new S,n=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new S){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Lr(e,n.x,s.x,a.x,o.x),Lr(e,n.y,s.y,a.y,o.y),Lr(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},aa=class extends Zt{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vl=class extends Zt{constructor(e=new S,t=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new S){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new S){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oa=class extends Zt{constructor(e=new ne,t=new ne,i=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ne){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(Pr(e,n.x,s.x,a.x),Pr(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends Zt{constructor(e=new S,t=new S,i=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new S){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(Pr(e,n.x,s.x,a.x),Pr(e,n.y,s.y,a.y),Pr(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends Zt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(pu(o,l.x,c.x,h.x,u.x),pu(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new ne().fromArray(n))}return this}},ha=Object.freeze({__proto__:null,ArcCurve:Fl,CatmullRomCurve3:zl,CubicBezierCurve:sa,CubicBezierCurve3:Hl,EllipseCurve:Vr,LineCurve:aa,LineCurve3:Vl,QuadraticBezierCurve:oa,QuadraticBezierCurve3:la,SplineCurve:ca}),Gl=class extends Zt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ha[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new ha[n.type]().fromJSON(n))}return this}},Gr=class extends Gl{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new aa(this.currentPoint.clone(),new ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new oa(this.currentPoint.clone(),new ne(e,t),new ne(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){let o=new sa(this.currentPoint.clone(),new ne(e,t),new ne(i,n),new ne(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ca(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,s,a,o,l),this}absellipse(e,t,i,n,s,a,o,l){let c=new Vr(e,t,i,n,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ua=class r extends He{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=Mt(n,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new S,d=new ne,f=new S,p=new S,v=new S,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,f.x=1*g,f.y=-m,f.z=0*g,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,f.x=1*g,f.y=-m,f.z=0*g,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let x=0;x<=t;x++){let _=i+x*h*n,y=Math.sin(_),A=Math.cos(_);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*y,u.y=e[M].y,u.z=e[M].x*A,a.push(u.x,u.y,u.z),d.x=x/t,d.y=M/(e.length-1),o.push(d.x,d.y);let C=l[3*M+0]*y,D=l[3*M+1],N=l[3*M+0]*A;c.push(C,D,N)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let y=_+x*e.length,A=y,M=y+e.length,C=y+e.length+1,D=y+1;s.push(A,M,D),s.push(C,D,M)}this.setIndex(s),this.setAttribute("position",new we(a,3)),this.setAttribute("uv",new we(o,2)),this.setAttribute("normal",new we(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Wl=class r extends ua{constructor(e=1,t=1,i=4,n=8){let s=new Gr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Xl=class r extends He{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new S,h=new ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(o,3)),this.setAttribute("uv",new we(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pn=class r extends He{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,v=[],m=i/2,g=0;function x(_){let y=p,A=new ne,M=new S,C=0,D=_===!0?e:t,N=_===!0?1:-1;for(let G=1;G<=n;G++)u.push(0,m*N,0),d.push(0,N,0),f.push(.5,.5),p++;let z=p;for(let G=0;G<=n;G++){let H=G/n*l+o,q=Math.cos(H),V=Math.sin(H);M.x=D*V,M.y=m*N,M.z=D*q,u.push(M.x,M.y,M.z),d.push(0,N,0),A.x=.5*q+.5,A.y=.5*V*N+.5,f.push(A.x,A.y),p++}for(let G=0;G<n;G++){let H=y+G,q=z+G;_===!0?h.push(q,q+1,H):h.push(q+1,q,H),C+=3}c.addGroup(g,C,_===!0?1:2),g+=C}(function(){let _=new S,y=new S,A=0,M=(t-e)/i;for(let C=0;C<=s;C++){let D=[],N=C/s,z=N*(t-e)+e;for(let G=0;G<=n;G++){let H=G/n,q=H*l+o,V=Math.sin(q),Z=Math.cos(q);y.x=z*V,y.y=-N*i+m,y.z=z*Z,u.push(y.x,y.y,y.z),_.set(V,M,Z).normalize(),d.push(_.x,_.y,_.z),f.push(H,1-N),D.push(p++)}v.push(D)}for(let C=0;C<n;C++)for(let D=0;D<s;D++){let N=v[D][C],z=v[D+1][C],G=v[D+1][C+1],H=v[D][C+1];(e>0||D!==0)&&(h.push(N,z,H),A+=3),(t>0||D!==s-1)&&(h.push(z,G,H),A+=3)}c.addGroup(g,A,0),g+=A})(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wr=class r extends pn{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fn=class r extends He{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];function o(d,f,p,v){let m=v+1,g=[];for(let x=0;x<=m;x++){g[x]=[];let _=d.clone().lerp(p,x/m),y=f.clone().lerp(p,x/m),A=m-x;for(let M=0;M<=A;M++)g[x][M]=M===0&&x===m?_:_.clone().lerp(y,M/A)}for(let x=0;x<m;x++)for(let _=0;_<2*(m-x)-1;_++){let y=Math.floor(_/2);_%2==0?(l(g[x][y+1]),l(g[x+1][y]),l(g[x][y])):(l(g[x][y+1]),l(g[x+1][y+1]),l(g[x+1][y]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,f){let p=3*d;f.x=e[p+0],f.y=e[p+1],f.z=e[p+2]}function h(d,f,p,v){v<0&&d.x===1&&(a[f]=d.x-1),p.x===0&&p.z===0&&(a[f]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let f=new S,p=new S,v=new S;for(let m=0;m<t.length;m+=3)c(t[m+0],f),c(t[m+1],p),c(t[m+2],v),o(f,p,v,d)})(n),(function(d){let f=new S;for(let p=0;p<s.length;p+=3)f.x=s[p+0],f.y=s[p+1],f.z=s[p+2],f.normalize().multiplyScalar(d),s[p+0]=f.x,s[p+1]=f.y,s[p+2]=f.z})(i),(function(){let d=new S;for(let p=0;p<s.length;p+=3){d.x=s[p+0],d.y=s[p+1],d.z=s[p+2];let v=u(d)/2/Math.PI+.5,m=(f=d,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);a.push(v,1-m)}var f;(function(){let p=new S,v=new S,m=new S,g=new S,x=new ne,_=new ne,y=new ne;for(let A=0,M=0;A<s.length;A+=9,M+=6){p.set(s[A+0],s[A+1],s[A+2]),v.set(s[A+3],s[A+4],s[A+5]),m.set(s[A+6],s[A+7],s[A+8]),x.set(a[M+0],a[M+1]),_.set(a[M+2],a[M+3]),y.set(a[M+4],a[M+5]),g.copy(p).add(v).add(m).divideScalar(3);let C=u(g);h(x,M+0,p,C),h(_,M+2,v,C),h(y,M+4,m,C)}})(),(function(){for(let p=0;p<a.length;p+=6){let v=a[p+0],m=a[p+2],g=a[p+4],x=Math.max(v,m,g),_=Math.min(v,m,g);x>.9&&_<.1&&(v<.2&&(a[p+0]+=1),m<.2&&(a[p+2]+=1),g<.2&&(a[p+4]+=1))}})()})(),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(s.slice(),3)),this.setAttribute("uv",new we(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},jl=class r extends fn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ds=new S,Ns=new S,zo=new S,Os=new Gi,ql=class extends He{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(Xs*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:m,c:g}=Os;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Os.getNormal(zo),u[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[2]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let _=(x+1)%3,y=u[x],A=u[_],M=Os[h[x]],C=Os[h[_]],D=`${y}_${A}`,N=`${A}_${y}`;N in d&&d[N]?(zo.dot(d[N].normal)<=s&&(f.push(M.x,M.y,M.z),f.push(C.x,C.y,C.z)),d[N]=null):D in d||(d[D]={index0:c[x],index1:c[_],normal:zo.clone()})}}for(let p in d)if(d[p]){let{index0:v,index1:m}=d[p];Ds.fromBufferAttribute(o,v),Ns.fromBufferAttribute(o,m),f.push(Ds.x,Ds.y,Ds.z),f.push(Ns.x,Ns.y,Ns.z)}this.setAttribute("position",new we(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},da=class extends Gr{constructor(e){super(e),this.uuid=ar(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new Gr().fromJSON(n))}return this}},am=function(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=fu(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,f;if(i&&(s=(function(p,v,m,g){let x=[],_,y,A,M,C;for(_=0,y=v.length;_<y;_++)A=v[_]*g,M=_<y-1?v[_+1]*g:p.length,C=fu(p,A,M,g,!1),C===C.next&&(C.steiner=!0),x.push(fm(C));for(x.sort(um),_=0;_<x.length;_++)m=dm(x[_],m);return m})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let p=t;p<n;p+=t)u=r[p],d=r[p+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Xr(s,a,t,o,l,f,0),a};function fu(r,e,t,i,n){let s,a;if(n===(function(o,l,c,h){let u=0;for(let d=l,f=c-h;d<c;d+=h)u+=(o[f]-o[d])*(o[d+1]+o[f+1]),f=d;return u})(r,e,t,i)>0)for(s=e;s<t;s+=i)a=mu(s,r[s],r[s+1],a);else for(s=t-i;s>=e;s-=i)a=mu(s,r[s],r[s+1],a);return a&&ba(a,a.next)&&(qr(a),a=a.next),a}function mn(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!ba(i,i.next)&&at(i.prev,i,i.next)!==0)i=i.next;else{if(qr(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Xr(r,e,t,i,n,s,a){if(!r)return;!a&&s&&(function(h,u,d,f){let p=h;do p.z===0&&(p.z=Yl(p.x,p.y,u,d,f)),p.prevZ=p.prev,p.nextZ=p.next,p=p.next;while(p!==h);p.prevZ.nextZ=null,p.prevZ=null,(function(v){let m,g,x,_,y,A,M,C,D=1;do{for(g=v,v=null,y=null,A=0;g;){for(A++,x=g,M=0,m=0;m<D&&(M++,x=x.nextZ,x);m++);for(C=D;M>0||C>0&&x;)M!==0&&(C===0||!x||g.z<=x.z)?(_=g,g=g.nextZ,M--):(_=x,x=x.nextZ,C--),y?y.nextZ=_:v=_,_.prevZ=y,y=_;g=x}y.nextZ=null,D*=2}while(A>1)})(p)})(r,i,n,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?lm(r,i,n,s):om(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),qr(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?Xr(r=cm(mn(r),e,t),e,t,i,n,s,2):a===2&&hm(r,e,t,i,n,s):Xr(mn(r),e,t,i,n,s,1);break}}function om(r){let e=r.prev,t=r,i=r.next;if(at(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=n<s?n<a?n:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=n>s?n>a?n:a:s>a?s:a,f=o>l?o>c?o:c:l>c?l:c,p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Gn(n,o,s,l,a,c,p.x,p.y)&&at(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function lm(r,e,t,i){let n=r.prev,s=r,a=r.next;if(at(n,s,a)>=0)return!1;let o=n.x,l=s.x,c=a.x,h=n.y,u=s.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,p=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,g=Yl(f,p,e,t,i),x=Yl(v,m,e,t,i),_=r.prevZ,y=r.nextZ;for(;_&&_.z>=g&&y&&y.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==n&&_!==a&&Gn(o,h,l,u,c,d,_.x,_.y)&&at(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==n&&y!==a&&Gn(o,h,l,u,c,d,y.x,y.y)&&at(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=g;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==n&&_!==a&&Gn(o,h,l,u,c,d,_.x,_.y)&&at(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==n&&y!==a&&Gn(o,h,l,u,c,d,y.x,y.y)&&at(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function cm(r,e,t){let i=r;do{let n=i.prev,s=i.next.next;!ba(n,s)&&Hu(n,i,i.next,s)&&jr(n,s)&&jr(s,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),qr(i),qr(i.next),i=r=s),i=i.next}while(i!==r);return mn(i)}function hm(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&mm(a,o)){let l=Vu(a,o);return a=mn(a,a.next),l=mn(l,l.next),Xr(a,e,t,i,n,s,0),void Xr(l,e,t,i,n,s,0)}o=o.next}a=a.next}while(a!==r)}function um(r,e){return r.x-e.x}function dm(r,e){let t=(function(n,s){let a,o=s,l=-1/0,c=n.x,h=n.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,f=a.y,p,v=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&Gn(h<f?c:l,h,d,f,h<f?l:c,h,o.x,o.y)&&(p=Math.abs(h-o.y)/(c-o.x),jr(o,n)&&(p<v||p===v&&(o.x>a.x||o.x===a.x&&pm(a,o)))&&(a=o,v=p)),o=o.next;while(o!==u);return a})(r,e);if(!t)return e;let i=Vu(t,r);return mn(i,i.next),mn(t,t.next)}function pm(r,e){return at(r.prev,r,e.prev)<0&&at(e.next,r,r.next)<0}function Yl(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function fm(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Gn(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function mm(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&Hu(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(r,e)&&(jr(r,e)&&jr(e,r)&&(function(t,i){let n=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==t);return s})(r,e)&&(at(r.prev,r,e.prev)||at(r,e.prev,e))||ba(r,e)&&at(r.prev,r,r.next)>0&&at(e.prev,e,e.next)>0)}function at(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function ba(r,e){return r.x===e.x&&r.y===e.y}function Hu(r,e,t,i){let n=Bs(at(r,e,t)),s=Bs(at(r,e,i)),a=Bs(at(t,i,r)),o=Bs(at(t,i,e));return n!==s&&a!==o||!(n!==0||!ks(r,t,e))||!(s!==0||!ks(r,i,e))||!(a!==0||!ks(t,r,i))||!(o!==0||!ks(t,e,i))}function ks(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Bs(r){return r>0?1:r<0?-1:0}function jr(r,e){return at(r.prev,r,r.next)<0?at(r,e,r.next)>=0&&at(r,r.prev,e)>=0:at(r,e,r.prev)<0||at(r,r.next,e)<0}function Vu(r,e){let t=new Zl(r.i,r.x,r.y),i=new Zl(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function mu(r,e,t,i){let n=new Zl(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function qr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Zl(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Wi=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];gu(e),vu(i,e);let a=e.length;t.forEach(gu);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,vu(i,t[l]);let o=am(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function gu(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function vu(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Jl=class r extends He{constructor(e=new da([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:gm,_,y,A,M,C,D=!1;g&&(_=g.getSpacedPoints(h),D=!0,d=!1,y=g.computeFrenetFrames(h,!1),A=new S,M=new S,C=new S),d||(m=0,f=0,p=0,v=0);let N=o.extractPoints(c),z=N.shape,G=N.holes;if(!Wi.isClockWise(z)){z=z.reverse();for(let L=0,R=G.length;L<R;L++){let P=G[L];Wi.isClockWise(P)&&(G[L]=P.reverse())}}let H=Wi.triangulateShape(z,G),q=z;for(let L=0,R=G.length;L<R;L++){let P=G[L];z=z.concat(P)}function V(L,R,P){return R||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(R,P)}let Z=z.length,K=H.length;function re(L,R,P){let b,I,k,Q=L.x-R.x,O=L.y-R.y,J=P.x-L.x,Y=P.y-L.y,ee=Q*Q+O*O,ue=Q*Y-O*J;if(Math.abs(ue)>Number.EPSILON){let he=Math.sqrt(ee),_e=Math.sqrt(J*J+Y*Y),Re=R.x-O/he,Ve=R.y+Q/he,Oe=((P.x-Y/_e-Re)*Y-(P.y+J/_e-Ve)*J)/(Q*Y-O*J);b=Re+Q*Oe-L.x,I=Ve+O*Oe-L.y;let ye=b*b+I*I;if(ye<=2)return new ne(b,I);k=Math.sqrt(ye/2)}else{let he=!1;Q>Number.EPSILON?J>Number.EPSILON&&(he=!0):Q<-Number.EPSILON?J<-Number.EPSILON&&(he=!0):Math.sign(O)===Math.sign(Y)&&(he=!0),he?(b=-O,I=Q,k=Math.sqrt(ee)):(b=Q,I=O,k=Math.sqrt(ee/2))}return new ne(b/k,I/k)}let ie=[];for(let L=0,R=q.length,P=R-1,b=L+1;L<R;L++,P++,b++)P===R&&(P=0),b===R&&(b=0),ie[L]=re(q[L],q[P],q[b]);let ge=[],be,te=ie.concat();for(let L=0,R=G.length;L<R;L++){let P=G[L];be=[];for(let b=0,I=P.length,k=I-1,Q=b+1;b<I;b++,k++,Q++)k===I&&(k=0),Q===I&&(Q=0),be[b]=re(P[b],P[k],P[Q]);ge.push(be),te=te.concat(be)}for(let L=0;L<m;L++){let R=L/m,P=f*Math.cos(R*Math.PI/2),b=p*Math.sin(R*Math.PI/2)+v;for(let I=0,k=q.length;I<k;I++){let Q=V(q[I],ie[I],b);fe(Q.x,Q.y,-P)}for(let I=0,k=G.length;I<k;I++){let Q=G[I];be=ge[I];for(let O=0,J=Q.length;O<J;O++){let Y=V(Q[O],be[O],b);fe(Y.x,Y.y,-P)}}}let ae=p+v;for(let L=0;L<Z;L++){let R=d?V(z[L],te[L],ae):z[L];D?(M.copy(y.normals[0]).multiplyScalar(R.x),A.copy(y.binormals[0]).multiplyScalar(R.y),C.copy(_[0]).add(M).add(A),fe(C.x,C.y,C.z)):fe(R.x,R.y,0)}for(let L=1;L<=h;L++)for(let R=0;R<Z;R++){let P=d?V(z[R],te[R],ae):z[R];D?(M.copy(y.normals[L]).multiplyScalar(P.x),A.copy(y.binormals[L]).multiplyScalar(P.y),C.copy(_[L]).add(M).add(A),fe(C.x,C.y,C.z)):fe(P.x,P.y,u/h*L)}for(let L=m-1;L>=0;L--){let R=L/m,P=f*Math.cos(R*Math.PI/2),b=p*Math.sin(R*Math.PI/2)+v;for(let I=0,k=q.length;I<k;I++){let Q=V(q[I],ie[I],b);fe(Q.x,Q.y,u+P)}for(let I=0,k=G.length;I<k;I++){let Q=G[I];be=ge[I];for(let O=0,J=Q.length;O<J;O++){let Y=V(Q[O],be[O],b);D?fe(Y.x,Y.y+_[h-1].y,_[h-1].x+P):fe(Y.x,Y.y,u+P)}}}function pe(L,R){let P=L.length;for(;--P>=0;){let b=P,I=P-1;I<0&&(I=L.length-1);for(let k=0,Q=h+2*m;k<Q;k++){let O=Z*k,J=Z*(k+1);E(R+b+O,R+I+O,R+I+J,R+b+J)}}}function fe(L,R,P){l.push(L),l.push(R),l.push(P)}function ce(L,R,P){T(L),T(R),T(P);let b=n.length/3,I=x.generateTopUV(i,n,b-3,b-2,b-1);U(I[0]),U(I[1]),U(I[2])}function E(L,R,P,b){T(L),T(R),T(b),T(R),T(P),T(b);let I=n.length/3,k=x.generateSideWallUV(i,n,I-6,I-3,I-2,I-1);U(k[0]),U(k[1]),U(k[3]),U(k[1]),U(k[2]),U(k[3])}function T(L){n.push(l[3*L+0]),n.push(l[3*L+1]),n.push(l[3*L+2])}function U(L){s.push(L.x),s.push(L.y)}(function(){let L=n.length/3;if(d){let R=0,P=Z*R;for(let b=0;b<K;b++){let I=H[b];ce(I[2]+P,I[1]+P,I[0]+P)}R=h+2*m,P=Z*R;for(let b=0;b<K;b++){let I=H[b];ce(I[0]+P,I[1]+P,I[2]+P)}}else{for(let R=0;R<K;R++){let P=H[R];ce(P[2],P[1],P[0])}for(let R=0;R<K;R++){let P=H[R];ce(P[0]+Z*h,P[1]+Z*h,P[2]+Z*h)}}i.addGroup(L,n.length/3-L,0)})(),(function(){let L=n.length/3,R=0;pe(q,R),R+=q.length;for(let P=0,b=G.length;P<b;P++){let I=G[P];pe(I,R),R+=I.length}i.addGroup(L,n.length/3-L,1)})()}this.setAttribute("position",new we(n,3)),this.setAttribute("uv",new we(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new ha[n.type]().fromJSON(n)),new r(i,e.options)}},gm={generateTopUV:function(r,e,t,i,n){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*n],h=e[3*n+1];return[new ne(s,a),new ne(o,l),new ne(c,h)]},generateSideWallUV:function(r,e,t,i,n,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*n],f=e[3*n+1],p=e[3*n+2],v=e[3*s],m=e[3*s+1],g=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new ne(a,1-l),new ne(c,1-u),new ne(d,1-p),new ne(v,1-g)]:[new ne(o,1-l),new ne(h,1-u),new ne(f,1-p),new ne(m,1-g)]}},Yr=class r extends fn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Zr=class r extends fn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Jr=class r extends He{constructor(e=.5,t=1,i=32,n=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(n=Math.max(1,n)),f=new S,p=new ne;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){let g=s+m/i*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let v=0;v<n;v++){let m=v*(i+1);for(let g=0;g<i;g++){let x=g+m,_=x,y=x+i+1,A=x+i+2,M=x+1;o.push(_,y,M),o.push(y,A,M)}}this.setIndex(o),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Kl=class r extends He{constructor(e=new da([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=n.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;Wi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let x=p[m];Wi.isClockWise(x)===!0&&(p[m]=x.reverse())}let v=Wi.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let x=p[m];f=f.concat(x)}for(let m=0,g=f.length;m<g;m++){let x=f[m];n.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){let x=v[m],_=x[0]+u,y=x[1]+u,A=x[2]+u;i.push(_,y,A),l+=3}}this.setIndex(i),this.setAttribute("position",new we(n,3)),this.setAttribute("normal",new we(s,3)),this.setAttribute("uv",new we(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,s=t.length;n<s;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,s=e.shapes.length;n<s;n++){let a=t[e.shapes[n]];i.push(a)}return new r(i,e.curveSegments)}},gn=class r extends He{constructor(e=1,t=32,i=16,n=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new S,d=new S,f=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let x=[],_=g/i,y=0;g===0&&a===0?y=.5/t:g===i&&l===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){let M=A/t;u.x=-e*Math.cos(n+M*s)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(n+M*s)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(M+y,1-_),x.push(c++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){let _=h[g][x+1],y=h[g][x],A=h[g+1][x],M=h[g+1][x+1];(g!==0||a>0)&&f.push(_,y,M),(g!==i-1||l<Math.PI)&&f.push(y,A,M)}this.setIndex(f),this.setAttribute("position",new we(p,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},$l=class r extends fn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Kr=class r extends He{constructor(e=1,t=.4,i=12,n=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],c=[],h=new S,u=new S,d=new S;for(let f=0;f<=i;f++)for(let p=0;p<=n;p++){let v=p/n*s,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=n;p++){let v=(n+1)*f+p-1,m=(n+1)*(f-1)+p-1,g=(n+1)*(f-1)+p,x=(n+1)*f+p;a.push(v,m,x),a.push(m,g,x)}this.setIndex(a),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Ql=class r extends He{constructor(e=1,t=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],u=new S,d=new S,f=new S,p=new S,v=new S,m=new S,g=new S;for(let _=0;_<=i;++_){let y=_/i*s*Math.PI*2;x(y,s,a,e,f),x(y+.01,s,a,e,p),m.subVectors(p,f),g.addVectors(p,f),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let A=0;A<=n;++A){let M=A/n*Math.PI*2,C=-t*Math.cos(M),D=t*Math.sin(M);u.x=f.x+(C*g.x+D*v.x),u.y=f.y+(C*g.y+D*v.y),u.z=f.z+(C*g.z+D*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(_/i),h.push(A/n)}}for(let _=1;_<=i;_++)for(let y=1;y<=n;y++){let A=(n+1)*(_-1)+(y-1),M=(n+1)*_+(y-1),C=(n+1)*_+y,D=(n+1)*(_-1)+y;o.push(A,M,D),o.push(M,C,D)}function x(_,y,A,M,C){let D=Math.cos(_),N=Math.sin(_),z=A/y*_,G=Math.cos(z);C.x=M*(2+G)*.5*D,C.y=M*(2+G)*N*.5,C.z=M*Math.sin(z)*.5}this.setIndex(o),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ec=class r extends He{constructor(e=new la(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new S,l=new S,c=new ne,h=new S,u=[],d=[],f=[],p=[];function v(m){h=e.getPointAt(m/t,h);let g=a.normals[m],x=a.binormals[m];for(let _=0;_<=n;_++){let y=_/n*Math.PI*2,A=Math.sin(y),M=-Math.cos(y);l.x=M*g.x+A*x.x,l.y=M*g.y+A*x.y,l.z=M*g.z+A*x.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=n;g++)c.x=m/t,c.y=g/n,f.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=n;g++){let x=(n+1)*(m-1)+(g-1),_=(n+1)*m+(g-1),y=(n+1)*m+g,A=(n+1)*(m-1)+g;p.push(x,_,A),p.push(_,y,A)}})()})(),this.setIndex(p),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new ha[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},tc=class extends He{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new S,s=new S;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let f=d,p=d+u.count;f<p;f+=3)for(let v=0;v<3;v++){let m=o.getX(f+v),g=o.getX(f+(v+1)%3);n.fromBufferAttribute(a,m),s.fromBufferAttribute(a,g),xu(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;n.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),xu(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new we(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function xu(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var Q0=Object.freeze({__proto__:null,BoxGeometry:qi,CapsuleGeometry:Wl,CircleGeometry:Xl,ConeGeometry:Wr,CylinderGeometry:pn,DodecahedronGeometry:jl,EdgesGeometry:ql,ExtrudeGeometry:Jl,IcosahedronGeometry:Yr,LatheGeometry:ua,OctahedronGeometry:Zr,PlaneGeometry:Li,PolyhedronGeometry:fn,RingGeometry:Jr,ShapeGeometry:Kl,SphereGeometry:gn,TetrahedronGeometry:$l,TorusGeometry:Kr,TorusKnotGeometry:Ql,TubeGeometry:ec,WireframeGeometry:tc});var pa=class extends ji{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new Me(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function Fs(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function vm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var rr=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];t:{e:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break i}if(e>=s)break t;{let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ic=class extends rr{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case mh:s=e,o=2*t-i;break;case gh:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case mh:a=e,l=2*i-t;break;case gh:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(n-t),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,_=(-1-f)*m+(1.5+f)*v+.5*p,y=f*m-f*v;for(let A=0;A!==o;++A)s[A]=g*a[h+A]+x*a[c+A]+_*a[l+A]+y*a[u+A];return s}},nc=class extends rr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},rc=class extends rr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},oi=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fs(t,this.TimeBufferType),this.values=Fs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Fs(e.times,Array),values:Fs(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ic(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case js:t=this.InterpolantFactoryMethodDiscrete;break;case _l:t=this.InterpolantFactoryMethodLinear;break;case lo:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return lo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&vm(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===lo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(n)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let f=0;f!==i;++f){let p=t[h+f];if(p!==t[u+f]||p!==t[d+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};oi.prototype.TimeBufferType=Float32Array,oi.prototype.ValueBufferType=Float32Array,oi.prototype.DefaultInterpolation=_l;var cn=class extends oi{constructor(e,t,i){super(e,t,i)}};cn.prototype.ValueTypeName="bool",cn.prototype.ValueBufferType=Array,cn.prototype.DefaultInterpolation=js,cn.prototype.InterpolantFactoryMethodLinear=void 0,cn.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends oi{};sc.prototype.ValueTypeName="color";var ac=class extends oi{};ac.prototype.ValueTypeName="number";var oc=class extends rr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)qt.slerpFlat(s,0,a,c-o,a,c,l);return s}},fa=class extends oi{InterpolantFactoryMethodLinear(e){return new oc(this.times,this.values,this.getValueSize(),e)}};fa.prototype.ValueTypeName="quaternion",fa.prototype.InterpolantFactoryMethodSmooth=void 0;var hn=class extends oi{constructor(e,t,i){super(e,t,i)}};hn.prototype.ValueTypeName="string",hn.prototype.ValueBufferType=Array,hn.prototype.DefaultInterpolation=js,hn.prototype.InterpolantFactoryMethodLinear=void 0,hn.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends oi{};lc.prototype.ValueTypeName="vector";var cc=class{constructor(e,t,i){let n=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,l),o===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},xm=new cc,hc=class{constructor(e){this.manager=e!==void 0?e:xm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(n,s){i.load(e,n,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ma=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ga=class extends ma{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ho=new Ae,_u=new S,yu=new S,uc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qn,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;_u.setFromMatrixPosition(e.matrixWorld),t.position.copy(_u),yu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yu),t.updateMatrixWorld(),Ho.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ho),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ho)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var eg=new Ae,tg=new S,ig=new S;var dc=class extends uc{constructor(){super(new er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},va=class extends ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new dc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ng=new Ae,rg=new Ae,sg=new Ae;var ag=new S,og=new qt,lg=new S,cg=new S;var hg=new S,ug=new qt,dg=new S,pg=new S;var bc="\\[\\]\\.:\\/",_m=new RegExp("["+bc+"]","g"),Vo="[^"+bc+"]",ym="[^"+bc.replace("\\.","")+"]",Mm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Vo)+/(WCOD+)?/.source.replace("WCOD",ym)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vo)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vo)+"$"),bm=["material","materials","bones","map"],it=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_m,"")}static parseTrackName(e){let t=Mm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);bm.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};it.Composite=class{constructor(r,e,t){let i=t||it.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,i)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray],it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fg=new Float32Array(1);var mg=new Ae;var gg=new ne;var vg=new S,xg=new S;var _g=new S;var yg=new S,Mg=new Ae,bg=new Ae;var Sg=new S,wg=new Me,Tg=new Me;var Eg=new S,Ag=new S,Rg=new S;var Cg=new S,Ig=new Br;var Pg=new ci;var Lg=new S;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var rt=(r,e,t)=>r<e?e:r>t?t:r,xn=(r,e,t)=>r+(e-r)*t,Rt=(r,e,t,i)=>r+(e-r)*(1-Math.exp(-t*Math.max(0,i))),Sa=(r,e,t)=>{let i=rt((t-r)/(e-r),0,1);return i*i*(3-2*i)},Gu=Math.PI*2;function _n(r){let e=r>>>0,t=()=>{e=e+1831565813|0;let i=Math.imul(e^e>>>15,1|e);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return t.range=(i,n)=>i+(n-i)*t(),t.int=(i,n)=>Math.floor(t.range(i,n+1)),t.pick=i=>i[Math.floor(t()*i.length)],t.chance=i=>t()<i,t}var Dt=r=>Math.round(r).toLocaleString("ru-RU").replace(/ /g," ");var Sm=`
attribute float size;
attribute vec4 pcolor;
uniform float uScale;
uniform vec2 uFade;
varying vec4 vC;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = size * uScale / max(0.5, -mv.z);
  vC = pcolor;
  vC.a *= 1.0 - smoothstep(uFade.x, uFade.y, -mv.z);
}`,wm=`
uniform float uShape;
varying vec4 vC;
float bayer2(vec2 a){ a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }
float bayer4(vec2 a){ return bayer2(0.5 * a) * 0.25 + bayer2(a); }
void main() {
  // Hard shapes only: a disc for snow and smoke, a diamond for lights.
  vec2 q = abs(gl_PointCoord - 0.5) * 2.0;
  if ((uShape > 0.5 ? q.x + q.y : length(q)) > 1.0) discard;
  // Fading is a screen-door dither, the way old consoles did transparency.
  if (uShape < 0.5 && vC.a < bayer4(gl_FragCoord.xy) + 0.04) discard;
  gl_FragColor = vec4(vC.rgb, uShape > 0.5 ? vC.a : 1.0);
}`,lr=class{constructor(e,t){this.n=e,this.cur=0,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.size=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e),this.par=new Float32Array(e*5);let i=new He;i.setAttribute("position",new qe(this.pos,3)),i.setAttribute("pcolor",new qe(this.col,4)),i.setAttribute("size",new qe(this.size,1)),this.points=new dn(i,t),this.points.frustumCulled=!1}emit(e,t,i,n,s,a,o,l,c,h,u,d,f=1,p=0,v=0){let m=this.cur;this.cur=(m+1)%this.n,this.pos.set([e,t,i],m*3),this.vel.set([n,s,a],m*3),this.col.set([h,u,d,f],m*4),this.par.set([l,c,f,p,v],m*5),this.life[m]=this.max[m]=o,this.size[m]=l}update(e){let{pos:t,vel:i,col:n,size:s,life:a,max:o,par:l}=this;for(let h=0;h<this.n;h++){if(a[h]<=0)continue;if(a[h]-=e,a[h]<=0){s[h]=0;continue}let u=1-a[h]/o[h],d=Math.max(0,1-l[h*5+4]*e);i[h*3]*=d,i[h*3+1]=i[h*3+1]*d-l[h*5+3]*e,i[h*3+2]*=d,t[h*3]+=i[h*3]*e,t[h*3+1]+=i[h*3+1]*e,t[h*3+2]+=i[h*3+2]*e,s[h]=xn(l[h*5],l[h*5+1],u),n[h*4+3]=l[h*5+2]*(1-u*u)}let c=this.points.geometry.attributes;c.position.needsUpdate=c.pcolor.needsUpdate=c.size.needsUpdate=!0}},wa=class{constructor(e){this.scene=e,this.shared={uScale:{value:600},uFade:{value:new ne(380,470)}};let t=i=>new At({vertexShader:Sm,fragmentShader:wm,uniforms:{...this.shared,uShape:{value:i?1:0}},transparent:!0,depthWrite:!1,blending:bu,blendSrc:i?Ur:Qr,blendDst:i?Qr:xa,blendSrcAlpha:xa,blendDstAlpha:Qr});this.matGlow=t(!0),this.soft=new lr(1200,t(!1)),this.add=new lr(900,this.matGlow),this.hard=new lr(400,t(!1)),e.add(this.soft.points,this.add.points,this.hard.points),this.flakeN=520,this.flake=new lr(this.flakeN,t(!1));for(let i=0;i<this.flakeN;i++)this.flake.pos.set([Math.random()*70,Math.random()*34,Math.random()*90],i*3),this.flake.col.set([1,1,1,.85],i*4),this.flake.size[i]=.1+Math.random()*.16,this.flake.vel.set([Math.random()-.5,-2-Math.random()*2,Math.random()-.5],i*3);this.flakeBase=this.flake.pos.slice(),e.add(this.flake.points),this.t=0}glowPoints(e){let t=e.length,i=new Float32Array(t*3),n=new Float32Array(t*4),s=new Float32Array(t);e.forEach((l,c)=>{i.set([l[0],l[1],l[2]],c*3),n.set([l[4],l[5],l[6],.7],c*4),s[c]=l[3]*.22});let a=new He;a.setAttribute("position",new qe(i,3)),a.setAttribute("pcolor",new qe(n,4)),a.setAttribute("size",new qe(s,1));let o=new dn(a,this.matGlow);return o.frustumCulled=!1,o}spray(e,t,i,n,s){let a=Math.ceil(s*3);for(let o=0;o<a;o++)this.soft.emit(e+(Math.random()-.5)*.5,t+.1,i+Math.random()*.6,n*(2+Math.random()*5)*s,1.5+Math.random()*3.5*s,2+Math.random()*3,.45+Math.random()*.3,.35,1.3,1,1,1,.75,9,1.5)}puff(e,t,i,n=18,s=1){for(let a=0;a<n;a++){let o=Math.random()*6.28,l=(1+Math.random()*4)*s;this.soft.emit(e,t+.3,i,Math.cos(o)*l,1+Math.random()*4*s,Math.sin(o)*l,.6+Math.random()*.4,.5*s,2.2*s,1,1,1,.8,6,2)}}smoke(e,t,i){this.soft.emit(e,t,i,.5+Math.random()*.4,1.3,.1,3.2,.5,2.6,.93,.9,.96,.4,-.1,.2)}sparkle(e,t,i,n,s,a,o=10,l=1){for(let c=0;c<o;c++){let h=Math.random()*6.28,u=Math.random()*3.14-1.57,d=(2+Math.random()*5)*l;this.add.emit(e,t,i,Math.cos(h)*Math.cos(u)*d,Math.sin(u)*d+2,Math.sin(h)*Math.cos(u)*d,.4+Math.random()*.4,.7*l,.1,n,s,a,1,6,2)}}confetti(e,t,i,n=40){let s=[[.89,.23,.18],[1,.77,.19],[1,.95,.86],[.25,.82,.48],[.29,.66,1]];for(let a=0;a<n;a++){let o=s[a%5],l=Math.random()*6.28,c=2+Math.random()*5;this.hard.emit(e,t,i,Math.cos(l)*c,4+Math.random()*6,Math.sin(l)*c,1+Math.random()*.8,.28,.2,o[0],o[1],o[2],1,9,1.8)}}firework(e,t,i,n,s,a){for(let o=0;o<70;o++){let l=Math.random()*6.28,c=Math.acos(2*Math.random()-1)-1.57,h=16+Math.random()*6;this.add.emit(e,t,i,Math.cos(l)*Math.cos(c)*h,Math.sin(c)*h,Math.sin(l)*Math.cos(c)*h,1.3+Math.random()*.6,3.2,.6,n,s,a,1,5,1.6)}}update(e,t,i){this.t+=e,this.shared.uScale.value=i/(2*Math.tan(t.fov*Math.PI/360)),this.soft.update(e),this.add.update(e),this.hard.update(e);let n=this.flake,s=t.position.x-35,a=t.position.y-12,o=t.position.z-75,l=(c,h)=>(c%h+h)%h;for(let c=0;c<this.flakeN;c++){let h=this.flakeBase,u=c*3;n.pos[u]=s+l(h[u]+n.vel[u]*this.t+Math.sin(this.t+c)*.6-s,70),n.pos[u+1]=a+l(h[u+1]+n.vel[u+1]*this.t-a,34),n.pos[u+2]=o+l(h[u+2]-o,90)}n.points.geometry.attributes.position.needsUpdate=!0}},Ta=class{constructor(e,t=56){this.n=t,this.pts=[],this.pos=new Float32Array(t*6),this.col=new Float32Array(t*8);let i=[];for(let s=0;s<t-1;s++)i.push(s*2,s*2+1,s*2+2,s*2+1,s*2+3,s*2+2);let n=new He;n.setAttribute("position",new qe(this.pos,3)),n.setAttribute("color",new qe(this.col,4)),n.setIndex(i),this.mesh=new Le(n,new Yt({vertexColors:!0,transparent:!0,depthWrite:!1,side:$r,fog:!0})),this.mesh.frustumCulled=!1,e.add(this.mesh),this.color=[.55,.62,.9]}clear(){this.pts.length=0}push(e,t,i,n,s,a,o){this.pts.unshift([e-n*a,t,i-s*a,e+n*a,t,i+s*a,o?1:0]),this.pts.length>this.n&&this.pts.pop()}update(){let[e,t,i]=this.color;for(let n=0;n<this.n;n++){let s=this.pts[n]||this.pts[this.pts.length-1];if(!s)return;this.pos.set(s.slice(0,6),n*6);let a=n<this.pts.length?s[6]*.5*(1-n/this.n):0;this.col.set([e,t,i,a,e,t,i,a],n*8)}this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.attributes.color.needsUpdate=!0}};var lt={gravity:24,airGravity:17,maxLateral:16,carry:.7,accelBoost:.4,brakeCut:.5,ollie:7.5,rampSpeed:26,rampPop:3,perfectLaunch:4.5,launchWindow:.3,crashTime:.95,invulnTime:1.6},yn=[{id:"spinR",kind:0,axis:[0,-1,0]},{id:"cork",kind:2,axis:[1,-1,.35]},{id:"back",kind:1,axis:[1,0,0]},{id:"rodeo",kind:2,axis:[1,1,-.35]},{id:"spinL",kind:0,axis:[0,1,0]},{id:"misty",kind:2,axis:[-1,1,.35]},{id:"front",kind:1,axis:[-1,0,0]},{id:"under",kind:2,axis:[-1,-1,-.35]}],vt={dur:[.4,.5,.56],pts:[250,350,450],grab:150,repeat:[1,.5,.25],variety:[0,0,300,700,1200,1800,2500,3300,4200],landGrace:.62,grabPerSec:220,airPerSec:90,perfectLaunch:200,comboHold:2.2,maxMult:10},Mi={perMeter:1,cookie:10,gift:100,nearMiss:80,jumpOver:120,timeBonus:40},Ui={duration:7,speed:1.15,gain:{trick:.08,gift:.04,near:.05,over:.07}},cr=[{id:"talgar",from:0,base:22},{id:"shym",from:1200,base:24.5},{id:"medeu",from:2480,base:27}],Jt={delivery:{len:3680,time:180,palette:"dusk",quota:25,ranks:[3e4,9e4,2e5,4e5]},free:{len:1/0,time:0,palette:"day",ranks:[5e4,15e4,4e5,1e6]},trick:{len:1/0,time:90,palette:"night",ranks:[3e4,9e4,2e5,4e5]}},Ea=["delivery","free","trick"],kt=[{id:"classic",price:0,speed:1,turn:1,air:1,top:14826286,stripe:16774108,base:1514054},{id:"shakhter",price:150,speed:1.06,turn:.95,air:1,top:1842210,stripe:16742938,base:16742938},{id:"tulpar",price:400,speed:1,turn:1.05,air:1.12,top:16762161,stripe:1514054,base:16774108},{id:"barys",price:800,speed:1.08,turn:1.12,air:1.06,top:14677247,stripe:2795465,base:1514054}],ts={dusk:{top:2051996,mid:8830940,horizon:16763276,fog:15521484,disc:16773828,sun:16769720,sunI:2.1,sunDir:[-.6,.42,-.5],hemiSky:9223662,hemiGround:8364240,hemiI:1.6,snow:16777215,snowShade:12572402,stars:0},night:{top:331050,mid:1060964,horizon:2909586,fog:1917296,disc:15922943,sun:12572927,sunI:1.2,sunDir:[.45,.6,-.4],hemiSky:5210072,hemiGround:2771584,hemiI:1.35,snow:16777215,snowShade:12572402,stars:1},day:{top:3112928,mid:9423605,horizon:14938879,fog:14281721,disc:16777215,sun:16774364,sunI:2.2,sunDir:[.5,.75,-.3],hemiSky:9420799,hemiGround:13163765,hemiI:1.6,snow:16777215,snowShade:12572402,stars:0}};function Xu(r,e=!1){let t=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new He,c=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Wu(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);let p=Wu(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Wu(r){let e,t,i,n=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new qe(a,t,i),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let v=h.getComponent(d,p);o.setComponent(d+u,p,v)}}else a.set(h.array,l);l+=h.count*t}return n!==void 0&&(o.gpuType=n),o}var di=new Me,Aa=new Me;function Tm(r,e,t=e){r.computeBoundingBox();let i=r.attributes.position,{min:n,max:s}=r.boundingBox,a=Math.max(1e-6,s.y-n.y),o=new Float32Array(i.count*3);di.set(e),Aa.set(t);for(let l=0;l<i.count;l++){let c=(i.getY(l)-n.y)/a;o[l*3]=di.r+(Aa.r-di.r)*c,o[l*3+1]=di.g+(Aa.g-di.g)*c,o[l*3+2]=di.b+(Aa.b-di.b)*c}return r.setAttribute("color",new qe(o,3)),r}function Yi(r,e,t){let i=r.index?r.toNonIndexed():r;return i.deleteAttribute("uv"),Tm(i,e,t)}var ve=(r,e,t,i,n)=>Yi(new qi(r,e,t),i,n),Ee=(r,e,t,i,n,s)=>Yi(new pn(r,e,t,i),n,s),pi=(r,e,t,i,n)=>Yi(new Wr(r,e,t),i,n),et=(r,e,t,i=8,n=6)=>Yi(new gn(r,i,n),e,t),qu=(r,e,t)=>Yi(new Yr(r,0),e,t),zt=(r,e,t)=>Yi(new Zr(r,0),e,t),Sc=(r,e,t,i=Math.PI*2)=>Yi(new Kr(r,e,5,12,i),t),wc=(r,e,t,i,n)=>{let s=new pn(1,1,t,3);s.rotateX(-Math.PI/2),s.translate(0,.5,0),s.scale(r/1.732,e/1.5,1);let a=Yi(s,i,n);return a.computeVertexNormals(),a},Ia=r=>(r.computeVertexNormals(),r),ju=new Ae,Ra=new qt,Ca=new ui,Em=new S,Am=new S;function X(r,e=0,t=0,i=0,n=0,s=0,a=0,o=1,l=o,c=o){return Ca.set(n,s,a),Ra.setFromEuler(Ca),ju.compose(Em.set(e,t,i),Ra,Am.set(o,l,c)),r.applyMatrix4(ju),r}var Zi=(r,e,t,i=0,n=1)=>(Ca.set(0,i,0),Ra.setFromEuler(Ca),new Ae().compose(new S(r,e,t),Ra,new S(n,n,n))),Xe=r=>Xu(r,!1),is=class{constructor(){this.p=[],this.c=[]}quad(e,t,i,n,s){di.set(s);for(let a of[e,t,i,e,i,n])this.p.push(a[0],a[1],a[2]),this.c.push(di.r,di.g,di.b);return this}build(){let e=new He;return e.setAttribute("position",new we(this.p,3)),e.setAttribute("color",new we(this.c,3)),e.computeVertexNormals(),e}};function Tc(r,e){let t=new Uint8Array(16);for(let n=0;n<16;n++)t[n]=n<r?0:n<e?150:255;let i=new Fr(t,16,1,es);return i.minFilter=i.magFilter=bt,i.needsUpdate=!0,i}var Rm=Tc(8,11),hr=r=>new pa({gradientMap:Rm,...r});function La(r){return r.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
  gl_FragColor.a = 0.0;`)},r}var Cm="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Im=`
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform vec2 uPx;
uniform vec3 uInk;
uniform float uNear;
varying vec2 vUv;
float bayer2(vec2 a){ a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }
float bayer4(vec2 a){ return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float D(float x, float y){ return texture2D(tDepth, vUv + vec2(x, y) * uPx).r; }
float A(float x, float y){ return texture2D(tColor, vUv + vec2(x, y) * uPx).a; }
void main(){
  vec4 c = texture2D(tColor, vUv);
  // Depth is linear across a flat surface on screen, so its second difference
  // is zero there and jumps only where one thing ends in front of another.
  float d0 = D(0.0, 0.0), dl = D(-1.0, 0.0), dr = D(1.0, 0.0), du = D(0.0, 1.0), dd = D(0.0, -1.0);
  float mn = min(d0, min(min(dl, dr), min(du, dd)));
  float inv = 1.0 / max(1e-7, 1.0 - mn);
  float jump = abs(dl + dr + du + dd - 4.0 * d0) * inv;
  float behind = (d0 - mn) * inv; // ink goes on the far side: props grow a rim
  float mask = max(max(c.a, A(-1.0, 0.0)), max(max(A(1.0, 0.0), A(0.0, 1.0)), A(0.0, -1.0)));
  float z = uNear * inv;
  float ink = step(0.1, jump) * step(0.04, behind) * step(0.5, mask) * (1.0 - smoothstep(110.0, 230.0, z));
  vec3 col = mix(c.rgb, uInk, ink * 0.9);
  gl_FragColor = linearToOutputTexel(vec4(col, 1.0));
  gl_FragColor.rgb = floor(gl_FragColor.rgb * 31.0 + bayer4(gl_FragCoord.xy)) / 31.0;
}`,Pa=class{constructor(e){this.r=e;let t=e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float");this.rt=new li(4,4,{type:t?vn:_i,minFilter:bt,magFilter:bt,depthTexture:new tr(4,4)}),this.uni={tColor:{value:this.rt.texture},tDepth:{value:this.rt.depthTexture},uPx:{value:new ne},uInk:{value:new Me(790576)},uNear:{value:.3}};let i=new At({uniforms:this.uni,vertexShader:Cm,fragmentShader:Im,depthTest:!1,depthWrite:!1});this.scene=new ir,this.scene.add(new Le(new Li(2,2),i)),this.cam=new er(-1,1,1,-1,0,1)}setSize(e,t){this.rt.setSize(e,t),this.uni.uPx.value.set(1/e,1/t)}render(e,t){this.uni.uNear.value=t.near,this.r.setRenderTarget(this.rt),this.r.render(e,t),this.r.setRenderTarget(null),this.r.render(this.scene,this.cam)}};var Yu=(r,e=new S)=>e.set((r>>16&255)/255,(r>>8&255)/255,(r&255)/255),Pm=new Me,Lm=new Me,Ec=new S,Zu=new S,Um=new S(0,1,0),Ac=48,Rc=1024,Ua=class{constructor(e){this.scene=e,e.fog=new na(16777215,150,450),this.uni={uTop:{value:new S},uMid:{value:new S},uHor:{value:new S},uSun:{value:new S},uSunDir:{value:new S}},this.dome=new Le(new gn(900,24,12),new At({uniforms:this.uni,side:pc,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHor; uniform vec3 uSun; uniform vec3 uSunDir; varying vec3 vP;
          float bayer2(vec2 a){ a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }
          float bayer4(vec2 a){ return bayer2(0.5 * a) * 0.25 + bayer2(a); }
          void main(){ vec3 n = normalize(vP);
            float h = clamp(n.y * 1.25 + 0.06, 0.0, 0.999);
            float b = floor(h * 7.0 + bayer4(gl_FragCoord.xy) * 0.9) / 7.0;
            vec3 c = b < 0.34 ? mix(uHor, uMid, b / 0.34) : mix(uMid, uTop, (b - 0.34) / 0.66);
            float s = dot(n, uSunDir);
            c = mix(c, uSun, step(0.9975, s) + 0.35 * step(0.994, s) * (1.0 - step(0.9975, s)));
            gl_FragColor = vec4(c, 0.0); }`})),this.dome.renderOrder=-10;let t=_n(2027),i=[];for(let o=0;o<46;o++){let l=o/46*Math.PI*2+t.range(-.05,.05),c=t.range(560,780),h=t.range(150,330)*(Math.cos(l)<-.2?1.25:.9),u=pi(t.range(150,250),h,5,4153237,16777215);i.push(X(u,Math.sin(l)*c,h/2-150,Math.cos(l)*c,0,t.range(0,3),0))}this.peaks=new Le(Ia(Xe(i)),La(hr({vertexColors:!0,fog:!1}))),this.peaks.renderOrder=-9;let n=[];for(let o=0;o<260;o++){let l=t.range(0,Math.PI*2),c=t.range(.12,1.4);n.push(Math.cos(l)*Math.cos(c)*860,Math.sin(c)*860,Math.sin(l)*Math.cos(c)*860)}let s=new He;s.setAttribute("position",new we(n,3)),this.stars=new dn(s,new Hr({size:1,sizeAttenuation:!1,color:16777215,transparent:!0,fog:!1,depthWrite:!1})),this.stars.renderOrder=-9,this.hemi=new ga(16777215,16777215,1),this.sun=new va(16777215,1),this.sun.castShadow=!0;let a=this.sun.shadow;a.mapSize.set(Rc,Rc),a.camera.left=a.camera.bottom=-Ac,a.camera.right=a.camera.top=Ac,a.camera.near=1,a.camera.far=300,a.bias=-.001,a.normalBias=.06,this.root=new dt,this.root.add(this.dome,this.peaks,this.stars),e.add(this.root,this.hemi,this.sun,this.sun.target),this.dir=new S,this.blend("dusk","dusk",0)}blend(e,t,i){let n=ts[e],s=ts[t],a=(l,c)=>c.copy(Yu(n[l],Ec)).lerp(Yu(s[l],Zu),i),o=(l,c)=>c.copy(Pm.set(n[l])).lerp(Lm.set(s[l]),i);a("top",this.uni.uTop.value),a("mid",this.uni.uMid.value),a("horizon",this.uni.uHor.value),a("disc",this.uni.uSun.value),o("fog",this.scene.fog.color),o("hemiSky",this.hemi.color),o("hemiGround",this.hemi.groundColor),o("sun",this.sun.color),this.hemi.intensity=n.hemiI+(s.hemiI-n.hemiI)*i,this.sun.intensity=n.sunI+(s.sunI-n.sunI)*i,this.dir.set(...n.sunDir).lerp(Ec.set(...s.sunDir),i).normalize(),this.uni.uSunDir.value.copy(this.dir),this.stars.material.opacity=n.stars+(s.stars-n.stars)*i}update(e,t){this.root.position.copy(e.position);let i=2*Ac/Rc,n=Ec.crossVectors(Um,this.dir).normalize(),s=Zu.crossVectors(this.dir,n),a=Math.round(t.dot(n)/i)*i,o=Math.round(t.dot(s)/i)*i,l=t.dot(this.dir),c=this.sun.target.position;c.set(0,0,0).addScaledVector(n,a).addScaledVector(s,o).addScaledVector(this.dir,l),this.sun.position.copy(c).addScaledVector(this.dir,140)}};var xt=r=>(26*Math.sin(r/210)+11*Math.sin(r/83+1.7))*Sa(140,460,r),Ju=r=>(xt(r+1)-xt(r-1))*.5,Ct=r=>15+2.5*Math.sin(r/130+.6),Dm=r=>-.2*r+5*Math.sin(r/75)+2.2*Math.sin(r/31+2);function We(r,e){let t=r-xt(e),i=Math.abs(t)-Ct(e),n=Dm(e)+.004*t*t;return i>0&&(n+=i<14?.045*i*i:8.82+1.26*(i-14),n+=.35*Math.sin(r*.31+e*.07)*Math.sin(e*.19)*Math.min(1,i/5)),n}var Mn=[],Ku=r=>Mn.push(r),Cc=r=>{for(let e=Mn.length-1;e>=0;e--)r(Mn[e])||Mn.splice(e,1)};function ur(r,e){for(let t=0;t<Mn.length;t++){let i=Mn[t];if(e>=i.d&&e<=i.d+i.len&&Math.abs(r-i.x)<=i.w*.5)return i}return null}var $u=(r,e)=>Mn.find(t=>t.d>r&&t.d-r<e)||null,Ic=(r,e)=>r.h*Math.pow((e-r.d)/r.len,1.6);function Di(r,e){let t=ur(r,e);return We(r,e)+(t?Ic(t,e):0)}var dr=[1,.78,.42],bi=[16730938,16762161,16774108],Lc=bi.map(r=>new Me(r)).map(r=>[r.r*1.2+.1,r.g*1.2+.1,r.b*1.2+.1]);function pr(r=9,e=2.3){let t=[X(Ee(.2,.32,r*.24,5,4008484,5913388),0,r*.12,0)],i=5;for(let n=0;n<i;n++){let s=n/(i-1),a=r*.36*(1-.3*s),o=pi(e*(1-.74*s),a,7,1326142,n>1?14478322:9419188);t.push(X(o,0,r*(.3+.6*s),0,0,n*.5,0))}return{lit:Xe(t)}}function ed(r=1){let e=qu(1,2303551,7305374);return X(e,0,.55*r,0,.3,.7,.1,1.25*r,.85*r,1.05*r),{lit:Ia(e)}}function td(){let r=[X(et(.72,9414364,16777215),0,.6,0),X(et(.52,11123686,16777215),0,1.5,0),X(et(.37,12833006,16777215),0,2.2,0),X(pi(.09,.45,5,16742938),0,2.2,.5,Math.PI/2),X(ve(.08,.08,.05,1776426),-.13,2.32,.33),X(ve(.08,.08,.05,1776426),.13,2.32,.33),X(Ee(.4,.46,.2,8,16762161),0,1.92,0),X(ve(.16,.5,.1,16762161),.2,1.62,.42),X(Ee(.27,.34,.42,8,11612202,14826286),0,2.68,0,0,0,.12),X(Ee(.04,.04,.9,4,4861733),-.75,1.6,0,0,0,1),X(Ee(.04,.04,.9,4,4861733),.75,1.6,0,0,0,-1)];return{lit:Xe(r)}}function Uc(r=6){let e=[X(ve(r,.62,.06,16738847,16751165),0,.6,0),X(ve(r,.08,.1,16774108),0,.93,0)];for(let t=0;t<=3;t++)e.push(X(Ee(.06,.06,1.1,5,1514054),-r/2+r*t/3,.55,0));return{lit:Xe(e)}}function id(){let r=Xe([X(Ee(.07,.1,4.2,5,1514054,2764666),0,2.1,0),X(ve(.9,.07,.07,2764666),.4,4.15,0),X(pi(.3,.22,6,16054527),.8,4.12,0)]),e=X(zt(.2,16769696),.8,3.86,0);return{lit:r,glow:e,lights:[[.8,3.86,0,5.5,...dr]]}}function Da(r=9067068){let e=[X(ve(6.4,.5,5.4,7039104,9078684),0,.25,0),X(ve(6,3,5,r,11565650),0,1.9,0),X(wc(6.2,2.3,5.2,5913388,8016438),0,3.4,0),X(wc(7.4,2.75,6.2,14674175,16777215),0,3.42,-.05),X(ve(1.1,2,.12,11612202,14826286),0,1.5,2.52),X(Sc(.28,.08,3116890),0,2,2.62),X(ve(.8,1.6,.8,9390652,11033160),1.7,5.2,-1.2),X(ve(1,.22,1,16777215),1.7,6.1,-1.2),X(ve(2.2,.16,1.4,14674175,16777215),0,.56,3.1)],t=[],i=[],n=(s,a,o,l)=>{t.push(X(ve(.95,.95,.08,16758861,16771496),s,a,o,0,l)),e.push(X(ve(1.15,.1,.14,5913388),s,a-.52,o,0,l)),e.push(X(ve(.07,.95,.12,5913388),s,a,o,0,l))};n(-1.9,2.1,2.52,0),n(1.9,2.1,2.52,0),n(-3.02,2.1,.4,Math.PI/2),n(3.02,2.1,.4,Math.PI/2),i.push([-1.9,2.1,2.8,5.5,...dr],[1.9,2.1,2.8,5.5,...dr]);for(let s=0;s<=10;s++){let a=s/10,o=-3.6+7.2*a,l=3.45+2.7*(1-Math.abs(a*2-1))-.1;t.push(X(zt(.13,bi[s%3]),o,l,3.08)),i.push([o,l,3.1,1.5,...Lc[s%3]])}return{lit:Xe(e),glow:Xe(t),lights:i,porch:[0,.7,3.3],chimney:[1.7,6.3,-1.2]}}function nd(){let r=[X(Ee(3,3,2,12,14273976,16116955),0,1,0),X(Ee(3.04,3.04,.34,12,12726056),0,1.72,0),X(Ee(3.05,3.05,.08,12,16762161),0,1.5,0),X(Ee(3.05,3.05,.08,12,2785215),0,.32,0),X(Ee(.75,3.2,1.55,12,15327180,16777215),0,2.78,0),X(Ee(.78,.78,.16,12,7028522),0,3.6,0),X(ve(1.2,1.7,.16,11612202,14826286),0,.95,2.98),X(ve(.34,.34,.05,16762161),0,1.1,3.08,0,0,Math.PI/4),X(ve(2,.14,1.3,14674175,16777215),0,.08,3.6)];for(let i=0;i<12;i++){let n=i/12*Math.PI*2+.26;r.push(X(ve(.3,.3,.05,16774108),Math.sin(n)*3.07,1.72,Math.cos(n)*3.07,0,n,Math.PI/4))}let e=[X(Ee(.62,.62,.06,10,16762475),0,3.7,0),X(zt(.16,16769696),.9,1.9,3.05)],t=[[0,3.9,0,7,...dr],[.9,1.9,3.2,4.5,...dr]];for(let i=0;i<9;i++){let n=-.9+1.8*i/8,s=[Math.sin(n)*3.12,2.05-.12*Math.cos(n*3.5),Math.cos(n)*3.12];e.push(X(zt(.12,bi[i%3]),...s)),t.push([...s,1.4,...Lc[i%3]])}return{lit:Xe(r),glow:Xe(e),lights:t,porch:[0,.6,3.7],chimney:[0,3.9,0]}}var Qu=[2785215,12726056,3116890,16762161,8015792,16742938,1842210];function rd(r=0,e=0,t=!1){let i=Qu[e%Qu.length],n=[X(Ee(.2,.42,1,7,i),0,.55,0),X(Ee(.44,.44,.1,7,16774108),0,.1,0),X(et(.25,15250570,15911072),0,1.3,0),X(ve(.05,.05,.04,1776426),-.09,1.34,.23),X(ve(.05,.05,.04,1776426),.09,1.34,.23),X(Ee(.07,.08,.6,5,i),-.36,1.2,0,0,0,-2.5),X(Ee(.07,.08,.6,5,i),.36,1.2,0,0,0,2.5),X(et(.09,16774108),-.54,1.45,0),X(et(.09,16774108),.54,1.45,0)];r===0?n.push(X(Ee(.27,.29,.22,7,5913388),0,1.5,0),X(ve(.12,.26,.2,8016438),-.3,1.38,0),X(ve(.12,.26,.2,8016438),.3,1.38,0)):r===1?n.push(X(pi(.27,.4,7,14826286),0,1.62,0),X(et(.09,16777215),0,1.84,0),X(Ee(.28,.28,.1,7,16777215),0,1.45,0)):r===2?n.push(X(et(.29,16774108,16777215),0,1.36,-.05),X(pi(.24,.5,6,16774108),0,1,-.12,Math.PI)):n.push(X(et(.28,16742938,16753213,8,4),0,1.42,0,0,0,0,1,.75,1),X(ve(.1,.08,.06,16771496),0,1.5,.27));let s=Xe(n);return t&&s.scale(.68,.68,.68),s}function sd(r=14826286,e=16762161){return Xe([ve(.5,.5,.5,r),ve(.52,.52,.12,e),ve(.12,.52,.52,e),X(et(.1,e),-.09,.3,0),X(et(.1,e),.09,.3,0)])}function ad(){let r=[X(Ee(.42,.42,.14,10,13208133,15779975),0,0,0,Math.PI/2)];for(let[e,t]of[[-.18,.14],[.14,.2],[.02,-.04],[-.12,-.22],[.22,-.14]])r.push(X(ve(.1,.1,.17,4860442),e,t,0,0,0,.4));return Xe(r)}function Na(r){return r==="milk"?Xe([X(Ee(.2,.2,.46,8,14674431,16777215),0,-.1,0),X(Ee(.11,.2,.16,8,16777215),0,.21,0),X(Ee(.11,.11,.1,8,16777215),0,.34,0),X(Ee(.125,.125,.07,8,2785215),0,.42,0),X(Ee(.205,.205,.18,8,2785215),0,-.1,0)]):r==="magnet"?Xe([X(Sc(.26,.1,14826286,Math.PI),0,.05,0),X(ve(.2,.26,.2,14826286),-.26,-.08,0),X(ve(.2,.26,.2,14826286),.26,-.08,0),X(ve(.2,.14,.2,16054527),-.26,-.28,0),X(ve(.2,.14,.2,16054527),.26,-.28,0)]):Xe([X(zt(.34,16762161,16774056),0,0,0,0,0,0,1,1.25,.5),X(zt(.34,16762161,16774056),0,0,0,0,0,Math.PI/2,1,1.25,.5)])}function od(){return{lit:Xe([X(Ee(.07,.09,5,5,1514054),0,2.5,0),X(ve(1.3,.8,.06,14826286),.68,4.5,0),X(ve(1.3,.2,.07,16762161),.68,4.5,0)])}}function ld(){let r=pr(17,4.6),e=[X(zt(.55,16769658),0,17.9,0,0,0,0,1,1.5,.5),X(zt(.55,16769658),0,17.9,0,0,0,Math.PI/2,1,1.5,.5)],t=[[0,17.9,0,14,1,.9,.5]];for(let i=0;i<46;i++){let n=i/45,s=n*Math.PI*9,a=4.3*(1-n*.86)+.15,o=[Math.sin(s)*a,4.2+n*12.6,Math.cos(s)*a];e.push(X(zt(.2,bi[i%3]),...o)),t.push([...o,2.2,...Lc[i%3]])}return{lit:r.lit,glow:Xe(e),lights:t}}function cd(){return{lit:Xe([X(Ee(.25,.45,15,6,4870010,9081016),0,7.5,0),X(ve(4,.3,.4,9081016),0,14.8,0)])}}function hd(){let r=Xe([X(ve(1.7,1.9,1.7,12726056,14826286),0,0,0),X(ve(1.8,.2,1.8,16054527),0,1,0),X(Ee(.05,.05,1.3,4,4870010),0,1.7,0)]),e=Xe([X(ve(1.74,.7,1.2,16765562,16773312),0,.2,0),X(ve(1.2,.7,1.74,16765562,16773312),0,.2,0)]);return{lit:r,glow:e,lights:[[0,.2,0,5,...dr]]}}function Nm(r,e="#171a46",t="#fff3dc",i="#e23b2e",n=512,s=256){let a=document.createElement("canvas");a.width=n,a.height=s;let o=a.getContext("2d");o.fillStyle=e,o.fillRect(0,0,n,s),o.fillStyle=i,o.beginPath(),o.moveTo(0,s),o.lineTo(n*.22,s),o.lineTo(n*.34,s*.8),o.lineTo(0,s*.8),o.fill(),o.fillRect(0,0,n,s*.06),o.fillStyle=t,o.textAlign="center",o.textBaseline="middle";let l=r.length===1?[s*.42]:[s*.3,s*.17,s*.14],c=r.length===1?s*.5:s*.34;r.forEach((u,d)=>{let f=l[Math.min(d,l.length-1)];o.font=`italic 900 ${f}px "Arial Black", "Segoe UI", Roboto, sans-serif`;let p=o.measureText(u).width;p>n*.9&&(f*=n*.9/p,o.font=`italic 900 ${f}px "Arial Black", "Segoe UI", Roboto, sans-serif`),o.fillText(u,n/2,c),c+=f*1.25});let h=new nr(a);return h.colorSpace=Tt,h.anisotropy=4,h}var Pc=new Map;function Dc(r,e,t=8,i=4,n=[]){return Pc.has(r)||Pc.set(r,new Yt({map:Nm(e,...n)})),new Le(new Li(t,i),Pc.get(r))}var Nc=(r,e)=>Xe([X(Ee(.12,.16,e,5,1514054,4870010),-r/2,e/2,0),X(Ee(.12,.16,e,5,1514054,4870010),r/2,e/2,0)]);var Oc=4200;function fr(r,e){let t=e==="delivery"?r:(r%Oc+Oc)%Oc,i=0;for(let n=0;n<cr.length;n++)t>=cr[n].from&&(i=n);return i}function km(r,e){return e==="delivery"?rt(r/Jt.delivery.len,0,1):e==="trick"?.35:rt(r/6e3,0,.85)}function ud(r,e,t){if(r<=0)return r===0?"start":"empty";if(e==="delivery"){let a=Jt.delivery.len/80;if(r===a)return"finish";if(r>a)return"empty";if(r===a-1)return"calm";if(r<4)return"tutorial"}let i=_n(t*31+r*104729)(),n=fr(r*80,e),s=e==="trick"?.7:.44+(n===1?.1:0);return i<s*.4?"bigramp":i<s?"ramp":"mix"}var kc=(r,e,t)=>({u:r,d:e,len:t?14:9,w:t?10:8,h:t?4.6:2.4,big:t});function Bc(r,e,t,i){let n=i?9:6,s=i?52:36;for(let a=0;a<n;a++){let o=(a+.5)/n;r.cookies.push({u:e,d:t+3+s*o,h:1.5+(i?10:6)*Math.sin(Math.PI*o)})}}var Bm=[["rock","snowman","rock"],["tree","tree","rock"],["snowman","tree","snowman"]];function pd(r,e,t){let i=ud(r,e,t),n={i:r,kind:i,obstacles:[],ramps:[],houses:[],cookies:[],powerups:[]},s=r*80,a=_n(t*131+r*7919+17),o=fr(s,e),l=km(s,e),c=(m,g,x=0)=>n.cookies.push({u:m,d:g,h:x}),h=(m,g,x,_)=>n.obstacles.push({type:m,u:g,d:x,w:_}),u=Bm[o];if(i==="empty"||i==="finish")return n;if(i==="start"){for(let m=0;m<9;m++)c(5*Math.sin(m*.8),s+34+m*5);return n}if(i==="calm"){for(let m=0;m<12;m++)c(4*Math.sin(m*.6),s+10+m*5);return n}if(i==="tutorial"){if(r===1){n.ramps.push(kc(0,s+22,!1));for(let m=0;m<4;m++)c(0,s+2+m*5);Bc(n,0,s+31,!1)}else if(r===2){n.houses.push({side:-1,d:s+30,kind:"chalet"},{side:1,d:s+58,kind:"yurt"}),h("snowman",-4,s+46);for(let m=0;m<6;m++)c(5,s+26+m*5)}else n.ramps.push(kc(0,s+6,!0)),Bc(n,0,s+20,!0),n.houses.push({side:-1,d:s+44,kind:"yurt"},{side:1,d:s+70,kind:"chalet"});return n}let d=()=>a.pick(u);if(i==="ramp"||i==="bigramp"){let m=i==="bigramp",g=a.range(-5,5);n.ramps.push(kc(g,s+6,m)),Bc(n,g,s+6+(m?14:9),m),m&&a.chance(.75)&&n.powerups.push({u:g,d:s+46,h:7,type:a.pick(["milk","magnet","x2"])})}else{let m=ud(r-1,e,t);for(let g=0;g<2;g++){let x=s+6+g*38;if(g===0&&(m==="ramp"||m==="bigramp")){dd.open(n,x,a,l,c,h,d);continue}let _={open:1.5-l,slalom:1,wall:.3+l*.7,cluster:.7,hop:.45,power:.25},y=0;for(let C in _)y+=_[C];let A=a()*y,M="open";for(let C in _)if(A-=_[C],A<=0){M=C;break}dd[M](n,x,a,l,c,h,d)}}let f=0;e==="delivery"?f=r%2?1:2:f=r%2;let p=a.chance(.5)?1:-1,v=()=>a.chance(o===1?.2:.5)?"yurt":"chalet";return f===1&&n.houses.push({side:p,d:s+a.range(34,60),kind:v()}),f===2&&(n.houses.push({side:p,d:s+34,kind:v()}),n.houses.push({side:-p,d:s+70,kind:v()})),n}var dd={open(r,e,t,i,n){let s=t.range(-6,6),a=t.range(2,5);for(let o=0;o<7;o++)n(s+a*Math.sin(o*.9),e+2+o*4.6)},slalom(r,e,t,i,n,s,a){let o=3+(i>.6?1:0),l=t.chance(.5)?1:-1;for(let c=0;c<o;c++){let h=e+2+c*(32/o);s(a(),l*t.range(2.5,7.5),h),n(-l*4.5,h),l=-l}},wall(r,e,t,i,n,s,a){let o=[-10,-5,0,5,10],l=new Set([t.int(0,4)]);i<.8&&l.add(t.int(0,4)),o.forEach((c,h)=>{if(l.has(h))for(let u=0;u<3;u++)n(c,e+10+u*8);else s(a(),c+t.range(-.8,.8),e+18+t.range(-1.5,1.5))})},cluster(r,e,t,i,n,s,a){let o=2+Math.round(i*2),l=[];for(let h=0;h<o*4&&l.length<o;h++){let u=t.range(-11,11),d=e+t.range(2,32);l.some(f=>Math.abs(f.u-u)<4.5&&Math.abs(f.d-d)<9)||(l.push({u,d}),s(a(),u,d))}let c=t.range(-8,8);for(let h=0;h<4;h++){let u=e+4+h*7;l.some(d=>Math.abs(d.u-c)<2.5&&Math.abs(d.d-u)<3)||n(c,u)}},hop(r,e,t,i,n,s,a){let o=t.range(-5,5);s("fence",o,e+18,7),s(a(),o-6.5,e+18),s(a(),o+6.5,e+18),[.5,1.5,2.1,1.5,.5].forEach((l,c)=>n(o,e+12+c*3,l))},power(r,e,t,i,n,s){let a=t.range(-7,7);r.powerups.push({u:a,d:e+18,h:.4,type:t.pick(["milk","magnet","x2"])}),s("rock",a-3.4,e+18),s("rock",a+3.4,e+18);for(let o=0;o<3;o++)n(a,e+4+o*4)}};var Fc=[-80,-62,-48,-38,-30,-26,-22,-18,-14,-10,-6,-2,2,6,10,14,18,22,26,30,38,48,62,80],Oa=16,fd=[["\u0413\u0414\u0415-\u0413\u0414\u0415?","\u0412 \u041A\u0410\u0420\u0410\u0413\u0410\u041D\u0414\u0415!","1000 \u043A\u043C \u043F\u043E \u043F\u0440\u044F\u043C\u043E\u0439"],["BAURSAK","ENERGY \xB7 174 BPM"],["\u049A\u0410\u0420\u0410\u0492\u0410\u041D\u0414\u042B","\u041A\u04E8\u041C\u0406\u0420\u0406","\u0436\u044B\u043B\u0443 \u04D9\u0440 \u04AF\u0439\u0433\u0435"],["\u0416\u0410\u04A2\u0410 \u0416\u042B\u041B","2027","\u049B\u04B1\u0442\u0442\u044B \u0431\u043E\u043B\u0441\u044B\u043D!"],["\u0422\u0415\u041C\u0406\u0420\u0422\u0410\u0423","STEEL BOARDS","\u043D\u0435 \u0433\u043D\u0443\u0442\u0441\u044F \u0441 1960"],["\u049A\u042B\u041C\u042B\u0417","COLA \xB7 \u0432\u043A\u0443\u0441 \u0441\u0442\u0435\u043F\u0438"],["\u0428\u042B\u041C\u0411\u04B0\u041B\u0410\u049A","2260 \u043C"],["\u041C\u0415\u0414\u0415\u0423","1691 \u043C \xB7 \u043A\u0430\u0442\u043E\u043A"]],zm=[["#171a46","#fff3dc","#e23b2e"],["#e23b2e","#fff3dc","#171a46"],["#ffc531","#171a46","#e23b2e"],["#fff3dc","#171a46","#2a7fbf"]],Kt=new S;function Hm(){let r=document.createElement("canvas");r.width=r.height=64;let e=r.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,64,64);let t=7,i=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle="#f1f5fc";for(let s=0;s<64;s+=8)e.fillRect(s,0,2,64);for(let s=0;s<26;s++)e.fillStyle=i()>.6?"#cfdcf3":"#dde7f8",e.fillRect(Math.floor(i()*64),Math.floor(i()*64),1+Math.floor(i()*5),1);let n=new nr(r);return n.wrapS=n.wrapT=Dr,n.colorSpace=Tt,n.magFilter=bt,n}var ka=class{constructor(e,t){this.scene=e,this.fx=t,this.chunks=new Map,this.matLit=hr({vertexColors:!0}),this.matSnow=La(hr({vertexColors:!0,map:Hm(),gradientMap:Tc(3,5)})),this.matRamp=hr({vertexColors:!0,side:$r}),this.matGlow=new Yt({vertexColors:!0}),this.proto={spruce:[pr(9,2.3),pr(12,2.7),pr(7,2.1)],tree:pr(5.4,1.5),rock:ed(1),snowman:td(),fence:{6:Uc(6),7:Uc(7)},lamp:id(),chalet:[Da(9067068),Da(10111546),Da(7301770)],yurt:nd(),pylon:cd(),cabin:hd(),bigTree:ld(),cookie:ad(),flag:od(),gift:sd(),power:{milk:Na("milk"),magnet:Na("magnet"),x2:Na("x2")},npc:[]};for(let i=0;i<4;i++)for(let n=0;n<3;n++)this.proto.npc.push(rd(i,i*2+n,n===2));this.modeId="delivery",this.seed=1,this.smokeT=0}reset(e,t,i=0){for(let n of[...this.chunks.keys()])this.drop(n);Cc(()=>!1),this.modeId=e,this.seed=t,this.pal=ts[Jt[e].palette],this.update(i,0,!0)}drop(e){let t=this.chunks.get(e);t&&(this.scene.remove(t.group),t.group.traverse(i=>{i.geometry&&!i.userData.shared&&i.geometry.dispose()}),Cc(i=>i.chunk!==e),this.chunks.delete(e))}update(e,t,i=!1){let n=Math.floor((e-100)/80),s=Math.floor((e+440)/80);for(let l of[...this.chunks.keys()])(l<n||l>s)&&this.drop(l);for(let l=n;l<=s&&!(!this.chunks.has(l)&&(this.build(l),!i));l++);this.smokeT-=t;let a=this.smokeT<=0;a&&(this.smokeT=.45);let o=performance.now()/1e3;for(let l of this.near(e,30,260)){for(let c of l.powerups)c.taken||(c.mesh.rotation.y=o*2.4);for(let c of l.houses){let h=c.cheer>0?Math.abs(Math.sin(c.cheer*9))*.8:Math.abs(Math.sin(o*2.2+c.d))*.12;c.npc.position.y=c.npcY+h,c.cheer>0&&(c.cheer-=t),a&&this.fx.smoke(c.chimney.x,c.chimney.y,c.chimney.z)}}}*near(e,t,i){for(let n=Math.floor((e-t)/80);n<=Math.floor((e+i)/80);n++){let s=this.chunks.get(n);s&&(yield s)}}build(e){let t=pd(e,this.modeId,this.seed),i=e*80,n=_n(this.seed*977+e*3571+5),s=fr(i,this.modeId),a=new dt,o=[],l=[],c=[],h={i:e,group:a,colliders:[],cookies:[],cookieMesh:null,powerups:[],houses:[]},u=(p,v)=>xt(v)+p,d=(p,v,m,g=0,x=1,_=0)=>{let y=Zi(v,We(v,m)-_,-m,g,x);if(o.push(p.lit.clone().applyMatrix4(y)),p.glow&&l.push(p.glow.clone().applyMatrix4(y)),p.lights)for(let A of p.lights)Kt.set(A[0],A[1],A[2]).applyMatrix4(y),c.push([Kt.x,Kt.y,Kt.z,A[3]*x,A[4],A[5],A[6]]);return y};a.add(this.terrain(i));for(let p of t.houses){let v=Ct(p.d),m=u(p.side*(v+7.5),p.d),g=p.kind==="yurt"?this.proto.yurt:n.pick(this.proto.chalet),x=d(g,m,p.d,p.side>0?-.75:.75,1,.5),_=new S(...g.porch).applyMatrix4(x),y=new S(...g.chimney).applyMatrix4(x),A=new Le(n.pick(this.proto.npc),this.matLit);A.userData.shared=!0;let M=u(p.side*(v+2.6),p.d-2.5),C=We(M,p.d-2.5);A.position.set(M,C,-(p.d-2.5)),A.rotation.y=p.side>0?-1:1,a.add(A),h.houses.push({x:m,d:p.d,side:p.side,got:0,cheer:0,npc:A,npcY:C,porch:_,chimney:y})}let f=[7,18,10][s];for(let p=0;p<f;p++){let v=n.chance(.5)?1:-1,m=i+n.range(0,80),g=n.range(3.5,44);t.houses.some(x=>x.side===v&&Math.abs(x.d-m)<10&&g<17)||d(n.pick(this.proto.spruce),u(v*(Ct(m)+g),m),m,n.range(0,6),n.range(.75,1.35),.3)}for(let p=0;p<(s===0?7:2);p++){let v=n.chance(.5)?1:-1,m=i+n.range(0,80);d(this.proto.rock,u(v*(Ct(m)+n.range(4,40)),m),m,n.range(0,6),n.range(1,2.6),.2)}if(d(this.proto.lamp,u(-(Ct(i+20)+4.5),i+20),i+20,0),d(this.proto.lamp,u(Ct(i+60)+4.5,i+60),i+60,Math.PI),e>0&&e%3===1&&t.kind!=="finish"&&this.garland(i+40,6.5,o,l,c,e),e>0&&e%5===2){let p=e%2?1:-1,v=i+34,m=u(p*(Ct(v)+13),v),g=We(m,v),x=Math.floor(e/5)%fd.length,_=Dc("bb"+x,fd[x],9,4.5,zm[x%4]);_.position.set(m,g+6,-v),_.rotation.y=p>0?-.45:.45,_.userData.shared=!0,a.add(_),o.push(Nc(6,5).applyMatrix4(Zi(m,g-.5,-v-.15,_.rotation.y)))}s===1&&t.kind!=="finish"&&this.gondola(i,o,l,c),t.kind==="start"&&this.gate(a,o,l,c,14,"start",["\u0421\u0422\u0410\u0420\u0422","\u0422\u0410\u041B\u0413\u0410\u0420 \u0410\u0421\u0423\u042B \xB7 3200 \u043C"]),t.kind==="finish"&&this.finish(a,o,l,c,i,n);for(let p of t.obstacles){let v=u(p.u,p.d),m=We(v,p.d),g={type:p.type,x:v,d:p.d,y:m,dead:!1,near:!1,mesh:null};if(p.type==="tree")d(this.proto.tree,v,p.d,n.range(0,6),n.range(.9,1.15)),Object.assign(g,{rx:.6,rd:.6,h:6});else if(p.type==="rock")d(this.proto.rock,v,p.d,n.range(0,6),1),Object.assign(g,{rx:1.05,rd:.9,h:1.2});else if(p.type==="fence")d(this.proto.fence[p.w]||this.proto.fence[6],v,p.d),Object.assign(g,{rx:p.w/2,rd:.35,h:1.05});else{let x=new Le(this.proto.snowman.lit,this.matLit);x.userData.shared=!0,x.position.set(v,m-.1,-p.d),x.rotation.y=n.range(-.4,.4),a.add(x),Object.assign(g,{rx:.7,rd:.65,h:2.5,mesh:x})}h.colliders.push(g)}for(let p of t.ramps){let v={x:u(p.u,p.d+p.len/2),d:p.d,len:p.len,w:p.w,h:p.h,big:!!p.big,chunk:e,used:!1};Ku(v),a.add(new Le(this.rampGeo(v),this.matRamp));for(let m of[-1,1])d(this.proto.flag,v.x+m*(p.w/2+.5),p.d+p.len,0,p.big?1.5:1)}if(t.cookies.length){let p=new ra(this.proto.cookie,this.matGlow,t.cookies.length);p.userData.shared=!0,p.frustumCulled=!1,t.cookies.forEach((v,m)=>{let g=u(v.u,v.d),x=We(g,v.d)+.85+v.h;p.setMatrixAt(m,Zi(g,x,-v.d)),h.cookies.push({x:g,y:x,d:v.d,taken:!1,k:m})}),h.cookieMesh=p,a.add(p)}for(let p of t.powerups){let v=u(p.u,p.d),m=We(v,p.d)+1.1+p.h,g=new Le(this.proto.power[p.type],this.matGlow);g.userData.shared=!0,g.scale.setScalar(2.2),g.position.set(v,m,-p.d),a.add(g),h.powerups.push({x:v,y:m,d:p.d,type:p.type,mesh:g,taken:!1})}o.length&&a.add(new Le(Xe(o),this.matLit)),a.traverse(p=>{p.isMesh&&(p.receiveShadow=!0),p.isMesh&&(p.material===this.matLit||p.material===this.matRamp)&&(p.castShadow=!0)}),l.length&&a.add(new Le(Xe(l),this.matGlow)),c.length&&a.add(this.fx.glowPoints(c)),this.scene.add(a),this.chunks.set(e,h)}terrain(e){let t=Fc.length,i=new Float32Array(t*(Oa+1)*3),n=new Float32Array(i.length),s=new Float32Array(i.length),a=new Float32Array(i.length/3*2),o=new Me(this.pal.snow),l=new Me(this.pal.snowShade),c=new Me,h=0;for(let f=0;f<=Oa;f++){let p=e+f*80/Oa,v=xt(p),m=Ct(p);for(let g=0;g<t;g++){let x=v+Fc[g],_=We(x,p);i[h]=x,i[h+1]=_,i[h+2]=-p;let y=We(x+.5,p)-We(x-.5,p),A=We(x,p+.5)-We(x,p-.5),M=1/Math.hypot(y,1,A);n[h]=-y*M,n[h+1]=M,n[h+2]=A*M;let C=Math.max(0,Math.abs(Fc[g])-m),D=.5+.5*Math.sin(x*1.7+p*.9)*Math.sin(p*.37+g);c.copy(o).lerp(l,Math.min(.62,.05+D*.07+C*.028)),s[h]=c.r,s[h+1]=c.g,s[h+2]=c.b,a[h/3*2]=x/9,a[h/3*2+1]=p/9,h+=3}}let u=[];for(let f=0;f<Oa;f++)for(let p=0;p<t-1;p++){let v=f*t+p,m=v+1,g=v+t,x=g+1;u.push(v,m,x,v,x,g)}let d=new He;return d.setAttribute("position",new qe(i,3)),d.setAttribute("normal",new qe(n,3)),d.setAttribute("color",new qe(s,3)),d.setAttribute("uv",new qe(a,2)),d.setIndex(u),new Le(d,this.matSnow)}rampGeo(e){let t=new is,i=6,n=e.x-e.w/2,s=e.x+e.w/2,a=[16774108,14826286,16774108,14826286,16774108,16762161],o=(l,c,h)=>{let u=e.d+e.len*c/i;return[l,We(l,u)+(h?Ic(e,u)+.04:-.3),-u]};for(let l=0;l<i;l++)t.quad(o(n,l,1),o(s,l,1),o(s,l+1,1),o(n,l+1,1),a[l]),t.quad(o(n,l,0),o(n,l,1),o(n,l+1,1),o(n,l+1,0),1514054),t.quad(o(s,l,1),o(s,l,0),o(s,l+1,0),o(s,l+1,1),1514054);return t.quad(o(n,i,0),o(s,i,0),o(s,i,1),o(n,i,1),2764666),t.build()}garland(e,t,i,n,s,a=0){let o=Ct(e)+5,l=xt(e)-o,c=xt(e)+o,h=We(l,e),u=We(c,e);i.push(X(Ee(.1,.14,t+.6,5,1514054,4870010),l,h+t/2,-e),X(Ee(.1,.14,t+.6,5,1514054,4870010),c,u+t/2,-e));let d=17;for(let f=0;f<=d;f++){let p=f/d,v=l+(c-l)*p,m=h+(u-h)*p+t-1.9*Math.sin(Math.PI*p),g=(f+a)%bi.length;n.push(X(zt(.2,bi[g]),v,m,-e));let x=new Me(bi[g]);s.push([v,m,-e,2.4,x.r+.25,x.g+.25,x.b+.25])}}gondola(e,t,i,n){let s=d=>{let f=xt(d)+Ct(d)+22;return[f,We(f,d)+14.3,-d]},a=s(e+10),o=s(e+10+80);t.push(this.proto.pylon.lit.clone().applyMatrix4(Zi(a[0],a[1]-14.8,a[2])));let l=new is,c=(d,f)=>[d[0]-1.5,d[1]+f,d[2]];l.quad(c(a,0),c(o,0),c(o,.12),c(a,.12),2764629),l.quad(c(o,0),c(a,0),c(a,.12),c(o,.12),2764629),t.push(l.build());let h=Zi((a[0]+o[0])/2-1.5,(a[1]+o[1])/2-2.3,(a[2]+o[2])/2),u=this.proto.cabin;t.push(u.lit.clone().applyMatrix4(h)),i.push(u.glow.clone().applyMatrix4(h)),Kt.set(0,.2,0).applyMatrix4(h),n.push([Kt.x,Kt.y,Kt.z,5,1,.8,.45])}gate(e,t,i,n,s,a,o){let l=Ct(s)-1,c=xt(s),h=We(c,s);t.push(Nc(l*2,9).applyMatrix4(Zi(c,h-.5,-s)));let u=Dc(a,o,l*2,3.2,["#e23b2e","#fff3dc","#171a46"]);u.position.set(c,h+7,-s),u.userData.shared=!0,e.add(u);for(let d=0;d<=16;d++){let f=c-l+2*l*d/16;i.push(X(zt(.2,bi[d%3]),f,h+5.15,-s+.1));let p=new Me(bi[d%3]);n.push([f,h+5.15,-s+.1,2.4,p.r+.25,p.g+.25,p.b+.25])}}finish(e,t,i,n,s,a){this.gate(e,t,i,n,s,"finish",["\u0424\u0418\u041D\u0418\u0428","\u041C\u0415\u0414\u0415\u0423 \xB7 1691 \u043C"]);let o=(c,h)=>xt(h)+c,l=(c,h,u,d,f=1)=>{let p=o(h,u),v=Zi(p,We(p,u)-.3,-u,d,f);t.push(c.lit.clone().applyMatrix4(v)),c.glow&&i.push(c.glow.clone().applyMatrix4(v));for(let m of c.lights||[])Kt.set(m[0],m[1],m[2]).applyMatrix4(v),n.push([Kt.x,Kt.y,Kt.z,m[3],m[4],m[5],m[6]])};l(this.proto.bigTree,0,s+96,0),l(this.proto.yurt,-13,s+62,.9),l(this.proto.chalet[0],13,s+58,-.9),l(this.proto.chalet[1],-15,s+30,.8),l(this.proto.yurt,15,s+28,-.9);for(let c=0;c<16;c++){let h=c%2?1:-1,u=s+8+c*4.2;l({lit:a.pick(this.proto.npc)},h*a.range(8,10.5),u,h>0?-1.2:1.2)}this.garland(s+40,7,t,i,n,2),this.garland(s+74,7,t,i,n,4)}};var It=14826286,bn=11612202,Vt=16645631,Vm=15250570,ns=1514054,md=16762161,Gm=new S(0,1,0),zc=new S,Hc=new S,Vc=new S,Si=new S,Wm=new S;function gd(r,e,t){Si.subVectors(t,e);let i=Si.length();r.position.addVectors(e,t).multiplyScalar(.5),r.quaternion.setFromUnitVectors(Gm,Si.divideScalar(i||1)),r.scale.set(1,i,1)}function vd(r,e,t,i,n,s,a,o){Si.subVectors(i,t);let l=Math.min(Si.length(),s+a-.002);Si.normalize();let c=(s*s-a*a+l*l)/(2*l),h=Math.sqrt(Math.max(0,s*s-c*c));return Vc.copy(n).addScaledVector(Si,-n.dot(Si)).normalize(),o.copy(t).addScaledVector(Si,c).addScaledVector(Vc,h),Hc.copy(t).addScaledVector(Si,l),gd(r,t,o),gd(e,o,Hc),Hc}var Ba=class{constructor(e,t){this.mat=e,this.root=new dt,this.tilt=new dt,this.pivot=new dt,this.inner=new dt,this.pivot.position.y=.85,this.inner.position.y=-.85,this.root.add(this.tilt),this.tilt.add(this.pivot),this.pivot.add(this.inner),this.board=new Le(new He,e),this.inner.add(this.board),this.body=new dt,this.body.rotation.y=Math.PI/2,this.body.position.y=.06,this.inner.add(this.body);let i=(l,c=e)=>{let h=new Le(l,c);return this.body.add(h),h},n=(l,c,h,u=h)=>Ee(l,c,1,7,h,u);this.thigh=[i(n(.115,.135,bn,It)),i(n(.115,.135,bn,It))],this.shin=[i(n(.135,.11,It,bn)),i(n(.135,.11,It,bn))],this.upper=[i(n(.085,.105,It)),i(n(.085,.105,It))],this.fore=[i(n(.1,.085,Vt,It)),i(n(.1,.085,Vt,It))],this.hand=[i(et(.105,ns,2764666)),i(et(.105,ns,2764666))];let s=()=>Xe([ve(.2,.2,.34,1842210,2764629),X(ve(.24,.07,.2,Vt),0,.13,-.02),X(ve(.26,.08,.3,ns),0,-.1,0)]);this.boot=[i(s()),i(s())],this.boot[0].position.set(.27,.12,.02),this.boot[1].position.set(-.27,.12,.02),this.pelvis=i(Ee(.25,.22,.24,8,bn,It)),this.torso=new dt,this.body.add(this.torso);let a=Xe([X(Ee(.27,.26,.52,9,bn,It),0,.3,0),X(Ee(.29,.29,.11,9,Vt),0,.04,0),X(Ee(.275,.275,.035,9,md),0,.12,0),X(Ee(.272,.272,.07,9,1842210),0,.2,0),X(ve(.12,.1,.03,md),0,.2,.265),X(ve(.07,.3,.03,Vt),0,.42,.262),X(Ee(.2,.24,.11,9,Vt),0,.59,0),X(et(.13,It),.31,.5,0),X(et(.13,It),-.31,.5,0),X(et(.27,12159566,14266744),0,.3,-.36,0,0,0,1,1.15,.85),X(pi(.1,.16,6,14266744),0,.66,-.36),X(Ee(.085,.085,.04,6,It),0,.58,-.36),X(ve(.5,.05,.05,9071164),0,.5,-.14,0,0,.5)]);this.torso.add(new Le(a,e)),this.head=new dt,this.head.position.y=.8,this.torso.add(this.head);let o=Xe([et(.2,Vm,15911072),X(et(.045,14260856),0,-.03,.2),X(pi(.19,.4,8,Vt,15133951),0,-.24,.07,Math.PI),X(et(.11,Vt),.11,-.1,.1),X(et(.11,Vt),-.11,-.1,.1),X(et(.06,Vt),.06,-.075,.185),X(et(.06,Vt),-.06,-.075,.185),X(Ee(.207,.207,.075,10,ns),0,.05,0),X(ve(.34,.15,.08,1842210),0,.05,.16),X(Ee(.225,.225,.1,10,Vt),0,.14,0),X(Ee(.13,.205,.2,9,bn,It),0,.28,0)]);this.head.add(new Le(o,e)),this.head.add(new Le(X(ve(.3,.11,.06,16742938,16769162),0,.05,.185),t)),this.hatTip=new dt,this.hatTip.position.set(0,.37,0),this.hatTip.add(new Le(Xe([X(Ee(.05,.13,.3,8,It),0,.14,0),X(et(.085,Vt),0,.33,0)]),e)),this.head.add(this.hatTip),this.root.traverse(l=>l.isMesh&&(l.castShadow=!0)),this.shadow=new Le(new Jr(.7,.9,12),new Yt({color:1514054})),this.shadow.rotation.x=-Math.PI/2,this.p={hip:.84,lean:.1,twist:.5,headY:.7,roll:0,pitch:0,yaw:0,lx:.6,ly:1.1,lz:.15,rx:-.6,ry:1.1,rz:.12},this.joint=new S,this.setBoard({top:It,stripe:16774108,base:ns})}setBoard(e){this.board.geometry.dispose(),this.board.geometry=Xe([X(ve(.36,.05,1.12,e.top),0,.025,0),X(ve(.36,.05,.3,e.top),0,.075,-.69,.36),X(ve(.36,.05,.3,e.top),0,.075,.69,-.36),X(ve(.12,.012,1,e.stripe),0,.056,0),X(ve(.3,.012,.14,e.stripe),0,.056,-.42,0,Math.PI/4),X(ve(.37,.02,1.1,e.base),0,-.008,0),X(ve(.4,.06,.2,1842210),0,.07,-.27),X(ve(.4,.06,.2,1842210),0,.07,.27)])}update(e,t){let i=this.p,n=performance.now()/1e3,s=(p,v,m=12)=>Rt(p,v,m,e);this.root.position.set(t.x,t.y,t.z),this.root.visible=!t.hidden,i.yaw=s(i.yaw,t.yaw+t.brake*1.1,10),i.pitch=s(i.pitch,t.slope,10),i.roll=s(i.roll,-t.lean*.5,9),this.root.rotation.y=i.yaw,this.tilt.rotation.x=i.pitch,this.tilt.rotation.z=i.roll,t.crash>0?this.pivot.rotation.set(t.crash*9,t.crash*5,0,"YXZ"):this.pivot.quaternion.setFromAxisAngle(Wm.set(...t.axis),t.angle);let a=xn(.84,.56,t.crouch),o=.12+t.crouch*.45,l=.5,c=[.62,a+.3,.18],h=[-.6,a+.34,.14],u=Math.sin(n*7)*.03*t.speedN;if(c[1]+=u+t.lean*.18,h[1]-=u+t.lean*.18,t.crouch>.6&&(c=[.3,a+.1,-.3],h=[-.3,a+.1,-.32]),t.brake>.3&&(o=-.15,c=[.7,a+.5,.25],h=[-.7,a+.45,.2]),t.air&&(a=.62,o=.3,c=[.72,a+.8,.1],h=[-.72,a+.72,.1]),t.tuck&&(a=.5,o=.55,c=[.4,a+.35,.3],h=[-.4,a+.35,.3]),t.grab&&(a=.46,o=.75,c=[.45,a+1,0],h=[-.3,.14,.34]),t.throwT>=0){let p=Math.sin(Math.min(1,t.throwT*1.6)*Math.PI);h=[xn(-.1,-.2,p),a+xn(.5,.9,p),xn(-.3,t.throwSide*.8,p)],l=.5+t.throwSide*.5*p}t.crash>0&&(c=[.7,a+.7+Math.sin(n*30)*.2,.2],h=[-.7,a+.7+Math.cos(n*30)*.2,.2]),t.victory&&(a=.8+Math.abs(Math.sin(n*5))*.05,o=-.05,l=.2,c=[.42,a+1.05+Math.sin(n*10)*.08,.1],h=[-.42,a+1.05+Math.cos(n*10)*.08,.1]),t.idle&&(a=.84+Math.sin(n*1.6)*.012,o=.06,l=.25,c=[.36,a+.02,.12],h=[-.34,a+.3+Math.sin(n*1.6)*.02,.26]),i.hip=s(i.hip,a),i.lean=s(i.lean,o),i.twist=s(i.twist,l),i.lx=s(i.lx,c[0]),i.ly=s(i.ly,c[1]),i.lz=s(i.lz,c[2]),i.rx=s(i.rx,h[0],16),i.ry=s(i.ry,h[1],16),i.rz=s(i.rz,h[2],16);for(let p=0;p<2;p++){let v=p===0?1:-1;zc.set(v*.12,i.hip,0),vd(this.thigh[p],this.shin[p],zc.clone(),zc.clone().set(v*.27,.2,.02),Vc.set(v*.35,.1,1).clone(),.4,.4,this.joint)}this.pelvis.position.set(0,i.hip+.02,0),this.torso.position.set(0,i.hip+.08,0),this.torso.rotation.set(i.lean,i.twist,0),this.head.rotation.set(-i.lean*.7,t.idle?.3:.75-i.twist*.3,0);for(let p=0;p<2;p++){let v=p===0?1:-1,m=new S(v*.31,.5,0).applyEuler(this.torso.rotation).add(this.torso.position),g=p===0?new S(i.lx,i.ly,i.lz):new S(i.rx,i.ry,i.rz),x=vd(this.upper[p],this.fore[p],m,g,new S(v*.2,-1,-.5),.31,.31,this.joint);this.hand[p].position.copy(x)}let d=Math.sin(n*13)*.12*t.speedN;this.hatTip.rotation.set(-.5-t.speedN*.7+d-(t.air?.2:0),0,d*.5);let f=t.y-t.ground;this.shadow.position.set(t.x,t.ground+.08,t.z),this.shadow.scale.setScalar(1+Math.min(.8,f*.08)),this.shadow.visible=t.air&&f>1.2}handWorld(e){return this.hand[1].getWorldPosition(e)}};var Gt=r=>440*Math.pow(2,(r-69)/12),Gc=[0,2,4,7,9,12,14,16,19,21,24],Fa=class{constructor(){this.ctx=null,this.streak=0,this.streakT=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=this.ctx=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),t=(f,p)=>{let v=e.createGain();return v.gain.value=f,p&&v.connect(p),v},i=e.createDynamicsCompressor();i.threshold.value=-12,i.ratio.value=4,i.attack.value=.004,i.release.value=.18,i.connect(e.destination),this.master=t(.85,i),this.sfxBus=t(.75,this.master),this.musicBus=t(.62,this.master),this.musicFilter=e.createBiquadFilter(),this.musicFilter.type="lowpass",this.musicFilter.frequency.value=800,this.musicFilter.connect(this.musicBus),this.musicIn=t(1,this.musicFilter);let n=e.sampleRate*2.4,s=e.createBuffer(2,n,e.sampleRate);for(let f=0;f<2;f++){let p=s.getChannelData(f);for(let v=0;v<n;v++)p[v]=(Math.random()*2-1)*Math.pow(1-v/n,2.6)}let a=e.createConvolver();a.buffer=s,a.connect(t(.5,this.master)),this.rev=t(1,a);let o=e.createDelay(1);o.delayTime.value=.2586;let l=t(.36,o),c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=2800,o.connect(c),c.connect(l),c.connect(t(.45,this.musicFilter)),this.dly=t(1,o);let h=e.createBuffer(1,e.sampleRate*2,e.sampleRate),u=h.getChannelData(0);for(let f=0;f<u.length;f++)u[f]=Math.random()*2-1;this.noiseBuf=h;let d=(f,p,v)=>{let m=e.createBufferSource();m.buffer=h,m.loop=!0;let g=e.createBiquadFilter();g.type=f,g.frequency.value=p,g.Q.value=v;let x=t(0,this.sfxBus);return m.connect(g),g.connect(x),m.start(),{fl:g,g:x}};this.carve=d("bandpass",1400,.7),this.wind=d("lowpass",420,.3)}get now(){return this.ctx.currentTime}osc(e,t,i,n,s,a={}){let o=this.ctx,l=o.createOscillator();l.type=e,l.frequency.setValueAtTime(t,i),a.f2&&l.frequency.exponentialRampToValueAtTime(a.f2,i+(a.glide||n)),a.detune&&(l.detune.value=a.detune);let c=o.createGain(),h=a.attack??.004;if(c.gain.setValueAtTime(1e-4,i),c.gain.linearRampToValueAtTime(s,i+h),a.sus?(c.gain.setValueAtTime(s,i+h+n*a.sus),c.gain.linearRampToValueAtTime(1e-4,i+h+n)):c.gain.exponentialRampToValueAtTime(1e-4,i+h+n),l.connect(c),c.connect(a.dest||this.sfxBus),a.rev){let u=o.createGain();u.gain.value=a.rev,c.connect(u),u.connect(this.rev)}if(a.dly){let u=o.createGain();u.gain.value=a.dly,c.connect(u),u.connect(this.dly)}return l.start(i),l.stop(i+h+n+.05),l}noise(e,t,i,n={}){let s=this.ctx,a=s.createBufferSource();a.buffer=this.noiseBuf,a.loop=!0;let o=s.createBiquadFilter();o.type=n.type||"bandpass",o.frequency.setValueAtTime(n.f||1e3,e),n.f2&&o.frequency.exponentialRampToValueAtTime(n.f2,e+t),o.Q.value=n.q??1;let l=s.createGain(),c=n.attack??.003;if(l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(i,e+c),l.gain.exponentialRampToValueAtTime(1e-4,e+c+t),a.connect(o),o.connect(l),l.connect(n.dest||this.sfxBus),n.rev){let h=s.createGain();h.gain.value=n.rev,l.connect(h),h.connect(this.rev)}a.start(e,Math.random()),a.stop(e+c+t+.05)}bell(e,t,i=.2,n=.7,s){let a=Gt(t);this.osc("sine",a,e,n,i,{rev:.5,dest:s}),this.osc("sine",a*2.76,e,n*.4,i*.28,{dest:s}),this.osc("triangle",a*2,e,n*.6,i*.25,{dest:s})}jingle(e,t=.2,i){for(let n of[5200,6700,8100])this.osc("square",n*(1+Math.random()*.02),e,.07,t*.12,{dest:i});this.noise(e,.06,t,{type:"bandpass",f:7600,q:3,dest:i})}ride(e,t,i,n){if(!this.ctx)return;let s=this.now,a=i?1:0;this.carve.g.gain.setTargetAtTime(a*(.05+t*.2+n*.28)*Math.min(1,e*2),s,.05),this.carve.fl.frequency.setTargetAtTime(900+e*1500+t*900,s,.08),this.wind.g.gain.setTargetAtTime(e*e*(i?.22:.4),s,.15),this.wind.fl.frequency.setTargetAtTime(300+e*700,s,.2)}silenceRide(){this.ctx&&(this.carve.g.gain.setTargetAtTime(0,this.now,.1),this.wind.g.gain.setTargetAtTime(0,this.now,.2))}duck(e=.9){let t=this.musicFilter.frequency,i=this.now,n=this.cutoff||18e3;t.cancelScheduledValues(i),t.setTargetAtTime(260,i,.04),t.setTargetAtTime(n,i+e,.25)}setCutoff(e){this.ctx&&(this.cutoff=e,this.musicFilter.frequency.setTargetAtTime(e,this.now,.3))}sfx(e,t=0,i=0){if(!this.ctx||this.ctx.state!=="running")return;let n=this.now+.005,s=Xm[e];s&&s(this,n,t,i)}},Xm={ui:(r,e)=>r.osc("square",660,e,.07,.12,{f2:990,glide:.05}),uiMove:(r,e)=>r.osc("square",440,e,.04,.08),buy:(r,e)=>[0,4,7,12].forEach((t,i)=>r.bell(e+i*.06,76+t,.16,.5)),deny:(r,e)=>r.osc("sawtooth",160,e,.18,.14,{f2:90}),count:(r,e)=>r.osc("square",440,e,.12,.18,{rev:.2}),go:(r,e)=>{r.osc("square",880,e,.4,.2,{rev:.3}),r.osc("sawtooth",440,e,.4,.12),r.noise(e,.5,.2,{type:"highpass",f:3e3,f2:9e3})},jump:(r,e)=>{r.noise(e,.22,.22,{f:500,f2:2600,q:1.5}),r.osc("sine",170,e,.16,.25,{f2:420})},launch:(r,e,t)=>{r.noise(e,.4,.3,{f:400,f2:4200,q:1.2}),r.osc("sine",140,e,.3,.3,{f2:560}),t&&[0,7,12].forEach((i,n)=>r.bell(e+n*.05,(t===2?81:76)+i,.14,.5))},trick:(r,e,t)=>{let i=64+Gc[Math.min(t,Gc.length-1)];r.osc("sawtooth",Gt(i-12),e,.16,.13,{f2:Gt(i),glide:.07}),r.osc("square",Gt(i),e+.05,.14,.1,{rev:.3}),r.osc("square",Gt(i+7),e+.09,.16,.08,{rev:.3}),r.noise(e,.12,.12,{type:"highpass",f:5e3})},whoosh:(r,e)=>r.noise(e,.3,.16,{f:700,f2:2400,q:2}),land:(r,e,t)=>{r.osc("sine",130,e,.2,.5,{f2:45}),r.noise(e,.25+t*.2,.3,{type:"lowpass",f:1800,f2:400})},clean:(r,e,t)=>[0,4,7,12,16].slice(0,2+Math.min(3,t)).forEach((i,n)=>r.bell(e+n*.055,79+i,.15,.6)),bank:(r,e)=>{r.bell(e,88,.2,.5),r.bell(e+.08,93,.22,.8),r.jingle(e,.25),r.jingle(e+.08,.2)},throw:(r,e)=>{r.noise(e,.2,.22,{f:900,f2:3400,q:2}),r.osc("sine",500,e,.14,.1,{f2:900})},deliver:(r,e,t)=>{(t===2?[0,4,7,12,16]:t===1?[0,4,7]:[0,7]).forEach((n,s)=>r.bell(e+s*.07,77+n,.17,.8));for(let n=0;n<(t===2?6:3);n++)r.jingle(e+n*.085,.22)},miss:(r,e)=>r.osc("triangle",300,e,.2,.1,{f2:160}),cookie:(r,e)=>{e-r.streakT>.9&&(r.streak=0),r.streakT=e;let t=76+Gc[r.streak%8];r.streak++,r.osc("triangle",Gt(t),e,.12,.16,{rev:.15}),r.osc("sine",Gt(t+12),e+.03,.1,.07)},near:(r,e)=>{r.noise(e,.22,.25,{f:3200,f2:500,q:2.5}),r.osc("square",1200,e,.06,.05)},crash:(r,e)=>{r.noise(e,.5,.5,{type:"lowpass",f:2600,f2:200}),r.osc("sine",190,e,.35,.5,{f2:38}),r.osc("sawtooth",330,e+.02,.25,.1,{f2:110}),r.duck()},smash:(r,e)=>{r.noise(e,.3,.4,{type:"lowpass",f:3e3,f2:500}),r.bell(e,84,.12,.3)},power:(r,e)=>[0,4,7,11,12,16].forEach((t,i)=>r.osc("square",Gt(72+t),e+i*.045,.12,.09,{rev:.3})),swag:(r,e)=>{r.noise(e,.5,.25,{f:400,f2:8e3,q:1.2,attack:.4});for(let[t,i]of[[69,0],[69,9],[73,-7],[76,5]])r.osc("sawtooth",Gt(t),e+.42,.55,.09,{f2:Gt(t)*.94,glide:.5,detune:i,rev:.3});r.osc("sine",110,e+.42,.5,.4,{f2:50})},zone:(r,e)=>{r.noise(e,.6,.2,{f:300,f2:3e3,q:1}),r.osc("sine",90,e+.3,.6,.4,{f2:40}),r.bell(e+.3,69,.15,1)},tick:(r,e)=>r.osc("square",1500,e,.03,.12),toll:(r,e)=>{r.osc("sine",196,e,2.2,.4,{rev:.6}),r.osc("sine",196*2.4,e,1.2,.12,{rev:.6})},fail:(r,e)=>[0,-1,-3,-7].forEach((t,i)=>r.osc("triangle",Gt(64+t),e+i*.2,.35,.16,{rev:.4})),win:(r,e)=>{[0,4,7,12,7,12,16].forEach((t,i)=>{r.osc("square",Gt(72+t),e+i*.11,.2,.1,{rev:.4}),r.osc("sawtooth",Gt(60+t),e+i*.11,.2,.06)});for(let t=0;t<8;t++)r.jingle(e+t*.11,.22)},firework:(r,e)=>{r.noise(e,.15,.1,{f:600,f2:2400,q:3}),r.osc("sine",90,e+.18,.4,.35,{f2:40}),r.noise(e+.18,.9,.3,{type:"highpass",f:2500,rev:.5})}};var $t=r=>440*Math.pow(2,(r-69)/12),Sn=(r,e)=>r[e]&&r[e]!==".",rs=[{id:"snow",name:"\u049A\u0410\u0420\u041B\u042B \u0422\u04AE\u0421 172",bpm:172},{id:"liquid",name:"LIQUID \u0428\u042B\u041C\u0411\u04B0\u041B\u0410\u049A",bpm:174},{id:"jungle",name:"JUNGLE \u0410\u042F\u0417",bpm:170},{id:"lofi",name:"LO-FI \u041C\u0415\u0414\u0415\u0423",bpm:87}],za=class{constructor(e){this.A=e,this.idx=0,this.timer=null,this.step=0,this.next=0,this.swag=!1,this.menu=!0}start(e=this.idx){this.idx=e,this.step=0,this.A.ctx&&(this.next=this.A.now+.1,this.timer||(this.timer=setInterval(()=>this.tick(),25)))}setMode(e,t=!1){this.menu=e,this.swag=t,this.A.setCutoff(e?900:18e3)}tick(){let e=this.A;if(!e.ctx||e.ctx.state!=="running")return;let t=rs[this.idx],i=60/t.bpm/4;for(this.next<e.now-.3&&(this.next=e.now+.05);this.next<e.now+.14;){let n=this.step%2?i*(t.id==="lofi"?.14:t.id==="snow"?.07:0):0;this[t.id](this.step,this.next+n,i),this.next+=i,this.step++}}get out(){return this.A.musicIn}kick(e,t=1){this.A.osc("sine",165,e,.26,.95*t,{f2:44,glide:.11,attack:.002,dest:this.out}),this.A.noise(e,.012,.3*t,{type:"highpass",f:2500,dest:this.out})}snare(e,t=1){this.A.noise(e,.17,.5*t,{type:"bandpass",f:2300,q:.6,dest:this.out,rev:.12}),this.A.noise(e,.07,.3*t,{type:"highpass",f:6500,dest:this.out}),this.A.osc("triangle",225,e,.09,.42*t,{f2:175,dest:this.out})}hat(e,t=1,i=!1){this.A.noise(e,i?.16:.03,.17*t,{type:"highpass",f:8500,dest:this.out})}sub(e,t,i,n=1){let s=$t(t);this.A.osc("sine",s,e,i,.5*n,{attack:.01,sus:.8,dest:this.out}),this.A.osc("triangle",s*2,e,i*.8,.1*n,{attack:.01,sus:.6,dest:this.out})}reese(e,t,i,n=1){let s=this.A.ctx,a=$t(t),o=s.createBiquadFilter();o.type="lowpass",o.Q.value=5,o.frequency.setValueAtTime(260,e),o.frequency.linearRampToValueAtTime(950,e+i*.6),o.frequency.linearRampToValueAtTime(300,e+i),o.connect(this.out);for(let l of[-16,16])this.A.osc("sawtooth",a,e,i,.2*n,{detune:l,attack:.015,sus:.85,dest:o});this.A.osc("sine",a,e,i,.34*n,{attack:.01,sus:.85,dest:this.out})}pad(e,t,i,n=1){let s=this.A.ctx,a=s.createBiquadFilter();a.type="lowpass",a.frequency.value=1500,a.connect(this.out);let o=s.createGain();o.gain.value=.5,a.connect(o),o.connect(this.A.rev);for(let l of t)for(let c of[-7,7])this.A.osc("sawtooth",$t(l),e,i,.028*n,{detune:c,attack:i*.2,sus:.7,dest:a})}keys(e,t,i,n=1){for(let s of t)this.A.osc("sine",$t(s),e,i,.085*n,{attack:.008,dest:this.out,rev:.25}),this.A.osc("triangle",$t(s)*2,e,i*.4,.02*n,{dest:this.out})}bell(e,t,i=1){this.A.bell(e,t,.1*i,.6,this.out),this.A.osc("sine",$t(t),e,.3,.05*i,{dest:this.A.dly})}pluck(e,t,i=1){let n=this.A.ctx;for(let[s,a,o]of[[t,0,1],[t-5,.022,.55]]){let l=n.createBiquadFilter();l.type="lowpass",l.Q.value=2,l.frequency.setValueAtTime(4200,e+a),l.frequency.exponentialRampToValueAtTime(500,e+a+.13),l.connect(this.out);let c=n.createGain();c.gain.value=.25,l.connect(c),c.connect(this.A.dly),this.A.osc("sawtooth",$t(s),e+a,.2,.15*i*o,{attack:.002,dest:l})}}stab(e,t,i=1){for(let n of t)this.A.osc("sawtooth",$t(n),e,.16,.05*i,{attack:.003,dest:this.out,dly:.5,rev:.3})}crash(e){this.A.noise(e,1.3,.2,{type:"highpass",f:5200,dest:this.out,rev:.4})}jingle(e,t){this.A.jingle(e,t,this.out)}get breakBus(){if(this._break)return this._break;let e=this.A.ctx,t=e.createWaveShaper(),i=new Float32Array(1024);for(let o=0;o<1024;o++)i[o]=Math.round(Math.tanh((o/1023*2-1)*2.2)*20)/20;t.curve=i;let n=e.createBiquadFilter();n.type="lowpass",n.frequency.value=7600;let s=e.createGain();s.gain.value=.5;let a=e.createGain();return a.gain.value=.1,t.connect(n),n.connect(s),s.connect(this.out),n.connect(a),a.connect(this.A.rev),this._break=t}bkick(e,t=1){this.A.osc("sine",150,e,.2,.9*t,{f2:48,glide:.09,attack:.002,dest:this.breakBus}),this.A.noise(e,.01,.25*t,{type:"highpass",f:2e3,dest:this.breakBus})}bsnare(e,t=1){this.A.noise(e,.13,.5*t,{type:"bandpass",f:1900,q:.8,dest:this.breakBus}),this.A.noise(e,.08,.28*t,{type:"highpass",f:5200,dest:this.breakBus}),this.A.osc("triangle",196,e,.08,.5*t,{f2:158,dest:this.breakBus})}ride(e,t=1){this.A.noise(e,.22,.1*t,{type:"bandpass",f:6200,q:2.5,dest:this.breakBus}),this.A.osc("square",5400,e,.12,.012*t,{dest:this.breakBus})}lead(e,t,i,n,s=1){this.A.osc("triangle",$t(i),e,n,.1*s,{f2:$t(t),glide:.07,attack:.02,sus:.7,dest:this.out,dly:.45,rev:.5}),this.A.osc("sine",$t(t)*2,e+.04,n*.6,.018*s,{attack:.03,dest:this.out,rev:.5})}snow(e,t,i){let n=Math.floor(e/16)%16,s=n%8,a=e%16,o=this.menu?.5:1,l=["x.x.......xx....","x.x.......x.....","x..x..x...x.....","x.x.....x......."],c=["....x..o.o..x..o","....x..o.o....x.","....x.o..o..x.oo","....x..ox.x.xorr"],h=[0,1,0,2,0,1,2,3][s];Sn(l[h],a)&&this.bkick(t,o);let u=c[h][a];u==="x"?this.bsnare(t,o):u==="o"?this.bsnare(t,o*.34):u==="r"&&(this.bsnare(t,o*.5),this.bsnare(t+i/2,o*.42)),a%2===0?this.ride(t,o*(a%4===0?1:.6)):this.hat(t,.16),a===6&&s%2&&this.hat(t,.7,!0),a%8===4&&this.jingle(t,.07);let d=[[54,58,61,65,68],[56,60,63,70,72],[58,61,65,68,72],[53,56,60,63,67]],f=[42,44,46,41],p=Math.floor(s/2);if(a===0&&s%2===0){this.pad(t,d[p],i*32,1.15);for(let g of d[p].slice(3))this.A.osc("sine",$t(g+12),t,i*30,.022,{attack:i*10,sus:.6,dest:this.out,rev:.7})}a===0&&this.sub(t,f[p],i*5),a===6&&this.sub(t,f[p],i*3,.8),a===10&&this.sub(t,f[p]+(s%2?7:12),i*4,.7);let v=[0,-1,2,4,-1,1,-1,3,0,-1,4,2,-1,3,1,-1];v[a]>=0&&this.bell(t,d[p][v[a]]+12,a%4===0?.8:.5);let m=[{0:77,6:75,10:73},{0:68,8:70,12:73},{0:75,6:72,10:70},{0:68,6:63,12:68,14:70},{0:73,4:77,8:80,14:77},{0:75,6:73,10:72,12:68},{0:75,6:72,10:68},{0:67,4:68,8:72,12:75}];m[s][a]&&(n>=8||this.swag)&&(this.lead(t,m[s][a],this.lastLead||m[s][a],i*5,1),this.lastLead=m[s][a]),this.swag&&(v[a]>=0&&this.bell(t,d[p][v[a]]+24,.35),a===0&&s%2===0&&this.crash(t),a%2&&this.hat(t,.3))}liquid(e,t,i){let n=Math.floor(e/16)%8,s=e%16,a=this.menu?.55:1,o=n%4===3,l=o?"x......x..x.....":"x.........x.....",c=o?"....x.......x..o":"....x.......x...";Sn(l,s)&&this.kick(t,a),Sn(c,s)&&this.snare(t,c[s]==="o"?.4:a),this.hat(t,s%2?.3:.8,s===14&&n%2===1),s%4===0&&this.jingle(t,.1);let h=[[50,53,57,60,64],[46,50,53,57,60],[53,57,60,64,67],[48,52,55,57,62]],u=[38,34,41,36],d=Math.floor(n/2);s===0&&n%2===0&&this.pad(t,h[d],i*32,1),s===0&&this.sub(t,u[d],i*5),s===6&&this.sub(t,u[d],i*3,.8),s===10&&this.sub(t,u[d]+(n%2?7:0),i*5,.9);let f=[{0:69,3:72,6:74,10:69,14:67},{2:65,6:69,12:74},{0:77,3:74,6:72,10:69,14:65},{4:67,8:69,12:72},{0:69,3:72,6:76,10:79,14:76},{2:72,6:69,12:67},{0:76,3:74,6:72,10:69,14:67},{4:64,8:67,12:69,14:72}];f[n][s]&&this.bell(t,f[n][s],1),this.swag&&(s%2===0&&this.pluck(t,h[d][s/2%h[d].length]+12,.7),s===0&&n%2===0&&this.crash(t),(s===7||s===15)&&this.snare(t,.3))}jungle(e,t,i){let n=Math.floor(e/16)%8,s=e%16,a=this.menu?.55:1,o="x.x.......xx....",l="....x..o.o..x..o";n%2===1&&(o="x.x.......x.....",l="....x..o.o....x."),n===7&&(o="x.x.............",l="....x..o.ox.xoxx"),Sn(o,s)&&this.kick(t,a),Sn(l,s)&&this.snare(t,l[s]==="o"?.38:a*.95),s%2===0?this.hat(t,s%4===2?1:.6,s%4===2):this.hat(t,.22),s%4===2&&this.jingle(t,.08);let h=[[40,40],[40,38],[36,36],[38,35]][Math.floor(n/2)][n%2];s===0&&this.reese(t,h,i*7),s===10&&this.reese(t,h+(n%2?-2:3),i*5,.9);let u=n%2===0?{0:64,2:64,3:67,6:69,8:71,10:69,11:67,14:64}:{0:74,2:71,3:69,6:71,8:69,10:67,12:64,14:67};u[s]&&(n>=2||this.swag)&&this.pluck(t,u[s],1),s===0&&n%4===0&&this.stab(t,n===0?[52,55,59,62]:[48,52,55,59],1),s===6&&n%4===0&&this.stab(t,n===0?[52,55,59,62]:[48,52,55,59],.7),this.swag&&(u[s]&&this.pluck(t,u[s]+12,.6),s===0&&n%2===0&&this.crash(t),this.hat(t,.35))}lofi(e,t,i){let n=Math.floor(e/16)%4,s=e%16,a=this.menu?.6:.9;Sn("x......x..x.....",s)&&this.kick(t,a*.9),Sn("....x.......x...",s)&&this.snare(t,a*.6),this.hat(t,s%2?.25:.7,!1),s%4===0&&this.jingle(t,.07),Math.random()<.25&&this.A.noise(t+Math.random()*i,.004,.05,{type:"highpass",f:4e3,dest:this.out});let o=[[53,57,60,64],[52,55,59,62],[50,53,57,60,64],[48,52,55,59,62]],l=[41,40,38,36];s===0&&this.keys(t,o[n],i*7,1),s===10&&this.keys(t,o[n],i*4,.6),s===0&&this.sub(t,l[n],i*6,.9),s===10&&this.sub(t,l[n],i*4,.7);let c=[{4:76,8:72,14:69},{4:74,8:71},{2:69,6:72,10:76},{4:67,8:64,12:67}];c[n][s]&&this.bell(t,c[n][s],1.1),this.swag&&s%2===0&&this.pluck(t,o[n][s/2%o[n].length]+12,.6)}};var Ha=["ru","kk","en"],Wc={ru:{sub:"\u0428\u044B\u043C\u0431\u0443\u043B\u0430\u043A \xB7 \u0432 \u043D\u043E\u0447\u044C \u043D\u0430 2027",play:"\u0418\u0433\u0440\u0430\u0442\u044C",mode:"\u0420\u0435\u0436\u0438\u043C",music:"\u041C\u0443\u0437\u044B\u043A\u0430",board:"\u0414\u043E\u0441\u043A\u0430",records:"\u0420\u0435\u043A\u043E\u0440\u0434\u044B",lang:"\u042F\u0437\u044B\u043A",m_delivery:"\u0414\u043E\u0441\u0442\u0430\u0432\u043A\u0430",m_free:"\u0424\u0440\u0438\u0440\u0430\u0439\u0434",m_trick:"\u0422\u0440\u044E\u043A-\u0430\u0442\u0430\u043A\u0430",d_delivery:"\u0422\u0440\u0438 \u043C\u0438\u043D\u0443\u0442\u044B \u0434\u043E \u043F\u043E\u043B\u0443\u043D\u043E\u0447\u0438. \u041A\u0440\u0443\u0442\u0438 \u0442\u0440\u044E\u043A\u0438 \u043D\u0430 \u0442\u0440\u0430\u043C\u043F\u043B\u0438\u043D\u0430\u0445: \u043A\u0430\u0436\u0434\u044B\u0439 \u0442\u0440\u044E\u043A \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u043F\u043E\u0434\u0430\u0440\u043E\u043A \u0432 \u0434\u043E\u043C. \u0423\u0441\u043F\u0435\u0439 \u043D\u0430 \u041C\u0435\u0434\u0435\u0443.",d_free:"\u041A\u0430\u0442\u0430\u0439\u0441\u044F \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0445\u043E\u0447\u0435\u0448\u044C. \u0411\u0435\u0437 \u0447\u0430\u0441\u043E\u0432 \u0438 \u0431\u0435\u0437 \u0444\u0438\u043D\u0438\u0448\u0430.",d_trick:"90 \u0441\u0435\u043A\u0443\u043D\u0434. \u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D\u043E\u0432 \u0431\u043E\u043B\u044C\u0448\u0435, \u0441\u0447\u0438\u0442\u0430\u0435\u043C \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u0447\u043A\u0438.",b_classic:"\u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430",b_shakhter:"\u0428\u0430\u0445\u0442\u0451\u0440",b_tulpar:"\u0422\u0443\u043B\u043F\u0430\u0440",b_barys:"\u0411\u0430\u0440\u044B\u0441",bd_classic:"\u0420\u043E\u0432\u043D\u0430\u044F \u0434\u043E\u0441\u043A\u0430 \u0431\u0435\u0437 \u0441\u044E\u0440\u043F\u0440\u0438\u0437\u043E\u0432.",bd_shakhter:"\u0427\u0451\u0440\u043D\u0430\u044F \u043A\u0430\u043A \u0443\u0433\u043E\u043B\u044C \u041A\u0430\u0440\u0430\u0433\u0430\u043D\u0434\u044B. \u0411\u044B\u0441\u0442\u0440\u0435\u0435, \u043D\u043E \u0442\u044F\u0436\u0435\u043B\u0435\u0435 \u0432 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0435.",bd_tulpar:"\u041A\u0440\u044B\u043B\u0430\u0442\u044B\u0439 \u043A\u043E\u043D\u044C. \u0412\u044B\u0448\u0435 \u043F\u0440\u044B\u0436\u043E\u043A.",bd_barys:"\u0421\u043D\u0435\u0436\u043D\u044B\u0439 \u0431\u0430\u0440\u0441. \u0411\u044B\u0441\u0442\u0440\u0435\u0435, \u043E\u0441\u0442\u0440\u0435\u0435 \u0438 \u0432\u044B\u0448\u0435.",buy:"\u041A\u0443\u043F\u0438\u0442\u044C",chosen:"\u0412\u044B\u0431\u0440\u0430\u043D\u0430",choose:"\u0412\u044B\u0431\u0440\u0430\u0442\u044C",poor:"\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043F\u0435\u0447\u0435\u043D\u044C\u044F",score:"\u041E\u0447\u043A\u0438",gifts:"\u041F\u043E\u0434\u0430\u0440\u043A\u0438",none:"\u041F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442\u043E. \u041F\u0435\u0440\u0432\u044B\u0439 \u0437\u0430\u0435\u0437\u0434 \u0437\u0430 \u0442\u043E\u0431\u043E\u0439.",paused:"\u041F\u0430\u0443\u0437\u0430",resume:"\u0414\u0430\u043B\u044C\u0448\u0435",restart:"\u0417\u0430\u043D\u043E\u0432\u043E",tomenu:"\u0412 \u043C\u0435\u043D\u044E",endrun:"\u0417\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u044C \u0437\u0430\u0435\u0437\u0434",again:"\u0415\u0449\u0451 \u0440\u0430\u0437",next:"\u041C\u0435\u043D\u044E",win:"\u0423\u0441\u043F\u0435\u043B \u0434\u043E \u043F\u043E\u043B\u0443\u043D\u043E\u0447\u0438",lose_time:"\u041F\u043E\u043B\u043D\u043E\u0447\u044C \u043D\u0430\u0441\u0442\u0443\u043F\u0438\u043B\u0430",lose_gifts:"\u041D\u0435 \u0432\u0441\u0435 \u0434\u043E\u0436\u0434\u0430\u043B\u0438\u0441\u044C \u043F\u043E\u0434\u0430\u0440\u043A\u0430",done_free:"\u0417\u0430\u0435\u0437\u0434 \u043E\u043A\u043E\u043D\u0447\u0435\u043D",done_trick:"\u0412\u0440\u0435\u043C\u044F \u0432\u044B\u0448\u043B\u043E",lose_time_d:"\u041A\u0443\u0440\u0430\u043D\u0442\u044B \u043F\u0440\u043E\u0431\u0438\u043B\u0438 \u0440\u0430\u043D\u044C\u0448\u0435 \u0444\u0438\u043D\u0438\u0448\u0430. \u0422\u044F\u043D\u0438 \u0432\u0432\u0435\u0440\u0445, \u0447\u0442\u043E\u0431\u044B \u0435\u0445\u0430\u0442\u044C \u0431\u044B\u0441\u0442\u0440\u0435\u0435.",lose_gifts_d:"\u041D\u0443\u0436\u043D\u043E {q} \u043F\u043E\u0434\u0430\u0440\u043A\u043E\u0432, \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E {n}. \u041A\u0430\u0436\u0434\u044B\u0439 \u0442\u0440\u044E\u043A \u0441 \u0442\u0440\u0430\u043C\u043F\u043B\u0438\u043D\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u043E\u0434\u0438\u043D.",r_gifts:"\u041F\u043E\u0434\u0430\u0440\u043A\u0438",r_tricks:"\u041B\u0443\u0447\u0448\u0438\u0439 \u0442\u0440\u044E\u043A",r_combo:"\u041B\u0443\u0447\u0448\u0435\u0435 \u043A\u043E\u043C\u0431\u043E",r_time:"\u0411\u043E\u043D\u0443\u0441 \u0437\u0430 \u0432\u0440\u0435\u043C\u044F",r_total:"\u0418\u0442\u043E\u0433",newrec:"\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434",h_steer:"\u0417\u0430\u0436\u043C\u0438 \u0438 \u0432\u0435\u0434\u0438: \u0432\u043B\u0435\u0432\u043E, \u0432\u043F\u0440\u0430\u0432\u043E",h_steer_k:"A / D \u0438\u043B\u0438 \u0441\u0442\u0440\u0435\u043B\u043A\u0438: \u043F\u043E\u0432\u043E\u0440\u043E\u0442",h_jump:"\u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D \u043F\u043E\u0434\u0431\u0440\u043E\u0441\u0438\u0442 \u0441\u0430\u043C. \u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0432\u0442\u043E\u0440\u044B\u043C \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u0443 \u043A\u0440\u0430\u044F: \u0432\u0437\u043B\u0435\u0442\u0438\u0448\u044C \u0432\u044B\u0448\u0435",h_jump_k:"\u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D \u043F\u043E\u0434\u0431\u0440\u043E\u0441\u0438\u0442 \u0441\u0430\u043C. \u041F\u0440\u043E\u0431\u0435\u043B \u0443 \u0441\u0430\u043C\u043E\u0433\u043E \u043A\u0440\u0430\u044F: \u0432\u0437\u043B\u0435\u0442\u0438\u0448\u044C \u0432\u044B\u0448\u0435",h_trick:"\u0412 \u0432\u043E\u0437\u0434\u0443\u0445\u0435 \u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u0435\u0446 \u0432 \u043B\u044E\u0431\u0443\u044E \u0441\u0442\u043E\u0440\u043E\u043D\u0443: \u044D\u0442\u043E \u0442\u0440\u044E\u043A",h_trick_k:"\u0412 \u0432\u043E\u0437\u0434\u0443\u0445\u0435 \u0436\u043C\u0438 \u0441\u0442\u0440\u0435\u043B\u043A\u0438: \u0443 \u043A\u0430\u0436\u0434\u043E\u0439 \u0441\u0432\u043E\u0439 \u0442\u0440\u044E\u043A",h_land:"\u0414\u043E\u043A\u0440\u0443\u0442\u0438 \u0442\u0440\u044E\u043A \u0434\u043E \u043F\u0440\u0438\u0437\u0435\u043C\u043B\u0435\u043D\u0438\u044F",h_speed:"\u0422\u044F\u043D\u0438 \u0432\u0432\u0435\u0440\u0445: \u0431\u044B\u0441\u0442\u0440\u0435\u0435. \u0412\u043D\u0438\u0437: \u0442\u043E\u0440\u043C\u043E\u0437",h_speed_k:"W: \u0431\u044B\u0441\u0442\u0440\u0435\u0435. S: \u0442\u043E\u0440\u043C\u043E\u0437",h_goal:"\u0420\u0430\u0437\u0432\u0435\u0437\u0438 {q} \u043F\u043E\u0434\u0430\u0440\u043A\u043E\u0432 \u0434\u043E \u043F\u043E\u043B\u0443\u043D\u043E\u0447\u0438",h_free:"\u041A\u0430\u0442\u0430\u0439\u0441\u044F \u0432 \u0441\u0432\u043E\u0451 \u0443\u0434\u043E\u0432\u043E\u043B\u044C\u0441\u0442\u0432\u0438\u0435",h_trickmode:"\u041D\u0430\u0431\u0435\u0440\u0438 \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C \u043E\u0447\u043A\u043E\u0432 \u0437\u0430 90 \u0441\u0435\u043A\u0443\u043D\u0434",clean:"\u0427\u0438\u0441\u0442\u043E",bail:"\u041D\u0435 \u0434\u043E\u043A\u0440\u0443\u0442\u0438\u043B",near:"\u0412\u043F\u0440\u0438\u0442\u0438\u0440\u043A\u0443",over:"\u041F\u0435\u0440\u0435\u043B\u0451\u0442",launch2:"\u0418\u0434\u0435\u0430\u043B\u044C\u043D\u044B\u0439 \u0432\u044B\u043B\u0435\u0442",launch1:"\u0425\u043E\u0440\u043E\u0448\u0438\u0439 \u0432\u044B\u043B\u0435\u0442",shield:"\u041C\u043E\u043B\u043E\u043A\u043E \u0441\u043F\u0430\u0441\u043B\u043E",banked:"\u0412 \u043A\u043E\u043F\u0438\u043B\u043A\u0443",t_grab:"\u0411\u0435\u0440\u043A\u0443\u0442",swag:"\u0421\u0412\u042D\u0413",swagon:"\u0421\u0432\u044D\u0433 \u0432\u043A\u043B\u044E\u0447\u0451\u043D \xB7 \u043E\u0447\u043A\u0438 \xD72",i_magnet:"\u041C\u0430\u0433\u043D\u0438\u0442",i_x2:"\u041E\u0447\u043A\u0438 \xD72",z_talgar:"\u0422\u0430\u043B\u0433\u0430\u0440\u0441\u043A\u0438\u0439 \u043F\u0435\u0440\u0435\u0432\u0430\u043B",z_shym:"\u0428\u044B\u043C\u0431\u0443\u043B\u0430\u043A",z_medeu:"\u041C\u0435\u0434\u0435\u0443",zone:"\u0417\u043E\u043D\u0430",thanks:["\u0420\u0430\u0445\u043C\u0435\u0442, \u0410\u044F\u0437 \u0410\u0442\u0430!","\u0420\u0430\u0445\u043C\u0435\u0442!","\u0421 \u041D\u043E\u0432\u044B\u043C \u0433\u043E\u0434\u043E\u043C!","\u0416\u0430\u04A3\u0430 \u0436\u044B\u043B\u043C\u0435\u043D!","\u0412\u043E\u0442 \u044D\u0442\u043E \u0442\u0440\u044E\u043A!","\u0423\u0440\u0430, \u043F\u043E\u0434\u0430\u0440\u043E\u043A!"],h_gift:"\u041A\u0430\u0436\u0434\u044B\u0439 \u0442\u0440\u044E\u043A \u0441 \u0442\u0440\u0430\u043C\u043F\u043B\u0438\u043D\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u043F\u043E\u0434\u0430\u0440\u043E\u043A \u0432 \u0434\u043E\u043C",h_combo:"\u0420\u0430\u0437\u043D\u044B\u0435 \u0442\u0440\u044E\u043A\u0438 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0451\u0442 \u0434\u0430\u044E\u0442 \u0431\u043E\u043B\u044C\u0448\u0435. \u0412\u0442\u043E\u0440\u043E\u0439 \u043F\u0430\u043B\u0435\u0446 \u0432 \u043F\u043E\u043B\u0451\u0442\u0435: \u0433\u0440\u044D\u0431",h_combo_k:"\u0420\u0430\u0437\u043D\u044B\u0435 \u0442\u0440\u044E\u043A\u0438 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0451\u0442 \u0434\u0430\u044E\u0442 \u0431\u043E\u043B\u044C\u0448\u0435. \u041F\u0440\u043E\u0431\u0435\u043B \u0432 \u043F\u043E\u043B\u0451\u0442\u0435: \u0433\u0440\u044D\u0431",tk_spinL:"360 \u0432\u043B\u0435\u0432\u043E",tk_spinR:"360 \u0432\u043F\u0440\u0430\u0432\u043E",tk_back:"\u0422\u0443\u043B\u043F\u0430\u0440 \u0431\u044D\u043A\u0444\u043B\u0438\u043F",tk_front:"\u0411\u0430\u0440\u044B\u0441 \u0444\u0440\u043E\u043D\u0442\u0444\u043B\u0438\u043F",tk_rodeo:"\u0420\u043E\u0434\u0435\u043E",tk_cork:"\u041A\u043E\u0440\u043A",tk_misty:"\u041C\u0438\u0441\u0442\u0438",tk_under:"\u0410\u043D\u0434\u0435\u0440\u0444\u043B\u0438\u043F",line:"\u0421\u0432\u044F\u0437\u043A\u0430 \xD7{n}",quota_done:"\u0412\u0441\u0435 \u043F\u043E\u0434\u0430\u0440\u043A\u0438 \u0440\u043E\u0437\u0434\u0430\u043D\u044B. \u0422\u0435\u043F\u0435\u0440\u044C \u043D\u0430 \u041C\u0435\u0434\u0435\u0443!",r_cookies:"\u041F\u0435\u0447\u0435\u043D\u044C\u0435",i_milk:"\u041C\u043E\u043B\u043E\u043A\u043E: \u0449\u0438\u0442",go:"\u0412\u043F\u0435\u0440\u0451\u0434",tap:"\u041D\u0430\u0436\u043C\u0438, \u0447\u0442\u043E\u0431\u044B \u043D\u0430\u0447\u0430\u0442\u044C",tostop:"\u041F\u043E\u043B\u043D\u043E\u0447\u044C",left:"\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C"},kk:{sub:"\u0428\u044B\u043C\u0431\u04B1\u043B\u0430\u049B \xB7 2027 \u0436\u044B\u043B\u0493\u0430 \u049B\u0430\u0440\u0430\u0493\u0430\u043D \u0442\u04AF\u043D",play:"\u041E\u0439\u043D\u0430\u0443",mode:"\u0420\u0435\u0436\u0438\u043C",music:"\u041C\u0443\u0437\u044B\u043A\u0430",board:"\u0422\u0430\u049B\u0442\u0430\u0439",records:"\u0420\u0435\u043A\u043E\u0440\u0434\u0442\u0430\u0440",lang:"\u0422\u0456\u043B",m_delivery:"\u0416\u0435\u0442\u043A\u0456\u0437\u0443",m_free:"\u0424\u0440\u0438\u0440\u0430\u0439\u0434",m_trick:"\u0422\u0440\u044E\u043A-\u0448\u0430\u0431\u0443\u044B\u043B",d_delivery:"\u0422\u04AF\u043D \u043E\u0440\u0442\u0430\u0441\u044B\u043D\u0430 \u04AF\u0448 \u043C\u0438\u043D\u0443\u0442. \u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D\u0434\u0435 \u0442\u0440\u044E\u043A \u0436\u0430\u0441\u0430: \u04D9\u0440 \u0442\u0440\u044E\u043A \u04AF\u0439\u0433\u0435 \u0441\u044B\u0439\u043B\u044B\u049B \u0436\u0456\u0431\u0435\u0440\u0435\u0434\u0456. \u041C\u0435\u0434\u0435\u0443\u0433\u0435 \u04AF\u043B\u0433\u0435\u0440.",d_free:"\u049A\u0430\u043B\u0430\u0493\u0430\u043D\u044B\u04A3\u0448\u0430 \u0441\u044B\u0440\u0493\u0430\u043D\u0430. \u0421\u0430\u0493\u0430\u0442 \u0442\u0430, \u043C\u04D9\u0440\u0435 \u0434\u0435 \u0436\u043E\u049B.",d_trick:"90 \u0441\u0435\u043A\u0443\u043D\u0434. \u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D \u043A\u04E9\u043F, \u0442\u0435\u043A \u04B1\u043F\u0430\u0439 \u0441\u0430\u043D\u0430\u043B\u0430\u0434\u044B.",b_classic:"\u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430",b_shakhter:"\u0428\u0430\u0445\u0442\u0451\u0440",b_tulpar:"\u0422\u04B1\u043B\u043F\u0430\u0440",b_barys:"\u0411\u0430\u0440\u044B\u0441",bd_classic:"\u0422\u043E\u0441\u044B\u043D \u0441\u044B\u0439\u0441\u044B\u0437 \u0442\u0435\u0433\u0456\u0441 \u0442\u0430\u049B\u0442\u0430\u0439.",bd_shakhter:"\u049A\u0430\u0440\u0430\u0493\u0430\u043D\u0434\u044B \u043A\u04E9\u043C\u0456\u0440\u0456\u043D\u0434\u0435\u0439 \u049B\u0430\u0440\u0430. \u0416\u044B\u043B\u0434\u0430\u043C, \u0431\u0456\u0440\u0430\u049B \u0431\u04B1\u0440\u044B\u043B\u044B\u0441\u044B \u0430\u0443\u044B\u0440.",bd_tulpar:"\u049A\u0430\u043D\u0430\u0442\u0442\u044B \u0442\u04B1\u043B\u043F\u0430\u0440. \u0411\u0438\u0456\u043A \u0441\u0435\u043A\u0456\u0440\u0435\u0434\u0456.",bd_barys:"\u049A\u0430\u0440 \u0431\u0430\u0440\u044B\u0441\u044B. \u0416\u044B\u043B\u0434\u0430\u043C, \u04E9\u0442\u043A\u0456\u0440 \u04D9\u0440\u0456 \u0431\u0438\u0456\u043A.",buy:"\u0421\u0430\u0442\u044B\u043F \u0430\u043B\u0443",chosen:"\u0422\u0430\u04A3\u0434\u0430\u043B\u0493\u0430\u043D",choose:"\u0422\u0430\u04A3\u0434\u0430\u0443",poor:"\u041F\u0435\u0447\u0435\u043D\u044C\u0435 \u0436\u0435\u0442\u043F\u0435\u0439\u0434\u0456",score:"\u04B0\u043F\u0430\u0439",gifts:"\u0421\u044B\u0439\u043B\u044B\u049B\u0442\u0430\u0440",none:"\u04D8\u0437\u0456\u0440\u0433\u0435 \u0431\u043E\u0441. \u0410\u043B\u0493\u0430\u0448\u049B\u044B \u0436\u0430\u0440\u044B\u0441 \u0441\u0435\u043D\u0456\u043A\u0456.",paused:"\u04AE\u0437\u0456\u043B\u0456\u0441",resume:"\u0416\u0430\u043B\u0493\u0430\u0441\u0442\u044B\u0440\u0443",restart:"\u049A\u0430\u0439\u0442\u0430\u0434\u0430\u043D",tomenu:"\u041C\u04D9\u0437\u0456\u0440\u0433\u0435",endrun:"\u0416\u0430\u0440\u044B\u0441\u0442\u044B \u0430\u044F\u049B\u0442\u0430\u0443",again:"\u0422\u0430\u0493\u044B \u0431\u0456\u0440 \u0440\u0435\u0442",next:"\u041C\u04D9\u0437\u0456\u0440",win:"\u0422\u04AF\u043D \u043E\u0440\u0442\u0430\u0441\u044B\u043D\u0430 \u04AF\u043B\u0433\u0435\u0440\u0434\u0456\u04A3",lose_time:"\u0422\u04AF\u043D \u043E\u0440\u0442\u0430\u0441\u044B \u0431\u043E\u043B\u0434\u044B",lose_gifts:"\u0411\u04D9\u0440\u0456 \u0441\u044B\u0439\u043B\u044B\u049B \u0430\u043B\u0430 \u0430\u043B\u043C\u0430\u0434\u044B",done_free:"\u0416\u0430\u0440\u044B\u0441 \u0430\u044F\u049B\u0442\u0430\u043B\u0434\u044B",done_trick:"\u0423\u0430\u049B\u044B\u0442 \u0431\u0456\u0442\u0442\u0456",lose_time_d:"\u0421\u0430\u0493\u0430\u0442 \u043C\u04D9\u0440\u0435\u0434\u0435\u043D \u0431\u04B1\u0440\u044B\u043D \u0441\u043E\u049B\u0442\u044B. \u0416\u044B\u043B\u0434\u0430\u043C\u0434\u0430\u0443 \u04AF\u0448\u0456\u043D \u0436\u043E\u0493\u0430\u0440\u044B \u0442\u0430\u0440\u0442.",lose_gifts_d:"{q} \u0441\u044B\u0439\u043B\u044B\u049B \u043A\u0435\u0440\u0435\u043A, {n} \u0436\u0456\u0431\u0435\u0440\u0456\u043B\u0434\u0456. \u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D\u0434\u0435\u0433\u0456 \u04D9\u0440 \u0442\u0440\u044E\u043A \u0431\u0456\u0440 \u0441\u044B\u0439\u043B\u044B\u049B \u0436\u0456\u0431\u0435\u0440\u0435\u0434\u0456.",r_gifts:"\u0421\u044B\u0439\u043B\u044B\u049B\u0442\u0430\u0440",r_tricks:"\u04AE\u0437\u0434\u0456\u043A \u0442\u0440\u044E\u043A",r_combo:"\u04AE\u0437\u0434\u0456\u043A \u043A\u043E\u043C\u0431\u043E",r_time:"\u0423\u0430\u049B\u044B\u0442 \u0431\u043E\u043D\u0443\u0441\u044B",r_total:"\u049A\u043E\u0440\u044B\u0442\u044B\u043D\u0434\u044B",newrec:"\u0416\u0430\u04A3\u0430 \u0440\u0435\u043A\u043E\u0440\u0434",h_steer:"\u0411\u0430\u0441\u044B\u043F \u0442\u04B1\u0440\u044B\u043F \u0436\u04AF\u0440\u0433\u0456\u0437: \u0441\u043E\u043B\u0493\u0430, \u043E\u04A3\u0493\u0430",h_steer_k:"A / D \u043D\u0435\u043C\u0435\u0441\u0435 \u0431\u0430\u0493\u0434\u0430\u0440\u0448\u0430: \u0431\u04B1\u0440\u044B\u043B\u0443",h_jump:"\u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D \u04E9\u0437\u0456 \u043B\u0430\u049B\u0442\u044B\u0440\u0430\u0434\u044B. \u0428\u0435\u0442\u0456\u043D\u0434\u0435 \u0435\u043A\u0456\u043D\u0448\u0456 \u0441\u0430\u0443\u0441\u0430\u049B\u043F\u0435\u043D \u0442\u04AF\u0440\u0442: \u0431\u0438\u0456\u0433\u0456\u0440\u0435\u043A \u04B1\u0448\u0430\u0441\u044B\u04A3",h_jump_k:"\u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D \u04E9\u0437\u0456 \u043B\u0430\u049B\u0442\u044B\u0440\u0430\u0434\u044B. \u0428\u0435\u0442\u0456\u043D\u0434\u0435 \u0431\u043E\u0441 \u043E\u0440\u044B\u043D \u043F\u0435\u0440\u043D\u0435\u0441\u0456: \u0431\u0438\u0456\u0433\u0456\u0440\u0435\u043A \u04B1\u0448\u0430\u0441\u044B\u04A3",h_trick:"\u04D8\u0443\u0435\u0434\u0435 \u0441\u0430\u0443\u0441\u0430\u049B\u0442\u044B \u043A\u0435\u0437 \u043A\u0435\u043B\u0433\u0435\u043D \u0436\u0430\u049B\u049B\u0430 \u0442\u0430\u0440\u0442: \u0431\u04B1\u043B \u0442\u0440\u044E\u043A",h_trick_k:"\u04D8\u0443\u0435\u0434\u0435 \u0431\u0430\u0493\u0434\u0430\u0440\u0448\u0430\u043B\u0430\u0440\u0434\u044B \u0431\u0430\u0441: \u04D9\u0440\u049B\u0430\u0439\u0441\u044B\u0441\u044B \u0431\u04E9\u043B\u0435\u043A \u0442\u0440\u044E\u043A",h_land:"\u049A\u043E\u043D\u0493\u0430\u043D\u0448\u0430 \u0442\u0440\u044E\u043A\u0442\u0456 \u0430\u044F\u049B\u0442\u0430",h_speed:"\u0416\u043E\u0493\u0430\u0440\u044B \u0442\u0430\u0440\u0442: \u0436\u044B\u043B\u0434\u0430\u043C. \u0422\u04E9\u043C\u0435\u043D: \u0442\u0435\u0436\u0435\u0443",h_speed_k:"W: \u0436\u044B\u043B\u0434\u0430\u043C. S: \u0442\u0435\u0436\u0435\u0443",h_goal:"\u0422\u04AF\u043D \u043E\u0440\u0442\u0430\u0441\u044B\u043D\u0430 \u0434\u0435\u0439\u0456\u043D {q} \u0441\u044B\u0439\u043B\u044B\u049B \u0442\u0430\u0440\u0430\u0442",h_free:"\u0420\u0430\u049B\u0430\u0442\u0442\u0430\u043D\u044B\u043F \u0441\u044B\u0440\u0493\u0430\u043D\u0430",h_trickmode:"90 \u0441\u0435\u043A\u0443\u043D\u0434\u0442\u0430 \u0431\u0430\u0440\u044B\u043D\u0448\u0430 \u043A\u04E9\u043F \u04B1\u043F\u0430\u0439 \u0436\u0438\u043D\u0430",clean:"\u0422\u0430\u0437\u0430",bail:"\u0410\u0439\u043D\u0430\u043B\u044B\u043F \u04AF\u043B\u0433\u0435\u0440\u043C\u0435\u0434\u0456\u04A3",near:"\u0416\u0430\u043D\u0430\u043F \u04E9\u0442\u0442\u0456\u04A3",over:"\u04AE\u0441\u0442\u0456\u043D\u0435\u043D",launch2:"\u041C\u0456\u043D\u0441\u0456\u0437 \u04B1\u0448\u0443",launch1:"\u0416\u0430\u049B\u0441\u044B \u04B1\u0448\u0443",shield:"\u0421\u04AF\u0442 \u049B\u04B1\u0442\u049B\u0430\u0440\u0434\u044B",banked:"\u049A\u043E\u0440\u0436\u044B\u043D\u0493\u0430",t_grab:"\u0411\u04AF\u0440\u043A\u0456\u0442",swag:"\u0421\u0412\u042D\u0413",swagon:"\u0421\u0432\u044D\u0433 \u049B\u043E\u0441\u044B\u043B\u0434\u044B \xB7 \u04B1\u043F\u0430\u0439 \xD72",i_magnet:"\u041C\u0430\u0433\u043D\u0438\u0442",i_x2:"\u04B0\u043F\u0430\u0439 \xD72",z_talgar:"\u0422\u0430\u043B\u0493\u0430\u0440 \u0430\u0441\u0443\u044B",z_shym:"\u0428\u044B\u043C\u0431\u04B1\u043B\u0430\u049B",z_medeu:"\u041C\u0435\u0434\u0435\u0443",zone:"\u0410\u0439\u043C\u0430\u049B",thanks:["\u0420\u0430\u0445\u043C\u0435\u0442, \u0410\u044F\u0437 \u0410\u0442\u0430!","\u0420\u0430\u0445\u043C\u0435\u0442!","\u0416\u0430\u04A3\u0430 \u0436\u044B\u043B\u043C\u0435\u043D!","\u0416\u0430\u04A3\u0430 \u0436\u044B\u043B \u049B\u04B1\u0442\u0442\u044B \u0431\u043E\u043B\u0441\u044B\u043D!","\u041A\u0435\u0440\u0435\u043C\u0435\u0442 \u0442\u0440\u044E\u043A!","\u0410\u043B\u0430\u049B\u0430\u0439, \u0441\u044B\u0439\u043B\u044B\u049B!"],h_gift:"\u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D\u0434\u0435\u0433\u0456 \u04D9\u0440 \u0442\u0440\u044E\u043A \u04AF\u0439\u0433\u0435 \u0441\u044B\u0439\u043B\u044B\u049B \u0436\u0456\u0431\u0435\u0440\u0435\u0434\u0456",h_combo:"\u0411\u0456\u0440 \u04B1\u0448\u0443\u0434\u0430 \u04D9\u0440\u0442\u04AF\u0440\u043B\u0456 \u0442\u0440\u044E\u043A \u043A\u04E9\u0431\u0456\u0440\u0435\u043A \u04B1\u043F\u0430\u0439 \u0431\u0435\u0440\u0435\u0434\u0456. \u04D8\u0443\u0435\u0434\u0435 \u0435\u043A\u0456\u043D\u0448\u0456 \u0441\u0430\u0443\u0441\u0430\u049B: \u0433\u0440\u044D\u0431",h_combo_k:"\u0411\u0456\u0440 \u04B1\u0448\u0443\u0434\u0430 \u04D9\u0440\u0442\u04AF\u0440\u043B\u0456 \u0442\u0440\u044E\u043A \u043A\u04E9\u0431\u0456\u0440\u0435\u043A \u04B1\u043F\u0430\u0439 \u0431\u0435\u0440\u0435\u0434\u0456. \u04D8\u0443\u0435\u0434\u0435 \u0431\u043E\u0441 \u043E\u0440\u044B\u043D: \u0433\u0440\u044D\u0431",tk_spinL:"360 \u0441\u043E\u043B\u0493\u0430",tk_spinR:"360 \u043E\u04A3\u0493\u0430",tk_back:"\u0422\u04B1\u043B\u043F\u0430\u0440 \u0431\u044D\u043A\u0444\u043B\u0438\u043F",tk_front:"\u0411\u0430\u0440\u044B\u0441 \u0444\u0440\u043E\u043D\u0442\u0444\u043B\u0438\u043F",tk_rodeo:"\u0420\u043E\u0434\u0435\u043E",tk_cork:"\u041A\u043E\u0440\u043A",tk_misty:"\u041C\u0438\u0441\u0442\u0438",tk_under:"\u0410\u043D\u0434\u0435\u0440\u0444\u043B\u0438\u043F",line:"\u0422\u0456\u0437\u0431\u0435\u043A \xD7{n}",quota_done:"\u0411\u0430\u0440\u043B\u044B\u049B \u0441\u044B\u0439\u043B\u044B\u049B \u0442\u0430\u0440\u0430\u0442\u044B\u043B\u0434\u044B. \u0415\u043D\u0434\u0456 \u041C\u0435\u0434\u0435\u0443\u0433\u0435!",r_cookies:"\u041F\u0435\u0447\u0435\u043D\u044C\u0435",i_milk:"\u0421\u04AF\u0442: \u049B\u0430\u043B\u049B\u0430\u043D",go:"\u0410\u043B\u0493\u0430",tap:"\u0411\u0430\u0441\u0442\u0430\u0443 \u04AF\u0448\u0456\u043D \u0431\u0430\u0441",tostop:"\u0422\u04AF\u043D \u043E\u0440\u0442\u0430\u0441\u044B",left:"\u049A\u0430\u043B\u0434\u044B"},en:{sub:"Shymbulak \xB7 New Year night 2027",play:"Play",mode:"Mode",music:"Music",board:"Board",records:"Records",lang:"Language",m_delivery:"Delivery",m_free:"Free ride",m_trick:"Trick attack",d_delivery:"Three minutes to midnight. Do tricks off the kickers: every trick sends a gift to a house. Reach Medeu in time.",d_free:"Ride as long as you like. No clock, no finish line.",d_trick:"90 seconds. More kickers, only the score counts.",b_classic:"Classic",b_shakhter:"Shakhter",b_tulpar:"Tulpar",b_barys:"Barys",bd_classic:"An even board with no surprises.",bd_shakhter:"Black as Karaganda coal. Faster, heavier in turns.",bd_tulpar:"The winged horse. Jumps higher.",bd_barys:"The snow leopard. Faster, sharper and higher.",buy:"Buy",chosen:"Equipped",choose:"Equip",poor:"Not enough cookies",score:"Score",gifts:"Gifts",none:"Nothing yet. The first run is yours.",paused:"Paused",resume:"Resume",restart:"Restart",tomenu:"Menu",endrun:"End the run",again:"Again",next:"Menu",win:"Made it before midnight",lose_time:"Midnight struck",lose_gifts:"Some homes got no gift",done_free:"Run over",done_trick:"Time is up",lose_time_d:"The clock struck before the finish. Pull up to ride faster.",lose_gifts_d:"You need {q} gifts and sent {n}. Every trick off a kicker sends one.",r_gifts:"Gifts",r_tricks:"Best trick",r_combo:"Best combo",r_time:"Time bonus",r_total:"Total",newrec:"New record",h_steer:"Hold and drag: left, right",h_steer_k:"A / D or arrows: steer",h_jump:"The kicker throws you by itself. Tap a second finger at the lip to fly higher",h_jump_k:"The kicker throws you by itself. Press Space right at the lip to fly higher",h_trick:"In the air, drag any way: that is a trick",h_trick_k:"In the air, press arrows: each one is its own trick",h_land:"Finish the rotation before you land",h_speed:"Pull up: faster. Down: brake",h_speed_k:"W: faster. S: brake",h_goal:"Deliver {q} gifts before midnight",h_free:"Ride for the joy of it",h_trickmode:"Score as much as you can in 90 seconds",clean:"Clean",bail:"Under-rotated",near:"Near miss",over:"Cleared",launch2:"Perfect launch",launch1:"Good launch",shield:"Milk saved you",banked:"Banked",t_grab:"Berkut",swag:"SWAG",swagon:"Swag on \xB7 score \xD72",i_magnet:"Magnet",i_x2:"Score \xD72",z_talgar:"Talgar Pass",z_shym:"Shymbulak",z_medeu:"Medeu",zone:"Zone",thanks:["Rakhmet, Ayaz Ata!","Rakhmet!","Happy New Year!","Zhana zhylmen!","What a trick!","A gift, hooray!"],h_gift:"Every trick off a kicker sends a gift to a house",h_combo:"Different tricks in one flight pay more. Second finger in the air: grab",h_combo_k:"Different tricks in one flight pay more. Space in the air: grab",tk_spinL:"360 left",tk_spinR:"360 right",tk_back:"Tulpar backflip",tk_front:"Barys frontflip",tk_rodeo:"Rodeo",tk_cork:"Cork",tk_misty:"Misty",tk_under:"Underflip",line:"Line \xD7{n}",quota_done:"All gifts sent. Now to Medeu!",r_cookies:"Cookies",i_milk:"Milk: shield",go:"Go",tap:"Press to start",tostop:"Midnight",left:"Left"}},Xc="ru",Va=r=>{Xc=Wc[r]?r:"ru",document.documentElement.lang=Xc};var le=(r,e)=>{let t=Wc[Xc][r]??Wc.ru[r]??r;if(e&&typeof t=="string")for(let i in e)t=t.replace("{"+i+"}",e[i]);return t};var Ze=r=>document.getElementById(r);function _t(r,e,t,i){let n=document.createElement(r);return e&&(n.className=e),t!=null&&(n.textContent=t),i&&n.append(...i),n}function jm(r){let e="http://www.w3.org/2000/svg",t=document.createElementNS(e,"svg"),i=document.createElementNS(e,"use");return i.setAttribute("href","#"+r),t.appendChild(i),t}var mr=class{constructor(e,t){this.root=e,this.sfx=t,this.items=[],this.sel=0,this.active=!1,e.addEventListener("click",i=>{let n=i.target.closest("[data-i]");if(!n||!this.active)return;this.sel=+n.dataset.i;let s=this.items[this.sel],a=i.target.closest("[data-a]");a?(a.dataset.a==="l"?s.left:s.right)?.():s.value?(s.tap||s.right)?.():s.enter?.(),this.sfx("ui"),this.render()}),addEventListener("keydown",i=>{if(!this.active||!this.items.length)return;let n=this.items[this.sel],s=this.items.length;if(i.code==="ArrowUp"||i.code==="KeyW")this.sel=(this.sel+s-1)%s;else if(i.code==="ArrowDown"||i.code==="KeyS")this.sel=(this.sel+1)%s;else if(i.code==="ArrowLeft"||i.code==="KeyA")n.left?.();else if(i.code==="ArrowRight"||i.code==="KeyD")n.right?.();else if(i.code==="Enter"||i.code==="Space")(n.enter||n.right)?.();else return;i.preventDefault(),this.sfx(i.code==="Enter"||i.code==="Space"?"ui":"uiMove"),this.render()})}set(e,t=0){this.items=e,this.sel=t,this.render()}render(){let e=this.items.map((t,i)=>{let n=_t("div","row"+(i===this.sel?" on":"")+(t.main?" main":""),null,[_t("span","",t.label())]);if(n.dataset.i=i,t.value){let s=_t("i");s.dataset.a="l";let a=_t("i");a.dataset.a="r";let o=_t("b","",t.value());t.icon?.()&&o.append(" ",jm(t.icon())),n.append(_t("span","v",null,[s,o,a]))}return n});this.root.replaceChildren(...e),this.onRender?.()}},Ga=class{constructor(){this.el=Ze("hud"),this.pops=Ze("h-pops"),this.last={}}set(e,t){this.last[e]!==t&&(this.last[e]=t,Ze(e).textContent=t)}show(e){this.el.hidden=!e}reset(e){this.last={},this.pops.replaceChildren(),Ze("h-swag-l").textContent=le("swag"),Ze("h-clock").hidden=e==="free",Ze("h-clock").classList.remove("warn"),Ze("h-giftbox").classList.remove("done"),Ze("h-combo").classList.remove("on"),Ze("h-items").replaceChildren(),this.hint(null),this.swag(0,!1)}setScore(e){this.set("h-score",Dt(e))}setCookies(e){this.set("h-cookies",String(e))}setGifts(e,t){this.set("h-gifts",String(e)),this.set("h-quota",t?"/ "+t:""),Ze("h-giftbox").classList.toggle("done",t>0&&e>=t)}setClock(e,t){this.set("h-clock",e),Ze("h-clock").classList.toggle("warn",t)}swag(e,t){Ze("h-swag").style.width=Math.round(e*100)+"%",Ze("h-swag").parentElement.parentElement.classList.toggle("on",t)}combo(e,t,i,n){let s=Ze("h-combo");if(e<=0)return s.classList.remove("on");s.classList.add("on"),this.set("h-mult","\xD7"+t),this.set("h-pot",Dt(e)),Ze("h-ctime").style.width=Math.round(i*100)+"%",n&&(s.classList.remove("bump"),s.offsetWidth,s.classList.add("bump"))}pop(e,t="",i=""){let n=_t("div","pop "+t,e);i&&n.appendChild(_t("small","",i)),this.pops.appendChild(n),setTimeout(()=>n.remove(),1300),this.pops.children.length>5&&this.pops.firstChild.remove()}zone(e,t){let i=Ze("h-zone");i.children[0].textContent=e,i.children[1].textContent=t,i.classList.remove("on"),i.offsetWidth,i.classList.add("on")}hint(e){let t=Ze("h-hint");this.last.hint!==e&&(this.last.hint=e,e&&(t.textContent=e),t.classList.toggle("on",!!e))}items(e){let t=e.join("|");this.last.items!==t&&(this.last.items=t,Ze("h-items").replaceChildren(...e.map(i=>_t("div","",i))))}count(e,t=!1){let i=Ze("count");i.textContent=e??"",i.classList.remove("tick"),i.classList.toggle("word",t),e!=null&&(i.offsetWidth,i.classList.add("tick"))}lines(e){Ze("lines").style.opacity=e.toFixed(2)}result(e){Ze("result").hidden=!1;let t=Ze("r-rank");t.textContent=e.rank,t.classList.toggle("fail",e.fail),Ze("r-title").textContent=e.title,Ze("r-desc").textContent=e.desc||"",Ze("r-rows").replaceChildren(...e.rows.map(([i,n])=>_t("div","",null,[_t("dt","",i),_t("dd","",n)]))),Ze("r-total-l").textContent=le("r_total"),Ze("r-total").textContent=Dt(e.total),Ze("r-new").textContent=e.record?le("newrec"):""}};var jc={KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0],KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1]},qm=60,xd=(r,e)=>(Math.round(Math.atan2(e,r)/(Math.PI/4))+8)%8,Wa=class{constructor(e,t){this.stick={x:0,y:0},this.events=[],this.grab=!1,this.enabled=!1,this.viz=t,this.keys=new Set,this.fresh=new Set,this.tapped=new Set,this.trickAt=0,this.oct=-1,this.air=!1,this.ptr=new Map,this.stickId=null,this.extraHold=0,this.touch=null,this.usesKeys=!matchMedia("(pointer: coarse)").matches;let i=()=>Math.max(46,Math.min(innerWidth,innerHeight)*.11);e.addEventListener("pointerdown",s=>{if(!this.enabled)return;s.pointerType==="touch"&&(this.usesKeys=!1),e.setPointerCapture?.(s.pointerId);let a={x0:s.clientX,y0:s.clientY,x:s.clientX,y:s.clientY,ox:s.clientX,oy:s.clientY,t:performance.now()};this.ptr.set(s.pointerId,a),this.stickId===null?(this.stickId=s.pointerId,this.showViz(a)):(this.extraHold++,this.events.push({type:"jump"}))}),e.addEventListener("pointermove",s=>{let a=this.ptr.get(s.pointerId);if(!a||(a.x=s.clientX,a.y=s.clientY,s.pointerId!==this.stickId))return;let o=i(),l=a.x-a.ox,c=a.y-a.oy,h=Math.hypot(l,c);h>o&&(a.ox+=l/h*(h-o),a.oy+=c/h*(h-o),l=a.x-a.ox,c=a.y-a.oy),this.touch={x:l/o,y:-c/o},this.showViz(a)});let n=s=>{let a=this.ptr.get(s.pointerId);a&&(this.ptr.delete(s.pointerId),s.pointerId===this.stickId?(this.enabled&&performance.now()-a.t<220&&Math.hypot(a.x-a.x0,a.y-a.y0)<16&&this.events.push({type:"jump"}),this.stickId=null,this.touch=null,this.viz.style.opacity=0):this.extraHold=Math.max(0,this.extraHold-1))};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),addEventListener("keydown",s=>{s.repeat||(this.keys.add(s.code),(s.code==="Escape"||s.code==="KeyP")&&this.events.push({type:"pause"}),this.enabled&&(jc[s.code]&&(this.usesKeys=!0,this.air&&(this.fresh.add(s.code),this.tapped.add(s.code),this.trickAt=performance.now()+qm)),s.code==="Space"&&this.events.push({type:"jump"}),(s.code.startsWith("Arrow")||s.code==="Space")&&s.preventDefault()))}),addEventListener("keyup",s=>{this.keys.delete(s.code),this.fresh.delete(s.code)}),addEventListener("blur",()=>this.keys.clear())}showViz(e){let t=this.viz;t.style.opacity=1,t.style.left=e.ox+"px",t.style.top=e.oy+"px",t.firstElementChild.style.transform=`translate(${e.x-e.ox}px, ${e.y-e.oy}px)`}setAir(e){if(e===this.air)return;this.air=e,this.fresh.clear(),this.tapped.clear(),this.trickAt=0;let t=this.touch;this.oct=e&&t&&Math.hypot(t.x,t.y)>.5?xd(t.x,t.y):-1}poll(){let e=this.keys,t=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),i=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0);if(this.touch&&(t=Math.abs(this.touch.x)<.12?0:this.touch.x,i=Math.abs(this.touch.y)<.34?0:this.touch.y),this.stick.x=rt(t,-1,1),this.stick.y=rt(i,-1,1),this.grab=e.has("Space")||this.extraHold>0,this.air){if(this.trickAt&&performance.now()>=this.trickAt){this.trickAt=0;let o=0,l=0;for(let c of new Set([...this.fresh,...this.tapped]))o+=jc[c][0],l+=jc[c][1];this.tapped.clear(),(o||l)&&this.events.push({type:"trick",n:xd(o,l)})}let s=this.touch,a=s?Math.hypot(s.x,s.y):0;if(a<.3)this.oct=-1;else if(a>.55){let o=Math.atan2(s.y,s.x)/(Math.PI/4),l=(Math.round(o)+8)%8;l!==this.oct&&Math.abs(o-Math.round(o))<.38&&(this.oct=l,this.events.push({type:"trick",n:l}))}}let n=this.events;return this.events=[],n}reset(){this.events.length=0,this.ptr.clear(),this.fresh.clear(),this.tapped.clear(),this.trickAt=0,this.stickId=null,this.touch=null,this.extraHold=0,this.viz.style.opacity=0}};var _d="ayaz-rush-v1",qc={v:2,cookies:0,boards:["classic"],board:"classic",lang:"ru",track:0,mode:"delivery",scores:{delivery:[],free:[],trick:[]}},Xa=class{constructor(){this.data=structuredClone(qc);try{let e=localStorage.getItem(_d);if(e){let t=JSON.parse(e);this.data={...this.data,...t,v:qc.v},t.v!==qc.v&&(this.data.track=0)}this.data.mand&&(this.data.cookies+=this.data.mand),delete this.data.mand}catch{}}write(){try{localStorage.setItem(_d,JSON.stringify(this.data))}catch{}}addScore(e,t,i){let n=this.data.scores[e],s=n.length?n[0].score:0;return n.push({score:t,rank:i,date:new Date().toISOString().slice(0,10)}),n.sort((a,o)=>o.score-a.score),n.length=Math.min(n.length,5),this.write(),t>s}};var Ym=r=>r*r*(3-2*r),yd=yn.map(({axis:[r,e,t]})=>{let i=Math.hypot(r,e,t);return[r/i,e/i,t/i]}),ja=class{constructor(e){this.on=e,this.reset(20)}reset(e){this.d=e,this.x=xt(e),this.y=Di(this.x,e),this.vx=0,this.v=0,this.vy=0,this.grounded=!0,this.airT=0,this.trick=null,this.queued=-1,this.airTricks=[],this.axis=yd[0],this.angle=0,this.grabHeld=!1,this.grabbing=!1,this.grabT=0,this.armT=-1,this.launchQ=0,this.ramp=null,this.crashT=0,this.invuln=0,this.lean=0,this.offPiste=!1,this.onRamp=null,this.brake=0,this.crouch=0}jump(){if(!this.grounded||this.crashT>0)return!1;let e=this.v*lt.launchWindow;return ur(this.x,this.d)||ur(this.x,this.d+e*.5)||ur(this.x,this.d+e)?(this.armT=0,!0):(this.vy+=lt.ollie,this.leave(null),this.on.jump(),!0)}tryTrick(e){this.grounded||this.crashT>0||(this.trick?this.queued=e:this.start(e))}start(e){this.trick={n:e,t:0,dur:vt.dur[yn[e].kind],grab:this.grabHeld},this.axis=yd[e],this.angle=0,this.on.trickStart(e)}leave(e){this.grounded=!1,this.airT=0,this.airTricks=[],this.grabT=0,this.ramp=e}crash(){this.crashT=lt.crashTime,this.invuln=lt.crashTime+lt.invulnTime,this.v=Math.min(this.v,8),this.vx*=.3,this.trick=null,this.queued=-1,this.grabbing=!1,this.angle=0,this.armT=-1}update(e,t,i){let n=i.base;this.invuln>0&&(this.invuln-=e);let s=t.x,a=t.y;if(this.crashT>0&&(this.crashT-=e,s=a=0),(i.stop||!this.grounded)&&(s=0),this.grounded){let f=n*(1+(a>0?lt.accelBoost*a:lt.brakeCut*a)),p=a<0?2.6:.95;this.offPiste&&(f*=.62,p=1.6),this.crashT>0&&(f=7,p=3),i.stop&&(f=0,p=1.5),this.v=Rt(this.v,f,p,e),i.stop&&this.v<.6&&(this.v=0)}this.brake=this.grounded&&this.crashT<=0?i.stop?rt(this.v/12,0,1):rt(-a,0,1):0,this.crouch=this.grounded?rt(a,0,1):0;let o=Ju(this.d)*this.v*lt.carry,l=lt.maxLateral*i.turn*rt(this.v/14,.25,1);this.vx=Rt(this.vx,s*l+o,this.grounded?9:2,e),this.lean=rt((this.vx-o)/lt.maxLateral,-1,1),this.x+=this.vx*e,this.d+=this.v*e;let c=this.x-xt(this.d),h=Ct(this.d);this.offPiste=Math.abs(c)>h+.5;let u=h+3.5;Math.abs(c)>u&&(this.x=xt(this.d)+Math.sign(c)*u,this.vx=0);let d=Di(this.x,this.d);if(this.grounded){let f=lt.gravity,p=ur(this.x,this.d);p&&(this.onRamp=p),this.armT>=0&&(this.armT+=e);let v=this.y+this.vy*e-.5*f*e*e;if(d<v-.03){let m=this.onRamp&&!p&&this.d-(this.onRamp.d+this.onRamp.len)<3?this.onRamp:null;if(this.launchQ=0,m){let g=We(this.x,this.d+.5)-We(this.x,this.d-.5),x=1.6*m.h/m.len*Math.min(this.v,lt.rampSpeed);this.vy=g*this.v+(x+lt.rampPop)*i.air,this.armT>=0&&(this.launchQ=this.armT<=.16?2:1,this.vy+=lt.perfectLaunch*(this.launchQ===2?1:.5))}this.armT=-1,this.onRamp=null,this.y=m?this.y+this.vy*e:v,m||(this.vy-=f*e),this.leave(m),m&&this.on.launch(m,this.launchQ)}else{let m=rt((d-this.y)/e,-60,14);this.vy=this.vy+(m-this.vy)*.6,this.y=d,this.armT>.5&&(this.armT=-1),p||(this.onRamp=null)}}else{this.airT+=e,this.vy-=(this.ramp?lt.airGravity:lt.gravity)*e,this.y+=this.vy*e;let f=this.trick;if(f){f.t+=e,f.grab||=this.grabHeld;let p=Math.min(1,f.t/f.dur);this.angle=Ym(p)*Gu,p>=1&&this.finishTrick()}this.grabbing=this.grabHeld&&this.airT>.12,this.grabbing&&!this.trick&&(this.grabT+=e),this.y<=d&&this.land(d)}}finishTrick(){let e=this.trick;this.trick=null,this.angle=0;let t=yn[e.n].id+(e.grab?"+":""),i=this.airTricks.filter(n=>n===t).length;if(this.airTricks.push(t),this.on.trick(yn[e.n],e.grab,i,this.airTricks.length),this.queued>=0){let n=this.queued;this.queued=-1,this.start(n)}}land(e){this.y=e,this.grounded=!0,this.grabbing=!1;let t=this.trick,i=!1;this.queued=-1,t&&(t.t/t.dur>=vt.landGrace?this.finishTrick():i=!0),this.trick=null,this.queued=-1,this.angle=0,this.vy=(Di(this.x,this.d+.5)-e)*2*this.v,this.on.land({airT:this.airT,tricks:this.airTricks,grabT:this.grabT,launchQ:this.launchQ,ramp:this.ramp,bail:i}),this.launchQ=0,this.ramp=null}};var Zm=new Ae().makeScale(0,0,0),Md=[4,2,1,6,3,0,5,7],bd={callbacks(){return{jump:()=>{this.audio.sfx("jump"),this.fx.puff(this.player.x,this.player.y,-this.player.d,6,.5)},launch:(r,e)=>{this.audio.sfx("launch",e),this.shake=Math.max(this.shake,.3),e&&(this.hud.pop(le(e===2?"launch2":"launch1"),"gold"),this.comboAdd(e===2?vt.perfectLaunch:vt.perfectLaunch/2,!1))},trickStart:()=>this.audio.sfx("whoosh"),trick:(r,e,t,i)=>{let n=this.run,s=Math.round((vt.pts[r.kind]+(e?vt.grab:0))*vt.repeat[Math.min(t,2)]);this.comboAdd(s,t===0),this.hud.pop(le("tk_"+r.id)+(e?" + "+le("t_grab"):""),t?"":"gold","+"+Dt(s)),this.audio.sfx("trick",i),this.gainSwag(Ui.gain.trick),n.bestTrick=Math.max(n.bestTrick,s),n.tricks++,n.firstTrick=!0,this.player.ramp&&this.sendGift()},land:r=>{let e=this.player;if(r.airT<.14)return;if(r.bail)return this.hud.pop(le("bail"),"red"),this.wipeout();let t=rt(r.airT/1.6,0,1);this.audio.sfx("land",t),this.fx.puff(e.x,e.y,-e.d,8+t*16,.6+t*.6),this.shake=Math.max(this.shake,.25+t*.5);let i=new Set(r.tricks).size,n=0;r.airT>.55&&(n+=Math.round(r.airT*vt.airPerSec)),r.grabT>.2&&(n+=Math.round(r.grabT*vt.grabPerSec)),n+=vt.variety[Math.min(i,vt.variety.length-1)],(r.tricks.length||r.grabT>.2)&&(this.hud.pop(i>1?le("line",{n:i}):le("clean"),i>1?"gold big":"","+"+Dt(n)),this.audio.sfx("clean",r.tricks.length)),n&&this.comboAdd(n,!1)}}},addScore(r){let e=this.run;e.score+=r*(e.x2>0?2:1)*(e.swagT>0?2:1)},comboAdd(r,e=!0){let t=this.run;t.pot+=r,e&&(t.mult=Math.min(vt.maxMult,t.mult+1)),t.mult=Math.max(1,t.mult),t.comboT=vt.comboHold,t.bump=!0},bank(){let r=this.run;if(r.pot<=0)return;let e=r.pot*r.mult;this.addScore(e),r.bestCombo=Math.max(r.bestCombo,e),r.mult>1&&(this.hud.pop("+"+Dt(e),"big gold",le("banked")),this.audio.sfx("bank")),r.pot=0,r.mult=0},gainSwag(r){let e=this.run;e.swagT>0||(e.swag=Math.min(1,e.swag+r),e.swag>=1&&(e.swagT=Ui.duration,this.audio.sfx("swag"),this.hud.pop(le("swagon"),"big red"),this.music.setMode(!1,!0)))},wipeout(){let r=this.run,e=this.player;e.crash(),r.pot=0,r.mult=0,r.crashes++,this.audio.sfx("crash"),this.shake=1,this.fx.puff(e.x,e.y,-e.d,30,1.3);let t=Math.min(5,r.cookies);r.cookies-=t,t&&this.fx.sparkle(e.x,e.y+1,-e.d,.9,.65,.3,t*4,1.2)},collide(r){let e=this.player,t=this.run,i=e.y-We(e.x,e.d);for(let n of this.world.near(e.d,6,6))for(let s of n.colliders){if(s.dead)continue;let a=Math.abs(e.x-s.x),o=Math.abs(e.d-s.d);if(a<s.rx+.25&&o<s.rd+.3&&i<s.h){if(e.invuln>0)continue;s.mesh&&(s.dead=!0,s.mesh.visible=!1,this.fx.puff(s.x,s.y+1,-s.d,26,1.2)),t.shield?(t.shield=!1,e.invuln=.9,this.audio.sfx("smash"),this.hud.pop(le("shield"),"gold"),this.fx.sparkle(e.x,e.y+1,-e.d,1,1,1,20,1.3)):this.wipeout();continue}!s.near&&r<s.d&&e.d>=s.d&&e.crashT<=0&&(s.near=!0,a<s.rx+.4?!e.grounded&&!e.ramp&&(this.comboAdd(Mi.jumpOver),this.hud.pop(le("over"),"","+"+Mi.jumpOver),this.gainSwag(Ui.gain.over)):a<s.rx+1.8&&e.grounded&&e.v>15&&(this.comboAdd(Mi.nearMiss,!1),this.hud.pop(le("near"),"","+"+Mi.nearMiss),this.audio.sfx("near"),this.gainSwag(Ui.gain.near)))}},pickups(){let r=this.player,e=this.run,t=e.magnet>0||e.swagT>0?7:1.9;for(let i of this.world.near(r.d,8,12)){let n=!1;for(let s of i.cookies){if(s.taken)continue;let a=s.x-r.x,o=s.y-(r.y+.9),l=s.d-r.d;a*a+o*o*.5+l*l>t*t||(s.taken=n=!0,i.cookieMesh.setMatrixAt(s.k,Zm),e.cookies++,this.addScore(Mi.cookie),this.audio.sfx("cookie"),this.fx.sparkle(s.x,s.y,-s.d,1,.8,.45,5,.7))}n&&(i.cookieMesh.instanceMatrix.needsUpdate=!0);for(let s of i.powerups){if(s.taken)continue;let a=s.x-r.x,o=s.y-(r.y+.9),l=s.d-r.d;a*a+o*o*.5+l*l>5||(s.taken=!0,s.mesh.visible=!1,s.type==="milk"?e.shield=!0:s.type==="magnet"?e.magnet=10:e.x2=10,this.audio.sfx("power"),this.hud.pop(le("i_"+s.type),"gold"),this.fx.sparkle(s.x,s.y,-s.d,1,.85,.3,24,1.4))}}},sendGift(){let r=this.run,e=this.player,t=null;for(let n of this.world.near(e.d,0,130))for(let s of n.houses)s.d<e.d+14||s.d>e.d+130||(!t||s.got<t.got||s.got===t.got&&s.d<t.d)&&(t=s);let i=this.gifts.find(n=>!n.on)||this.gifts[0];if(i.on=!0,i.t=0,i.house=t,i.from.set(e.x,e.y+1.4,-e.d),t)t.got++,i.to.copy(t.porch);else{let n=e.d+90,s=r.gifts%2?1:-1,a=xt(n)+s*(Ct(n)+20);i.to.set(a,We(a,n)+1,-n)}i.dur=rt(i.from.distanceTo(i.to)/75,.55,1.3),i.mesh.visible=!0,r.throwAnim=0,r.throwSide=i.to.x<e.x?-1:1,r.gifts++,this.addScore(Mi.gift),this.gainSwag(Ui.gain.gift),this.audio.sfx("throw"),r.quota&&r.gifts===r.quota&&(this.hud.pop(le("quota_done"),"big gold"),this.audio.sfx("bank"))},updateGifts(r){for(let e of this.gifts){if(!e.on)continue;e.t+=r/e.dur;let t=Math.min(1,e.t);if(e.mesh.position.lerpVectors(e.from,e.to,t),e.mesh.position.y+=Math.sin(t*Math.PI)*7*e.dur,e.mesh.rotation.set(t*9,t*7,0),t<1)continue;e.on=!1,e.mesh.visible=!1;let i=e.house;if(!i)continue;i.cheer=1.4,this.fx.confetti(i.porch.x,i.porch.y+1,i.porch.z,30),this.audio.sfx("deliver",1);let n=le("thanks");i.got===1&&this.hud.pop(n[this.run.gifts%n.length],"small")}},updateHints(){let r=this.run,e=this.player,t=this.input.usesKeys?"_k":"",i=null;if(this.modeId==="delivery"){let n=e.d;n<62?i=le("h_steer"+t):n<112&&e.grounded?i=le("h_jump"+t):n<200&&!e.grounded?i=le("h_trick"+t):n>=170&&n<250?i=le("h_gift"):n>=250&&n<420?i=le(e.grounded?"h_combo"+t:"h_land"):n>=420&&n<520?i=le("h_speed"+t):n>=520&&n<640&&(i=le("h_goal",{q:r.quota})),this.slow=n>100&&n<200&&!e.grounded&&!r.firstTrick}else r.t<4?i=le("h_steer"+t):r.t<9?i=le("h_trick"+t):r.t<13&&(i=le(this.modeId==="free"?"h_free":"h_trickmode"));this.hud.hint(this.state==="play"?i:null)},timeToLand(){let r=this.player,e=r.ramp?lt.airGravity:lt.gravity;for(let t=.05;t<4;t+=.05)if(r.y+r.vy*t-.5*e*t*t<=Di(r.x+r.vx*t,r.d+r.v*t))return t;return 4},autopilot(r){let e=this.player,t=$u(e.d,70),i=t?t.x:xt(e.d+14)+Math.sin(e.d/37)*5;for(let n of this.world.near(e.d,0,34))for(let s of n.colliders){let a=s.d-e.d;s.dead||a<0||a>30||Math.abs(s.x-i)<s.rx+2.2&&(i=s.x+(i>=s.x?1:-1)*(s.rx+2.6))}if(r.x=rt((i-e.x)/4,-1,1),r.y=.4,e.grounded&&e.onRamp&&e.armT<0&&e.onRamp.d+e.onRamp.len-e.d<3&&e.jump(),!e.grounded&&!e.trick&&e.airT>.1){let n=Md[e.airTricks.length%Md.length];e.grabHeld=e.airTricks.length%3===2,this.timeToLand()>vt.dur[2]+.12&&e.tryTrick(n)}}};function Sd(r,e,t,i=8){let n=[];for(let s=0;s<i;s++){let a=new Le(e,t);a.visible=!1,a.scale.setScalar(2),r.add(a),n.push({mesh:a,on:!1,t:0,dur:.5,house:null,from:new S,to:new S})}return n}var Jm=["D","C","B","A","S"],Km=[[1,.35,.25],[1,.8,.25],[.4,.9,.55],[.4,.7,1],[1,.5,.85]],qa=new S,$m=new S,ss=class{constructor(e){Object.assign(this,e),this.player=new ja(this.callbacks()),this.gifts=Sd(this.scene,this.world.proto.gift,this.world.matGlow),this.state="title",this.modeId=this.save.data.mode,this.run=this.blankRun(),this.shake=0,this.slow=!1,this.orbit=.6,this.cam={x:0,y:0,lookY:0,fov:62},this.auto=!1,this.sprayAcc=0,this.trailD=0,this.onState=()=>{}}blankRun(){return{t:0,timeLeft:0,score:0,cookies:0,gifts:0,quota:0,pot:0,mult:0,comboT:0,bump:!1,swag:0,swagT:0,shield:!1,magnet:0,x2:0,bestTrick:0,bestCombo:0,tricks:0,crashes:0,zone:-1,throwAnim:-1,throwSide:1,firstTrick:!1,endT:0,fireT:0,reason:"",lastSec:-1}}board(){return kt.find(e=>e.id===this.save.data.board)||kt[0]}setState(e){this.state=e,this.input.enabled=e==="play",e!=="play"&&this.input.reset(),this.onState(e)}enterTitle(e=this.modeId){this.modeId=e,this.world.reset(e,1,22),this.player.reset(22),this.trail.clear(),this.sky.blend(Jt[e].palette,Jt[e].palette,0),this.hud.show(!1),this.hud.count(null),this.hud.lines(0),this.audio.silenceRide(),this.music.setMode(!0),this.snap=!0,this.setState("title")}start(e=this.modeId){let t=Jt[e];this.modeId=e;let i=e==="delivery"?2027:1+Math.floor(Math.random()*1e6);this.world.reset(e,i,20),this.player.reset(20),this.trail.clear(),this.gifts.forEach(s=>(s.on=!1,s.mesh.visible=!1));let n=this.run=this.blankRun();n.timeLeft=t.time,n.quota=t.quota||0,this.sky.blend(t.palette,t.palette,0),this.hud.reset(e),this.hud.show(!0),this.music.setMode(!1),this.countT=0,this.countN=4,this.setState("count"),this.hud.hint(e==="delivery"?le("h_goal",{q:n.quota}):le(e==="free"?"h_free":"h_trickmode")),this.syncHud(0)}togglePause(){this.state==="play"||this.state==="count"?(this.resumeTo=this.state,this.audio.silenceRide(),this.audio.setCutoff(700),this.setState("pause")):this.state==="pause"&&(this.audio.setCutoff(18e3),this.setState(this.resumeTo))}update(e){let t=this.input.poll();for(let s of t)s.type==="pause"&&this.togglePause();let i=this.run,n=this.player;this.state==="count"&&(this.countT-=e,this.countT<=0&&(this.countN--,this.countT=.72,this.countN>0?(this.hud.count(String(this.countN)),this.audio.sfx("count")):(this.hud.count(le("go"),!0),this.audio.sfx("go"),this.setState("play")))),(this.state==="play"||this.state==="finish")&&this.step(e*(this.slow?.45:1),t),this.state!=="pause"&&(this.world.update(n.d,e),this.fx.update(e,this.camera,this.viewH||innerHeight),this.updateGifts(e),this.rider.update(e,this.riderState()),this.updateCamera(e),this.sky.update(this.camera,$m.set(n.x,n.y,-n.d-26)),this.trail.update()),i.bump=!1}step(e,t){let i=this.run,n=this.player,s=Jt[this.modeId],a=this.state==="play",o={x:this.input.stick.x,y:this.input.stick.y};if(a){for(let p of t)p.type==="jump"?n.jump():p.type==="trick"&&n.tryTrick(p.n);n.grabHeld=this.input.grab,this.auto&&this.autopilot(o)}else o.x=o.y=0;let l=fr(n.d,this.modeId);l!==i.zone&&(i.zone>=0&&a&&(this.hud.zone(le("zone")+" "+(l+1),le("z_"+cr[l].id)),this.audio.sfx("zone")),i.zone=l);let c=this.board(),h={base:cr[l].base*c.speed*(i.swagT>0?Ui.speed:1),turn:c.turn,air:c.air,stop:!a},u=n.d,d=e>.021?2:1;for(let p=0;p<d;p++){let v=n.d;n.update(e/d,o,h),a&&this.collide(v)}if(this.speedN=rt(n.v/42,0,1),a){if(i.t+=e,this.addScore((n.d-u)*Mi.perMeter),this.pickups(),this.input.setAir(!n.grounded),i.pot>0&&n.grounded&&(i.comboT-=e,i.comboT<=0&&this.bank()),i.magnet-=e,i.x2-=e,i.swagT>0&&(i.swagT-=e,i.swagT<=0&&(i.swag=0,this.music.setMode(!1,!1)),this.fx.sparkle(n.x,n.y+.3,-n.d+.6,1,.75,.25,1,.5)),s.time){i.timeLeft-=e;let p=Math.ceil(i.timeLeft);p!==i.lastSec&&p<=10&&p>0&&this.audio.sfx("tick"),i.lastSec=p,i.timeLeft<=0&&this.finishRun("time")}n.d>=s.len&&this.finishRun("line"),this.updateHints(),s.palette==="dusk"&&this.sky.blend("dusk","night",Sa(.2,.92,n.d/s.len))}else{if(i.endT+=e,i.fireT-=e,i.win&&i.fireT<=0){i.fireT=.3+Math.random()*.35;let p=Km[Math.floor(Math.random()*5)];this.fx.firework(n.x+(Math.random()-.5)*70,n.y+22+Math.random()*22,-n.d-50-Math.random()*60,...p),this.audio.sfx("firework")}i.endT>(i.win?4.6:2.6)&&this.showResult()}i.throwAnim>=0&&(i.throwAnim+=e/.4,i.throwAnim>1&&(i.throwAnim=-1));let f=Math.abs(n.lean);if(n.grounded&&(f>.3||n.brake>.2)&&n.v>6)for(this.sprayAcc+=e*40*Math.max(f,n.brake);this.sprayAcc>1;)this.sprayAcc-=1,this.fx.spray(n.x,n.y,-n.d,-Math.sign(n.lean||1),.4+this.speedN*.8);n.d-this.trailD>.45&&(this.trailD=n.d,this.trail.push(n.x,We(n.x,n.d)+.05,-n.d,1,0,.19,n.grounded&&!n.onRamp)),this.audio.ride(this.speedN,f,n.grounded,n.brake),this.hud.lines(rt((n.v-30)/12,0,1)*.42+(i.swagT>0?.2:0)),this.syncHud(e)}syncHud(){let e=this.run,t=Jt[this.modeId],i=this.hud;if(i.setScore(e.score),i.setCookies(e.cookies),i.setGifts(e.gifts,e.quota),this.modeId==="delivery"){let s=Math.min(t.time,Math.max(0,Math.floor(t.time-e.timeLeft))),a=57+Math.floor(s/60);i.setClock(a>=60?"00:00:00":`23:${a}:${String(s%60).padStart(2,"0")}`,e.timeLeft<=15)}else if(t.time){let s=Math.max(0,Math.ceil(e.timeLeft));i.setClock(`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`,s<=10)}i.swag(e.swagT>0?e.swagT/Ui.duration:e.swag,e.swagT>0),i.combo(e.pot,e.mult,rt(e.comboT/vt.comboHold,0,1),e.bump);let n=[];e.shield&&n.push(le("i_milk")),e.magnet>0&&n.push(le("i_magnet")+" "+Math.ceil(e.magnet)),e.x2>0&&n.push(le("i_x2")+" "+Math.ceil(e.x2)),i.items(n)}finishRun(e){if(this.state!=="play")return;let t=this.run;this.bank(),t.reason=e,t.endT=0;let i=this.modeId==="delivery";t.win=!i||e==="line"&&t.gifts>=t.quota,this.slow=!1,this.hud.hint(null),this.setState("finish"),this.audio.sfx(t.win?"win":e==="time"&&i?"toll":"fail"),t.win&&i&&this.fx.confetti(this.player.x,this.player.y+4,-this.player.d-4,80)}showResult(){let e=this.run,t=Jt[this.modeId],i=this.modeId==="delivery",n=!e.win,s=i&&!n?Math.round(e.timeLeft*Mi.timeBonus):0,a=Math.round(e.score+s),o=n?"?":Jm[t.ranks.filter(d=>a>=d).length];this.save.data.cookies+=e.cookies;let l=!n&&this.save.addScore(this.modeId,a,o);n&&this.save.write();let c=[];(i||e.gifts)&&c.push([le("r_gifts"),i?`${e.gifts} / ${e.quota}`:String(e.gifts)]),c.push([le("r_combo"),Dt(e.bestCombo)],[le("r_tricks"),Dt(e.bestTrick)],[le("r_cookies"),"+"+e.cookies]),i&&!n&&c.push([le("r_time"),"+"+Dt(s)]);let h=le(i?"win":this.modeId==="free"?"done_free":"done_trick"),u="";if(n){let d=e.reason==="time"?"lose_time":"lose_gifts";h=le(d),u=le(d+"_d",{q:e.quota,n:e.gifts})}this.hud.show(!1),this.hud.lines(0),this.hud.result({rank:o,fail:n,title:h,desc:u,rows:c,total:a,record:l}),this.audio.silenceRide(),this.music.setMode(!0),this.setState("result")}riderState(){let e=this.player,t=this.run,i=this.state==="title"||this.state==="count",n=this.state==="result"||this.state==="finish"&&e.v<2,s=Di(e.x,e.d);return{x:e.x,y:e.y,z:-e.d,ground:We(e.x,e.d),yaw:-Math.atan2(e.vx,Math.max(8,e.v)),slope:e.grounded?Math.atan((Di(e.x,e.d+.7)-s)/.7):rt(Math.atan2(e.vy,Math.max(8,e.v))*.45,-.5,.5),lean:e.lean,crouch:e.crouch,brake:i?0:e.brake,air:!e.grounded,axis:e.axis,angle:e.angle,tuck:!!e.trick&&yn[e.trick.n].kind>0,grab:e.grabbing,throwT:t.throwAnim,throwSide:t.throwSide,crash:rt(e.crashT/lt.crashTime,0,1),victory:n&&t.win,idle:i||n&&!t.win,speedN:this.speedN||0,hidden:e.invuln>0&&e.crashT<=0&&Math.floor(performance.now()/70)%2===0}}updateCamera(e){let t=this.player,i=this.cam,n=this.camera,s=this.state==="title"||this.state==="result"||this.state==="finish"&&t.v<5;if(s){let a=this.state==="title",o=innerWidth>innerHeight;this.orbit+=e*(a?.16:.3);let l=a?2.05+Math.sin(this.orbit)*.3:this.orbit,c=a?o?5.4:8:7,h=t.x+Math.sin(l)*c,u=-t.d+Math.cos(l)*c,d=a?We(h,-u)+.8:Math.max(t.y+1.7,We(h,-u)+1.2),f=this.snap?1/0:3;this.snap=!1,n.position.x=Rt(n.position.x,h,f,e),n.position.y=Rt(n.position.y,d,f,e),n.position.z=Rt(n.position.z,u,f,e),i.fov=Rt(i.fov,50,3,e);let p=o?1.5:0;qa.set(t.x-Math.cos(l)*p,t.y+(o?1.25:a?.3:1.6),-t.d+Math.sin(l)*p),i.x=n.position.x,i.y=n.position.y,i.lookY=qa.y}else{let a=this.speedN||0,o=t.grounded?0:Math.max(0,t.y-We(t.x,t.d));i.back=Rt(i.back||7.6,7.6-a*.8+Math.min(2.2,o*.2),3,e);let l=t.d-i.back;i.x=Rt(i.x,t.x-t.vx*.1,6,e),i.y=Rt(i.y,t.y+3.5-o*.2,t.grounded?9:5,e),i.y=Math.max(i.y,We(i.x,l)+1.5);let c=t.grounded?.5:.7;i.lookY=Rt(i.lookY,(t.y+1.3)*c+(We(t.x,t.d+20)+2.2)*(1-c),7,e),i.fov=Rt(i.fov,60+a*22+(this.run.swagT>0?6:0),4,e),this.shake=Rt(this.shake,0,7,e);let h=this.shake*.3;n.position.set(i.x+(Math.random()-.5)*h,i.y+(Math.random()-.5)*h,-l),qa.set(t.x+t.vx*.2,i.lookY,-(t.d+20))}n.fov=i.fov,n.updateProjectionMatrix(),n.lookAt(qa),s||n.rotateZ(-t.lean*.05)}};Object.assign(ss.prototype,bd);var Qt=r=>document.getElementById(r),Qm={ru:"\u0420\u0443\u0441\u0441\u043A\u0438\u0439",kk:"\u049A\u0430\u0437\u0430\u049B\u0448\u0430",en:"English"},Ya=(r,e,t)=>(e+t+r)%r;function wd(r){let{save:e,audio:t,music:i,rider:n}=r,s=e.data,a=M=>t.sfx(M),o=new mr(Qt("menu"),a),l=new mr(Qt("pmenu"),a),c=new mr(Qt("rmenu"),a),h=!1,u="",d=Math.max(0,kt.findIndex(M=>M.id===s.board)),f=()=>s.boards.includes(kt[d].id),p=M=>{s.mode=Ea[Ya(Ea.length,Ea.indexOf(s.mode),M)],e.write(),r.enterTitle(s.mode)},v=M=>{s.track=Ya(rs.length,s.track,M),e.write(),i.start(s.track)},m=M=>{d=Ya(kt.length,d,M),u="",n.setBoard(kt[d]),f()&&(s.board=kt[d].id,e.write())},g=()=>{let M=kt[d];if(!f()){if(s.cookies<M.price)return u=le("poor"),a("deny");s.cookies-=M.price,s.boards.push(M.id),s.board=M.id,e.write(),a("buy")}},x=M=>{s.lang=Ha[Ya(Ha.length,Ha.indexOf(s.lang),M)],e.write(),Va(s.lang)},_=()=>{d=Math.max(0,kt.findIndex(M=>M.id===s.board)),n.setBoard(r.board()),r.start(s.mode)};o.set([{main:!0,label:()=>le("play"),enter:_},{label:()=>le("mode"),value:()=>le("m_"+s.mode),left:()=>p(-1),right:()=>p(1),enter:_},{label:()=>le("music"),value:()=>rs[s.track].name,left:()=>v(-1),right:()=>v(1)},{label:()=>le("board"),value:()=>le("b_"+kt[d].id)+(f()?"":" \xB7 "+kt[d].price),icon:()=>f()?null:"i-cookie",left:()=>m(-1),right:()=>m(1),enter:g,tap:()=>f()?m(1):g()},{label:()=>le("records"),enter:()=>h=!h},{label:()=>le("lang"),value:()=>Qm[s.lang],left:()=>x(-1),right:()=>x(1)}]),o.onRender=()=>{Qt("t-sub").textContent=le("sub"),Qt("t-cookies").textContent=Dt(s.cookies);let M=o.sel===3;Qt("t-desc").textContent=M?u||le("bd_"+kt[d].id)+(f()?"":" "+le("buy")+": Enter."):le("d_"+s.mode);let C=Qt("t-records");if(C.hidden=!h,h){let D=s.scores[s.mode];C.replaceChildren(...D.length?D.map((N,z)=>_t("li","",null,[_t("span","",`${z+1}. ${N.rank}`),_t("span","",Dt(N.score)),_t("span","",N.date)])):[_t("li","",le("none"))])}};let y=()=>{n.setBoard(r.board()),r.enterTitle(s.mode)},A=()=>{let M=[{main:!0,label:()=>le("resume"),enter:()=>r.togglePause()},{label:()=>le("restart"),enter:()=>r.start(r.modeId)},{label:()=>le("music"),value:()=>rs[s.track].name,left:()=>v(-1),right:()=>v(1)}];return r.modeId==="free"&&M.push({label:()=>le("endrun"),enter:()=>{r.togglePause(),r.finishRun("user")}}),M.push({label:()=>le("tomenu"),enter:y}),M};return r.onState=M=>{Qt("title").hidden=M!=="title",Qt("pause").hidden=M!=="pause",Qt("result").hidden=M!=="result",o.active=M==="title",l.active=M==="pause",c.active=M==="result",M==="title"&&o.render(),M==="pause"&&(Qt("p-title").textContent=le("paused"),l.set(A())),M==="result"&&c.set([{main:!0,label:()=>le("again"),enter:()=>r.start(r.modeId)},{label:()=>le("next"),enter:y}])},Qt("b-pause").addEventListener("click",()=>{a("ui"),r.togglePause()}),{title:o,nextTrack:()=>v(1)}}var Td=document.getElementById("c"),gr=new ia({canvas:Td,antialias:!1,powerPreference:"high-performance"});gr.shadowMap.enabled=!0;gr.shadowMap.type=Mu;var Ed=new Pa(gr),wn=new ir,Ja=new Ut(62,1,.3,1700),$a=new Xa;Va($a.data.lang);var Ad=new wa(wn),e0=new Ua(wn),Zc=new ka(wn,Ad),Ka=new Ba(Zc.matLit,Zc.matGlow);wn.add(Ka.root,Ka.shadow);var t0=new Ta(wn),Jc=new Fa,Za=new za(Jc),i0=new Ga,n0=new Wa(Td,document.getElementById("stick")),Wt=new ss({scene:wn,camera:Ja,world:Zc,sky:e0,fx:Ad,rider:Ka,trail:t0,audio:Jc,music:Za,hud:i0,input:n0,save:$a}),r0=wd(Wt),s0=Number(new URLSearchParams(location.search).get("lines"))||300;function Rd(){let r=innerWidth,e=innerHeight,t=Math.min(devicePixelRatio||1,3),i=Math.max(1,Math.round(Math.min(r,e)*t/s0)),n=Math.ceil(r*t/i),s=Math.ceil(e*t/i);gr.setPixelRatio(1),gr.setSize(n,s,!1),Ed.setSize(n,s),Ja.aspect=r/e,Ja.updateProjectionMatrix(),Wt.viewH=s}addEventListener("resize",Rd);Rd();var Cd=()=>{Jc.init(),Za.timer||(Za.start($a.data.track),Za.setMode(Wt.state==="title"||Wt.state==="result",!1))};addEventListener("pointerdown",Cd);addEventListener("keydown",Cd);addEventListener("keydown",r=>r.code==="KeyM"&&Wt.state!=="title"&&r0.nextTrack());document.addEventListener("visibilitychange",()=>document.hidden&&Wt.state==="play"&&Wt.togglePause());var Id=new URLSearchParams(location.search);Wt.auto=Id.has("auto");var a0=Number(Id.get("fast"))||1;Ka.setBoard(Wt.board());Wt.enterTitle($a.data.mode);var Yc=0;function Pd(r){let e=Yc?Math.min(.05,Math.max(.001,(r-Yc)/1e3)):.016;Yc=r;for(let t=0;t<a0;t++)Wt.update(e);Ed.render(wn,Ja),requestAnimationFrame(Pd)}requestAnimationFrame(Pd);window.__game=Wt;Wt.renderer=gr;})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
