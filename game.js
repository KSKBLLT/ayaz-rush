(()=>{var Hu=0;var ip=0,Pc=1,ns=2;var Vu=5,fn=100,np=101,rp=102;var Ra=200,rs=201,sp=202,ap=203,Br=204,al=205,op=206,lp=207,cp=208,hp=209,up=210,dp=211,pp=212,fp=213,mp=214,gp=0,vp=1,_p=2,xp=3,yp=4,Mp=5,bp=6,Sp=7;var Gu=300,Kn=301,Jn=302,ol=303,ll=304,Ca=306,Fr=1e3,zr=1001,cl=1002,Tt=1003,wp=1004;var xs=1005;var Ui=1006,To=1007;var Xn=1008;var bi=1009,Wu=1010,qu=1011,Hr=1012,Ic=1013,vn=1014,yi=1015,Sn=1016,Lc=1017,Uc=1018,$n=1020,Xu=35902,ju=1021,Yu=1022,Mi=1023,Zu=1024,Ku=1025,Vr=1026,Qn=1027,ss=1028,Dc=1029,Ju=1030,Nc=1031;var kc=1033,Ks=33776,Js=33777,$s=33778,Qs=33779,hl=35840,ul=35841,dl=35842,pl=35843,fl=36196,ml=37492,gl=37496,vl=37808,_l=37809,xl=37810,yl=37811,Ml=37812,bl=37813,Sl=37814,wl=37815,Tl=37816,El=37817,Al=37818,Rl=37819,Cl=37820,Pl=37821,ea=36492,Il=36494,Ll=36495,$u=36283,Ul=36284,Dl=36285,Nl=36286;var ia=2300,kl=2301,Eo=2302,Dh=2400,Nh=2401,kh=2402;var qn="",Ct="srgb",cr="srgb-linear",Pa="linear",Je="srgb";var In=7680;var Tp=512,Ep=513,Ap=514,Rp=515,Cp=516,Pp=517,Ip=518,Lp=519,Oh=35044;var Bh="300 es",er=2e3,na=2001,Yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,s=i.length;n<s;n++)i[n].call(this,e);e.target=null}}},At=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ta=Math.PI/180,Ol=180/Math.PI;function hr(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(At[255&r]+At[r>>8&255]+At[r>>16&255]+At[r>>24&255]+"-"+At[255&e]+At[e>>8&255]+"-"+At[e>>16&15|64]+At[e>>24&255]+"-"+At[63&t|128]+At[t>>8&255]+"-"+At[t>>16&255]+At[t>>24&255]+At[255&i]+At[i>>8&255]+At[i>>16&255]+At[i>>24&255]).toLowerCase()}function wt(r,e,t){return Math.max(e,Math.min(t,r))}function Up(r,e){return(r%e+e)%e}function Ao(r,e,t){return(1-t)*r+t*e}function Tr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ot(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var re=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Le=class r{constructor(e,t,i,n,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],v=n[0],m=n[3],g=n[6],_=n[1],x=n[4],y=n[7],A=n[2],T=n[5],P=n[8];return s[0]=a*v+o*_+l*A,s[3]=a*m+o*x+l*T,s[6]=a*g+o*y+l*P,s[1]=c*v+h*_+u*A,s[4]=c*m+h*x+u*T,s[7]=c*g+h*y+u*P,s[2]=d*v+f*_+p*A,s[5]=d*m+f*x+p*T,s[8]=d*g+f*y+p*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,p=t*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(n*c-h*i)*v,e[2]=(o*i-n*a)*v,e[3]=d*v,e[4]=(h*t-n*l)*v,e[5]=(n*s-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ro.makeScale(e,t)),this}rotate(e){return this.premultiply(Ro.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ro.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ro=new Le;function Qu(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ra(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Dp(){let r=ra("canvas");return r.style.display="block",r}var Fh={};function Dr(r){r in Fh||(Fh[r]=!0,console.warn(r))}var Xe={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(r,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===Je&&(r.r=Di(r.r),r.g=Di(r.g),r.b=Di(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Je&&(r.r=Yn(r.r),r.g=Yn(r.g),r.b=Yn(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===qn?Pa:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Di(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Yn(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var zh=[.64,.33,.3,.6,.15,.06],Hh=[.2126,.7152,.0722],Vh=[.3127,.329],Gh=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Ln;Xe.define({[cr]:{primaries:zh,whitePoint:Vh,transfer:Pa,toXYZ:Gh,fromXYZ:Wh,luminanceCoefficients:Hh,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:zh,whitePoint:Vh,transfer:Je,toXYZ:Gh,fromXYZ:Wh,luminanceCoefficients:Hh,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}});var Bl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ln===void 0&&(Ln=ra("canvas")),Ln.width=e.width,Ln.height=e.height;let i=Ln.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ln}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ra("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=255*Di(s[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Di(t[i]/255)):t[i]=Di(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Np=0,sa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=hr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Co(n[a].image)):s.push(Co(n[a]))}else s=Co(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function Co(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Bl.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kp=0,Bt=class r extends Yi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=hr(),this.name="",this.source=new sa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fr:e.x=e.x-Math.floor(e.x);break;case zr:e.x=e.x<0?0:1;break;case cl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Fr:e.y=e.y-Math.floor(e.y);break;case zr:e.y=e.y<0?0:1;break;case cl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null,Bt.DEFAULT_MAPPING=Gu,Bt.DEFAULT_ANISOTROPY=1;var st=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(f+1)/2,A=(g+1)/2,T=(h+d)/4,P=(u+v)/4,D=(p+m)/4;return x>y&&x>A?x<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(x),n=T/i,s=P/i):y>A?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=T/n,s=D/n):A<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(A),i=P/s,n=D/s),this.set(i,n,s,t),this}let _=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fl=class extends Yi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);let n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Bt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new sa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends Fl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},aa=class extends Bt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=zr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zl=class extends Bt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=zr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $t=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=s[a+0],f=s[a+1],p=s[a+2],v=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=f,e[t+2]=p,void(e[t+3]=v);if(u!==v||l!==d||c!==f||h!==p){let m=1-o,g=l*d+c*f+h*p+u*v,_=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let A=Math.sqrt(x),T=Math.atan2(A,g*_);m=Math.sin(m*T)/A,o=Math.sin(o*T)/A}let y=o*_;if(l=l*m+d*y,c=c*m+f*y,h=h*m+p*y,u=u*m+v*y,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(s/2),d=l(i/2),f=l(n/2),p=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*n+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},M=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-s*n),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=n+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Po.copy(this).projectOnVector(e),this.sub(Po)}reflect(e){return this.sub(Po.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Po=new M,qh=new $t,ui=class{constructor(e=new M(1/0,1/0,1/0),t=new M(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(s,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ys.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ys.copy(i.boundingBox)),ys.applyMatrix4(e.matrixWorld),this.union(ys)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),Ms.subVectors(this.max,Er),Un.subVectors(e.a,Er),Dn.subVectors(e.b,Er),Nn.subVectors(e.c,Er),zi.subVectors(Dn,Un),Hi.subVectors(Nn,Dn),on.subVectors(Un,Nn);let t=[0,-zi.z,zi.y,0,-Hi.z,Hi.y,0,-on.z,on.y,zi.z,0,-zi.x,Hi.z,0,-Hi.x,on.z,0,-on.x,-zi.y,zi.x,0,-Hi.y,Hi.x,0,-on.y,on.x,0];return!!Io(t,Un,Dn,Nn,Ms)&&(t=[1,0,0,0,1,0,0,0,1],!!Io(t,Un,Dn,Nn,Ms)&&(bs.crossVectors(zi,Hi),t=[bs.x,bs.y,bs.z],Io(t,Un,Dn,Nn,Ms)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(ai).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ai=[new M,new M,new M,new M,new M,new M,new M,new M],ai=new M,ys=new ui,Un=new M,Dn=new M,Nn=new M,zi=new M,Hi=new M,on=new M,Er=new M,Ms=new M,bs=new M,ln=new M;function Io(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){ln.fromArray(r,s);let o=n.x*Math.abs(ln.x)+n.y*Math.abs(ln.y)+n.z*Math.abs(ln.z),l=e.dot(ln),c=t.dot(ln),h=i.dot(ln);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Op=new ui,Ar=new M,Lo=new M,di=class{constructor(e=new M,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Op.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ar.subVectors(e,this.center);let t=Ar.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(Ar,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ar.copy(e.center).add(Lo)),this.expandByPoint(Ar.copy(e.center).sub(Lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ri=new M,Uo=new M,Ss=new M,Vi=new M,Do=new M,ws=new M,No=new M,tr=class{constructor(e=new M,t=new M(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Uo.copy(e).add(t).multiplyScalar(.5),Ss.copy(t).sub(e).normalize(),Vi.copy(this.origin).sub(Uo);let s=.5*e.distanceTo(t),a=-this.direction.dot(Ss),o=Vi.dot(this.direction),l=-Vi.dot(Ss),c=Vi.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Uo).addScaledVector(Ss,d),f}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let i=Ri.dot(this.direction),n=Ri.dot(Ri)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>n?null:((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,i,n,s){Do.subVectors(t,e),ws.subVectors(i,e),No.crossVectors(Do,ws);let a,o=this.direction.dot(No);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Vi.subVectors(this.origin,e);let l=a*this.direction.dot(ws.crossVectors(Vi,ws));if(l<0)return null;let c=a*this.direction.dot(Do.cross(Vi));if(c<0||l+c>o)return null;let h=-a*Vi.dot(No);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class r{constructor(e,t,i,n,s,a,o,l,c,h,u,d,f,p,v,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,h,u,d,f,p,v,m)}set(e,t,i,n,s,a,o,l,c,h,u,d,f,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/kn.setFromMatrixColumn(e,0).length(),s=1/kn.setFromMatrixColumn(e,1).length(),a=1/kn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d+v*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,v=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bp,e,Fp)}lookAt(e,t,i){let n=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),Gi.crossVectors(i,Vt),Gi.lengthSq()===0&&(Math.abs(i.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),Gi.crossVectors(i,Vt)),Gi.normalize(),Ts.crossVectors(Vt,Gi),n[0]=Gi.x,n[4]=Ts.x,n[8]=Vt.x,n[1]=Gi.y,n[5]=Ts.y,n[9]=Vt.y,n[2]=Gi.z,n[6]=Ts.z,n[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],v=i[6],m=i[10],g=i[14],_=i[3],x=i[7],y=i[11],A=i[15],T=n[0],P=n[4],D=n[8],k=n[12],G=n[1],q=n[5],H=n[9],j=n[13],W=n[2],Z=n[6],I=n[10],te=n[14],K=n[3],fe=n[7],ye=n[11],ne=n[15];return s[0]=a*T+o*G+l*W+c*K,s[4]=a*P+o*q+l*Z+c*fe,s[8]=a*D+o*H+l*I+c*ye,s[12]=a*k+o*j+l*te+c*ne,s[1]=h*T+u*G+d*W+f*K,s[5]=h*P+u*q+d*Z+f*fe,s[9]=h*D+u*H+d*I+f*ye,s[13]=h*k+u*j+d*te+f*ne,s[2]=p*T+v*G+m*W+g*K,s[6]=p*P+v*q+m*Z+g*fe,s[10]=p*D+v*H+m*I+g*ye,s[14]=p*k+v*j+m*te+g*ne,s[3]=_*T+x*G+y*W+A*K,s[7]=_*P+x*q+y*Z+A*fe,s[11]=_*D+x*H+y*I+A*ye,s[15]=_*k+x*j+y*te+A*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14];return e[3]*(+s*l*u-n*c*u-s*o*d+i*c*d+n*o*f-i*l*f)+e[7]*(+t*l*f-t*c*d+s*a*d-n*a*f+n*c*h-s*l*h)+e[11]*(+t*c*u-t*o*f-s*a*u+i*a*f+s*o*h-i*c*h)+e[15]*(-n*o*h-t*l*u+t*o*d+n*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],_=u*m*c-v*d*c+v*l*f-o*m*f-u*l*g+o*d*g,x=p*d*c-h*m*c-p*l*f+a*m*f+h*l*g-a*d*g,y=h*v*c-p*u*c+p*o*f-a*v*f-h*o*g+a*u*g,A=p*u*l-h*v*l-p*o*d+a*v*d+h*o*m-a*u*m,T=t*_+i*x+n*y+s*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return e[0]=_*P,e[1]=(v*d*s-u*m*s-v*n*f+i*m*f+u*n*g-i*d*g)*P,e[2]=(o*m*s-v*l*s+v*n*c-i*m*c-o*n*g+i*l*g)*P,e[3]=(u*l*s-o*d*s-u*n*c+i*d*c+o*n*f-i*l*f)*P,e[4]=x*P,e[5]=(h*m*s-p*d*s+p*n*f-t*m*f-h*n*g+t*d*g)*P,e[6]=(p*l*s-a*m*s-p*n*c+t*m*c+a*n*g-t*l*g)*P,e[7]=(a*d*s-h*l*s+h*n*c-t*d*c-a*n*f+t*l*f)*P,e[8]=y*P,e[9]=(p*u*s-h*v*s-p*i*f+t*v*f+h*i*g-t*u*g)*P,e[10]=(a*v*s-p*o*s+p*i*c-t*v*c-a*i*g+t*o*g)*P,e[11]=(h*o*s-a*u*s-h*i*c+t*u*c+a*i*f-t*o*f)*P,e[12]=A*P,e[13]=(h*v*n-p*u*n+p*i*d-t*v*d-h*i*m+t*u*m)*P,e[14]=(p*o*n-a*v*n-p*i*l+t*v*l+a*i*m-t*o*m)*P,e[15]=(a*u*n-h*o*n+h*i*l-t*u*l-a*i*d+t*o*d)*P,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,p=s*u,v=a*h,m=a*u,g=o*u,_=l*c,x=l*h,y=l*u,A=i.x,T=i.y,P=i.z;return n[0]=(1-(v+g))*A,n[1]=(f+y)*A,n[2]=(p-x)*A,n[3]=0,n[4]=(f-y)*T,n[5]=(1-(d+g))*T,n[6]=(m+_)*T,n[7]=0,n[8]=(p+x)*P,n[9]=(m-_)*P,n[10]=(1-(d+v))*P,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=kn.set(n[0],n[1],n[2]).length(),a=kn.set(n[4],n[5],n[6]).length(),o=kn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],oi.copy(this);let l=1/s,c=1/a,h=1/o;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=c,oi.elements[5]*=c,oi.elements[6]*=c,oi.elements[8]*=h,oi.elements[9]*=h,oi.elements[10]*=h,t.setFromRotationMatrix(oi),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(i-n),u=(t+e)/(t-e),d=(i+n)/(i-n),f,p;if(o===er)f=-(a+s)/(a-s),p=-2*a*s/(a-s);else{if(o!==na)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-s),p=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-n),u=1/(a-s),d=(t+e)*c,f=(i+n)*h,p,v;if(o===er)p=(a+s)*u,v=-2*u;else{if(o!==na)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);p=s*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},kn=new M,oi=new Ae,Bp=new M(0,0,0),Fp=new M(1,1,1),Gi=new M,Ts=new M,Vt=new M,Xh=new Ae,jh=new $t,pi=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jh.setFromEuler(this),this.setFromQuaternion(jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var oa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},zp=0,Yh=new M,On=new $t,Ci=new Ae,Es=new M,Rr=new M,Hp=new M,Vp=new $t,Zh=new M(1,0,0),Kh=new M(0,1,0),Jh=new M(0,0,1),$h={type:"added"},Gp={type:"removed"},Bn={type:"childadded",child:null},ko={type:"childremoved",child:null},Pt=class r extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new M,t=new pi,i=new $t,n=new M(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Le}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return On.setFromAxisAngle(e,t),this.quaternion.multiply(On),this}rotateOnWorldAxis(e,t){return On.setFromAxisAngle(e,t),this.quaternion.premultiply(On),this}rotateX(e){return this.rotateOnAxis(Zh,e)}rotateY(e){return this.rotateOnAxis(Kh,e)}rotateZ(e){return this.rotateOnAxis(Jh,e)}translateOnAxis(e,t){return Yh.copy(e).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zh,e)}translateY(e){return this.translateOnAxis(Kh,e)}translateZ(e){return this.translateOnAxis(Jh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Es.copy(e):Es.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Rr,Es,this.up):Ci.lookAt(Es,Rr,this.up),this.quaternion.setFromRotationMatrix(Ci),n&&(Ci.extractRotation(n.matrixWorld),On.setFromRotationMatrix(Ci),this.quaternion.premultiply(On.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($h),Bn.child=e,this.dispatchEvent(Bn),Bn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gp),ko.child=e,this.dispatchEvent(ko),ko.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($h),Bn.child=e,this.dispatchEvent(Bn),Bn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,e,Hp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,Vp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};Pt.DEFAULT_UP=new M(0,1,0),Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new M,Pi=new M,Oo=new M,Ii=new M,Fn=new M,zn=new M,Qh=new M,Bo=new M,Fo=new M,zo=new M,Ho=new st,Vo=new st,Go=new st,Xi=class r{constructor(e=new M,t=new M,i=new M){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),li.subVectors(e,t),n.cross(li);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){li.subVectors(n,t),Pi.subVectors(i,t),Oo.subVectors(e,t);let a=li.dot(li),o=li.dot(Pi),l=li.dot(Oo),c=Pi.dot(Pi),h=Pi.dot(Oo),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Ii)!==null&&Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(e,t,i,n,s,a){return Ho.setScalar(0),Vo.setScalar(0),Go.setScalar(0),Ho.fromBufferAttribute(e,t),Vo.fromBufferAttribute(e,i),Go.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Ho,s.x),a.addScaledVector(Vo,s.y),a.addScaledVector(Go,s.z),a}static isFrontFacing(e,t,i,n){return li.subVectors(i,t),Pi.subVectors(e,t),li.cross(Pi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),.5*li.cross(Pi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;Fn.subVectors(n,i),zn.subVectors(s,i),Bo.subVectors(e,i);let l=Fn.dot(Bo),c=zn.dot(Bo);if(l<=0&&c<=0)return t.copy(i);Fo.subVectors(e,n);let h=Fn.dot(Fo),u=zn.dot(Fo);if(h>=0&&u<=h)return t.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Fn,a);zo.subVectors(e,s);let f=Fn.dot(zo),p=zn.dot(zo);if(p>=0&&f<=p)return t.copy(s);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(zn,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Qh.subVectors(s,n),o=(u-h)/(u-h+(f-p)),t.copy(n).addScaledVector(Qh,o);let g=1/(m+v+d);return a=v*g,o=d*g,t.copy(i).addScaledVector(Fn,a).addScaledVector(zn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},As={h:0,s:0,l:0};function Wo(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var _e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Xe.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Xe.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=Xe.workingColorSpace){if(e=Up(e,1),t=wt(t,0,1),i=wt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Wo(a,s,e+1/3),this.g=Wo(a,s,e),this.b=Wo(a,s,e-1/3)}return Xe.toWorkingColorSpace(this,n),this}setStyle(e,t=Ct){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let i=ed[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return Xe.fromWorkingColorSpace(Rt.copy(this),e),65536*Math.round(wt(255*Rt.r,0,255))+256*Math.round(wt(255*Rt.g,0,255))+Math.round(wt(255*Rt.b,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.fromWorkingColorSpace(Rt.copy(this),t);let i=Rt.r,n=Rt.g,s=Rt.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Xe.workingColorSpace){return Xe.fromWorkingColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=Ct){Xe.fromWorkingColorSpace(Rt.copy(this),e);let t=Rt.r,i=Rt.g,n=Rt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(As);let i=Ao(Wi.h,As.h,t),n=Ao(Wi.s,As.s,t),s=Ao(Wi.l,As.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rt=new _e;_e.NAMES=ed;var Wp=0,Zi=class extends Yi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=hr(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Br,this.blendDst=al,this.blendEquation=fn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=In,this.stencilZFail=In,this.stencilZPass=In,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Br&&(i.blendSrc=this.blendSrc),this.blendDst!==al&&(i.blendDst=this.blendDst),this.blendEquation!==fn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==In&&(i.stencilFail=this.stencilFail),this.stencilZFail!==In&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==In&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Qt=class extends Zi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},O0=qp();function qp(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,n[l]=-c-1,n[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,n[l]=13,n[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}var ft=new M,Rs=new re,Ze=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Oh,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Rs.fromBufferAttribute(this,t),Rs.applyMatrix3(e),this.setXY(t,Rs.x,Rs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Tr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ot(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),i=Ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),i=Ot(i,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),i=Ot(i,this.array),n=Ot(n,this.array),s=Ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oh&&(e.usage=this.usage),e}};var la=class extends Ze{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ca=class extends Ze{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Te=class extends Ze{constructor(e,t,i){super(new Float32Array(e),t,i)}},Xp=0,Jt=new Ae,qo=new Pt,Hn=new M,Gt=new ui,Cr=new ui,Mt=new M,We=class r extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qu(e)?ca:la)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Le().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,i){return Jt.makeTranslation(e,t,i),this.applyMatrix4(Jt),this}scale(e,t,i){return Jt.makeScale(e,t,i),this.applyMatrix4(Jt),this}lookAt(e){return qo.lookAt(e),qo.updateMatrix(),this.applyMatrix4(qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hn).negate(),this.translate(Hn.x,Hn.y,Hn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Te(i,3))}else{for(let i=0,n=t.count;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Gt.setFromBufferAttribute(s),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,Gt.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,Gt.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(Gt.min),this.boundingBox.expandByPoint(Gt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new M,1/0);if(e){let i=this.boundingSphere.center;if(Gt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Mt.addVectors(Gt.min,Cr.min),Gt.expandByPoint(Mt),Mt.addVectors(Gt.max,Cr.max),Gt.expandByPoint(Mt)):(Gt.expandByPoint(Cr.min),Gt.expandByPoint(Cr.max))}Gt.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)Mt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Mt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Mt.fromBufferAttribute(o,c),l&&(Hn.fromBufferAttribute(e,c),Mt.add(Hn)),n=Math.max(n,i.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<i.count;D++)o[D]=new M,l[D]=new M;let c=new M,h=new M,u=new M,d=new re,f=new re,p=new re,v=new M,m=new M;function g(D,k,G){c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,k),u.fromBufferAttribute(i,G),d.fromBufferAttribute(s,D),f.fromBufferAttribute(s,k),p.fromBufferAttribute(s,G),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let q=1/(f.x*p.y-p.x*f.y);isFinite(q)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(q),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(q),o[D].add(v),o[k].add(v),o[G].add(v),l[D].add(m),l[k].add(m),l[G].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let D=0,k=_.length;D<k;++D){let G=_[D],q=G.start;for(let H=q,j=q+G.count;H<j;H+=3)g(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let x=new M,y=new M,A=new M,T=new M;function P(D){A.fromBufferAttribute(n,D),T.copy(A);let k=o[D];x.copy(k),x.sub(A.multiplyScalar(A.dot(k))).normalize(),y.crossVectors(T,k);let G=y.dot(l[D])<0?-1:1;a.setXYZW(D,x.x,x.y,x.z,G)}for(let D=0,k=_.length;D<k;++D){let G=_[D],q=G.start;for(let H=q,j=q+G.count;H<j;H+=3)P(e.getX(H+0)),P(e.getX(H+1)),P(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ze(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new M,s=new M,a=new M,o=new M,l=new M,c=new M,h=new M,u=new M;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let v=0,m=l.length;v<m;v++){f=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Ze(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},eu=new Ae,cn=new tr,Cs=new di,tu=new M,Ps=new M,Is=new M,Ls=new M,Xo=new M,Us=new M,iu=new M,Ds=new M,Pe=class extends Pt{constructor(e=new We,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){Us.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Xo.fromBufferAttribute(u,e),a?Us.addScaledVector(Xo,h):Us.addScaledVector(Xo.sub(t),h))}t.add(Us)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Cs.copy(i.boundingSphere),Cs.applyMatrix4(s),cn.copy(e.ray).recast(e.near),Cs.containsPoint(cn.origin)===!1&&(cn.intersectSphere(Cs,tu)===null||cn.origin.distanceToSquared(tu)>(e.far-e.near)**2))return;eu.copy(s).invert(),cn.copy(e.ray).applyMatrix4(eu),i.boundingBox!==null&&cn.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,cn)}}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex];for(let _=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));_<x;_+=3)n=Ns(this,g,e,i,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);p<v;p+=3)n=Ns(this,a,e,i,c,h,u,o.getX(p),o.getX(p+1),o.getX(p+2)),n&&(n.faceIndex=Math.floor(p/3),t.push(n));else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex];for(let _=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));_<x;_+=3)n=Ns(this,g,e,i,c,h,u,_,_+1,_+2),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);p<v;p+=3)n=Ns(this,a,e,i,c,h,u,p,p+1,p+2),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}};function Ns(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,Ps),r.getVertexPosition(l,Is),r.getVertexPosition(c,Ls);let h=(function(u,d,f,p,v,m,g,_){let x;if(x=d.side===1?p.intersectTriangle(g,m,v,!0,_):p.intersectTriangle(v,m,g,d.side===0,_),x===null)return null;Ds.copy(_),Ds.applyMatrix4(u.matrixWorld);let y=f.ray.origin.distanceTo(Ds);return y<f.near||y>f.far?null:{distance:y,point:Ds.clone(),object:u}})(r,e,t,i,Ps,Is,Ls,iu);if(h){let u=new M;Xi.getBarycoord(iu,Ps,Is,Ls,u),n&&(h.uv=Xi.getInterpolatedAttribute(n,o,l,c,u,new re)),s&&(h.uv1=Xi.getInterpolatedAttribute(s,o,l,c,u,new re)),a&&(h.normal=Xi.getInterpolatedAttribute(a,o,l,c,u,new M),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new M,materialIndex:0};Xi.getNormal(Ps,Is,Ls,d.normal),h.face=d,h.barycoord=u}return h}var Ki=class r extends We{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;function p(v,m,g,_,x,y,A,T,P,D,k){let G=y/P,q=A/D,H=y/2,j=A/2,W=T/2,Z=P+1,I=D+1,te=0,K=0,fe=new M;for(let ye=0;ye<I;ye++){let ne=ye*q-j;for(let oe=0;oe<Z;oe++){let pe=oe*G-H;fe[v]=pe*_,fe[m]=ne*x,fe[g]=W,c.push(fe.x,fe.y,fe.z),fe[v]=0,fe[m]=0,fe[g]=T>0?1:-1,h.push(fe.x,fe.y,fe.z),u.push(oe/P),u.push(1-ye/D),te+=1}}for(let ye=0;ye<D;ye++)for(let ne=0;ne<P;ne++){let oe=d+ne+Z*ye,pe=d+ne+Z*(ye+1),ge=d+(ne+1)+Z*(ye+1),ce=d+(ne+1)+Z*ye;l.push(oe,pe,ce),l.push(pe,ge,ce),K+=6}o.addGroup(f,K,k),f+=K,d+=te}p("z","y","x",-1,-1,i,t,e,a,s,0),p("z","y","x",1,-1,i,t,-e,a,s,1),p("x","z","y",1,1,e,i,t,n,a,2),p("x","z","y",1,-1,e,i,-t,n,a,3),p("x","y","z",1,-1,e,t,i,n,s,4),p("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ir(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Nt(r){let e={};for(let t=0;t<r.length;t++){let i=ir(r[t]);for(let n in i)e[n]=i[n]}return e}function td(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var jp={clone:ir,merge:Nt},It=class extends Zi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Gr=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=er}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qi=new M,nu=new re,ru=new re,kt=class extends Gr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ol*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ta*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ol*Math.atan(Math.tan(.5*ta*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,nu,ru),t.subVectors(ru,nu)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ta*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vn=-90,Hl=class extends Pt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new kt(Vn,1,e,t);n.layers=this.layers,this.add(n);let s=new kt(Vn,1,e,t);s.layers=this.layers,this.add(s);let a=new kt(Vn,1,e,t);a.layers=this.layers,this.add(a);let o=new kt(Vn,1,e,t);o.layers=this.layers,this.add(o);let l=new kt(Vn,1,e,t);l.layers=this.layers,this.add(l);let c=new kt(Vn,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===er)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==na)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ha=class extends Bt{constructor(e,t,i,n,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Kn,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vl=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new ha(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ui}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ki(5,5,5),s=new It({name:"CubemapFromEquirect",uniforms:ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Pe(n,s),o=t.minFilter;return t.minFilter===Xn&&(t.minFilter=Ui),new Hl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},jo=new M,Yp=new M,Zp=new Le,Li=class{constructor(e=new M(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=jo.subVectors(i,t).cross(Yp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(jo),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Zp.getNormalMatrix(e),n=this.coplanarPoint(jo).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hn=new di,ks=new M,nr=class{constructor(e=new Li,t=new Li,i=new Li,n=new Li,s=new Li,a=new Li){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,s=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],p=n[9],v=n[10],m=n[11],g=n[12],_=n[13],x=n[14],y=n[15];if(i[0].setComponents(l-s,d-c,m-f,y-g).normalize(),i[1].setComponents(l+s,d+c,m+f,y+g).normalize(),i[2].setComponents(l+a,d+h,m+p,y+_).normalize(),i[3].setComponents(l-a,d-h,m-p,y-_).normalize(),i[4].setComponents(l-o,d-u,m-v,y-x).normalize(),t===er)i[5].setComponents(l+o,d+u,m+v,y+x).normalize();else{if(t!==na)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,v,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hn)}intersectsSprite(e){return hn.center.set(0,0,0),hn.radius=.7071067811865476,hn.applyMatrix4(e.matrixWorld),this.intersectsSphere(hn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(ks.x=n.normal.x>0?e.max.x:e.min.x,ks.y=n.normal.y>0?e.max.y:e.min.y,ks.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(ks)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function id(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Kp(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(r.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let n=e.get(t);if(n===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,i));else if(n.version<t.version){if(n.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],f=c[u];f.start<=d.start+d.count+1?d.count=Math.max(d.count,f.start+f.count-d.start):(++h,c[h]=f)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let f=c[u];r.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}a.clearUpdateRanges()}a.onUploadCallback()})(n.buffer,t,i),n.version=t.version}}}}var Ni=class r extends We{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*d-a;for(let x=0;x<c;x++){let y=x*u-s;p.push(y,-_,0),v.push(0,0,1),m.push(x/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let x=_+c*g,y=_+c*(g+1),A=_+1+c*(g+1),T=_+1+c*g;f.push(x,y,T),f.push(y,A,T)}this.setIndex(f),this.setAttribute("position",new Te(p,3)),this.setAttribute("normal",new Te(v,3)),this.setAttribute("uv",new Te(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},De={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},le={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},xi={basic:{uniforms:Nt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:Nt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new _e(0)}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:Nt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:Nt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:Nt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new _e(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:Nt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:Nt([le.points,le.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:Nt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:Nt([le.common,le.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:Nt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:Nt([le.sprite,le.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distanceRGBA:{uniforms:Nt([le.common,le.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distanceRGBA_vert,fragmentShader:De.distanceRGBA_frag},shadow:{uniforms:Nt([le.lights,le.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};xi.physical={uniforms:Nt([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var Os={r:0,b:0,g:0},un=new pi,Jp=new Ae;function $p(r,e,t,i,n,s,a){let o=new _e(0),l,c,h=s===!0?0:1,u=null,d=0,f=null;function p(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function v(m,g){m.getRGB(Os,td(r)),i.buffers.color.setClear(Os.r,Os.g,Os.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,v(o,h)},render:function(m){let g=!1,_=p(m);_===null?v(o,h):_&&_.isColor&&(v(_,1),g=!0);let x=r.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,g){let _=p(g);_&&(_.isCubeTexture||_.mapping===Ca)?(c===void 0&&(c=new Pe(new Ki(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:ir(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,y,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),un.copy(g.backgroundRotation),un.x*=-1,un.y*=-1,un.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(un.y*=-1,un.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jp.makeRotationFromEuler(un)),c.material.toneMapped=Xe.getTransfer(_.colorSpace)!==Je,u===_&&d===_.version&&f===r.toneMapping||(c.material.needsUpdate=!0,u=_,d=_.version,f=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Pe(new Ni(2,2),new It({name:"BackgroundMaterial",uniforms:ir(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(_.colorSpace)!==Je,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),u===_&&d===_.version&&f===r.toneMapping||(l.material.needsUpdate=!0,u=_,d=_.version,f=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function Qp(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=c(null),s=n,a=!1;function o(g){return r.bindVertexArray(g)}function l(g){return r.deleteVertexArray(g)}function c(g){let _=[],x=[],y=[];for(let A=0;A<t;A++)_[A]=0,x[A]=0,y[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:x,attributeDivisors:y,object:g,attributes:{},index:null}}function h(){let g=s.newAttributes;for(let _=0,x=g.length;_<x;_++)g[_]=0}function u(g){d(g,0)}function d(g,_){let x=s.newAttributes,y=s.enabledAttributes,A=s.attributeDivisors;x[g]=1,y[g]===0&&(r.enableVertexAttribArray(g),y[g]=1),A[g]!==_&&(r.vertexAttribDivisor(g,_),A[g]=_)}function f(){let g=s.newAttributes,_=s.enabledAttributes;for(let x=0,y=_.length;x<y;x++)_[x]!==g[x]&&(r.disableVertexAttribArray(x),_[x]=0)}function p(g,_,x,y,A,T,P){P===!0?r.vertexAttribIPointer(g,_,x,A,T):r.vertexAttribPointer(g,_,x,y,A,T)}function v(){m(),a=!0,s!==n&&(s=n,o(s.object))}function m(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(g,_,x,y,A){let T=!1,P=(function(D,k,G){let q=G.wireframe===!0,H=i[D.id];H===void 0&&(H={},i[D.id]=H);let j=H[k.id];j===void 0&&(j={},H[k.id]=j);let W=j[q];return W===void 0&&(W=c(r.createVertexArray()),j[q]=W),W})(y,x,_);s!==P&&(s=P,o(s.object)),T=(function(D,k,G,q){let H=s.attributes,j=k.attributes,W=0,Z=G.getAttributes();for(let I in Z)if(Z[I].location>=0){let te=H[I],K=j[I];if(K===void 0&&(I==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),I==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),te===void 0||te.attribute!==K||K&&te.data!==K.data)return!0;W++}return s.attributesNum!==W||s.index!==q})(g,y,x,A),T&&(function(D,k,G,q){let H={},j=k.attributes,W=0,Z=G.getAttributes();for(let I in Z)if(Z[I].location>=0){let te=j[I];te===void 0&&(I==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),I==="instanceColor"&&D.instanceColor&&(te=D.instanceColor));let K={};K.attribute=te,te&&te.data&&(K.data=te.data),H[I]=K,W++}s.attributes=H,s.attributesNum=W,s.index=q})(g,y,x,A),A!==null&&e.update(A,r.ELEMENT_ARRAY_BUFFER),(T||a)&&(a=!1,(function(D,k,G,q){h();let H=q.attributes,j=G.getAttributes(),W=k.defaultAttributeValues;for(let Z in j){let I=j[Z];if(I.location>=0){let te=H[Z];if(te===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(te=D.instanceColor)),te!==void 0){let K=te.normalized,fe=te.itemSize,ye=e.get(te);if(ye===void 0)continue;let ne=ye.buffer,oe=ye.type,pe=ye.bytesPerElement,ge=oe===r.INT||oe===r.UNSIGNED_INT||te.gpuType===Ic;if(te.isInterleavedBufferAttribute){let ce=te.data,E=ce.stride,w=te.offset;if(ce.isInstancedInterleavedBuffer){for(let N=0;N<I.locationSize;N++)d(I.location+N,ce.meshPerAttribute);D.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let N=0;N<I.locationSize;N++)u(I.location+N);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let N=0;N<I.locationSize;N++)p(I.location+N,fe/I.locationSize,oe,K,E*pe,(w+fe/I.locationSize*N)*pe,ge)}else{if(te.isInstancedBufferAttribute){for(let ce=0;ce<I.locationSize;ce++)d(I.location+ce,te.meshPerAttribute);D.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ce=0;ce<I.locationSize;ce++)u(I.location+ce);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let ce=0;ce<I.locationSize;ce++)p(I.location+ce,fe/I.locationSize,oe,K,fe*pe,fe/I.locationSize*ce*pe,ge)}}else if(W!==void 0){let K=W[Z];if(K!==void 0)switch(K.length){case 2:r.vertexAttrib2fv(I.location,K);break;case 3:r.vertexAttrib3fv(I.location,K);break;case 4:r.vertexAttrib4fv(I.location,K);break;default:r.vertexAttrib1fv(I.location,K)}}}}f()})(g,_,x,y),A!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in i){let _=i[g];for(let x in _){let y=_[x];for(let A in y)l(y[A].object),delete y[A];delete _[x]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let _=i[g.id];for(let x in _){let y=_[x];for(let A in y)l(y[A].object),delete y[A];delete _[x]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let _ in i){let x=i[_];if(x[g.id]===void 0)continue;let y=x[g.id];for(let A in y)l(y[A].object),delete y[A];delete x[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:f}}function ef(r,e,t){let i;function n(s,a,o){o!==0&&(r.drawArraysInstanced(i,s,a,o),t.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){r.drawArrays(i,s,a),t.update(a,i,1)},this.renderInstances=n,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)n(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,i,1)}}}function tf(r,e,t,i){let n;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:s,textureFormatReadable:function(d){return d===Mi||i.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let f=d===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==bi&&i.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==yi&&!f)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function nf(r){let e=this,t=null,i=0,n=!1,s=!1,a=new Li,o=new Le,l={value:null,needsUpdate:!1};function c(h,u,d,f){let p=h!==null?h.length:0,v=null;if(p!==0){if(v=l.value,f!==!0||v===null){let m=d+4*p,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let _=0,x=d;_!==p;++_,x+=4)a.copy(h[_]).applyMatrix4(g,o),a.normal.toArray(v,x),v[x+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||n;return n=u,i=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let f=h.clippingPlanes,p=h.clipIntersection,v=h.clipShadows,m=r.get(h);if(!n||f===null||f.length===0||s&&!v)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=s?0:i,_=4*g,x=m.clippingState||null;l.value=x,x=c(f,u,_,d);for(let y=0;y!==_;++y)x[y]=t[y];m.clippingState=x,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=g}}}function rf(r){let e=new WeakMap;function t(n,s){return s===ol?n.mapping=Kn:s===ll&&(n.mapping=Jn),n}function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping;if(s===ol||s===ll){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new Vl(a.height);return o.fromEquirectangularTexture(r,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var rr=class extends Gr{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},su=[.125,.215,.35,.446,.526,.582],Pr=20,Yo=new rr,au=new _e,Zo=null,Ko=0,Jo=0,$o=!1,pn=(1+Math.sqrt(5))/2,Gn=1/pn,ou=[new M(-pn,Gn,0),new M(pn,Gn,0),new M(-Gn,0,pn),new M(Gn,0,pn),new M(0,pn,-Gn),new M(0,pn,Gn),new M(-1,1,-1),new M(1,1,-1),new M(-1,1,1),new M(1,1,1)],ua=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){Zo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),$o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zo,Ko,Jo),this._renderer.xr.enabled=$o,e.scissorTest=!1,Bs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Kn||e.mapping===Jn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),$o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ui,minFilter:Ui,generateMipmaps:!1,type:Sn,format:Mi,colorSpace:cr,depthBuffer:!1},n=lu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lu(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+su.length;for(let d=0;d<u;d++){let f=Math.pow(2,h);l.push(f);let p=1/f;d>a-4?p=su[d-a+4-1]:d===0&&(p=0),c.push(p);let v=1/(f-2),m=-v,g=1+v,_=[m,m,g,m,g,g,m,m,g,g,m,g],x=6,y=6,A=3,T=2,P=1,D=new Float32Array(A*y*x),k=new Float32Array(T*y*x),G=new Float32Array(P*y*x);for(let H=0;H<x;H++){let j=H%3*2/3-1,W=H>2?0:-1,Z=[j,W,0,j+2/3,W,0,j+2/3,W+1,0,j,W,0,j+2/3,W+1,0,j,W+1,0];D.set(Z,A*y*H),k.set(_,T*y*H);let I=[H,H,H,H,H,H];G.set(I,P*y*H)}let q=new We;q.setAttribute("position",new Ze(D,A)),q.setAttribute("uv",new Ze(k,T)),q.setAttribute("faceIndex",new Ze(G,P)),o.push(q),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Pr),h=new M(0,1,0);return new It({name:"SphericalGaussianBlur",defines:{n:Pr,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return n}_compileMaterial(e){let t=new Pe(this._lodPlanes[0],e);this._renderer.compile(t,Yo)}_sceneToCubeUV(e,t,i,n){let s=new kt(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(au),l.toneMapping=0,l.autoClear=!1;let u=new Qt({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new Pe(new Ki,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(au),f=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(s.up.set(0,a[v],0),s.lookAt(o[v],0,0)):m===1?(s.up.set(0,0,a[v]),s.lookAt(0,o[v],0)):(s.up.set(0,a[v],0),s.lookAt(0,0,o[v]));let g=this._cubeSize;Bs(n,m*g,v>2?g:0,g,g),l.setRenderTarget(n),f&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===Kn||e.mapping===Jn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cu());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new Pe(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Bs(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,Yo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ou[(n-s-1)%ou.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Pe(this._lodPlanes[n],c),u=c.uniforms,d=this._sizeLods[i]-1,f=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,p=s/f,v=isFinite(s)?1+Math.floor(3*p):Pr;v>Pr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],g=0;for(let y=0;y<Pr;++y){let A=y/p,T=Math.exp(-A*A/2);m.push(T),y===0?g+=T:y<v&&(g+=2*T)}for(let y=0;y<m.length;y++)m[y]=m[y]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-i;let x=this._sizeLods[n];Bs(t,3*x*(n>_-4?n-_+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,Yo)}};function lu(r,e,t){let i=new hi(r,e,t);return i.texture.mapping=Ca,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Bs(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function cu(){return new It({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function hu(){return new It({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Oc(){return`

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
	`}function sf(r){let e=new WeakMap,t=null;function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping,a=s===ol||s===ll,o=s===Kn||s===Jn;if(a||o){let l=e.get(n),c=l!==void 0?l.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==c)return t===null&&(t=new ua(r)),l=a?t.fromEquirectangular(n,l):t.fromCubemap(n,l),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),l.texture;if(l!==void 0)return l.texture;{let h=n.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,f=6;for(let p=0;p<f;p++)u[p]!==void 0&&d++;return d===f})(h)?(t===null&&(t=new ua(r)),l=a?t.fromEquirectangular(n):t.fromCubemap(n),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),n.addEventListener("dispose",i),l.texture):null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function af(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Dr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function of(r,e,t,i){let n={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let f=0,p=d.length;f<p;f++)e.remove(d[f])}c.removeEventListener("dispose",a),delete n[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let m=0,g=v.length;m<g;m+=3){let _=v[m+0],x=v[m+1],y=v[m+2];c.push(_,x,x,y,y,_)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let m=0,g=v.length/3-1;m<g;m+=3){let _=m+0,x=m+1,y=m+2;c.push(_,x,x,y,y,_)}}}let f=new(Qu(c)?ca:la)(c,1);f.version=d;let p=s.get(l);p&&e.remove(p),s.set(l,f)}return{get:function(l,c){return n[c.id]===!0||(c.addEventListener("dispose",a),n[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let f=0,p=d.length;f<p;f++)e.update(d[f],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function lf(r,e,t){let i,n,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(i,l,n,o*s,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){n=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(i,l,n,o*s),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,n,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,n,o,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=l[f]*h[f];t.update(d,i,1)}}}function cf(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function hf(r,e,t){let i=new WeakMap,n=new st;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(a);if(u===void 0||u.count!==h){let D=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],_=0;d===!0&&(_=1),f===!0&&(_=2),p===!0&&(_=3);let x=a.attributes.position.count*_,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*y*4*h),T=new aa(A,x,y,h);T.type=yi,T.needsUpdate=!0;let P=4*_;for(let k=0;k<h;k++){let G=v[k],q=m[k],H=g[k],j=x*y*4*k;for(let W=0;W<G.count;W++){let Z=W*P;d===!0&&(n.fromBufferAttribute(G,W),A[j+Z+0]=n.x,A[j+Z+1]=n.y,A[j+Z+2]=n.z,A[j+Z+3]=0),f===!0&&(n.fromBufferAttribute(q,W),A[j+Z+4]=n.x,A[j+Z+5]=n.y,A[j+Z+6]=n.z,A[j+Z+7]=0),p===!0&&(n.fromBufferAttribute(H,W),A[j+Z+8]=n.x,A[j+Z+9]=n.y,A[j+Z+10]=n.z,A[j+Z+11]=H.itemSize===4?n.w:1)}}u={count:h,texture:T,size:new re(x,y)},i.set(a,u),a.addEventListener("dispose",D)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let p=0;p<l.length;p++)d+=l[p];let f=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",f),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function uf(r,e,t,i){let n=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(n.get(c)!==o&&(e.update(c),n.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),n.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return c},dispose:function(){n=new WeakMap}}}var sr=class extends Bt{constructor(e,t,i,n,s,a,o,l,c,h=1026){if(h!==Vr&&h!==Qn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Vr&&(i=vn),i===void 0&&h===Qn&&(i=$n),super(null,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Tt,this.minFilter=l!==void 0?l:Tt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},nd=new Bt,uu=new sr(1,1),rd=new aa,sd=new zl,ad=new ha,du=[],pu=[],fu=new Float32Array(16),mu=new Float32Array(9),gu=new Float32Array(4);function ur(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=du[n];if(s===void 0&&(s=new Float32Array(n),du[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function vt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function _t(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Ia(r,e){let t=pu[e];t===void 0&&(t=new Int32Array(e),pu[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function df(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function pf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;r.uniform2fv(this.addr,e),_t(t,e)}}function ff(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;r.uniform3fv(this.addr,e),_t(t,e)}}function mf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;r.uniform4fv(this.addr,e),_t(t,e)}}function gf(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),_t(t,e)}else{if(vt(t,i))return;gu.set(i),r.uniformMatrix2fv(this.addr,!1,gu),_t(t,i)}}function vf(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),_t(t,e)}else{if(vt(t,i))return;mu.set(i),r.uniformMatrix3fv(this.addr,!1,mu),_t(t,i)}}function _f(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),_t(t,e)}else{if(vt(t,i))return;fu.set(i),r.uniformMatrix4fv(this.addr,!1,fu),_t(t,i)}}function xf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function yf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;r.uniform2iv(this.addr,e),_t(t,e)}}function Mf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;r.uniform3iv(this.addr,e),_t(t,e)}}function bf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;r.uniform4iv(this.addr,e),_t(t,e)}}function Sf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function wf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;r.uniform2uiv(this.addr,e),_t(t,e)}}function Tf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;r.uniform3uiv(this.addr,e),_t(t,e)}}function Ef(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;r.uniform4uiv(this.addr,e),_t(t,e)}}function Af(r,e,t){let i=this.cache,n=t.allocateTextureUnit(),s;i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),this.type===r.SAMPLER_2D_SHADOW?(uu.compareFunction=515,s=uu):s=nd,t.setTexture2D(e||s,n)}function Rf(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||sd,n)}function Cf(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||ad,n)}function Pf(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||rd,n)}function If(r,e){r.uniform1fv(this.addr,e)}function Lf(r,e){let t=ur(e,this.size,2);r.uniform2fv(this.addr,t)}function Uf(r,e){let t=ur(e,this.size,3);r.uniform3fv(this.addr,t)}function Df(r,e){let t=ur(e,this.size,4);r.uniform4fv(this.addr,t)}function Nf(r,e){let t=ur(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function kf(r,e){let t=ur(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Of(r,e){let t=ur(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Bf(r,e){r.uniform1iv(this.addr,e)}function Ff(r,e){r.uniform2iv(this.addr,e)}function zf(r,e){r.uniform3iv(this.addr,e)}function Hf(r,e){r.uniform4iv(this.addr,e)}function Vf(r,e){r.uniform1uiv(this.addr,e)}function Gf(r,e){r.uniform2uiv(this.addr,e)}function Wf(r,e){r.uniform3uiv(this.addr,e)}function qf(r,e){r.uniform4uiv(this.addr,e)}function Xf(r,e,t){let i=this.cache,n=e.length,s=Ia(t,n);vt(i,s)||(r.uniform1iv(this.addr,s),_t(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||nd,s[a])}function jf(r,e,t){let i=this.cache,n=e.length,s=Ia(t,n);vt(i,s)||(r.uniform1iv(this.addr,s),_t(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||sd,s[a])}function Yf(r,e,t){let i=this.cache,n=e.length,s=Ia(t,n);vt(i,s)||(r.uniform1iv(this.addr,s),_t(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||ad,s[a])}function Zf(r,e,t){let i=this.cache,n=e.length,s=Ia(t,n);vt(i,s)||(r.uniform1iv(this.addr,s),_t(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||rd,s[a])}var Gl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return df;case 35664:return pf;case 35665:return ff;case 35666:return mf;case 35674:return gf;case 35675:return vf;case 35676:return _f;case 5124:case 35670:return xf;case 35667:case 35671:return yf;case 35668:case 35672:return Mf;case 35669:case 35673:return bf;case 5125:return Sf;case 36294:return wf;case 36295:return Tf;case 36296:return Ef;case 35678:case 36198:case 36298:case 36306:case 35682:return Af;case 35679:case 36299:case 36307:return Rf;case 35680:case 36300:case 36308:case 36293:return Cf;case 36289:case 36303:case 36311:case 36292:return Pf}})(t.type)}},Wl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return If;case 35664:return Lf;case 35665:return Uf;case 35666:return Df;case 35674:return Nf;case 35675:return kf;case 35676:return Of;case 5124:case 35670:return Bf;case 35667:case 35671:return Ff;case 35668:case 35672:return zf;case 35669:case 35673:return Hf;case 5125:return Vf;case 36294:return Gf;case 36295:return Wf;case 36296:return qf;case 35678:case 36198:case 36298:case 36306:case 35682:return Xf;case 35679:case 36299:case 36307:return jf;case 35680:case 36300:case 36308:case 36293:return Yf;case 36289:case 36303:case 36311:case 36292:return Zf}})(t.type)}},ql=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},Qo=/(\w+)(\])?(\[|\.)?/g;function vu(r,e){r.seq.push(e),r.map[e.id]=e}function Kf(r,e,t){let i=r.name,n=i.length;for(Qo.lastIndex=0;;){let s=Qo.exec(i),a=Qo.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===n){vu(t,c===void 0?new Gl(o,r,e):new Wl(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new ql(o),vu(t,h)),t=h}}}var Zn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);Kf(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function _u(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Jf=0,xu=new Le;function yu(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let f=u;f<d;f++){let p=f+1;h.push(`${p===l?">":" "} ${p}: ${c[f]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return n}function $f(r,e){let t=(function(i){Xe._getMatrix(xu,Xe.workingColorSpace,i);let n=`mat3( ${xu.elements.map((s=>s.toFixed(4)))} )`;switch(Xe.getTransfer(i)){case Pa:return[n,"LinearTransferOETF"];case Je:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[n,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Qf(r,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fs=new M;function em(){return Xe.getLuminanceCoefficients(Fs),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Fs.x.toFixed(4)}, ${Fs.y.toFixed(4)}, ${Fs.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ir(r){return r!==""}function Mu(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bu(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var tm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(r){return r.replace(tm,nm)}var im=new Map;function nm(r,e){let t=De[e];if(t===void 0){let i=im.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=De[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Xl(t)}var rm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(r){return r.replace(rm,sm)}function sm(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function wu(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function am(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(q){let H="SHADOWMAP_TYPE_BASIC";return q.shadowMapType===1?H="SHADOWMAP_TYPE_PCF":q.shadowMapType===2?H="SHADOWMAP_TYPE_PCF_SOFT":q.shadowMapType===3&&(H="SHADOWMAP_TYPE_VSM"),H})(t),c=(function(q){let H="ENVMAP_TYPE_CUBE";if(q.envMap)switch(q.envMapMode){case Kn:case Jn:H="ENVMAP_TYPE_CUBE";break;case Ca:H="ENVMAP_TYPE_CUBE_UV"}return H})(t),h=(function(q){let H="ENVMAP_MODE_REFLECTION";return q.envMap&&q.envMapMode===Jn&&(H="ENVMAP_MODE_REFRACTION"),H})(t),u=(function(q){let H="ENVMAP_BLENDING_NONE";if(q.envMap)switch(q.combine){case 0:H="ENVMAP_BLENDING_MULTIPLY";break;case 1:H="ENVMAP_BLENDING_MIX";break;case 2:H="ENVMAP_BLENDING_ADD"}return H})(t),d=(function(q){let H=q.envMapCubeUVHeight;if(H===null)return null;let j=Math.log2(H)-2,W=1/H;return{texelWidth:1/(3*Math.max(Math.pow(2,j),112)),texelHeight:W,maxMip:j}})(t),f=(function(q){return[q.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",q.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)})(t),p=(function(q){let H=[];for(let j in q){let W=q[j];W!==!1&&H.push("#define "+j+" "+W)}return H.join(`
`)})(s),v=n.createProgram(),m,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ir).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ir).join(`
`),g.length>0&&(g+=`
`)):(m=[wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),g=[wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?De.tonemapping_pars_fragment:"",t.toneMapping!==0?Qf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,$f("linearToOutputTexel",t.outputColorSpace),em(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ir).join(`
`)),a=Xl(a),a=Mu(a,t),a=bu(a,t),o=Xl(o),o=Mu(o,t),o=bu(o,t),a=Su(a),o=Su(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=_+m+a,y=_+g+o,A=_u(n,n.VERTEX_SHADER,x),T=_u(n,n.FRAGMENT_SHADER,y);function P(q){if(r.debug.checkShaderErrors){let H=n.getProgramInfoLog(v).trim(),j=n.getShaderInfoLog(A).trim(),W=n.getShaderInfoLog(T).trim(),Z=!0,I=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(Z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,v,A,T);else{let te=yu(n,A,"vertex"),K=yu(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+H+`
`+te+`
`+K)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):j!==""&&W!==""||(I=!1);I&&(q.diagnostics={runnable:Z,programLog:H,vertexShader:{log:j,prefix:m},fragmentShader:{log:W,prefix:g}})}n.deleteShader(A),n.deleteShader(T),D=new Zn(n,v),k=(function(H,j){let W={},Z=H.getProgramParameter(j,H.ACTIVE_ATTRIBUTES);for(let I=0;I<Z;I++){let te=H.getActiveAttrib(j,I),K=te.name,fe=1;te.type===H.FLOAT_MAT2&&(fe=2),te.type===H.FLOAT_MAT3&&(fe=3),te.type===H.FLOAT_MAT4&&(fe=4),W[K]={type:te.type,location:H.getAttribLocation(j,K),locationSize:fe}}return W})(n,v)}let D,k;n.attachShader(v,A),n.attachShader(v,T),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v),this.getUniforms=function(){return D===void 0&&P(this),D},this.getAttributes=function(){return k===void 0&&P(this),k};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=n.getProgramParameter(v,37297)),G},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jf++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=T,this}var om=0,jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Yl(e),t.set(e,i)),i}},Yl=class{constructor(e){this.id=om++,this.code=e,this.usedTimes=0}};function lm(r,e,t,i,n,s,a){let o=new oa,l=new jl,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,_,x,y){let A=x.fog,T=y.geometry,P=m.isMeshStandardMaterial?x.environment:null,D=(m.isMeshStandardMaterial?t:e).get(m.envMap||P),k=D&&D.mapping===Ca?D.image.height:null,G=p[m.type];m.precision!==null&&(f=n.getMaxPrecision(m.precision),f!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",f,"instead."));let q=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,H=q!==void 0?q.length:0,j,W,Z,I,te=0;if(T.morphAttributes.position!==void 0&&(te=1),T.morphAttributes.normal!==void 0&&(te=2),T.morphAttributes.color!==void 0&&(te=3),G){let br=xi[G];j=br.vertexShader,W=br.fragmentShader}else j=m.vertexShader,W=m.fragmentShader,l.update(m),Z=l.getVertexShaderID(m),I=l.getFragmentShaderID(m);let K=r.getRenderTarget(),fe=r.state.buffers.depth.getReversed(),ye=y.isInstancedMesh===!0,ne=y.isBatchedMesh===!0,oe=!!m.map,pe=!!m.matcap,ge=!!D,ce=!!m.aoMap,E=!!m.lightMap,w=!!m.bumpMap,N=!!m.normalMap,U=!!m.displacementMap,R=!!m.emissiveMap,L=!!m.metalnessMap,b=!!m.roughnessMap,C=m.anisotropy>0,B=m.clearcoat>0,ee=m.dispersion>0,O=m.iridescence>0,$=m.sheen>0,J=m.transmission>0,ie=C&&!!m.anisotropyMap,ue=B&&!!m.clearcoatMap,he=B&&!!m.clearcoatNormalMap,Me=B&&!!m.clearcoatRoughnessMap,Re=O&&!!m.iridescenceMap,qe=O&&!!m.iridescenceThicknessMap,ke=$&&!!m.sheenColorMap,be=$&&!!m.sheenRoughnessMap,Ye=!!m.specularMap,Qe=!!m.specularColorMap,at=!!m.specularIntensityMap,ve=J&&!!m.transmissionMap,Be=J&&!!m.thicknessMap,$e=!!m.gradientMap,Cn=!!m.alphaMap,gs=m.alphaTest>0,ii=!!m.alphaHash,vi=!!m.extensions,nn=0;m.toneMapped&&(K!==null&&K.isXRRenderTarget!==!0||(nn=r.toneMapping));let F={shaderID:G,shaderType:m.type,shaderName:m.name,vertexShader:j,fragmentShader:W,defines:m.defines,customVertexShaderID:Z,customFragmentShaderID:I,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:f,batching:ne,batchingColor:ne&&y._colorsTexture!==null,instancing:ye,instancingColor:ye&&y.instanceColor!==null,instancingMorph:ye&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?r.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:cr,alphaToCoverage:!!m.alphaToCoverage,map:oe,matcap:pe,envMap:ge,envMapMode:ge&&D.mapping,envMapCubeUVHeight:k,aoMap:ce,lightMap:E,bumpMap:w,normalMap:N,displacementMap:d&&U,emissiveMap:R,normalMapObjectSpace:N&&m.normalMapType===1,normalMapTangentSpace:N&&m.normalMapType===0,metalnessMap:L,roughnessMap:b,anisotropy:C,anisotropyMap:ie,clearcoat:B,clearcoatMap:ue,clearcoatNormalMap:he,clearcoatRoughnessMap:Me,dispersion:ee,iridescence:O,iridescenceMap:Re,iridescenceThicknessMap:qe,sheen:$,sheenColorMap:ke,sheenRoughnessMap:be,specularMap:Ye,specularColorMap:Qe,specularIntensityMap:at,transmission:J,transmissionMap:ve,thicknessMap:Be,gradientMap:$e,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:Cn,alphaTest:gs,alphaHash:ii,combine:m.combine,mapUv:oe&&v(m.map.channel),aoMapUv:ce&&v(m.aoMap.channel),lightMapUv:E&&v(m.lightMap.channel),bumpMapUv:w&&v(m.bumpMap.channel),normalMapUv:N&&v(m.normalMap.channel),displacementMapUv:U&&v(m.displacementMap.channel),emissiveMapUv:R&&v(m.emissiveMap.channel),metalnessMapUv:L&&v(m.metalnessMap.channel),roughnessMapUv:b&&v(m.roughnessMap.channel),anisotropyMapUv:ie&&v(m.anisotropyMap.channel),clearcoatMapUv:ue&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:he&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:be&&v(m.sheenRoughnessMap.channel),specularMapUv:Ye&&v(m.specularMap.channel),specularColorMapUv:Qe&&v(m.specularColorMap.channel),specularIntensityMapUv:at&&v(m.specularIntensityMap.channel),transmissionMapUv:ve&&v(m.transmissionMap.channel),thicknessMapUv:Be&&v(m.thicknessMap.channel),alphaMapUv:Cn&&v(m.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(N||C),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!T.attributes.uv&&(oe||Cn),fog:!!A,useFog:m.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:fe,skinning:y.isSkinnedMesh===!0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:te,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&_.length>0,shadowMapType:r.shadowMap.type,toneMapping:nn,decodeVideoTexture:oe&&m.map.isVideoTexture===!0&&Xe.getTransfer(m.map.colorSpace)===Je,decodeVideoTextureEmissive:R&&m.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(m.emissiveMap.colorSpace)===Je,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:vi&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vi&&m.extensions.multiDraw===!0||ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return F.vertexUv1s=c.has(1),F.vertexUv2s=c.has(2),F.vertexUv3s=c.has(3),c.clear(),F},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let _ in m.defines)g.push(_),g.push(m.defines[_]);return m.isRawShaderMaterial===!1&&((function(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)})(g,m),(function(_,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),_.push(o.mask)})(g,m),g.push(r.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=p[m.type],_;if(g){let x=xi[g];_=jp.clone(x.uniforms)}else _=m.uniforms;return _},acquireProgram:function(m,g){let _;for(let x=0,y=h.length;x<y;x++){let A=h[x];if(A.cacheKey===g){_=A,++_.usedTimes;break}}return _===void 0&&(_=new am(r,g,m,s),h.push(_)),_},releaseProgram:function(m){if(--m.usedTimes==0){let g=h.indexOf(m);h[g]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function cm(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function hm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Tu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Eu(){let r=[],e=0,t=[],i=[],n=[];function s(a,o,l,c,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?n.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?n.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||hm),i.length>1&&i.sort(o||Tu),n.length>1&&n.sort(o||Tu)}}}function um(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new Eu,r.set(e,[n])):t>=i.length?(n=new Eu,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function dm(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new M,color:new _e};break;case"SpotLight":t={position:new M,direction:new M,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new M,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new M,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new M,halfWidth:new M,halfHeight:new M}}return r[e.id]=t,t}}}var pm=0;function fm(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function mm(r){let e=new dm,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new M);let n=new M,s=new Ae,a=new Ae;return{setup:function(o){let l=0,c=0,h=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let u=0,d=0,f=0,p=0,v=0,m=0,g=0,_=0,x=0,y=0,A=0;o.sort(fm);for(let P=0,D=o.length;P<D;P++){let k=o[P],G=k.color,q=k.intensity,H=k.distance,j=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)l+=G.r*q,c+=G.g*q,h+=G.b*q;else if(k.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(k.sh.coefficients[W],q);A++}else if(k.isDirectionalLight){let W=e.get(k);if(W.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Z=k.shadow,I=t.get(k);I.shadowIntensity=Z.intensity,I.shadowBias=Z.bias,I.shadowNormalBias=Z.normalBias,I.shadowRadius=Z.radius,I.shadowMapSize=Z.mapSize,i.directionalShadow[u]=I,i.directionalShadowMap[u]=j,i.directionalShadowMatrix[u]=k.shadow.matrix,m++}i.directional[u]=W,u++}else if(k.isSpotLight){let W=e.get(k);W.position.setFromMatrixPosition(k.matrixWorld),W.color.copy(G).multiplyScalar(q),W.distance=H,W.coneCos=Math.cos(k.angle),W.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),W.decay=k.decay,i.spot[f]=W;let Z=k.shadow;if(k.map&&(i.spotLightMap[x]=k.map,x++,Z.updateMatrices(k),k.castShadow&&y++),i.spotLightMatrix[f]=Z.matrix,k.castShadow){let I=t.get(k);I.shadowIntensity=Z.intensity,I.shadowBias=Z.bias,I.shadowNormalBias=Z.normalBias,I.shadowRadius=Z.radius,I.shadowMapSize=Z.mapSize,i.spotShadow[f]=I,i.spotShadowMap[f]=j,_++}f++}else if(k.isRectAreaLight){let W=e.get(k);W.color.copy(G).multiplyScalar(q),W.halfWidth.set(.5*k.width,0,0),W.halfHeight.set(0,.5*k.height,0),i.rectArea[p]=W,p++}else if(k.isPointLight){let W=e.get(k);if(W.color.copy(k.color).multiplyScalar(k.intensity),W.distance=k.distance,W.decay=k.decay,k.castShadow){let Z=k.shadow,I=t.get(k);I.shadowIntensity=Z.intensity,I.shadowBias=Z.bias,I.shadowNormalBias=Z.normalBias,I.shadowRadius=Z.radius,I.shadowMapSize=Z.mapSize,I.shadowCameraNear=Z.camera.near,I.shadowCameraFar=Z.camera.far,i.pointShadow[d]=I,i.pointShadowMap[d]=j,i.pointShadowMatrix[d]=k.shadow.matrix,g++}i.point[d]=W,d++}else if(k.isHemisphereLight){let W=e.get(k);W.skyColor.copy(k.color).multiplyScalar(q),W.groundColor.copy(k.groundColor).multiplyScalar(q),i.hemi[v]=W,v++}}p>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let T=i.hash;T.directionalLength===u&&T.pointLength===d&&T.spotLength===f&&T.rectAreaLength===p&&T.hemiLength===v&&T.numDirectionalShadows===m&&T.numPointShadows===g&&T.numSpotShadows===_&&T.numSpotMaps===x&&T.numLightProbes===A||(i.directional.length=u,i.spot.length=f,i.rectArea.length=p,i.point.length=d,i.hemi.length=v,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=_+x-y,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=A,T.directionalLength=u,T.pointLength=d,T.spotLength=f,T.rectAreaLength=p,T.hemiLength=v,T.numDirectionalShadows=m,T.numPointShadows=g,T.numSpotShadows=_,T.numSpotMaps=x,T.numLightProbes=A,i.version=pm++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,f=0,p=l.matrixWorldInverse;for(let v=0,m=o.length;v<m;v++){let g=o[v];if(g.isDirectionalLight){let _=i.directional[c];_.direction.setFromMatrixPosition(g.matrixWorld),n.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(p),c++}else if(g.isSpotLight){let _=i.spot[u];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(g.matrixWorld),n.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(p),u++}else if(g.isRectAreaLight){let _=i.rectArea[d];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(p),a.identity(),s.copy(g.matrixWorld),s.premultiply(p),a.extractRotation(s),_.halfWidth.set(.5*g.width,0,0),_.halfHeight.set(0,.5*g.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),d++}else if(g.isPointLight){let _=i.point[h];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(p),h++}else if(g.isHemisphereLight){let _=i.hemi[f];_.direction.setFromMatrixPosition(g.matrixWorld),_.direction.transformDirection(p),f++}}},state:i}}function Au(r){let e=new mm(r),t=[],i=[],n={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){n.camera=s,t.length=0,i.length=0},state:n,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){i.push(s)}}}function gm(r){let e=new WeakMap;return{get:function(t,i=0){let n=e.get(t),s;return n===void 0?(s=new Au(r),e.set(t,[s])):i>=n.length?(s=new Au(r),n.push(s)):s=n[i],s},dispose:function(){e=new WeakMap}}}var Zl=class extends Zi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kl=class extends Zi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vm(r,e,t){let i=new nr,n=new re,s=new re,a=new st,o=new Zl({depthPacking:3201}),l=new Kl,c={},h=t.maxTextureSize,u={[ip]:1,[Pc]:0,[ns]:2},d=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new We;p.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Pe(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function _(T,P){let D=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new hi(n.x,n.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(P,null,D,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(P,null,D,f,v,null)}function x(T,P,D,k){let G=null,q=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(q!==void 0)G=q;else if(G=D.isPointLight===!0?l:o,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let H=G.uuid,j=P.uuid,W=c[H];W===void 0&&(W={},c[H]=W);let Z=W[j];Z===void 0&&(Z=G.clone(),W[j]=Z,P.addEventListener("dispose",A)),G=Z}return G.visible=P.visible,G.wireframe=P.wireframe,G.side=k===3?P.shadowSide!==null?P.shadowSide:P.side:P.shadowSide!==null?P.shadowSide:u[P.side],G.alphaMap=P.alphaMap,G.alphaTest=P.alphaTest,G.map=P.map,G.clipShadows=P.clipShadows,G.clippingPlanes=P.clippingPlanes,G.clipIntersection=P.clipIntersection,G.displacementMap=P.displacementMap,G.displacementScale=P.displacementScale,G.displacementBias=P.displacementBias,G.wireframeLinewidth=P.wireframeLinewidth,G.linewidth=P.linewidth,D.isPointLight===!0&&G.isMeshDistanceMaterial===!0&&(r.properties.get(G).light=D),G}function y(T,P,D,k,G){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&G===3)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);let H=e.update(T),j=T.material;if(Array.isArray(j)){let W=H.groups;for(let Z=0,I=W.length;Z<I;Z++){let te=W[Z],K=j[te.materialIndex];if(K&&K.visible){let fe=x(T,K,k,G);T.onBeforeShadow(r,T,P,D,H,fe,te),r.renderBufferDirect(D,null,H,fe,T,te),T.onAfterShadow(r,T,P,D,H,fe,te)}}}else if(j.visible){let W=x(T,j,k,G);T.onBeforeShadow(r,T,P,D,H,W,null),r.renderBufferDirect(D,null,H,W,T,null),T.onAfterShadow(r,T,P,D,H,W,null)}}let q=T.children;for(let H=0,j=q.length;H<j;H++)y(q[H],P,D,k,G)}function A(T){T.target.removeEventListener("dispose",A);for(let P in c){let D=c[P],k=T.target.uuid;k in D&&(D[k].dispose(),delete D[k])}}this.render=function(T,P,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let k=r.getRenderTarget(),G=r.getActiveCubeFace(),q=r.getActiveMipmapLevel(),H=r.state;H.setBlending(0),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let j=g!==3&&this.type===3,W=g===3&&this.type!==3;for(let Z=0,I=T.length;Z<I;Z++){let te=T[Z],K=te.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;n.copy(K.mapSize);let fe=K.getFrameExtents();if(n.multiply(fe),s.copy(K.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/fe.x),n.x=s.x*fe.x,K.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/fe.y),n.y=s.y*fe.y,K.mapSize.y=s.y)),K.map===null||j===!0||W===!0){let ne=this.type!==3?{minFilter:Tt,magFilter:Tt}:{};K.map!==null&&K.map.dispose(),K.map=new hi(n.x,n.y,ne),K.map.texture.name=te.name+".shadowMap",K.camera.updateProjectionMatrix()}r.setRenderTarget(K.map),r.clear();let ye=K.getViewportCount();for(let ne=0;ne<ye;ne++){let oe=K.getViewport(ne);a.set(s.x*oe.x,s.y*oe.y,s.x*oe.z,s.y*oe.w),H.viewport(a),K.updateMatrices(te,ne),i=K.getFrustum(),y(P,D,K.camera,te,this.type)}K.isPointLightShadow!==!0&&this.type===3&&_(K,D),K.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(k,G,q)}}var _m={[gp]:1,[_p]:6,[yp]:7,[xp]:5,[vp]:0,[bp]:2,[Sp]:4,[Mp]:3};function xm(r,e){let t=new function(){let b=!1,C=new st,B=null,ee=new st(0,0,0,0);return{setMask:function(O){B===O||b||(r.colorMask(O,O,O,O),B=O)},setLocked:function(O){b=O},setClear:function(O,$,J,ie,ue){ue===!0&&(O*=ie,$*=ie,J*=ie),C.set(O,$,J,ie),ee.equals(C)===!1&&(r.clearColor(O,$,J,ie),ee.copy(C))},reset:function(){b=!1,B=null,ee.set(-1,0,0,0)}}},i=new function(){let b=!1,C=!1,B=null,ee=null,O=null;return{setReversed:function($){if(C!==$){let J=e.get("EXT_clip_control");C?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT);let ie=O;O=null,this.setClear(ie)}C=$},getReversed:function(){return C},setTest:function($){$?ge(r.DEPTH_TEST):ce(r.DEPTH_TEST)},setMask:function($){B===$||b||(r.depthMask($),B=$)},setFunc:function($){if(C&&($=_m[$]),ee!==$){switch($){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}ee=$}},setLocked:function($){b=$},setClear:function($){O!==$&&(C&&($=1-$),r.clearDepth($),O=$)},reset:function(){b=!1,B=null,ee=null,O=null,C=!1}}},n=new function(){let b=!1,C=null,B=null,ee=null,O=null,$=null,J=null,ie=null,ue=null;return{setTest:function(he){b||(he?ge(r.STENCIL_TEST):ce(r.STENCIL_TEST))},setMask:function(he){C===he||b||(r.stencilMask(he),C=he)},setFunc:function(he,Me,Re){B===he&&ee===Me&&O===Re||(r.stencilFunc(he,Me,Re),B=he,ee=Me,O=Re)},setOp:function(he,Me,Re){$===he&&J===Me&&ie===Re||(r.stencilOp(he,Me,Re),$=he,J=Me,ie=Re)},setLocked:function(he){b=he},setClear:function(he){ue!==he&&(r.clearStencil(he),ue=he)},reset:function(){b=!1,C=null,B=null,ee=null,O=null,$=null,J=null,ie=null,ue=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,p=null,v=null,m=null,g=null,_=null,x=null,y=new _e(0,0,0),A=0,T=!1,P=null,D=null,k=null,G=null,q=null,H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,W=0,Z=r.getParameter(r.VERSION);Z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(Z)[1]),j=W>=1):Z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),j=W>=2);let I=null,te={},K=r.getParameter(r.SCISSOR_BOX),fe=r.getParameter(r.VIEWPORT),ye=new st().fromArray(K),ne=new st().fromArray(fe);function oe(b,C,B,ee){let O=new Uint8Array(4),$=r.createTexture();r.bindTexture(b,$),r.texParameteri(b,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(b,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let J=0;J<B;J++)b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?r.texImage3D(C,0,r.RGBA,1,1,ee,0,r.RGBA,r.UNSIGNED_BYTE,O):r.texImage2D(C+J,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,O);return $}let pe={};function ge(b){o[b]!==!0&&(r.enable(b),o[b]=!0)}function ce(b){o[b]!==!1&&(r.disable(b),o[b]=!1)}pe[r.TEXTURE_2D]=oe(r.TEXTURE_2D,r.TEXTURE_2D,1),pe[r.TEXTURE_CUBE_MAP]=oe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[r.TEXTURE_2D_ARRAY]=oe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),pe[r.TEXTURE_3D]=oe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),n.setClear(0),ge(r.DEPTH_TEST),i.setFunc(3),U(!1),R(1),ge(r.CULL_FACE),N(0);let E={[fn]:r.FUNC_ADD,[np]:r.FUNC_SUBTRACT,[rp]:r.FUNC_REVERSE_SUBTRACT};E[103]=r.MIN,E[104]=r.MAX;let w={[Ra]:r.ZERO,[rs]:r.ONE,[sp]:r.SRC_COLOR,[Br]:r.SRC_ALPHA,[up]:r.SRC_ALPHA_SATURATE,[cp]:r.DST_COLOR,[op]:r.DST_ALPHA,[ap]:r.ONE_MINUS_SRC_COLOR,[al]:r.ONE_MINUS_SRC_ALPHA,[hp]:r.ONE_MINUS_DST_COLOR,[lp]:r.ONE_MINUS_DST_ALPHA,[dp]:r.CONSTANT_COLOR,[pp]:r.ONE_MINUS_CONSTANT_COLOR,[fp]:r.CONSTANT_ALPHA,[mp]:r.ONE_MINUS_CONSTANT_ALPHA};function N(b,C,B,ee,O,$,J,ie,ue,he){if(b!==0){if(d===!1&&(ge(r.BLEND),d=!0),b===5)O=O||C,$=$||B,J=J||ee,C===p&&O===g||(r.blendEquationSeparate(E[C],E[O]),p=C,g=O),B===v&&ee===m&&$===_&&J===x||(r.blendFuncSeparate(w[B],w[ee],w[$],w[J]),v=B,m=ee,_=$,x=J),ie.equals(y)!==!1&&ue===A||(r.blendColor(ie.r,ie.g,ie.b,ue),y.copy(ie),A=ue),f=b,T=!1;else if(b!==f||he!==T){if(p===fn&&g===fn||(r.blendEquation(r.FUNC_ADD),p=fn,g=fn),he)switch(b){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}else switch(b){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}v=null,m=null,_=null,x=null,y.set(0,0,0),A=0,f=b,T=he}}else d===!0&&(ce(r.BLEND),d=!1)}function U(b){P!==b&&(b?r.frontFace(r.CW):r.frontFace(r.CCW),P=b)}function R(b){b!==0?(ge(r.CULL_FACE),b!==D&&(b===1?r.cullFace(r.BACK):b===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ce(r.CULL_FACE),D=b}function L(b,C,B){b?(ge(r.POLYGON_OFFSET_FILL),G===C&&q===B||(r.polygonOffset(C,B),G=C,q=B)):ce(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:n},enable:ge,disable:ce,bindFramebuffer:function(b,C){return l[b]!==C&&(r.bindFramebuffer(b,C),l[b]=C,b===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=C),b===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=C),!0)},drawBuffers:function(b,C){let B=h,ee=!1;if(b){B=c.get(C),B===void 0&&(B=[],c.set(C,B));let O=b.textures;if(B.length!==O.length||B[0]!==r.COLOR_ATTACHMENT0){for(let $=0,J=O.length;$<J;$++)B[$]=r.COLOR_ATTACHMENT0+$;B.length=O.length,ee=!0}}else B[0]!==r.BACK&&(B[0]=r.BACK,ee=!0);ee&&r.drawBuffers(B)},useProgram:function(b){return u!==b&&(r.useProgram(b),u=b,!0)},setBlending:N,setMaterial:function(b,C){b.side===2?ce(r.CULL_FACE):ge(r.CULL_FACE);let B=b.side===1;C&&(B=!B),U(B),b.blending===1&&b.transparent===!1?N(0):N(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),i.setFunc(b.depthFunc),i.setTest(b.depthTest),i.setMask(b.depthWrite),t.setMask(b.colorWrite);let ee=b.stencilWrite;n.setTest(ee),ee&&(n.setMask(b.stencilWriteMask),n.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),n.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),L(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?ge(r.SAMPLE_ALPHA_TO_COVERAGE):ce(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:U,setCullFace:R,setLineWidth:function(b){b!==k&&(j&&r.lineWidth(b),k=b)},setPolygonOffset:L,setScissorTest:function(b){b?ge(r.SCISSOR_TEST):ce(r.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=r.TEXTURE0+H-1),I!==b&&(r.activeTexture(b),I=b)},bindTexture:function(b,C,B){B===void 0&&(B=I===null?r.TEXTURE0+H-1:I);let ee=te[B];ee===void 0&&(ee={type:void 0,texture:void 0},te[B]=ee),ee.type===b&&ee.texture===C||(I!==B&&(r.activeTexture(B),I=B),r.bindTexture(b,C||pe[b]),ee.type=b,ee.texture=C)},unbindTexture:function(){let b=te[I];b!==void 0&&b.type!==void 0&&(r.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},updateUBOMapping:function(b,C){let B=a.get(C);B===void 0&&(B=new WeakMap,a.set(C,B));let ee=B.get(b);ee===void 0&&(ee=r.getUniformBlockIndex(C,b.name),B.set(b,ee))},uniformBlockBinding:function(b,C){let B=a.get(C).get(b);s.get(C)!==B&&(r.uniformBlockBinding(C,B,b.__bindingPointIndex),s.set(C,B))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},scissor:function(b){ye.equals(b)===!1&&(r.scissor(b.x,b.y,b.z,b.w),ye.copy(b))},viewport:function(b){ne.equals(b)===!1&&(r.viewport(b.x,b.y,b.z,b.w),ne.copy(b))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),i.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},I=null,te={},l={},c=new WeakMap,h=[],u=null,d=!1,f=null,p=null,v=null,m=null,g=null,_=null,x=null,y=new _e(0,0,0),A=0,T=!1,P=null,D=null,k=null,G=null,q=null,ye.set(0,0,r.canvas.width,r.canvas.height),ne.set(0,0,r.canvas.width,r.canvas.height),t.reset(),i.reset(),n.reset()}}}function Ru(r,e,t,i){let n=(function(s){switch(s){case bi:case Wu:return{byteLength:1,components:1};case Hr:case qu:case Sn:return{byteLength:2,components:1};case Lc:case Uc:return{byteLength:2,components:4};case vn:case Ic:case yi:return{byteLength:4,components:1};case Xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(t){case ju:case Zu:return r*e;case Ku:return r*e*2;case ss:case Dc:return r*e/n.components*n.byteLength;case Ju:case Nc:return r*e*2/n.components*n.byteLength;case Yu:return r*e*3/n.components*n.byteLength;case Mi:case kc:return r*e*4/n.components*n.byteLength;case Ks:case Js:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case $s:case Qs:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ul:case pl:return Math.max(r,16)*Math.max(e,8)/4;case hl:case dl:return Math.max(r,8)*Math.max(e,8)/2;case fl:case ml:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case gl:case vl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case xl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case yl:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case bl:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case wl:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case El:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Al:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case ea:case Il:case Ll:return Math.ceil(r/4)*Math.ceil(e/4)*16;case $u:case Ul:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Dl:case Nl:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ym(r,e,t,i,n,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,w){return f?new OffscreenCanvas(E,w):ra("canvas")}function v(E,w,N){let U=1,R=ce(E);if((R.width>N||R.height>N)&&(U=N/Math.max(R.width,R.height)),U<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let L=Math.floor(U*R.width),b=Math.floor(U*R.height);u===void 0&&(u=p(L,b));let C=w?p(L,b):u;return C.width=L,C.height=b,C.getContext("2d").drawImage(E,0,0,L,b),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+L+"x"+b+")."),C}return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),E}return E}function m(E){return E.generateMipmaps}function g(E){r.generateMipmap(E)}function _(E){return E.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?r.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(E,w,N,U,R=!1){if(E!==null){if(r[E]!==void 0)return r[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let L=w;if(w===r.RED&&(N===r.FLOAT&&(L=r.R32F),N===r.HALF_FLOAT&&(L=r.R16F),N===r.UNSIGNED_BYTE&&(L=r.R8)),w===r.RED_INTEGER&&(N===r.UNSIGNED_BYTE&&(L=r.R8UI),N===r.UNSIGNED_SHORT&&(L=r.R16UI),N===r.UNSIGNED_INT&&(L=r.R32UI),N===r.BYTE&&(L=r.R8I),N===r.SHORT&&(L=r.R16I),N===r.INT&&(L=r.R32I)),w===r.RG&&(N===r.FLOAT&&(L=r.RG32F),N===r.HALF_FLOAT&&(L=r.RG16F),N===r.UNSIGNED_BYTE&&(L=r.RG8)),w===r.RG_INTEGER&&(N===r.UNSIGNED_BYTE&&(L=r.RG8UI),N===r.UNSIGNED_SHORT&&(L=r.RG16UI),N===r.UNSIGNED_INT&&(L=r.RG32UI),N===r.BYTE&&(L=r.RG8I),N===r.SHORT&&(L=r.RG16I),N===r.INT&&(L=r.RG32I)),w===r.RGB_INTEGER&&(N===r.UNSIGNED_BYTE&&(L=r.RGB8UI),N===r.UNSIGNED_SHORT&&(L=r.RGB16UI),N===r.UNSIGNED_INT&&(L=r.RGB32UI),N===r.BYTE&&(L=r.RGB8I),N===r.SHORT&&(L=r.RGB16I),N===r.INT&&(L=r.RGB32I)),w===r.RGBA_INTEGER&&(N===r.UNSIGNED_BYTE&&(L=r.RGBA8UI),N===r.UNSIGNED_SHORT&&(L=r.RGBA16UI),N===r.UNSIGNED_INT&&(L=r.RGBA32UI),N===r.BYTE&&(L=r.RGBA8I),N===r.SHORT&&(L=r.RGBA16I),N===r.INT&&(L=r.RGBA32I)),w===r.RGB&&N===r.UNSIGNED_INT_5_9_9_9_REV&&(L=r.RGB9_E5),w===r.RGBA){let b=R?Pa:Xe.getTransfer(U);N===r.FLOAT&&(L=r.RGBA32F),N===r.HALF_FLOAT&&(L=r.RGBA16F),N===r.UNSIGNED_BYTE&&(L=b===Je?r.SRGB8_ALPHA8:r.RGBA8),N===r.UNSIGNED_SHORT_4_4_4_4&&(L=r.RGBA4),N===r.UNSIGNED_SHORT_5_5_5_1&&(L=r.RGB5_A1)}return L!==r.R16F&&L!==r.R32F&&L!==r.RG16F&&L!==r.RG32F&&L!==r.RGBA16F&&L!==r.RGBA32F||e.get("EXT_color_buffer_float"),L}function y(E,w){let N;return E?w===null||w===vn||w===$n?N=r.DEPTH24_STENCIL8:w===yi?N=r.DEPTH32F_STENCIL8:w===Hr&&(N=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===vn||w===$n?N=r.DEPTH_COMPONENT24:w===yi?N=r.DEPTH_COMPONENT32F:w===Hr&&(N=r.DEPTH_COMPONENT16),N}function A(E,w){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Tt&&E.minFilter!==Ui?Math.log2(Math.max(w.width,w.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?w.mipmaps.length:1}function T(E){let w=E.target;w.removeEventListener("dispose",T),(function(N){let U=i.get(N);if(U.__webglInit===void 0)return;let R=N.source,L=d.get(R);if(L){let b=L[U.__cacheKey];b.usedTimes--,b.usedTimes===0&&D(N),Object.keys(L).length===0&&d.delete(R)}i.remove(N)})(w),w.isVideoTexture&&h.delete(w)}function P(E){let w=E.target;w.removeEventListener("dispose",P),(function(N){let U=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(U.__webglFramebuffer[L]))for(let b=0;b<U.__webglFramebuffer[L].length;b++)r.deleteFramebuffer(U.__webglFramebuffer[L][b]);else r.deleteFramebuffer(U.__webglFramebuffer[L]);U.__webglDepthbuffer&&r.deleteRenderbuffer(U.__webglDepthbuffer[L])}else{if(Array.isArray(U.__webglFramebuffer))for(let L=0;L<U.__webglFramebuffer.length;L++)r.deleteFramebuffer(U.__webglFramebuffer[L]);else r.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&r.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&r.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let L=0;L<U.__webglColorRenderbuffer.length;L++)U.__webglColorRenderbuffer[L]&&r.deleteRenderbuffer(U.__webglColorRenderbuffer[L]);U.__webglDepthRenderbuffer&&r.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let R=N.textures;for(let L=0,b=R.length;L<b;L++){let C=i.get(R[L]);C.__webglTexture&&(r.deleteTexture(C.__webglTexture),a.memory.textures--),i.remove(R[L])}i.remove(N)})(w)}function D(E){let w=i.get(E);r.deleteTexture(w.__webglTexture);let N=E.source;delete d.get(N)[w.__cacheKey],a.memory.textures--}let k=0;function G(E,w){let N=i.get(E);if(E.isVideoTexture&&(function(U){let R=a.render.frame;h.get(U)!==R&&(h.set(U,R),U.update())})(E),E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){let U=E.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(U.complete!==!1)return void I(N,E,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,N.__webglTexture,r.TEXTURE0+w)}let q={[Fr]:r.REPEAT,[zr]:r.CLAMP_TO_EDGE,[cl]:r.MIRRORED_REPEAT},H={[Tt]:r.NEAREST,[wp]:r.NEAREST_MIPMAP_NEAREST,[xs]:r.NEAREST_MIPMAP_LINEAR,[Ui]:r.LINEAR,[To]:r.LINEAR_MIPMAP_NEAREST,[Xn]:r.LINEAR_MIPMAP_LINEAR},j={[Tp]:r.NEVER,[Lp]:r.ALWAYS,[Ep]:r.LESS,[Rp]:r.LEQUAL,[Ap]:r.EQUAL,[Ip]:r.GEQUAL,[Cp]:r.GREATER,[Pp]:r.NOTEQUAL};function W(E,w){if(w.type!==yi||e.has("OES_texture_float_linear")!==!1||w.magFilter!==Ui&&w.magFilter!==To&&w.magFilter!==xs&&w.magFilter!==Xn&&w.minFilter!==Ui&&w.minFilter!==To&&w.minFilter!==xs&&w.minFilter!==Xn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(E,r.TEXTURE_WRAP_S,q[w.wrapS]),r.texParameteri(E,r.TEXTURE_WRAP_T,q[w.wrapT]),E!==r.TEXTURE_3D&&E!==r.TEXTURE_2D_ARRAY||r.texParameteri(E,r.TEXTURE_WRAP_R,q[w.wrapR]),r.texParameteri(E,r.TEXTURE_MAG_FILTER,H[w.magFilter]),r.texParameteri(E,r.TEXTURE_MIN_FILTER,H[w.minFilter]),w.compareFunction&&(r.texParameteri(E,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(E,r.TEXTURE_COMPARE_FUNC,j[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Tt||w.minFilter!==xs&&w.minFilter!==Xn||w.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");r.texParameterf(E,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Z(E,w){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,w.addEventListener("dispose",T));let U=w.source,R=d.get(U);R===void 0&&(R={},d.set(U,R));let L=(function(b){let C=[];return C.push(b.wrapS),C.push(b.wrapT),C.push(b.wrapR||0),C.push(b.magFilter),C.push(b.minFilter),C.push(b.anisotropy),C.push(b.internalFormat),C.push(b.format),C.push(b.type),C.push(b.generateMipmaps),C.push(b.premultiplyAlpha),C.push(b.flipY),C.push(b.unpackAlignment),C.push(b.colorSpace),C.join()})(w);if(L!==E.__cacheKey){R[L]===void 0&&(R[L]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,N=!0),R[L].usedTimes++;let b=R[E.__cacheKey];b!==void 0&&(R[E.__cacheKey].usedTimes--,b.usedTimes===0&&D(w)),E.__cacheKey=L,E.__webglTexture=R[L].texture}return N}function I(E,w,N){let U=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(U=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(U=r.TEXTURE_3D);let R=Z(E,w),L=w.source;t.bindTexture(U,E.__webglTexture,r.TEXTURE0+N);let b=i.get(L);if(L.version!==b.__version||R===!0){t.activeTexture(r.TEXTURE0+N);let C=Xe.getPrimaries(Xe.workingColorSpace),B=w.colorSpace===qn?null:Xe.getPrimaries(w.colorSpace),ee=w.colorSpace===qn||C===B?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let O=v(w.image,!1,n.maxTextureSize);O=ge(w,O);let $=s.convert(w.format,w.colorSpace),J=s.convert(w.type),ie,ue=x(w.internalFormat,$,J,w.colorSpace,w.isVideoTexture);W(U,w);let he=w.mipmaps,Me=w.isVideoTexture!==!0,Re=b.__version===void 0||R===!0,qe=L.dataReady,ke=A(w,O);if(w.isDepthTexture)ue=y(w.format===Qn,w.type),Re&&(Me?t.texStorage2D(r.TEXTURE_2D,1,ue,O.width,O.height):t.texImage2D(r.TEXTURE_2D,0,ue,O.width,O.height,0,$,J,null));else if(w.isDataTexture)if(he.length>0){Me&&Re&&t.texStorage2D(r.TEXTURE_2D,ke,ue,he[0].width,he[0].height);for(let be=0,Ye=he.length;be<Ye;be++)ie=he[be],Me?qe&&t.texSubImage2D(r.TEXTURE_2D,be,0,0,ie.width,ie.height,$,J,ie.data):t.texImage2D(r.TEXTURE_2D,be,ue,ie.width,ie.height,0,$,J,ie.data);w.generateMipmaps=!1}else Me?(Re&&t.texStorage2D(r.TEXTURE_2D,ke,ue,O.width,O.height),qe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,O.width,O.height,$,J,O.data)):t.texImage2D(r.TEXTURE_2D,0,ue,O.width,O.height,0,$,J,O.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Me&&Re&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ke,ue,he[0].width,he[0].height,O.depth);for(let be=0,Ye=he.length;be<Ye;be++)if(ie=he[be],w.format!==Mi)if($!==null)if(Me){if(qe)if(w.layerUpdates.size>0){let Qe=Ru(ie.width,ie.height,w.format,w.type);for(let at of w.layerUpdates){let ve=ie.data.subarray(at*Qe/ie.data.BYTES_PER_ELEMENT,(at+1)*Qe/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,at,ie.width,ie.height,1,$,ve)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,0,ie.width,ie.height,O.depth,$,ie.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,be,ue,ie.width,ie.height,O.depth,0,ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?qe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,0,ie.width,ie.height,O.depth,$,J,ie.data):t.texImage3D(r.TEXTURE_2D_ARRAY,be,ue,ie.width,ie.height,O.depth,0,$,J,ie.data)}else{Me&&Re&&t.texStorage2D(r.TEXTURE_2D,ke,ue,he[0].width,he[0].height);for(let be=0,Ye=he.length;be<Ye;be++)ie=he[be],w.format!==Mi?$!==null?Me?qe&&t.compressedTexSubImage2D(r.TEXTURE_2D,be,0,0,ie.width,ie.height,$,ie.data):t.compressedTexImage2D(r.TEXTURE_2D,be,ue,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?qe&&t.texSubImage2D(r.TEXTURE_2D,be,0,0,ie.width,ie.height,$,J,ie.data):t.texImage2D(r.TEXTURE_2D,be,ue,ie.width,ie.height,0,$,J,ie.data)}else if(w.isDataArrayTexture)if(Me){if(Re&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ke,ue,O.width,O.height,O.depth),qe)if(w.layerUpdates.size>0){let be=Ru(O.width,O.height,w.format,w.type);for(let Ye of w.layerUpdates){let Qe=O.data.subarray(Ye*be/O.data.BYTES_PER_ELEMENT,(Ye+1)*be/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ye,O.width,O.height,1,$,J,Qe)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,$,J,O.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ue,O.width,O.height,O.depth,0,$,J,O.data);else if(w.isData3DTexture)Me?(Re&&t.texStorage3D(r.TEXTURE_3D,ke,ue,O.width,O.height,O.depth),qe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,$,J,O.data)):t.texImage3D(r.TEXTURE_3D,0,ue,O.width,O.height,O.depth,0,$,J,O.data);else if(w.isFramebufferTexture){if(Re)if(Me)t.texStorage2D(r.TEXTURE_2D,ke,ue,O.width,O.height);else{let be=O.width,Ye=O.height;for(let Qe=0;Qe<ke;Qe++)t.texImage2D(r.TEXTURE_2D,Qe,ue,be,Ye,0,$,J,null),be>>=1,Ye>>=1}}else if(he.length>0){if(Me&&Re){let be=ce(he[0]);t.texStorage2D(r.TEXTURE_2D,ke,ue,be.width,be.height)}for(let be=0,Ye=he.length;be<Ye;be++)ie=he[be],Me?qe&&t.texSubImage2D(r.TEXTURE_2D,be,0,0,$,J,ie):t.texImage2D(r.TEXTURE_2D,be,ue,$,J,ie);w.generateMipmaps=!1}else if(Me){if(Re){let be=ce(O);t.texStorage2D(r.TEXTURE_2D,ke,ue,be.width,be.height)}qe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,$,J,O)}else t.texImage2D(r.TEXTURE_2D,0,ue,$,J,O);m(w)&&g(U),b.__version=L.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function te(E,w,N,U,R,L){let b=s.convert(N.format,N.colorSpace),C=s.convert(N.type),B=x(N.internalFormat,b,C,N.colorSpace),ee=i.get(w),O=i.get(N);if(O.__renderTarget=w,!ee.__hasExternalTextures){let $=Math.max(1,w.width>>L),J=Math.max(1,w.height>>L);R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY?t.texImage3D(R,L,B,$,J,w.depth,0,b,C,null):t.texImage2D(R,L,B,$,J,0,b,C,null)}t.bindFramebuffer(r.FRAMEBUFFER,E),pe(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,U,R,O.__webglTexture,0,oe(w)):(R===r.TEXTURE_2D||R>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&R<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,U,R,O.__webglTexture,L),t.bindFramebuffer(r.FRAMEBUFFER,null)}function K(E,w,N){if(r.bindRenderbuffer(r.RENDERBUFFER,E),w.depthBuffer){let U=w.depthTexture,R=U&&U.isDepthTexture?U.type:null,L=y(w.stencilBuffer,R),b=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,C=oe(w);pe(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,C,L,w.width,w.height):N?r.renderbufferStorageMultisample(r.RENDERBUFFER,C,L,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,L,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,b,r.RENDERBUFFER,E)}else{let U=w.textures;for(let R=0;R<U.length;R++){let L=U[R],b=s.convert(L.format,L.colorSpace),C=s.convert(L.type),B=x(L.internalFormat,b,C,L.colorSpace),ee=oe(w);N&&pe(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ee,B,w.width,w.height):pe(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ee,B,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,B,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function fe(E){let w=i.get(E),N=E.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==E.depthTexture){let U=E.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),U){let R=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,U.removeEventListener("dispose",R)};U.addEventListener("dispose",R),w.__depthDisposeCallback=R}w.__boundDepthTexture=U}if(E.depthTexture&&!w.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");(function(U,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,U),!R.depthTexture||!R.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let L=i.get(R.depthTexture);L.__renderTarget=R,L.__webglTexture&&R.depthTexture.image.width===R.width&&R.depthTexture.image.height===R.height||(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),G(R.depthTexture,0);let b=L.__webglTexture,C=oe(R);if(R.depthTexture.format===Vr)pe(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,b,0,C):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,b,0);else{if(R.depthTexture.format!==Qn)throw new Error("Unknown depthTexture format");pe(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,b,0,C):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,b,0)}})(w.__webglFramebuffer,E)}else if(N){w.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[U]),w.__webglDepthbuffer[U]===void 0)w.__webglDepthbuffer[U]=r.createRenderbuffer(),K(w.__webglDepthbuffer[U],E,!1);else{let R=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,L=w.__webglDepthbuffer[U];r.bindRenderbuffer(r.RENDERBUFFER,L),r.framebufferRenderbuffer(r.FRAMEBUFFER,R,r.RENDERBUFFER,L)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),K(w.__webglDepthbuffer,E,!1);else{let U=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,R=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,R),r.framebufferRenderbuffer(r.FRAMEBUFFER,U,r.RENDERBUFFER,R)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let ye=[],ne=[];function oe(E){return Math.min(n.maxSamples,E.samples)}function pe(E){let w=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ge(E,w){let N=E.colorSpace,U=E.format,R=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==cr&&N!==qn&&(Xe.getTransfer(N)===Je?U===Mi&&R===bi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),w}function ce(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=function(){let E=k;return E>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+n.maxTextures),k+=1,E},this.resetTextureUnits=function(){k=0},this.setTexture2D=G,this.setTexture2DArray=function(E,w){let N=i.get(E);E.version>0&&N.__version!==E.version?I(N,E,w):t.bindTexture(r.TEXTURE_2D_ARRAY,N.__webglTexture,r.TEXTURE0+w)},this.setTexture3D=function(E,w){let N=i.get(E);E.version>0&&N.__version!==E.version?I(N,E,w):t.bindTexture(r.TEXTURE_3D,N.__webglTexture,r.TEXTURE0+w)},this.setTextureCube=function(E,w){let N=i.get(E);E.version>0&&N.__version!==E.version?(function(U,R,L){if(R.image.length!==6)return;let b=Z(U,R),C=R.source;t.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+L);let B=i.get(C);if(C.version!==B.__version||b===!0){t.activeTexture(r.TEXTURE0+L);let ee=Xe.getPrimaries(Xe.workingColorSpace),O=R.colorSpace===qn?null:Xe.getPrimaries(R.colorSpace),$=R.colorSpace===qn||ee===O?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let J=R.isCompressedTexture||R.image[0].isCompressedTexture,ie=R.image[0]&&R.image[0].isDataTexture,ue=[];for(let ve=0;ve<6;ve++)ue[ve]=J||ie?ie?R.image[ve].image:R.image[ve]:v(R.image[ve],!0,n.maxCubemapSize),ue[ve]=ge(R,ue[ve]);let he=ue[0],Me=s.convert(R.format,R.colorSpace),Re=s.convert(R.type),qe=x(R.internalFormat,Me,Re,R.colorSpace),ke=R.isVideoTexture!==!0,be=B.__version===void 0||b===!0,Ye=C.dataReady,Qe,at=A(R,he);if(W(r.TEXTURE_CUBE_MAP,R),J){ke&&be&&t.texStorage2D(r.TEXTURE_CUBE_MAP,at,qe,he.width,he.height);for(let ve=0;ve<6;ve++){Qe=ue[ve].mipmaps;for(let Be=0;Be<Qe.length;Be++){let $e=Qe[Be];R.format!==Mi?Me!==null?ke?Ye&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be,0,0,$e.width,$e.height,Me,$e.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be,qe,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?Ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be,0,0,$e.width,$e.height,Me,Re,$e.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be,qe,$e.width,$e.height,0,Me,Re,$e.data)}}}else{if(Qe=R.mipmaps,ke&&be){Qe.length>0&&at++;let ve=ce(ue[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,at,qe,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(ie){ke?Ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ue[ve].width,ue[ve].height,Me,Re,ue[ve].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,qe,ue[ve].width,ue[ve].height,0,Me,Re,ue[ve].data);for(let Be=0;Be<Qe.length;Be++){let $e=Qe[Be].image[ve].image;ke?Ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be+1,0,0,$e.width,$e.height,Me,Re,$e.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be+1,qe,$e.width,$e.height,0,Me,Re,$e.data)}}else{ke?Ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Me,Re,ue[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,qe,Me,Re,ue[ve]);for(let Be=0;Be<Qe.length;Be++){let $e=Qe[Be];ke?Ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be+1,0,0,Me,Re,$e.image[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be+1,qe,Me,Re,$e.image[ve])}}}m(R)&&g(r.TEXTURE_CUBE_MAP),B.__version=C.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version})(N,E,w):t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+w)},this.rebindTextures=function(E,w,N){let U=i.get(E);w!==void 0&&te(U.__webglFramebuffer,E,E.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),N!==void 0&&fe(E)},this.setupRenderTarget=function(E){let w=E.texture,N=i.get(E),U=i.get(w);E.addEventListener("dispose",P);let R=E.textures,L=E.isWebGLCubeRenderTarget===!0,b=R.length>1;if(b||(U.__webglTexture===void 0&&(U.__webglTexture=r.createTexture()),U.__version=w.version,a.memory.textures++),L){N.__webglFramebuffer=[];for(let C=0;C<6;C++)if(w.mipmaps&&w.mipmaps.length>0){N.__webglFramebuffer[C]=[];for(let B=0;B<w.mipmaps.length;B++)N.__webglFramebuffer[C][B]=r.createFramebuffer()}else N.__webglFramebuffer[C]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){N.__webglFramebuffer=[];for(let C=0;C<w.mipmaps.length;C++)N.__webglFramebuffer[C]=r.createFramebuffer()}else N.__webglFramebuffer=r.createFramebuffer();if(b)for(let C=0,B=R.length;C<B;C++){let ee=i.get(R[C]);ee.__webglTexture===void 0&&(ee.__webglTexture=r.createTexture(),a.memory.textures++)}if(E.samples>0&&pe(E)===!1){N.__webglMultisampledFramebuffer=r.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let C=0;C<R.length;C++){let B=R[C];N.__webglColorRenderbuffer[C]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,N.__webglColorRenderbuffer[C]);let ee=s.convert(B.format,B.colorSpace),O=s.convert(B.type),$=x(B.internalFormat,ee,O,B.colorSpace,E.isXRRenderTarget===!0),J=oe(E);r.renderbufferStorageMultisample(r.RENDERBUFFER,J,$,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+C,r.RENDERBUFFER,N.__webglColorRenderbuffer[C])}r.bindRenderbuffer(r.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=r.createRenderbuffer(),K(N.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(L){t.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture),W(r.TEXTURE_CUBE_MAP,w);for(let C=0;C<6;C++)if(w.mipmaps&&w.mipmaps.length>0)for(let B=0;B<w.mipmaps.length;B++)te(N.__webglFramebuffer[C][B],E,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+C,B);else te(N.__webglFramebuffer[C],E,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+C,0);m(w)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(b){for(let C=0,B=R.length;C<B;C++){let ee=R[C],O=i.get(ee);t.bindTexture(r.TEXTURE_2D,O.__webglTexture),W(r.TEXTURE_2D,ee),te(N.__webglFramebuffer,E,ee,r.COLOR_ATTACHMENT0+C,r.TEXTURE_2D,0),m(ee)&&g(r.TEXTURE_2D)}t.unbindTexture()}else{let C=r.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(C=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(C,U.__webglTexture),W(C,w),w.mipmaps&&w.mipmaps.length>0)for(let B=0;B<w.mipmaps.length;B++)te(N.__webglFramebuffer[B],E,w,r.COLOR_ATTACHMENT0,C,B);else te(N.__webglFramebuffer,E,w,r.COLOR_ATTACHMENT0,C,0);m(w)&&g(C),t.unbindTexture()}E.depthBuffer&&fe(E)},this.updateRenderTargetMipmap=function(E){let w=E.textures;for(let N=0,U=w.length;N<U;N++){let R=w[N];if(m(R)){let L=_(E),b=i.get(R).__webglTexture;t.bindTexture(L,b),g(L),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(pe(E)===!1){let w=E.textures,N=E.width,U=E.height,R=r.COLOR_BUFFER_BIT,L=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,b=i.get(E),C=w.length>1;if(C)for(let B=0;B<w.length;B++)t.bindFramebuffer(r.FRAMEBUFFER,b.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+B,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+B,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,b.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,b.__webglFramebuffer);for(let B=0;B<w.length;B++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(R|=r.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(R|=r.STENCIL_BUFFER_BIT)),C){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,b.__webglColorRenderbuffer[B]);let ee=i.get(w[B]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ee,0)}r.blitFramebuffer(0,0,N,U,0,0,N,U,R,r.NEAREST),l===!0&&(ye.length=0,ne.length=0,ye.push(r.COLOR_ATTACHMENT0+B),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ye.push(L),ne.push(L),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,ne)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ye))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),C)for(let B=0;B<w.length;B++){t.bindFramebuffer(r.FRAMEBUFFER,b.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+B,r.RENDERBUFFER,b.__webglColorRenderbuffer[B]);let ee=i.get(w[B]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+B,r.TEXTURE_2D,ee,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,b.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let w=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=te,this.useMultisampledRTT=pe}function Mm(r,e){return{convert:function(t,i=""){let n,s=Xe.getTransfer(i);if(t===bi)return r.UNSIGNED_BYTE;if(t===Lc)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Uc)return r.UNSIGNED_SHORT_5_5_5_1;if(t===Xu)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Wu)return r.BYTE;if(t===qu)return r.SHORT;if(t===Hr)return r.UNSIGNED_SHORT;if(t===Ic)return r.INT;if(t===vn)return r.UNSIGNED_INT;if(t===yi)return r.FLOAT;if(t===Sn)return r.HALF_FLOAT;if(t===ju)return r.ALPHA;if(t===Yu)return r.RGB;if(t===Mi)return r.RGBA;if(t===Zu)return r.LUMINANCE;if(t===Ku)return r.LUMINANCE_ALPHA;if(t===Vr)return r.DEPTH_COMPONENT;if(t===Qn)return r.DEPTH_STENCIL;if(t===ss)return r.RED;if(t===Dc)return r.RED_INTEGER;if(t===Ju)return r.RG;if(t===Nc)return r.RG_INTEGER;if(t===kc)return r.RGBA_INTEGER;if(t===Ks||t===Js||t===$s||t===Qs)if(s===Je){if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(t===Ks)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Js)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===$s)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Qs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=e.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(t===Ks)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Js)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===$s)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Qs)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===hl||t===ul||t===dl||t===pl){if(n=e.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(t===hl)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===ul)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===dl)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===pl)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===fl||t===ml||t===gl){if(n=e.get("WEBGL_compressed_texture_etc"),n===null)return null;if(t===fl||t===ml)return s===Je?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(t===gl)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}if(t===vl||t===_l||t===xl||t===yl||t===Ml||t===bl||t===Sl||t===wl||t===Tl||t===El||t===Al||t===Rl||t===Cl||t===Pl){if(n=e.get("WEBGL_compressed_texture_astc"),n===null)return null;if(t===vl)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===_l)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===xl)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===yl)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Ml)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===bl)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Sl)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===wl)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Tl)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===El)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Al)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Rl)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Cl)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Pl)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===ea||t===Il||t===Ll){if(n=e.get("EXT_texture_compression_bptc"),n===null)return null;if(t===ea)return s===Je?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Il)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Ll)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===$u||t===Ul||t===Dl||t===Nl){if(n=e.get("EXT_texture_compression_rgtc"),n===null)return null;if(t===ea)return n.COMPRESSED_RED_RGTC1_EXT;if(t===Ul)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Dl)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Nl)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===$n?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var Jl=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},pt=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},bm={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new M,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new M),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new M,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new M),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bm)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},$l=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let n=new Bt;e.properties.get(n).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new It({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pe(new Ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ql=class extends Yi{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,v=new $l,m=t.getContextAttributes(),g=null,_=null,x=[],y=[],A=new re,T=null,P=new kt;P.viewport=new st;let D=new kt;D.viewport=new st;let k=[P,D],G=new Jl,q=null,H=null;function j(ne){let oe=y.indexOf(ne.inputSource);if(oe===-1)return;let pe=x[oe];pe!==void 0&&(pe.update(ne.inputSource,ne.frame,c||a),pe.dispatchEvent({type:ne.type,data:ne.inputSource}))}function W(){n.removeEventListener("select",j),n.removeEventListener("selectstart",j),n.removeEventListener("selectend",j),n.removeEventListener("squeeze",j),n.removeEventListener("squeezestart",j),n.removeEventListener("squeezeend",j),n.removeEventListener("end",W),n.removeEventListener("inputsourceschange",Z);for(let ne=0;ne<x.length;ne++){let oe=y[ne];oe!==null&&(y[ne]=null,x[ne].disconnect(oe))}q=null,H=null,v.reset(),e.setRenderTarget(g),f=null,d=null,u=null,n=null,_=null,ye.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}function Z(ne){for(let oe=0;oe<ne.removed.length;oe++){let pe=ne.removed[oe],ge=y.indexOf(pe);ge>=0&&(y[ge]=null,x[ge].disconnect(pe))}for(let oe=0;oe<ne.added.length;oe++){let pe=ne.added[oe],ge=y.indexOf(pe);if(ge===-1){for(let E=0;E<x.length;E++){if(E>=y.length){y.push(pe),ge=E;break}if(y[E]===null){y[E]=pe,ge=E;break}}if(ge===-1)break}let ce=x[ge];ce&&ce.connect(pe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let oe=x[ne];return oe===void 0&&(oe=new Nr,x[ne]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(ne){let oe=x[ne];return oe===void 0&&(oe=new Nr,x[ne]=oe),oe.getGripSpace()},this.getHand=function(ne){let oe=x[ne];return oe===void 0&&(oe=new Nr,x[ne]=oe),oe.getHandSpace()},this.setFramebufferScaleFactor=function(ne){s=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(ne){if(n=ne,n!==null){if(g=e.getRenderTarget(),n.addEventListener("select",j),n.addEventListener("selectstart",j),n.addEventListener("selectend",j),n.addEventListener("squeeze",j),n.addEventListener("squeezestart",j),n.addEventListener("squeezeend",j),n.addEventListener("end",W),n.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),n.renderState.layers===void 0){let oe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,t,oe),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new hi(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let oe=null,pe=null,ge=null;m.depth&&(ge=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=m.stencil?Qn:Vr,pe=m.stencil?$n:vn);let ce={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};u=new XRWebGLBinding(n,t),d=u.createProjectionLayer(ce),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new hi(d.textureWidth,d.textureHeight,{format:Mi,type:bi,depthTexture:new sr(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),ye.setContext(n),ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let I=new M,te=new M;function K(ne,oe){oe===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(oe.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(n===null)return;let oe=ne.near,pe=ne.far;v.texture!==null&&(v.depthNear>0&&(oe=v.depthNear),v.depthFar>0&&(pe=v.depthFar)),G.near=D.near=P.near=oe,G.far=D.far=P.far=pe,q===G.near&&H===G.far||(n.updateRenderState({depthNear:G.near,depthFar:G.far}),q=G.near,H=G.far),P.layers.mask=2|ne.layers.mask,D.layers.mask=4|ne.layers.mask,G.layers.mask=P.layers.mask|D.layers.mask;let ge=ne.parent,ce=G.cameras;K(G,ge);for(let E=0;E<ce.length;E++)K(ce[E],ge);ce.length===2?(function(E,w,N){I.setFromMatrixPosition(w.matrixWorld),te.setFromMatrixPosition(N.matrixWorld);let U=I.distanceTo(te),R=w.projectionMatrix.elements,L=N.projectionMatrix.elements,b=R[14]/(R[10]-1),C=R[14]/(R[10]+1),B=(R[9]+1)/R[5],ee=(R[9]-1)/R[5],O=(R[8]-1)/R[0],$=(L[8]+1)/L[0],J=b*O,ie=b*$,ue=U/(-O+$),he=ue*-O;if(w.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(he),E.translateZ(ue),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),R[10]===-1)E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let Me=b+ue,Re=C+ue,qe=J-he,ke=ie+(U-he),be=B*C/Re*Me,Ye=ee*C/Re*Me;E.projectionMatrix.makePerspective(qe,ke,be,Ye,Me,Re),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}})(G,P,D):G.projectionMatrix.copy(P.projectionMatrix),(function(E,w,N){N===null?E.matrix.copy(w.matrixWorld):(E.matrix.copy(N.matrixWorld),E.matrix.invert(),E.matrix.multiply(w.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*Ol*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})(ne,G,ge)},this.getCamera=function(){return G},this.getFoveation=function(){if(d!==null||f!==null)return l},this.setFoveation=function(ne){l=ne,d!==null&&(d.fixedFoveation=ne),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ne)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(G)};let fe=null,ye=new id;ye.setAnimationLoop((function(ne,oe){if(h=oe.getViewerPose(c||a),p=oe,h!==null){let pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let ge=!1;pe.length!==G.cameras.length&&(G.cameras.length=0,ge=!0);for(let E=0;E<pe.length;E++){let w=pe[E],N=null;if(f!==null)N=f.getViewport(w);else{let R=u.getViewSubImage(d,w);N=R.viewport,E===0&&(e.setRenderTargetTextures(_,R.colorTexture,d.ignoreDepthValues?void 0:R.depthStencilTexture),e.setRenderTarget(_))}let U=k[E];U===void 0&&(U=new kt,U.layers.enable(E),U.viewport=new st,k[E]=U),U.matrix.fromArray(w.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(w.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(N.x,N.y,N.width,N.height),E===0&&(G.matrix.copy(U.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),ge===!0&&G.cameras.push(U)}let ce=n.enabledFeatures;if(ce&&ce.includes("depth-sensing")){let E=u.getDepthInformation(pe[0]);E&&E.isValid&&E.texture&&v.init(e,E,n.renderState)}}for(let pe=0;pe<x.length;pe++){let ge=y[pe],ce=x[pe];ge!==null&&ce!==void 0&&ce.update(ge,oe,c||a)}fe&&fe(ne,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),p=null})),this.setAnimationLoop=function(ne){fe=ne},this.dispose=function(){}}},dn=new pi,Sm=new Ae;function wm(r,e){function t(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,t(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,t(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,t(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===1&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,t(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===1&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,t(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,t(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(n.envMap.value=o,dn.copy(l),dn.x*=-1,dn.y*=-1,dn.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(dn.y*=-1,dn.z*=-1),n.envMapRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(dn)),n.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap&&(n.lightMap.value=s.lightMap,n.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,n.lightMapTransform)),s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,td(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(n,s):s.isMeshToonMaterial?(i(n,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(n,s)):s.isMeshPhongMaterial?(i(n,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(n,s)):s.isMeshStandardMaterial?(i(n,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(n,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(n,s,l)):s.isMeshMatcapMaterial?(i(n,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(n,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(n,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Tm(r,e,t,i){let n={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,f,p){let v=u.value,m=d+"_"+f;if(p[m]===void 0)return p[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=p[m];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return p[m]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let f=a.indexOf(d.__bindingPointIndex);a.splice(f,1),r.deleteBuffer(n[d.id]),delete n[d.id],delete s[d.id]}return{bind:function(u,d){let f=d.program;i.uniformBlockBinding(u,f)},update:function(u,d){let f=n[u.id];f===void 0&&((function(m){let g=m.uniforms,_=0,x=16;for(let A=0,T=g.length;A<T;A++){let P=Array.isArray(g[A])?g[A]:[g[A]];for(let D=0,k=P.length;D<k;D++){let G=P[D],q=Array.isArray(G.value)?G.value:[G.value];for(let H=0,j=q.length;H<j;H++){let W=c(q[H]),Z=_%x,I=Z%W.boundary,te=Z+I;_+=I,te!==0&&x-te<W.storage&&(_+=x-te),G.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=W.storage}}}let y=_%x;y>0&&(_+=x-y),m.__size=_,m.__cache={}})(u),f=(function(m){let g=(function(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=g;let _=r.createBuffer(),x=m.__size,y=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,x,y),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,g,_),_})(u),n[u.id]=f,u.addEventListener("dispose",h));let p=d.program;i.updateUBOMapping(u,p);let v=e.render.frame;s[u.id]!==v&&((function(m){let g=n[m.id],_=m.uniforms,x=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,g);for(let y=0,A=_.length;y<A;y++){let T=Array.isArray(_[y])?_[y]:[_[y]];for(let P=0,D=T.length;P<D;P++){let k=T[P];if(l(k,y,P,x)===!0){let G=k.__offset,q=Array.isArray(k.value)?k.value:[k.value],H=0;for(let j=0;j<q.length;j++){let W=q[j],Z=c(W);typeof W=="number"||typeof W=="boolean"?(k.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,G+H,k.__data)):W.isMatrix3?(k.__data[0]=W.elements[0],k.__data[1]=W.elements[1],k.__data[2]=W.elements[2],k.__data[3]=0,k.__data[4]=W.elements[3],k.__data[5]=W.elements[4],k.__data[6]=W.elements[5],k.__data[7]=0,k.__data[8]=W.elements[6],k.__data[9]=W.elements[7],k.__data[10]=W.elements[8],k.__data[11]=0):(W.toArray(k.__data,H),H+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,G,k.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=v)},dispose:function(){for(let u in n)r.deleteBuffer(n[u]);a=[],n={},s={}}}}var da=class{constructor(e={}){let{canvas:t=Dp(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,f;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,_=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ct,this.toneMapping=0,this.toneMappingExposure=1;let y=this,A=!1,T=0,P=0,D=null,k=-1,G=null,q=new st,H=new st,j=null,W=new _e(0),Z=0,I=t.width,te=t.height,K=1,fe=null,ye=null,ne=new st(0,0,I,te),oe=new st(0,0,I,te),pe=!1,ge=new nr,ce=!1,E=!1,w=new Ae,N=new Ae,U=new M,R=new st,L={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},b=!1;function C(){return D===null?K:1}let B,ee,O,$,J,ie,ue,he,Me,Re,qe,ke,be,Ye,Qe,at,ve,Be,$e,Cn,gs,ii,vi,nn,F=i;function br(S,V){return t.getContext(S,V)}try{let S={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",_h,!1),t.addEventListener("webglcontextrestored",xh,!1),t.addEventListener("webglcontextcreationerror",yh,!1),F===null){let V="webgl2";if(F=br(V,S),F===null)throw br(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}function vh(){B=new af(F),B.init(),ii=new Mm(F,B),ee=new tf(F,B,e,ii),O=new xm(F,B),ee.reverseDepthBuffer&&d&&O.buffers.depth.setReversed(!0),$=new cf(F),J=new cm,ie=new ym(F,B,O,J,ee,ii,$),ue=new rf(y),he=new sf(y),Me=new Kp(F),vi=new Qp(F,Me),Re=new of(F,Me,$,vi),qe=new uf(F,Re,Me,$),$e=new hf(F,ee,ie),at=new nf(J),ke=new lm(y,ue,he,B,ee,vi,at),be=new wm(y,J),Ye=new um,Qe=new gm(B),Be=new $p(y,ue,he,O,qe,f,l),ve=new vm(y,qe,ee),nn=new Tm(F,$,ee,O),Cn=new ef(F,B,$),gs=new lf(F,B,$),$.programs=ke.programs,y.capabilities=ee,y.extensions=B,y.properties=J,y.renderLists=Ye,y.shadowMap=ve,y.state=O,y.info=$}vh();let yt=new Ql(y,F);function _h(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function xh(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let S=$.autoReset,V=ve.enabled,Y=ve.autoUpdate,Q=ve.needsUpdate,X=ve.type;vh(),$.autoReset=S,ve.enabled=V,ve.autoUpdate=Y,ve.needsUpdate=Q,ve.type=X}function yh(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Mh(S){let V=S.target;V.removeEventListener("dispose",Mh),(function(Y){(function(Q){let X=J.get(Q).programs;X!==void 0&&(X.forEach((function(ae){ke.releaseProgram(ae)})),Q.isShaderMaterial&&ke.releaseShaderCache(Q))})(Y),J.remove(Y)})(V)}function bh(S,V,Y){S.transparent===!0&&S.side===2&&S.forceSinglePass===!1?(S.side=1,S.needsUpdate=!0,_s(S,V,Y),S.side=0,S.needsUpdate=!0,_s(S,V,Y),S.side=2):_s(S,V,Y)}this.xr=yt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=B.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=B.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(S){S!==void 0&&(K=S,this.setSize(I,te,!1))},this.getSize=function(S){return S.set(I,te)},this.setSize=function(S,V,Y=!0){yt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(I=S,te=V,t.width=Math.floor(S*K),t.height=Math.floor(V*K),Y===!0&&(t.style.width=S+"px",t.style.height=V+"px"),this.setViewport(0,0,S,V))},this.getDrawingBufferSize=function(S){return S.set(I*K,te*K).floor()},this.setDrawingBufferSize=function(S,V,Y){I=S,te=V,K=Y,t.width=Math.floor(S*Y),t.height=Math.floor(V*Y),this.setViewport(0,0,S,V)},this.getCurrentViewport=function(S){return S.copy(q)},this.getViewport=function(S){return S.copy(ne)},this.setViewport=function(S,V,Y,Q){S.isVector4?ne.set(S.x,S.y,S.z,S.w):ne.set(S,V,Y,Q),O.viewport(q.copy(ne).multiplyScalar(K).round())},this.getScissor=function(S){return S.copy(oe)},this.setScissor=function(S,V,Y,Q){S.isVector4?oe.set(S.x,S.y,S.z,S.w):oe.set(S,V,Y,Q),O.scissor(H.copy(oe).multiplyScalar(K).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(S){O.setScissorTest(pe=S)},this.setOpaqueSort=function(S){fe=S},this.setTransparentSort=function(S){ye=S},this.getClearColor=function(S){return S.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(S=!0,V=!0,Y=!0){let Q=0;if(S){let X=!1;if(D!==null){let ae=D.texture.format;X=ae===kc||ae===Nc||ae===Dc}if(X){let ae=D.texture.type,de=ae===bi||ae===vn||ae===Hr||ae===$n||ae===Lc||ae===Uc,xe=Be.getClearColor(),we=Be.getClearAlpha(),Ie=xe.r,Ue=xe.g,Ee=xe.b;de?(p[0]=Ie,p[1]=Ue,p[2]=Ee,p[3]=we,F.clearBufferuiv(F.COLOR,0,p)):(v[0]=Ie,v[1]=Ue,v[2]=Ee,v[3]=we,F.clearBufferiv(F.COLOR,0,v))}else Q|=F.COLOR_BUFFER_BIT}V&&(Q|=F.DEPTH_BUFFER_BIT),Y&&(Q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_h,!1),t.removeEventListener("webglcontextrestored",xh,!1),t.removeEventListener("webglcontextcreationerror",yh,!1),Ye.dispose(),Qe.dispose(),J.dispose(),ue.dispose(),he.dispose(),qe.dispose(),vi.dispose(),nn.dispose(),ke.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Sh),yt.removeEventListener("sessionend",wh),rn.stop()},this.renderBufferDirect=function(S,V,Y,Q,X,ae){V===null&&(V=L);let de=X.isMesh&&X.matrixWorld.determinant()<0,xe=(function(Ge,Dt,St,Ne,Ce){Dt.isScene!==!0&&(Dt=L),ie.resetTextureUnits();let ni=Dt.fog,xo=Ne.isMeshStandardMaterial?Dt.environment:null,Sr=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:cr,Pn=(Ne.isMeshStandardMaterial?he:ue).get(Ne.envMap||xo),yo=Ne.vertexColors===!0&&!!St.attributes.color&&St.attributes.color.itemSize===4,Mo=!!St.attributes.tangent&&(!!Ne.normalMap||Ne.anisotropy>0),bo=!!St.morphAttributes.position,Bi=!!St.morphAttributes.normal,Qd=!!St.morphAttributes.color,Ph=0;Ne.toneMapped&&(D!==null&&D.isXRRenderTarget!==!0||(Ph=y.toneMapping));let Ih=St.morphAttributes.position||St.morphAttributes.normal||St.morphAttributes.color,ep=Ih!==void 0?Ih.length:0,Fe=J.get(Ne),tp=g.state.lights;if(ce===!0&&(E===!0||Ge!==G)){let Kt=Ge===G&&Ne.id===k;at.setState(Ne,Ge,Kt)}let ri=!1;Ne.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==tp.state.version||Fe.outputColorSpace!==Sr||Ce.isBatchedMesh&&Fe.batching===!1?ri=!0:Ce.isBatchedMesh||Fe.batching!==!0?Ce.isBatchedMesh&&Fe.batchingColor===!0&&Ce.colorTexture===null||Ce.isBatchedMesh&&Fe.batchingColor===!1&&Ce.colorTexture!==null||Ce.isInstancedMesh&&Fe.instancing===!1?ri=!0:Ce.isInstancedMesh||Fe.instancing!==!0?Ce.isSkinnedMesh&&Fe.skinning===!1?ri=!0:Ce.isSkinnedMesh||Fe.skinning!==!0?Ce.isInstancedMesh&&Fe.instancingColor===!0&&Ce.instanceColor===null||Ce.isInstancedMesh&&Fe.instancingColor===!1&&Ce.instanceColor!==null||Ce.isInstancedMesh&&Fe.instancingMorph===!0&&Ce.morphTexture===null||Ce.isInstancedMesh&&Fe.instancingMorph===!1&&Ce.morphTexture!==null||Fe.envMap!==Pn||Ne.fog===!0&&Fe.fog!==ni?ri=!0:Fe.numClippingPlanes===void 0||Fe.numClippingPlanes===at.numPlanes&&Fe.numIntersection===at.numIntersection?(Fe.vertexAlphas!==yo||Fe.vertexTangents!==Mo||Fe.morphTargets!==bo||Fe.morphNormals!==Bi||Fe.morphColors!==Qd||Fe.toneMapping!==Ph||Fe.morphTargetsCount!==ep)&&(ri=!0):ri=!0:ri=!0:ri=!0:ri=!0:(ri=!0,Fe.__version=Ne.version);let sn=Fe.currentProgram;ri===!0&&(sn=_s(Ne,Dt,Ce));let Lh=!1,wr=!1,So=!1,dt=sn.getUniforms(),Fi=Fe.uniforms;if(O.useProgram(sn.program)&&(Lh=!0,wr=!0,So=!0),Ne.id!==k&&(k=Ne.id,wr=!0),Lh||G!==Ge){O.buffers.depth.getReversed()?(w.copy(Ge.projectionMatrix),(function(an){let nt=an.elements;nt[2]=.5*nt[2]+.5*nt[3],nt[6]=.5*nt[6]+.5*nt[7],nt[10]=.5*nt[10]+.5*nt[11],nt[14]=.5*nt[14]+.5*nt[15]})(w),(function(an){let nt=an.elements;nt[11]===-1?(nt[10]=-nt[10]-1,nt[14]=-nt[14]):(nt[10]=-nt[10],nt[14]=1-nt[14])})(w),dt.setValue(F,"projectionMatrix",w)):dt.setValue(F,"projectionMatrix",Ge.projectionMatrix),dt.setValue(F,"viewMatrix",Ge.matrixWorldInverse);let Kt=dt.map.cameraPosition;Kt!==void 0&&Kt.setValue(F,U.setFromMatrixPosition(Ge.matrixWorld)),ee.logarithmicDepthBuffer&&dt.setValue(F,"logDepthBufFC",2/(Math.log(Ge.far+1)/Math.LN2)),(Ne.isMeshPhongMaterial||Ne.isMeshToonMaterial||Ne.isMeshLambertMaterial||Ne.isMeshBasicMaterial||Ne.isMeshStandardMaterial||Ne.isShaderMaterial)&&dt.setValue(F,"isOrthographic",Ge.isOrthographicCamera===!0),G!==Ge&&(G=Ge,wr=!0,So=!0)}if(Ce.isSkinnedMesh){dt.setOptional(F,Ce,"bindMatrix"),dt.setOptional(F,Ce,"bindMatrixInverse");let Kt=Ce.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),dt.setValue(F,"boneTexture",Kt.boneTexture,ie))}Ce.isBatchedMesh&&(dt.setOptional(F,Ce,"batchingTexture"),dt.setValue(F,"batchingTexture",Ce._matricesTexture,ie),dt.setOptional(F,Ce,"batchingIdTexture"),dt.setValue(F,"batchingIdTexture",Ce._indirectTexture,ie),dt.setOptional(F,Ce,"batchingColorTexture"),Ce._colorsTexture!==null&&dt.setValue(F,"batchingColorTexture",Ce._colorsTexture,ie));let wo=St.morphAttributes;wo.position===void 0&&wo.normal===void 0&&wo.color===void 0||$e.update(Ce,St,sn),(wr||Fe.receiveShadow!==Ce.receiveShadow)&&(Fe.receiveShadow=Ce.receiveShadow,dt.setValue(F,"receiveShadow",Ce.receiveShadow)),Ne.isMeshGouraudMaterial&&Ne.envMap!==null&&(Fi.envMap.value=Pn,Fi.flipEnvMap.value=Pn.isCubeTexture&&Pn.isRenderTargetTexture===!1?-1:1),Ne.isMeshStandardMaterial&&Ne.envMap===null&&Dt.environment!==null&&(Fi.envMapIntensity.value=Dt.environmentIntensity),wr&&(dt.setValue(F,"toneMappingExposure",y.toneMappingExposure),Fe.needsLights&&(si=So,(_i=Fi).ambientLightColor.needsUpdate=si,_i.lightProbe.needsUpdate=si,_i.directionalLights.needsUpdate=si,_i.directionalLightShadows.needsUpdate=si,_i.pointLights.needsUpdate=si,_i.pointLightShadows.needsUpdate=si,_i.spotLights.needsUpdate=si,_i.spotLightShadows.needsUpdate=si,_i.rectAreaLights.needsUpdate=si,_i.hemisphereLights.needsUpdate=si),ni&&Ne.fog===!0&&be.refreshFogUniforms(Fi,ni),be.refreshMaterialUniforms(Fi,Ne,K,te,g.state.transmissionRenderTarget[Ge.id]),Zn.upload(F,Rh(Fe),Fi,ie));var _i,si;if(Ne.isShaderMaterial&&Ne.uniformsNeedUpdate===!0&&(Zn.upload(F,Rh(Fe),Fi,ie),Ne.uniformsNeedUpdate=!1),Ne.isSpriteMaterial&&dt.setValue(F,"center",Ce.center),dt.setValue(F,"modelViewMatrix",Ce.modelViewMatrix),dt.setValue(F,"normalMatrix",Ce.normalMatrix),dt.setValue(F,"modelMatrix",Ce.matrixWorld),Ne.isShaderMaterial||Ne.isRawShaderMaterial){let Kt=Ne.uniformsGroups;for(let an=0,nt=Kt.length;an<nt;an++){let Uh=Kt[an];nn.update(Uh,sn),nn.bind(Uh,sn)}}return sn})(S,V,Y,Q,X);O.setMaterial(Q,de);let we=Y.index,Ie=1;if(Q.wireframe===!0){if(we=Re.getWireframeAttribute(Y),we===void 0)return;Ie=2}let Ue=Y.drawRange,Ee=Y.attributes.position,Oe=Ue.start*Ie,ct=(Ue.start+Ue.count)*Ie;ae!==null&&(Oe=Math.max(Oe,ae.start*Ie),ct=Math.min(ct,(ae.start+ae.count)*Ie)),we!==null?(Oe=Math.max(Oe,0),ct=Math.min(ct,we.count)):Ee!=null&&(Oe=Math.max(Oe,0),ct=Math.min(ct,Ee.count));let et=ct-Oe;if(et<0||et===1/0)return;let gt;vi.setup(X,Q,xe,Y,we);let it=Cn;if(we!==null&&(gt=Me.get(we),it=gs,it.setIndex(gt)),X.isMesh)Q.wireframe===!0?(O.setLineWidth(Q.wireframeLinewidth*C()),it.setMode(F.LINES)):it.setMode(F.TRIANGLES);else if(X.isLine){let Ge=Q.linewidth;Ge===void 0&&(Ge=1),O.setLineWidth(Ge*C()),X.isLineSegments?it.setMode(F.LINES):X.isLineLoop?it.setMode(F.LINE_LOOP):it.setMode(F.LINE_STRIP)}else X.isPoints?it.setMode(F.POINTS):X.isSprite&&it.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)it.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(B.get("WEBGL_multi_draw"))it.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ge=X._multiDrawStarts,Dt=X._multiDrawCounts,St=X._multiDrawCount,Ne=we?Me.get(we).bytesPerElement:1,Ce=J.get(Q).currentProgram.getUniforms();for(let ni=0;ni<St;ni++)Ce.setValue(F,"_gl_DrawID",ni),it.render(Ge[ni]/Ne,Dt[ni])}else if(X.isInstancedMesh)it.renderInstances(Oe,et,X.count);else if(Y.isInstancedBufferGeometry){let Ge=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Dt=Math.min(Y.instanceCount,Ge);it.renderInstances(Oe,et,Dt)}else it.render(Oe,et)},this.compile=function(S,V,Y=null){Y===null&&(Y=S),g=Qe.get(Y),g.init(V),x.push(g),Y.traverseVisible((function(X){X.isLight&&X.layers.test(V.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))})),S!==Y&&S.traverseVisible((function(X){X.isLight&&X.layers.test(V.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))})),g.setupLights();let Q=new Set;return S.traverse((function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ae=X.material;if(ae)if(Array.isArray(ae))for(let de=0;de<ae.length;de++){let xe=ae[de];bh(xe,Y,X),Q.add(xe)}else bh(ae,Y,X),Q.add(ae)})),x.pop(),g=null,Q},this.compileAsync=function(S,V,Y=null){let Q=this.compile(S,V,Y);return new Promise((X=>{function ae(){Q.forEach((function(de){J.get(de).currentProgram.isReady()&&Q.delete(de)})),Q.size!==0?setTimeout(ae,10):X(S)}B.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)}))};let vo=null;function Sh(){rn.stop()}function wh(){rn.start()}let rn=new id;function _o(S,V,Y,Q){if(S.visible===!1)return;if(S.layers.test(V.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(V);else if(S.isLight)g.pushLight(S),S.castShadow&&g.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ge.intersectsSprite(S)){Q&&R.setFromMatrixPosition(S.matrixWorld).applyMatrix4(N);let ae=qe.update(S),de=S.material;de.visible&&m.push(S,ae,de,Y,R.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ge.intersectsObject(S))){let ae=qe.update(S),de=S.material;if(Q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),R.copy(S.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),R.copy(ae.boundingSphere.center)),R.applyMatrix4(S.matrixWorld).applyMatrix4(N)),Array.isArray(de)){let xe=ae.groups;for(let we=0,Ie=xe.length;we<Ie;we++){let Ue=xe[we],Ee=de[Ue.materialIndex];Ee&&Ee.visible&&m.push(S,ae,Ee,Y,R.z,Ue)}}else de.visible&&m.push(S,ae,de,Y,R.z,null)}}let X=S.children;for(let ae=0,de=X.length;ae<de;ae++)_o(X[ae],V,Y,Q)}function Th(S,V,Y,Q){let X=S.opaque,ae=S.transmissive,de=S.transparent;g.setupLightsView(Y),ce===!0&&at.setGlobalState(y.clippingPlanes,Y),Q&&O.viewport(q.copy(Q)),X.length>0&&vs(X,V,Y),ae.length>0&&vs(ae,V,Y),de.length>0&&vs(de,V,Y),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function Eh(S,V,Y,Q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Q.id]===void 0&&(g.state.transmissionRenderTarget[Q.id]=new hi(1,1,{generateMipmaps:!0,type:B.has("EXT_color_buffer_half_float")||B.has("EXT_color_buffer_float")?Sn:bi,minFilter:Xn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));let X=g.state.transmissionRenderTarget[Q.id],ae=Q.viewport||q;X.setSize(ae.z,ae.w);let de=y.getRenderTarget();y.setRenderTarget(X),y.getClearColor(W),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),b&&Be.render(Y);let xe=y.toneMapping;y.toneMapping=0;let we=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),g.setupLightsView(Q),ce===!0&&at.setGlobalState(y.clippingPlanes,Q),vs(S,Y,Q),ie.updateMultisampleRenderTarget(X),ie.updateRenderTargetMipmap(X),B.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let Ue=0,Ee=V.length;Ue<Ee;Ue++){let Oe=V[Ue],ct=Oe.object,et=Oe.geometry,gt=Oe.material,it=Oe.group;if(gt.side===2&&ct.layers.test(Q.layers)){let Ge=gt.side;gt.side=1,gt.needsUpdate=!0,Ah(ct,Y,Q,et,gt,it),gt.side=Ge,gt.needsUpdate=!0,Ie=!0}}Ie===!0&&(ie.updateMultisampleRenderTarget(X),ie.updateRenderTargetMipmap(X))}y.setRenderTarget(de),y.setClearColor(W,Z),we!==void 0&&(Q.viewport=we),y.toneMapping=xe}function vs(S,V,Y){let Q=V.isScene===!0?V.overrideMaterial:null;for(let X=0,ae=S.length;X<ae;X++){let de=S[X],xe=de.object,we=de.geometry,Ie=Q===null?de.material:Q,Ue=de.group;xe.layers.test(Y.layers)&&Ah(xe,V,Y,we,Ie,Ue)}}function Ah(S,V,Y,Q,X,ae){S.onBeforeRender(y,V,Y,Q,X,ae),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(y,V,Y,Q,S,ae),X.transparent===!0&&X.side===2&&X.forceSinglePass===!1?(X.side=1,X.needsUpdate=!0,y.renderBufferDirect(Y,V,Q,X,S,ae),X.side=0,X.needsUpdate=!0,y.renderBufferDirect(Y,V,Q,X,S,ae),X.side=2):y.renderBufferDirect(Y,V,Q,X,S,ae),S.onAfterRender(y,V,Y,Q,X,ae)}function _s(S,V,Y){V.isScene!==!0&&(V=L);let Q=J.get(S),X=g.state.lights,ae=g.state.shadowsArray,de=X.state.version,xe=ke.getParameters(S,X.state,ae,V,Y),we=ke.getProgramCacheKey(xe),Ie=Q.programs;Q.environment=S.isMeshStandardMaterial?V.environment:null,Q.fog=V.fog,Q.envMap=(S.isMeshStandardMaterial?he:ue).get(S.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&S.envMap===null?V.environmentRotation:S.envMapRotation,Ie===void 0&&(S.addEventListener("dispose",Mh),Ie=new Map,Q.programs=Ie);let Ue=Ie.get(we);if(Ue!==void 0){if(Q.currentProgram===Ue&&Q.lightsStateVersion===de)return Ch(S,xe),Ue}else xe.uniforms=ke.getUniforms(S),S.onBeforeCompile(xe,y),Ue=ke.acquireProgram(xe,we),Ie.set(we,Ue),Q.uniforms=xe.uniforms;let Ee=Q.uniforms;return(S.isShaderMaterial||S.isRawShaderMaterial)&&S.clipping!==!0||(Ee.clippingPlanes=at.uniform),Ch(S,xe),Q.needsLights=(function(Oe){return Oe.isMeshLambertMaterial||Oe.isMeshToonMaterial||Oe.isMeshPhongMaterial||Oe.isMeshStandardMaterial||Oe.isShadowMaterial||Oe.isShaderMaterial&&Oe.lights===!0})(S),Q.lightsStateVersion=de,Q.needsLights&&(Ee.ambientLightColor.value=X.state.ambient,Ee.lightProbe.value=X.state.probe,Ee.directionalLights.value=X.state.directional,Ee.directionalLightShadows.value=X.state.directionalShadow,Ee.spotLights.value=X.state.spot,Ee.spotLightShadows.value=X.state.spotShadow,Ee.rectAreaLights.value=X.state.rectArea,Ee.ltc_1.value=X.state.rectAreaLTC1,Ee.ltc_2.value=X.state.rectAreaLTC2,Ee.pointLights.value=X.state.point,Ee.pointLightShadows.value=X.state.pointShadow,Ee.hemisphereLights.value=X.state.hemi,Ee.directionalShadowMap.value=X.state.directionalShadowMap,Ee.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ee.spotShadowMap.value=X.state.spotShadowMap,Ee.spotLightMatrix.value=X.state.spotLightMatrix,Ee.spotLightMap.value=X.state.spotLightMap,Ee.pointShadowMap.value=X.state.pointShadowMap,Ee.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=Ue,Q.uniformsList=null,Ue}function Rh(S){if(S.uniformsList===null){let V=S.currentProgram.getUniforms();S.uniformsList=Zn.seqWithValue(V.seq,S.uniforms)}return S.uniformsList}function Ch(S,V){let Y=J.get(S);Y.outputColorSpace=V.outputColorSpace,Y.batching=V.batching,Y.batchingColor=V.batchingColor,Y.instancing=V.instancing,Y.instancingColor=V.instancingColor,Y.instancingMorph=V.instancingMorph,Y.skinning=V.skinning,Y.morphTargets=V.morphTargets,Y.morphNormals=V.morphNormals,Y.morphColors=V.morphColors,Y.morphTargetsCount=V.morphTargetsCount,Y.numClippingPlanes=V.numClippingPlanes,Y.numIntersection=V.numClipIntersection,Y.vertexAlphas=V.vertexAlphas,Y.vertexTangents=V.vertexTangents,Y.toneMapping=V.toneMapping}rn.setAnimationLoop((function(S){vo&&vo(S)})),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(S){vo=S,yt.setAnimationLoop(S),S===null?rn.stop():rn.start()},yt.addEventListener("sessionstart",Sh),yt.addEventListener("sessionend",wh),this.render=function(S,V){if(V!==void 0&&V.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(V),V=yt.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,V,D),g=Qe.get(S,x.length),g.init(V),x.push(g),N.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ge.setFromProjectionMatrix(N),E=this.localClippingEnabled,ce=at.init(this.clippingPlanes,E),m=Ye.get(S,_.length),m.init(),_.push(m),yt.enabled===!0&&yt.isPresenting===!0){let ae=y.xr.getDepthSensingMesh();ae!==null&&_o(ae,V,-1/0,y.sortObjects)}_o(S,V,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(fe,ye),b=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,b&&Be.addToRenderList(m,S),this.info.render.frame++,ce===!0&&at.beginShadows();let Y=g.state.shadowsArray;ve.render(Y,S,V),ce===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,X=m.transmissive;if(g.setupLights(),V.isArrayCamera){let ae=V.cameras;if(X.length>0)for(let de=0,xe=ae.length;de<xe;de++)Eh(Q,X,S,ae[de]);b&&Be.render(S);for(let de=0,xe=ae.length;de<xe;de++){let we=ae[de];Th(m,S,we,we.viewport)}}else X.length>0&&Eh(Q,X,S,V),b&&Be.render(S),Th(m,S,V);D!==null&&(ie.updateMultisampleRenderTarget(D),ie.updateRenderTargetMipmap(D)),S.isScene===!0&&S.onAfterRender(y,S,V),vi.resetDefaultState(),k=-1,G=null,x.pop(),x.length>0?(g=x[x.length-1],ce===!0&&at.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),m=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(S,V,Y){J.get(S.texture).__webglTexture=V,J.get(S.depthTexture).__webglTexture=Y;let Q=J.get(S);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=Y===void 0,Q.__autoAllocateDepthBuffer||B.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,V){let Y=J.get(S);Y.__webglFramebuffer=V,Y.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(S,V=0,Y=0){D=S,T=V,P=Y;let Q=!0,X=null,ae=!1,de=!1;if(S){let xe=J.get(S);if(xe.__useDefaultFramebuffer!==void 0)O.bindFramebuffer(F.FRAMEBUFFER,null),Q=!1;else if(xe.__webglFramebuffer===void 0)ie.setupRenderTarget(S);else if(xe.__hasExternalTextures)ie.rebindTextures(S,J.get(S.texture).__webglTexture,J.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ue=S.depthTexture;if(xe.__boundDepthTexture!==Ue){if(Ue!==null&&J.has(Ue)&&(S.width!==Ue.image.width||S.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(S)}}let we=S.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(de=!0);let Ie=J.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(X=Array.isArray(Ie[V])?Ie[V][Y]:Ie[V],ae=!0):X=S.samples>0&&ie.useMultisampledRTT(S)===!1?J.get(S).__webglMultisampledFramebuffer:Array.isArray(Ie)?Ie[Y]:Ie,q.copy(S.viewport),H.copy(S.scissor),j=S.scissorTest}else q.copy(ne).multiplyScalar(K).floor(),H.copy(oe).multiplyScalar(K).floor(),j=pe;if(O.bindFramebuffer(F.FRAMEBUFFER,X)&&Q&&O.drawBuffers(S,X),O.viewport(q),O.scissor(H),O.setScissorTest(j),ae){let xe=J.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+V,xe.__webglTexture,Y)}else if(de){let xe=J.get(S.texture),we=V||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,xe.__webglTexture,Y||0,we)}k=-1},this.readRenderTargetPixels=function(S,V,Y,Q,X,ae,de){if(!S||!S.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=J.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&de!==void 0&&(xe=xe[de]),xe){O.bindFramebuffer(F.FRAMEBUFFER,xe);try{let we=S.texture,Ie=we.format,Ue=we.type;if(!ee.textureFormatReadable(Ie))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Ue))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");V>=0&&V<=S.width-Q&&Y>=0&&Y<=S.height-X&&F.readPixels(V,Y,Q,X,ii.convert(Ie),ii.convert(Ue),ae)}finally{let we=D!==null?J.get(D).__webglFramebuffer:null;O.bindFramebuffer(F.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(S,V,Y,Q,X,ae,de){if(!S||!S.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=J.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&de!==void 0&&(xe=xe[de]),xe){let we=S.texture,Ie=we.format,Ue=we.type;if(!ee.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=S.width-Q&&Y>=0&&Y<=S.height-X){O.bindFramebuffer(F.FRAMEBUFFER,xe);let Ee=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ee),F.bufferData(F.PIXEL_PACK_BUFFER,ae.byteLength,F.STREAM_READ),F.readPixels(V,Y,Q,X,ii.convert(Ie),ii.convert(Ue),0);let Oe=D!==null?J.get(D).__webglFramebuffer:null;O.bindFramebuffer(F.FRAMEBUFFER,Oe);let ct=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await(function(et,gt,it){return new Promise((function(Ge,Dt){setTimeout((function St(){switch(et.clientWaitSync(gt,et.SYNC_FLUSH_COMMANDS_BIT,0)){case et.WAIT_FAILED:Dt();break;case et.TIMEOUT_EXPIRED:setTimeout(St,it);break;default:Ge()}}),it)}))})(F,ct,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ee),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ae),F.deleteBuffer(Ee),F.deleteSync(ct),ae}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,V=null,Y=0){S.isTexture!==!0&&(Dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,S=arguments[1]);let Q=Math.pow(2,-Y),X=Math.floor(S.image.width*Q),ae=Math.floor(S.image.height*Q),de=V!==null?V.x:0,xe=V!==null?V.y:0;ie.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,de,xe,X,ae),O.unbindTexture()},this.copyTextureToTexture=function(S,V,Y=null,Q=null,X=0){let ae,de,xe,we,Ie,Ue,Ee,Oe,ct;S.isTexture!==!0&&(Dr("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,S=arguments[1],V=arguments[2],X=arguments[3]||0,Y=null);let et=S.isCompressedTexture?S.mipmaps[X]:S.image;Y!==null?(ae=Y.max.x-Y.min.x,de=Y.max.y-Y.min.y,xe=Y.isBox3?Y.max.z-Y.min.z:1,we=Y.min.x,Ie=Y.min.y,Ue=Y.isBox3?Y.min.z:0):(ae=et.width,de=et.height,xe=et.depth||1,we=0,Ie=0,Ue=0),Q!==null?(Ee=Q.x,Oe=Q.y,ct=Q.z):(Ee=0,Oe=0,ct=0);let gt=ii.convert(V.format),it=ii.convert(V.type),Ge;V.isData3DTexture?(ie.setTexture3D(V,0),Ge=F.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ie.setTexture2DArray(V,0),Ge=F.TEXTURE_2D_ARRAY):(ie.setTexture2D(V,0),Ge=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);let Dt=F.getParameter(F.UNPACK_ROW_LENGTH),St=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ne=F.getParameter(F.UNPACK_SKIP_PIXELS),Ce=F.getParameter(F.UNPACK_SKIP_ROWS),ni=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,et.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,et.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,we),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ie),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ue);let xo=S.isDataArrayTexture||S.isData3DTexture,Sr=V.isDataArrayTexture||V.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Pn=J.get(S),yo=J.get(V),Mo=J.get(Pn.__renderTarget),bo=J.get(yo.__renderTarget);O.bindFramebuffer(F.READ_FRAMEBUFFER,Mo.__webglFramebuffer),O.bindFramebuffer(F.DRAW_FRAMEBUFFER,bo.__webglFramebuffer);for(let Bi=0;Bi<xe;Bi++)xo&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,J.get(S).__webglTexture,X,Ue+Bi),S.isDepthTexture?(Sr&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,J.get(V).__webglTexture,X,ct+Bi),F.blitFramebuffer(we,Ie,ae,de,Ee,Oe,ae,de,F.DEPTH_BUFFER_BIT,F.NEAREST)):Sr?F.copyTexSubImage3D(Ge,X,Ee,Oe,ct+Bi,we,Ie,ae,de):F.copyTexSubImage2D(Ge,X,Ee,Oe,ct+Bi,we,Ie,ae,de);O.bindFramebuffer(F.READ_FRAMEBUFFER,null),O.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Sr?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(Ge,X,Ee,Oe,ct,ae,de,xe,gt,it,et.data):V.isCompressedArrayTexture?F.compressedTexSubImage3D(Ge,X,Ee,Oe,ct,ae,de,xe,gt,et.data):F.texSubImage3D(Ge,X,Ee,Oe,ct,ae,de,xe,gt,it,et):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,X,Ee,Oe,ae,de,gt,it,et.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,X,Ee,Oe,et.width,et.height,gt,et.data):F.texSubImage2D(F.TEXTURE_2D,X,Ee,Oe,ae,de,gt,it,et);F.pixelStorei(F.UNPACK_ROW_LENGTH,Dt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,St),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ne),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ce),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ni),X===0&&V.generateMipmaps&&F.generateMipmap(Ge),O.unbindTexture()},this.copyTextureToTexture3D=function(S,V,Y=null,Q=null,X=0){return S.isTexture!==!0&&(Dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Q=arguments[1]||null,S=arguments[2],V=arguments[3],X=arguments[4]||0),Dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,V,Y,Q,X)},this.initRenderTarget=function(S){J.get(S).__webglFramebuffer===void 0&&ie.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ie.setTextureCube(S,0):S.isData3DTexture?ie.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ie.setTexture2DArray(S,0):ie.setTexture2D(S,0),O.unbindTexture()},this.resetState=function(){T=0,P=0,D=null,O.reset(),vi.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};var pa=class r{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new _e(e),this.near=t,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ar=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var B0=new M;var F0=new M,z0=new M,H0=new M,V0=new re,G0=new re,W0=new Ae,q0=new M,X0=new M,j0=new M,Y0=new re,Z0=new re,K0=new re;var J0=new M,$0=new M;var Q0=new M,eg=new st,tg=new st,ig=new M,ng=new Ae,rg=new M,sg=new di,ag=new Ae,og=new tr;var Wr=class extends Bt{constructor(e=null,t=1,i=1,n,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lg=new Ae,cg=new Ae;var qr=class extends Ze{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Wn=new Ae,Cu=new Ae,zs=[],Pu=new ui,Em=new Ae,Lr=new Pe,Ur=new di,fa=class extends Pe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Em)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Wn),Pu.copy(e.boundingBox).applyMatrix4(Wn),this.boundingBox.union(Pu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Wn),Ur.copy(e.boundingSphere).applyMatrix4(Wn),this.boundingSphere.union(Ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=n[s+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(i),e.ray.intersectsSphere(Ur)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Wn),Cu.multiplyMatrices(i,Wn),Lr.matrixWorld=Cu,Lr.raycast(e,zs);for(let a=0,o=zs.length;a<o;a++){let l=zs[a];l.instanceId=s,l.object=this,t.push(l)}zs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wr(new Float32Array(n*this.count),n,this.count,ss,yi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ec=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,n){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},hg=new Ae,ug=new _e(1,1,1),dg=new nr,pg=new ui,fg=new di,mg=new M,gg=new M,vg=new M,_g=new ec,xg=new Pe;var yg=new M,Mg=new M,bg=new Ae,Sg=new tr,wg=new di,Tg=new M,Eg=new M;var Ag=new M,Rg=new M;var Xr=class extends Zi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Iu=new Ae,tc=new tr,Hs=new di,Vs=new M,_n=class extends Pt{constructor(e=new We,t=new Xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hs.copy(i.boundingSphere),Hs.applyMatrix4(n),Hs.radius+=s,e.ray.intersectsSphere(Hs)===!1)return;Iu.copy(n).invert(),tc.copy(e.ray).applyMatrix4(Iu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++){let f=c.getX(u);Vs.fromBufferAttribute(h,f),Lu(Vs,f,l,n,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)Vs.fromBufferAttribute(h,u),Lu(Vs,u,l,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function Lu(r,e,t,i,n,s,a){let o=tc.distanceSqToPoint(r);if(o<t){let l=new M;tc.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var or=class extends Bt{constructor(e,t,i,n,s,a,o,l,c){super(e,t,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(n=Math.floor(l+(c-l)/2),o=i[n]-a,o<0)l=n+1;else{if(!(o>0)){c=n;break}c=n-1}if(n=c,i[n]===a)return n/(s-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=t||(a.isVector2?new re:new M);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new M,n=[],s=[],a=[],o=new M,l=new Ae;for(let f=0;f<=e;f++){let p=f/e;n[f]=this.getTangentAt(p,new M)}s[0]=new M,a[0]=new M;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(wt(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(n[f],s[f])}if(t===!0){let f=Math.acos(wt(s[0].dot(s[e]),-1,1));f/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),a[p].crossVectors(n[p],s[p])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},jr=class extends ei{constructor(e=0,t=0,i=1,n=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let i=t,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=a?0:n),this.aClockwise!==!0||a||(s===n?s=-n:s-=n);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ic=class extends jr{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bc(){let r=0,e=0,t=0,i=0;function n(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,n(a,o,d,f)},calc:function(s){let a=s*s;return r+e*s+t*a+i*(a*s)}}}var Gs=new M,el=new Bc,tl=new Bc,il=new Bc,nc=class extends ei{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new M){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=n[(c-1)%s]:(Gs.subVectors(n[0],n[1]).add(n[0]),o=Gs);let u=n[c%s],d=n[(c+1)%s];if(this.closed||c+2<s?l=n[(c+2)%s]:(Gs.subVectors(n[s-1],n[s-2]).add(n[s-1]),l=Gs),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(l),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),el.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,p,v,m),tl.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,p,v,m),il.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,p,v,m)}else this.curveType==="catmullrom"&&(el.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),tl.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),il.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(el.calc(h),tl.calc(h),il.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new M().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Uu(r,e,t,i,n){let s=.5*(i-e),a=.5*(n-t),o=r*r;return(2*t-2*i+s+a)*(r*o)+(-3*t+3*i-2*s-a)*o+s*r+t}function kr(r,e,t,i){return(function(n,s){let a=1-n;return a*a*s})(r,e)+(function(n,s){return 2*(1-n)*n*s})(r,t)+(function(n,s){return n*n*s})(r,i)}function Or(r,e,t,i,n){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,i)+(function(s,a){return s*s*s*a})(r,n)}var ma=class extends ei{constructor(e=new re,t=new re,i=new re,n=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new re){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Or(e,n.x,s.x,a.x,o.x),Or(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rc=class extends ei{constructor(e=new M,t=new M,i=new M,n=new M){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new M){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Or(e,n.x,s.x,a.x,o.x),Or(e,n.y,s.y,a.y,o.y),Or(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ga=class extends ei{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends ei{constructor(e=new M,t=new M){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new M){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new M){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends ei{constructor(e=new re,t=new re,i=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new re){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(kr(e,n.x,s.x,a.x),kr(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends ei{constructor(e=new M,t=new M,i=new M){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new M){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(kr(e,n.x,s.x,a.x),kr(e,n.y,s.y,a.y),kr(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Uu(o,l.x,c.x,h.x,u.x),Uu(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new re().fromArray(n))}return this}},ya=Object.freeze({__proto__:null,ArcCurve:ic,CatmullRomCurve3:nc,CubicBezierCurve:ma,CubicBezierCurve3:rc,EllipseCurve:jr,LineCurve:ga,LineCurve3:sc,QuadraticBezierCurve:va,QuadraticBezierCurve3:_a,SplineCurve:xa}),ac=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ya[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new ya[n.type]().fromJSON(n))}return this}},Yr=class extends ac{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ga(this.currentPoint.clone(),new re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new va(this.currentPoint.clone(),new re(e,t),new re(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){let o=new ma(this.currentPoint.clone(),new re(e,t),new re(i,n),new re(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new xa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,s,a,o,l),this}absellipse(e,t,i,n,s,a,o,l){let c=new jr(e,t,i,n,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ma=class r extends We{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=wt(n,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new M,d=new re,f=new M,p=new M,v=new M,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,f.x=1*g,f.y=-m,f.z=0*g,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,f.x=1*g,f.y=-m,f.z=0*g,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let _=0;_<=t;_++){let x=i+_*h*n,y=Math.sin(x),A=Math.cos(x);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*y,u.y=e[T].y,u.z=e[T].x*A,a.push(u.x,u.y,u.z),d.x=_/t,d.y=T/(e.length-1),o.push(d.x,d.y);let P=l[3*T+0]*y,D=l[3*T+1],k=l[3*T+0]*A;c.push(P,D,k)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){let y=x+_*e.length,A=y,T=y+e.length,P=y+e.length+1,D=y+1;s.push(A,T,D),s.push(P,D,T)}this.setIndex(s),this.setAttribute("position",new Te(a,3)),this.setAttribute("uv",new Te(o,2)),this.setAttribute("normal",new Te(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},oc=class r extends Ma{constructor(e=1,t=1,i=4,n=8){let s=new Yr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},lc=class r extends We{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new M,h=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(o,3)),this.setAttribute("uv",new Te(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xn=class r extends We{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,v=[],m=i/2,g=0;function _(x){let y=p,A=new re,T=new M,P=0,D=x===!0?e:t,k=x===!0?1:-1;for(let q=1;q<=n;q++)u.push(0,m*k,0),d.push(0,k,0),f.push(.5,.5),p++;let G=p;for(let q=0;q<=n;q++){let H=q/n*l+o,j=Math.cos(H),W=Math.sin(H);T.x=D*W,T.y=m*k,T.z=D*j,u.push(T.x,T.y,T.z),d.push(0,k,0),A.x=.5*j+.5,A.y=.5*W*k+.5,f.push(A.x,A.y),p++}for(let q=0;q<n;q++){let H=y+q,j=G+q;x===!0?h.push(j,j+1,H):h.push(j+1,j,H),P+=3}c.addGroup(g,P,x===!0?1:2),g+=P}(function(){let x=new M,y=new M,A=0,T=(t-e)/i;for(let P=0;P<=s;P++){let D=[],k=P/s,G=k*(t-e)+e;for(let q=0;q<=n;q++){let H=q/n,j=H*l+o,W=Math.sin(j),Z=Math.cos(j);y.x=G*W,y.y=-k*i+m,y.z=G*Z,u.push(y.x,y.y,y.z),x.set(W,T,Z).normalize(),d.push(x.x,x.y,x.z),f.push(H,1-k),D.push(p++)}v.push(D)}for(let P=0;P<n;P++)for(let D=0;D<s;D++){let k=v[D][P],G=v[D+1][P],q=v[D+1][P+1],H=v[D][P+1];(e>0||D!==0)&&(h.push(k,G,H),A+=3),(t>0||D!==s-1)&&(h.push(G,q,H),A+=3)}c.addGroup(g,A,0),g+=A})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Te(u,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zr=class r extends xn{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yn=class r extends We{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];function o(d,f,p,v){let m=v+1,g=[];for(let _=0;_<=m;_++){g[_]=[];let x=d.clone().lerp(p,_/m),y=f.clone().lerp(p,_/m),A=m-_;for(let T=0;T<=A;T++)g[_][T]=T===0&&_===m?x:x.clone().lerp(y,T/A)}for(let _=0;_<m;_++)for(let x=0;x<2*(m-_)-1;x++){let y=Math.floor(x/2);x%2==0?(l(g[_][y+1]),l(g[_+1][y]),l(g[_][y])):(l(g[_][y+1]),l(g[_+1][y+1]),l(g[_+1][y]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,f){let p=3*d;f.x=e[p+0],f.y=e[p+1],f.z=e[p+2]}function h(d,f,p,v){v<0&&d.x===1&&(a[f]=d.x-1),p.x===0&&p.z===0&&(a[f]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let f=new M,p=new M,v=new M;for(let m=0;m<t.length;m+=3)c(t[m+0],f),c(t[m+1],p),c(t[m+2],v),o(f,p,v,d)})(n),(function(d){let f=new M;for(let p=0;p<s.length;p+=3)f.x=s[p+0],f.y=s[p+1],f.z=s[p+2],f.normalize().multiplyScalar(d),s[p+0]=f.x,s[p+1]=f.y,s[p+2]=f.z})(i),(function(){let d=new M;for(let p=0;p<s.length;p+=3){d.x=s[p+0],d.y=s[p+1],d.z=s[p+2];let v=u(d)/2/Math.PI+.5,m=(f=d,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);a.push(v,1-m)}var f;(function(){let p=new M,v=new M,m=new M,g=new M,_=new re,x=new re,y=new re;for(let A=0,T=0;A<s.length;A+=9,T+=6){p.set(s[A+0],s[A+1],s[A+2]),v.set(s[A+3],s[A+4],s[A+5]),m.set(s[A+6],s[A+7],s[A+8]),_.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),y.set(a[T+4],a[T+5]),g.copy(p).add(v).add(m).divideScalar(3);let P=u(g);h(_,T+0,p,P),h(x,T+2,v,P),h(y,T+4,m,P)}})(),(function(){for(let p=0;p<a.length;p+=6){let v=a[p+0],m=a[p+2],g=a[p+4],_=Math.max(v,m,g),x=Math.min(v,m,g);_>.9&&x<.1&&(v<.2&&(a[p+0]+=1),m<.2&&(a[p+2]+=1),g<.2&&(a[p+4]+=1))}})()})(),this.setAttribute("position",new Te(s,3)),this.setAttribute("normal",new Te(s.slice(),3)),this.setAttribute("uv",new Te(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},cc=class r extends yn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ws=new M,qs=new M,nl=new M,Xs=new Xi,hc=class extends We{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(ta*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:m,c:g}=Xs;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Xs.getNormal(nl),u[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[2]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let x=(_+1)%3,y=u[_],A=u[x],T=Xs[h[_]],P=Xs[h[x]],D=`${y}_${A}`,k=`${A}_${y}`;k in d&&d[k]?(nl.dot(d[k].normal)<=s&&(f.push(T.x,T.y,T.z),f.push(P.x,P.y,P.z)),d[k]=null):D in d||(d[D]={index0:c[_],index1:c[x],normal:nl.clone()})}}for(let p in d)if(d[p]){let{index0:v,index1:m}=d[p];Ws.fromBufferAttribute(o,v),qs.fromBufferAttribute(o,m),f.push(Ws.x,Ws.y,Ws.z),f.push(qs.x,qs.y,qs.z)}this.setAttribute("position",new Te(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ba=class extends Yr{constructor(e){super(e),this.uuid=hr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new Yr().fromJSON(n))}return this}},Am=function(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=Du(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,f;if(i&&(s=(function(p,v,m,g){let _=[],x,y,A,T,P;for(x=0,y=v.length;x<y;x++)A=v[x]*g,T=x<y-1?v[x+1]*g:p.length,P=Du(p,A,T,g,!1),P===P.next&&(P.steiner=!0),_.push(Nm(P));for(_.sort(Lm),x=0;x<_.length;x++)m=Um(_[x],m);return m})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let p=t;p<n;p+=t)u=r[p],d=r[p+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Kr(s,a,t,o,l,f,0),a};function Du(r,e,t,i,n){let s,a;if(n===(function(o,l,c,h){let u=0;for(let d=l,f=c-h;d<c;d+=h)u+=(o[f]-o[d])*(o[d+1]+o[f+1]),f=d;return u})(r,e,t,i)>0)for(s=e;s<t;s+=i)a=Nu(s,r[s],r[s+1],a);else for(s=t-i;s>=e;s-=i)a=Nu(s,r[s],r[s+1],a);return a&&La(a,a.next)&&($r(a),a=a.next),a}function Mn(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!La(i,i.next)&&ot(i.prev,i,i.next)!==0)i=i.next;else{if($r(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Kr(r,e,t,i,n,s,a){if(!r)return;!a&&s&&(function(h,u,d,f){let p=h;do p.z===0&&(p.z=uc(p.x,p.y,u,d,f)),p.prevZ=p.prev,p.nextZ=p.next,p=p.next;while(p!==h);p.prevZ.nextZ=null,p.prevZ=null,(function(v){let m,g,_,x,y,A,T,P,D=1;do{for(g=v,v=null,y=null,A=0;g;){for(A++,_=g,T=0,m=0;m<D&&(T++,_=_.nextZ,_);m++);for(P=D;T>0||P>0&&_;)T!==0&&(P===0||!_||g.z<=_.z)?(x=g,g=g.nextZ,T--):(x=_,_=_.nextZ,P--),y?y.nextZ=x:v=x,x.prevZ=y,y=x;g=_}y.nextZ=null,D*=2}while(A>1)})(p)})(r,i,n,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?Cm(r,i,n,s):Rm(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),$r(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?Kr(r=Pm(Mn(r),e,t),e,t,i,n,s,2):a===2&&Im(r,e,t,i,n,s):Kr(Mn(r),e,t,i,n,s,1);break}}function Rm(r){let e=r.prev,t=r,i=r.next;if(ot(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=n<s?n<a?n:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=n>s?n>a?n:a:s>a?s:a,f=o>l?o>c?o:c:l>c?l:c,p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&jn(n,o,s,l,a,c,p.x,p.y)&&ot(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Cm(r,e,t,i){let n=r.prev,s=r,a=r.next;if(ot(n,s,a)>=0)return!1;let o=n.x,l=s.x,c=a.x,h=n.y,u=s.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,p=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,g=uc(f,p,e,t,i),_=uc(v,m,e,t,i),x=r.prevZ,y=r.nextZ;for(;x&&x.z>=g&&y&&y.z<=_;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==n&&x!==a&&jn(o,h,l,u,c,d,x.x,x.y)&&ot(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==n&&y!==a&&jn(o,h,l,u,c,d,y.x,y.y)&&ot(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=g;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==n&&x!==a&&jn(o,h,l,u,c,d,x.x,x.y)&&ot(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==n&&y!==a&&jn(o,h,l,u,c,d,y.x,y.y)&&ot(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Pm(r,e,t){let i=r;do{let n=i.prev,s=i.next.next;!La(n,s)&&od(n,i,i.next,s)&&Jr(n,s)&&Jr(s,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),$r(i),$r(i.next),i=r=s),i=i.next}while(i!==r);return Mn(i)}function Im(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&km(a,o)){let l=ld(a,o);return a=Mn(a,a.next),l=Mn(l,l.next),Kr(a,e,t,i,n,s,0),void Kr(l,e,t,i,n,s,0)}o=o.next}a=a.next}while(a!==r)}function Lm(r,e){return r.x-e.x}function Um(r,e){let t=(function(n,s){let a,o=s,l=-1/0,c=n.x,h=n.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,f=a.y,p,v=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&jn(h<f?c:l,h,d,f,h<f?l:c,h,o.x,o.y)&&(p=Math.abs(h-o.y)/(c-o.x),Jr(o,n)&&(p<v||p===v&&(o.x>a.x||o.x===a.x&&Dm(a,o)))&&(a=o,v=p)),o=o.next;while(o!==u);return a})(r,e);if(!t)return e;let i=ld(t,r);return Mn(i,i.next),Mn(t,t.next)}function Dm(r,e){return ot(r.prev,r,e.prev)<0&&ot(e.next,r,r.next)<0}function uc(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Nm(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function jn(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function km(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&od(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(r,e)&&(Jr(r,e)&&Jr(e,r)&&(function(t,i){let n=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==t);return s})(r,e)&&(ot(r.prev,r,e.prev)||ot(r,e.prev,e))||La(r,e)&&ot(r.prev,r,r.next)>0&&ot(e.prev,e,e.next)>0)}function ot(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function La(r,e){return r.x===e.x&&r.y===e.y}function od(r,e,t,i){let n=Ys(ot(r,e,t)),s=Ys(ot(r,e,i)),a=Ys(ot(t,i,r)),o=Ys(ot(t,i,e));return n!==s&&a!==o||!(n!==0||!js(r,t,e))||!(s!==0||!js(r,i,e))||!(a!==0||!js(t,r,i))||!(o!==0||!js(t,e,i))}function js(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Ys(r){return r>0?1:r<0?-1:0}function Jr(r,e){return ot(r.prev,r,r.next)<0?ot(r,e,r.next)>=0&&ot(r,r.prev,e)>=0:ot(r,e,r.prev)<0||ot(r,r.next,e)<0}function ld(r,e){let t=new dc(r.i,r.x,r.y),i=new dc(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Nu(r,e,t,i){let n=new dc(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function $r(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function dc(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var ji=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];ku(e),Ou(i,e);let a=e.length;t.forEach(ku);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,Ou(i,t[l]);let o=Am(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function ku(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Ou(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var pc=class r extends We{constructor(e=new ba([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Om,x,y,A,T,P,D=!1;g&&(x=g.getSpacedPoints(h),D=!0,d=!1,y=g.computeFrenetFrames(h,!1),A=new M,T=new M,P=new M),d||(m=0,f=0,p=0,v=0);let k=o.extractPoints(c),G=k.shape,q=k.holes;if(!ji.isClockWise(G)){G=G.reverse();for(let U=0,R=q.length;U<R;U++){let L=q[U];ji.isClockWise(L)&&(q[U]=L.reverse())}}let H=ji.triangulateShape(G,q),j=G;for(let U=0,R=q.length;U<R;U++){let L=q[U];G=G.concat(L)}function W(U,R,L){return R||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(R,L)}let Z=G.length,I=H.length;function te(U,R,L){let b,C,B,ee=U.x-R.x,O=U.y-R.y,$=L.x-U.x,J=L.y-U.y,ie=ee*ee+O*O,ue=ee*J-O*$;if(Math.abs(ue)>Number.EPSILON){let he=Math.sqrt(ie),Me=Math.sqrt($*$+J*J),Re=R.x-O/he,qe=R.y+ee/he,ke=((L.x-J/Me-Re)*J-(L.y+$/Me-qe)*$)/(ee*J-O*$);b=Re+ee*ke-U.x,C=qe+O*ke-U.y;let be=b*b+C*C;if(be<=2)return new re(b,C);B=Math.sqrt(be/2)}else{let he=!1;ee>Number.EPSILON?$>Number.EPSILON&&(he=!0):ee<-Number.EPSILON?$<-Number.EPSILON&&(he=!0):Math.sign(O)===Math.sign(J)&&(he=!0),he?(b=-O,C=ee,B=Math.sqrt(ie)):(b=ee,C=O,B=Math.sqrt(ie/2))}return new re(b/B,C/B)}let K=[];for(let U=0,R=j.length,L=R-1,b=U+1;U<R;U++,L++,b++)L===R&&(L=0),b===R&&(b=0),K[U]=te(j[U],j[L],j[b]);let fe=[],ye,ne=K.concat();for(let U=0,R=q.length;U<R;U++){let L=q[U];ye=[];for(let b=0,C=L.length,B=C-1,ee=b+1;b<C;b++,B++,ee++)B===C&&(B=0),ee===C&&(ee=0),ye[b]=te(L[b],L[B],L[ee]);fe.push(ye),ne=ne.concat(ye)}for(let U=0;U<m;U++){let R=U/m,L=f*Math.cos(R*Math.PI/2),b=p*Math.sin(R*Math.PI/2)+v;for(let C=0,B=j.length;C<B;C++){let ee=W(j[C],K[C],b);ge(ee.x,ee.y,-L)}for(let C=0,B=q.length;C<B;C++){let ee=q[C];ye=fe[C];for(let O=0,$=ee.length;O<$;O++){let J=W(ee[O],ye[O],b);ge(J.x,J.y,-L)}}}let oe=p+v;for(let U=0;U<Z;U++){let R=d?W(G[U],ne[U],oe):G[U];D?(T.copy(y.normals[0]).multiplyScalar(R.x),A.copy(y.binormals[0]).multiplyScalar(R.y),P.copy(x[0]).add(T).add(A),ge(P.x,P.y,P.z)):ge(R.x,R.y,0)}for(let U=1;U<=h;U++)for(let R=0;R<Z;R++){let L=d?W(G[R],ne[R],oe):G[R];D?(T.copy(y.normals[U]).multiplyScalar(L.x),A.copy(y.binormals[U]).multiplyScalar(L.y),P.copy(x[U]).add(T).add(A),ge(P.x,P.y,P.z)):ge(L.x,L.y,u/h*U)}for(let U=m-1;U>=0;U--){let R=U/m,L=f*Math.cos(R*Math.PI/2),b=p*Math.sin(R*Math.PI/2)+v;for(let C=0,B=j.length;C<B;C++){let ee=W(j[C],K[C],b);ge(ee.x,ee.y,u+L)}for(let C=0,B=q.length;C<B;C++){let ee=q[C];ye=fe[C];for(let O=0,$=ee.length;O<$;O++){let J=W(ee[O],ye[O],b);D?ge(J.x,J.y+x[h-1].y,x[h-1].x+L):ge(J.x,J.y,u+L)}}}function pe(U,R){let L=U.length;for(;--L>=0;){let b=L,C=L-1;C<0&&(C=U.length-1);for(let B=0,ee=h+2*m;B<ee;B++){let O=Z*B,$=Z*(B+1);E(R+b+O,R+C+O,R+C+$,R+b+$)}}}function ge(U,R,L){l.push(U),l.push(R),l.push(L)}function ce(U,R,L){w(U),w(R),w(L);let b=n.length/3,C=_.generateTopUV(i,n,b-3,b-2,b-1);N(C[0]),N(C[1]),N(C[2])}function E(U,R,L,b){w(U),w(R),w(b),w(R),w(L),w(b);let C=n.length/3,B=_.generateSideWallUV(i,n,C-6,C-3,C-2,C-1);N(B[0]),N(B[1]),N(B[3]),N(B[1]),N(B[2]),N(B[3])}function w(U){n.push(l[3*U+0]),n.push(l[3*U+1]),n.push(l[3*U+2])}function N(U){s.push(U.x),s.push(U.y)}(function(){let U=n.length/3;if(d){let R=0,L=Z*R;for(let b=0;b<I;b++){let C=H[b];ce(C[2]+L,C[1]+L,C[0]+L)}R=h+2*m,L=Z*R;for(let b=0;b<I;b++){let C=H[b];ce(C[0]+L,C[1]+L,C[2]+L)}}else{for(let R=0;R<I;R++){let L=H[R];ce(L[2],L[1],L[0])}for(let R=0;R<I;R++){let L=H[R];ce(L[0]+Z*h,L[1]+Z*h,L[2]+Z*h)}}i.addGroup(U,n.length/3-U,0)})(),(function(){let U=n.length/3,R=0;pe(j,R),R+=j.length;for(let L=0,b=q.length;L<b;L++){let C=q[L];pe(C,R),R+=C.length}i.addGroup(U,n.length/3-U,1)})()}this.setAttribute("position",new Te(n,3)),this.setAttribute("uv",new Te(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new ya[n.type]().fromJSON(n)),new r(i,e.options)}},Om={generateTopUV:function(r,e,t,i,n){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*n],h=e[3*n+1];return[new re(s,a),new re(o,l),new re(c,h)]},generateSideWallUV:function(r,e,t,i,n,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*n],f=e[3*n+1],p=e[3*n+2],v=e[3*s],m=e[3*s+1],g=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new re(a,1-l),new re(c,1-u),new re(d,1-p),new re(v,1-g)]:[new re(o,1-l),new re(h,1-u),new re(f,1-p),new re(m,1-g)]}},Qr=class r extends yn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},es=class r extends yn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ts=class r extends We{constructor(e=.5,t=1,i=32,n=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(n=Math.max(1,n)),f=new M,p=new re;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){let g=s+m/i*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let v=0;v<n;v++){let m=v*(i+1);for(let g=0;g<i;g++){let _=g+m,x=_,y=_+i+1,A=_+i+2,T=_+1;o.push(x,y,T),o.push(y,A,T)}}this.setIndex(o),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},fc=class r extends We{constructor(e=new ba([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=n.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;ji.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];ji.isClockWise(_)===!0&&(p[m]=_.reverse())}let v=ji.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];f=f.concat(_)}for(let m=0,g=f.length;m<g;m++){let _=f[m];n.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],x=_[0]+u,y=_[1]+u,A=_[2]+u;i.push(x,y,A),l+=3}}this.setIndex(i),this.setAttribute("position",new Te(n,3)),this.setAttribute("normal",new Te(s,3)),this.setAttribute("uv",new Te(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,s=t.length;n<s;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,s=e.shapes.length;n<s;n++){let a=t[e.shapes[n]];i.push(a)}return new r(i,e.curveSegments)}},bn=class r extends We{constructor(e=1,t=32,i=16,n=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new M,d=new M,f=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let _=[],x=g/i,y=0;g===0&&a===0?y=.5/t:g===i&&l===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){let T=A/t;u.x=-e*Math.cos(n+T*s)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(n+T*s)*Math.sin(a+x*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(T+y,1-x),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){let x=h[g][_+1],y=h[g][_],A=h[g+1][_],T=h[g+1][_+1];(g!==0||a>0)&&f.push(x,y,T),(g!==i-1||l<Math.PI)&&f.push(y,A,T)}this.setIndex(f),this.setAttribute("position",new Te(p,3)),this.setAttribute("normal",new Te(v,3)),this.setAttribute("uv",new Te(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},mc=class r extends yn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},is=class r extends We{constructor(e=1,t=.4,i=12,n=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],c=[],h=new M,u=new M,d=new M;for(let f=0;f<=i;f++)for(let p=0;p<=n;p++){let v=p/n*s,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=n;p++){let v=(n+1)*f+p-1,m=(n+1)*(f-1)+p-1,g=(n+1)*(f-1)+p,_=(n+1)*f+p;a.push(v,m,_),a.push(m,g,_)}this.setIndex(a),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},gc=class r extends We{constructor(e=1,t=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],u=new M,d=new M,f=new M,p=new M,v=new M,m=new M,g=new M;for(let x=0;x<=i;++x){let y=x/i*s*Math.PI*2;_(y,s,a,e,f),_(y+.01,s,a,e,p),m.subVectors(p,f),g.addVectors(p,f),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let A=0;A<=n;++A){let T=A/n*Math.PI*2,P=-t*Math.cos(T),D=t*Math.sin(T);u.x=f.x+(P*g.x+D*v.x),u.y=f.y+(P*g.y+D*v.y),u.z=f.z+(P*g.z+D*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(x/i),h.push(A/n)}}for(let x=1;x<=i;x++)for(let y=1;y<=n;y++){let A=(n+1)*(x-1)+(y-1),T=(n+1)*x+(y-1),P=(n+1)*x+y,D=(n+1)*(x-1)+y;o.push(A,T,D),o.push(T,P,D)}function _(x,y,A,T,P){let D=Math.cos(x),k=Math.sin(x),G=A/y*x,q=Math.cos(G);P.x=T*(2+q)*.5*D,P.y=T*(2+q)*k*.5,P.z=T*Math.sin(G)*.5}this.setIndex(o),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},vc=class r extends We{constructor(e=new _a(new M(-1,-1,0),new M(-1,1,0),new M(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new M,l=new M,c=new re,h=new M,u=[],d=[],f=[],p=[];function v(m){h=e.getPointAt(m/t,h);let g=a.normals[m],_=a.binormals[m];for(let x=0;x<=n;x++){let y=x/n*Math.PI*2,A=Math.sin(y),T=-Math.cos(y);l.x=T*g.x+A*_.x,l.y=T*g.y+A*_.y,l.z=T*g.z+A*_.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=n;g++)c.x=m/t,c.y=g/n,f.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=n;g++){let _=(n+1)*(m-1)+(g-1),x=(n+1)*m+(g-1),y=(n+1)*m+g,A=(n+1)*(m-1)+g;p.push(_,x,A),p.push(x,y,A)}})()})(),this.setIndex(p),this.setAttribute("position",new Te(u,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new ya[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},_c=class extends We{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new M,s=new M;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let f=d,p=d+u.count;f<p;f+=3)for(let v=0;v<3;v++){let m=o.getX(f+v),g=o.getX(f+(v+1)%3);n.fromBufferAttribute(a,m),s.fromBufferAttribute(a,g),Bu(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;n.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Bu(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Te(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Bu(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var Cg=Object.freeze({__proto__:null,BoxGeometry:Ki,CapsuleGeometry:oc,CircleGeometry:lc,ConeGeometry:Zr,CylinderGeometry:xn,DodecahedronGeometry:cc,EdgesGeometry:hc,ExtrudeGeometry:pc,IcosahedronGeometry:Qr,LatheGeometry:Ma,OctahedronGeometry:es,PlaneGeometry:Ni,PolyhedronGeometry:yn,RingGeometry:ts,ShapeGeometry:fc,SphereGeometry:bn,TetrahedronGeometry:mc,TorusGeometry:is,TorusKnotGeometry:gc,TubeGeometry:vc,WireframeGeometry:_c});var Sa=class extends Zi{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new _e(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function Zs(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Bm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var lr=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];t:{e:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break i}if(e>=s)break t;{let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xc=class extends lr{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nh:s=e,o=2*t-i;break;case kh:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nh:a=e,l=2*i-t;break;case kh:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(n-t),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,x=(-1-f)*m+(1.5+f)*v+.5*p,y=f*m-f*v;for(let A=0;A!==o;++A)s[A]=g*a[h+A]+_*a[c+A]+x*a[l+A]+y*a[u+A];return s}},yc=class extends lr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Mc=class extends lr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},ci=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zs(t,this.TimeBufferType),this.values=Zs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Zs(e.times,Array),values:Zs(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ia:t=this.InterpolantFactoryMethodDiscrete;break;case kl:t=this.InterpolantFactoryMethodLinear;break;case Eo:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return kl;case this.InterpolantFactoryMethodSmooth:return Eo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&Bm(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Eo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(n)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let f=0;f!==i;++f){let p=t[h+f];if(p!==t[u+f]||p!==t[d+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ci.prototype.TimeBufferType=Float32Array,ci.prototype.ValueBufferType=Float32Array,ci.prototype.DefaultInterpolation=kl;var mn=class extends ci{constructor(e,t,i){super(e,t,i)}};mn.prototype.ValueTypeName="bool",mn.prototype.ValueBufferType=Array,mn.prototype.DefaultInterpolation=ia,mn.prototype.InterpolantFactoryMethodLinear=void 0,mn.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends ci{};bc.prototype.ValueTypeName="color";var Sc=class extends ci{};Sc.prototype.ValueTypeName="number";var wc=class extends lr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)$t.slerpFlat(s,0,a,c-o,a,c,l);return s}},wa=class extends ci{InterpolantFactoryMethodLinear(e){return new wc(this.times,this.values,this.getValueSize(),e)}};wa.prototype.ValueTypeName="quaternion",wa.prototype.InterpolantFactoryMethodSmooth=void 0;var gn=class extends ci{constructor(e,t,i){super(e,t,i)}};gn.prototype.ValueTypeName="string",gn.prototype.ValueBufferType=Array,gn.prototype.DefaultInterpolation=ia,gn.prototype.InterpolantFactoryMethodLinear=void 0,gn.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends ci{};Tc.prototype.ValueTypeName="vector";var Ec=class{constructor(e,t,i){let n=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,l),o===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},Fm=new Ec,Ac=class{constructor(e){this.manager=e!==void 0?e:Fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(n,s){i.load(e,n,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ac.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ta=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ea=class extends Ta{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},rl=new Ae,Fu=new M,zu=new M,Rc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Fu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fu),zu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zu),t.updateMatrixWorld(),rl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(rl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Pg=new Ae,Ig=new M,Lg=new M;var Cc=class extends Rc{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Aa=class extends Ta{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new Cc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ug=new Ae,Dg=new Ae,Ng=new Ae;var kg=new M,Og=new $t,Bg=new M,Fg=new M;var zg=new M,Hg=new $t,Vg=new M,Gg=new M;var Fc="\\[\\]\\.:\\/",zm=new RegExp("["+Fc+"]","g"),sl="[^"+Fc+"]",Hm="[^"+Fc.replace("\\.","")+"]",Vm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",sl)+/(WCOD+)?/.source.replace("WCOD",Hm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sl)+"$"),Gm=["material","materials","bones","map"],rt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zm,"")}static parseTrackName(e){let t=Vm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Gm.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=class{constructor(r,e,t){let i=t||rt.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,i)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray],rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wg=new Float32Array(1);var qg=new Ae;var Xg=new re;var jg=new M,Yg=new M;var Zg=new M;var Kg=new M,Jg=new Ae,$g=new Ae;var Qg=new M,ev=new _e,tv=new _e;var iv=new M,nv=new M,rv=new M;var sv=new M,av=new Gr;var ov=new ui;var lv=new M;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var je=(r,e,t)=>r<e?e:r>t?t:r,Si=(r,e,t)=>r+(e-r)*t,Et=(r,e,t,i)=>r+(e-r)*(1-Math.exp(-t*Math.max(0,i))),Ua=(r,e,t)=>{let i=je((t-r)/(e-r),0,1);return i*i*(3-2*i)},Da=Math.PI*2;function wn(r){let e=r>>>0,t=()=>{e=e+1831565813|0;let i=Math.imul(e^e>>>15,1|e);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return t.range=(i,n)=>i+(n-i)*t(),t.int=(i,n)=>Math.floor(t.range(i,n+1)),t.pick=i=>i[Math.floor(t()*i.length)],t.chance=i=>t()<i,t}var lt=r=>Math.round(r).toLocaleString("ru-RU").replace(/ /g," ");var Wm=`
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
}`,qm=`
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
}`,dr=class{constructor(e,t){this.n=e,this.cur=0,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.size=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e),this.par=new Float32Array(e*5);let i=new We;i.setAttribute("position",new Ze(this.pos,3)),i.setAttribute("pcolor",new Ze(this.col,4)),i.setAttribute("size",new Ze(this.size,1)),this.points=new _n(i,t),this.points.frustumCulled=!1}emit(e,t,i,n,s,a,o,l,c,h,u,d,f=1,p=0,v=0){let m=this.cur;this.cur=(m+1)%this.n,this.pos.set([e,t,i],m*3),this.vel.set([n,s,a],m*3),this.col.set([h,u,d,f],m*4),this.par.set([l,c,f,p,v],m*5),this.life[m]=this.max[m]=o,this.size[m]=l}update(e){let{pos:t,vel:i,col:n,size:s,life:a,max:o,par:l}=this;for(let h=0;h<this.n;h++){if(a[h]<=0)continue;if(a[h]-=e,a[h]<=0){s[h]=0;continue}let u=1-a[h]/o[h],d=Math.max(0,1-l[h*5+4]*e);i[h*3]*=d,i[h*3+1]=i[h*3+1]*d-l[h*5+3]*e,i[h*3+2]*=d,t[h*3]+=i[h*3]*e,t[h*3+1]+=i[h*3+1]*e,t[h*3+2]+=i[h*3+2]*e,s[h]=Si(l[h*5],l[h*5+1],u),n[h*4+3]=l[h*5+2]*(1-u*u)}let c=this.points.geometry.attributes;c.position.needsUpdate=c.pcolor.needsUpdate=c.size.needsUpdate=!0}},Na=class{constructor(e){this.scene=e,this.shared={uScale:{value:600},uFade:{value:new re(380,470)}};let t=i=>new It({vertexShader:Wm,fragmentShader:qm,uniforms:{...this.shared,uShape:{value:i?1:0}},transparent:!0,depthWrite:!1,blending:Vu,blendSrc:i?Br:rs,blendDst:i?rs:Ra,blendSrcAlpha:Ra,blendDstAlpha:rs});this.matGlow=t(!0),this.soft=new dr(1200,t(!1)),this.add=new dr(900,this.matGlow),this.hard=new dr(400,t(!1)),e.add(this.soft.points,this.add.points,this.hard.points),this.flakeN=520,this.flake=new dr(this.flakeN,t(!1));for(let i=0;i<this.flakeN;i++)this.flake.pos.set([Math.random()*70,Math.random()*34,Math.random()*90],i*3),this.flake.col.set([1,1,1,.85],i*4),this.flake.size[i]=.1+Math.random()*.16,this.flake.vel.set([Math.random()-.5,-2-Math.random()*2,Math.random()-.5],i*3);this.flakeBase=this.flake.pos.slice(),e.add(this.flake.points),this.t=0}glowPoints(e){let t=e.length,i=new Float32Array(t*3),n=new Float32Array(t*4),s=new Float32Array(t);e.forEach((l,c)=>{i.set([l[0],l[1],l[2]],c*3),n.set([l[4],l[5],l[6],.7],c*4),s[c]=l[3]*.22});let a=new We;a.setAttribute("position",new Ze(i,3)),a.setAttribute("pcolor",new Ze(n,4)),a.setAttribute("size",new Ze(s,1));let o=new _n(a,this.matGlow);return o.frustumCulled=!1,o}spray(e,t,i,n,s){let a=Math.ceil(s*3);for(let o=0;o<a;o++)this.soft.emit(e+(Math.random()-.5)*.5,t+.1,i+Math.random()*.6,n*(2+Math.random()*5)*s,1.5+Math.random()*3.5*s,2+Math.random()*3,.45+Math.random()*.3,.35,1.3,1,1,1,.75,9,1.5)}puff(e,t,i,n=18,s=1){for(let a=0;a<n;a++){let o=Math.random()*6.28,l=(1+Math.random()*4)*s;this.soft.emit(e,t+.3,i,Math.cos(o)*l,1+Math.random()*4*s,Math.sin(o)*l,.6+Math.random()*.4,.5*s,2.2*s,1,1,1,.8,6,2)}}smoke(e,t,i){this.soft.emit(e,t,i,.5+Math.random()*.4,1.3,.1,3.2,.5,2.6,.93,.9,.96,.4,-.1,.2)}sparkle(e,t,i,n,s,a,o=10,l=1){for(let c=0;c<o;c++){let h=Math.random()*6.28,u=Math.random()*3.14-1.57,d=(2+Math.random()*5)*l;this.add.emit(e,t,i,Math.cos(h)*Math.cos(u)*d,Math.sin(u)*d+2,Math.sin(h)*Math.cos(u)*d,.4+Math.random()*.4,.7*l,.1,n,s,a,1,6,2)}}confetti(e,t,i,n=40){let s=[[.89,.23,.18],[1,.77,.19],[1,.95,.86],[.25,.82,.48],[.29,.66,1]];for(let a=0;a<n;a++){let o=s[a%5],l=Math.random()*6.28,c=2+Math.random()*5;this.hard.emit(e,t,i,Math.cos(l)*c,4+Math.random()*6,Math.sin(l)*c,1+Math.random()*.8,.28,.2,o[0],o[1],o[2],1,9,1.8)}}firework(e,t,i,n,s,a){for(let o=0;o<70;o++){let l=Math.random()*6.28,c=Math.acos(2*Math.random()-1)-1.57,h=16+Math.random()*6;this.add.emit(e,t,i,Math.cos(l)*Math.cos(c)*h,Math.sin(c)*h,Math.sin(l)*Math.cos(c)*h,1.3+Math.random()*.6,3.2,.6,n,s,a,1,5,1.6)}}update(e,t,i){this.t+=e,this.shared.uScale.value=i/(2*Math.tan(t.fov*Math.PI/360)),this.soft.update(e),this.add.update(e),this.hard.update(e);let n=this.flake,s=t.position.x-35,a=t.position.y-12,o=t.position.z-75,l=(c,h)=>(c%h+h)%h;for(let c=0;c<this.flakeN;c++){let h=this.flakeBase,u=c*3;n.pos[u]=s+l(h[u]+n.vel[u]*this.t+Math.sin(this.t+c)*.6-s,70),n.pos[u+1]=a+l(h[u+1]+n.vel[u+1]*this.t-a,34),n.pos[u+2]=o+l(h[u+2]-o,90)}n.points.geometry.attributes.position.needsUpdate=!0}},ka=class{constructor(e,t=56){this.n=t,this.pts=[],this.pos=new Float32Array(t*6),this.col=new Float32Array(t*8);let i=[];for(let s=0;s<t-1;s++)i.push(s*2,s*2+1,s*2+2,s*2+1,s*2+3,s*2+2);let n=new We;n.setAttribute("position",new Ze(this.pos,3)),n.setAttribute("color",new Ze(this.col,4)),n.setIndex(i),this.mesh=new Pe(n,new Qt({vertexColors:!0,transparent:!0,depthWrite:!1,side:ns,fog:!0})),this.mesh.frustumCulled=!1,e.add(this.mesh),this.color=[.55,.62,.9]}clear(){this.pts.length=0}push(e,t,i,n,s,a,o){this.pts.unshift([e-n*a,t,i-s*a,e+n*a,t,i+s*a,o?1:0]),this.pts.length>this.n&&this.pts.pop()}update(){let[e,t,i]=this.color;for(let n=0;n<this.n;n++){let s=this.pts[n]||this.pts[this.pts.length-1];if(!s)return;this.pos.set(s.slice(0,6),n*6);let a=n<this.pts.length?s[6]*.5*(1-n/this.n):0;this.col.set([e,t,i,a,e,t,i,a],n*8)}this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.attributes.color.needsUpdate=!0}};var ht={gravity:24,airGravity:17,maxLateral:16,carry:.7,accelBoost:.4,brakeCut:.5,ollie:7.5,rampSpeed:26,rampPop:3,perfectLaunch:4.5,launchWindow:.3,crashTime:.95,invulnTime:1.6},wi=[{id:"spinR",kind:0,axis:[0,-1,0]},{id:"cork",kind:2,axis:[1,-1,.35]},{id:"back",kind:1,axis:[1,0,0]},{id:"rodeo",kind:2,axis:[1,1,-.35]},{id:"spinL",kind:0,axis:[0,1,0]},{id:"misty",kind:2,axis:[-1,1,.35]},{id:"front",kind:1,axis:[-1,0,0]},{id:"under",kind:2,axis:[-1,-1,-.35]},{id:"kuyin",kind:3,axis:[0,-1,0]},{id:"boran",kind:3,axis:[0,1,0]}],as=8,zc=9,xt={dur:[.4,.5,.56,.82],pts:[250,350,450,1e3],grab:150,repeat:[1,.5,.25],variety:[0,0,300,700,1200,1800,2500,3300,4200],landGrace:.62,grabPerSec:220,airPerSec:90,perfectLaunch:200,comboHold:2.2,maxMult:10},Wt={perMeter:1,cookie:10,gift:100,nearMiss:80,jumpOver:120,escape:1500,timeBonus:40},ki={duration:7,speed:1.15,gain:{trick:.08,gift:.04,near:.05,over:.07}},ut={start:75,max:95,warn:55,hot:22,hold:330,holdMax:22,holdT:7,pace:[.9,.99],freePace:[.9,1.22,9e3],bell:60},Hc=[{id:"milk",price:0},{id:"magnet",price:40},{id:"x2",price:90},{id:"samovar",price:160},{id:"bell",price:240}],Oa={time:4.5,speed:1.3},Ji=[{id:"talgar",from:0,base:22},{id:"shym",from:1200,base:24.5},{id:"medeu",from:2480,base:27}],Ft={delivery:{len:3680,time:180,palette:"night",quota:25,aval:!0,ranks:[3e4,9e4,2e5,4e5]},free:{len:1/0,time:0,palette:"day",aval:!0,ranks:[5e4,15e4,4e5,1e6]},trick:{len:1/0,time:90,palette:"night",ranks:[3e4,9e4,2e5,4e5]}},Ba=["delivery","free","trick"],zt=[{id:"classic",price:0,speed:1,turn:1,air:1,top:14826286,stripe:16774108,base:1514054},{id:"shakhter",price:150,speed:1.06,turn:.95,air:1,top:1842210,stripe:16742938,base:16742938},{id:"tulpar",price:400,speed:1,turn:1.05,air:1.12,top:16762161,stripe:1514054,base:16774108},{id:"barys",price:800,speed:1.08,turn:1.12,air:1.06,top:14677247,stripe:2795465,base:1514054}],os={dusk:{top:2051996,mid:8830940,horizon:16763276,fog:15521484,disc:16773828,sun:16769720,sunI:2.1,sunDir:[-.6,.42,-.5],hemiSky:9223662,hemiGround:8364240,hemiI:1.6,snow:16777215,snowShade:12572402,stars:0,rim:11043406,pool:.4},night:{top:331050,mid:1060964,horizon:2909586,fog:1917296,disc:15922943,sun:12572927,sunI:1.2,sunDir:[.45,.6,-.4],hemiSky:5210072,hemiGround:2771584,hemiI:1.35,snow:16777215,snowShade:12572402,stars:1,rim:7312864,pool:.9},day:{top:3112928,mid:9423605,horizon:14938879,fog:14281721,disc:16777215,sun:16774364,sunI:2.2,sunDir:[.5,.75,-.3],hemiSky:9420799,hemiGround:13163765,hemiI:1.6,snow:16777215,snowShade:12572402,stars:0,rim:8158324,pool:0}};function hd(r,e=!1){let t=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new We,c=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=cd(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);let p=cd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function cd(r){let e,t,i,n=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new Ze(a,t,i),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let v=h.getComponent(d,p);o.setComponent(d+u,p,v)}}else a.set(h.array,l);l+=h.count*t}return n!==void 0&&(o.gpuType=n),o}var mi=new _e,Fa=new _e;function Xm(r,e,t=e){r.computeBoundingBox();let i=r.attributes.position,{min:n,max:s}=r.boundingBox,a=Math.max(1e-6,s.y-n.y),o=new Float32Array(i.count*3);mi.set(e),Fa.set(t);for(let l=0;l<i.count;l++){let c=(i.getY(l)-n.y)/a;o[l*3]=mi.r+(Fa.r-mi.r)*c,o[l*3+1]=mi.g+(Fa.g-mi.g)*c,o[l*3+2]=mi.b+(Fa.b-mi.b)*c}return r.setAttribute("color",new Ze(o,3)),r}function $i(r,e,t){let i=r.index?r.toNonIndexed():r;return i.deleteAttribute("uv"),Xm(i,e,t)}var me=(r,e,t,i,n)=>$i(new Ki(r,e,t),i,n),Se=(r,e,t,i,n,s)=>$i(new xn(r,e,t,i),n,s),gi=(r,e,t,i,n)=>$i(new Zr(r,e,t),i,n),tt=(r,e,t,i=8,n=6)=>$i(new bn(r,i,n),e,t),Va=(r,e,t)=>$i(new Qr(r,0),e,t),qt=(r,e,t)=>$i(new es(r,0),e,t),Ga=(r,e,t,i=Math.PI*2)=>$i(new is(r,e,5,12,i),t),Vc=(r,e,t,i,n)=>{let s=new xn(1,1,t,3);s.rotateX(-Math.PI/2),s.translate(0,.5,0),s.scale(r/1.732,e/1.5,1);let a=$i(s,i,n);return a.computeVertexNormals(),a},pr=r=>(r.computeVertexNormals(),r),ud=new Ae,za=new $t,Ha=new pi,jm=new M,Ym=new M;function z(r,e=0,t=0,i=0,n=0,s=0,a=0,o=1,l=o,c=o){return Ha.set(n,s,a),za.setFromEuler(Ha),ud.compose(jm.set(e,t,i),za,Ym.set(o,l,c)),r.applyMatrix4(ud),r}var Qi=(r,e,t,i=0,n=1)=>(Ha.set(0,i,0),za.setFromEuler(Ha),new Ae().compose(new M(r,e,t),za,new M(n,n,n))),ze=r=>hd(r,!1),ls=class{constructor(){this.p=[],this.c=[]}quad(e,t,i,n,s){mi.set(s);for(let a of[e,t,i,e,i,n])this.p.push(a[0],a[1],a[2]),this.c.push(mi.r,mi.g,mi.b);return this}build(){let e=new We;return e.setAttribute("position",new Te(this.p,3)),e.setAttribute("color",new Te(this.c,3)),e.computeVertexNormals(),e}};function cs(r,e){let t=new Uint8Array(16);for(let n=0;n<16;n++)t[n]=n<r?0:n<e?150:255;let i=new Wr(t,16,1,ss);return i.minFilter=i.magFilter=Tt,i.needsUpdate=!0,i}var Zm=cs(8,11),Gc=14,fr={uRim:{value:new _e(0)},uPoolCol:{value:new _e(16772548)},uPoolI:{value:0},uPools:{value:Array.from({length:Gc},()=>new M(0,0,.001))}},Km=`
  float pk = 0.0;
  for (int i = 0; i < ${Gc}; i++) { vec2 q = vPool - uPools[i].xy; pk = max(pk, 1.0 - dot(q, q) / (uPools[i].z * uPools[i].z)); }
  float core = step(0.4, pk);
  float pl = (core + (step(0.0001, pk) - core) * mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0)) * uPoolI;
`,Jm=`  outgoingLight = mix(outgoingLight, diffuseColor.rgb * uPoolCol * (0.82 + 0.18 * core), pl);
`,$m=`
  outgoingLight += diffuseColor.rgb * uPoolCol * pl * 0.6;
  #if NUM_DIR_LIGHTS > 0
    float rimF = 1.0 - max(dot(normalize(vViewPosition), normal), 0.0);
    outgoingLight += (diffuseColor.rgb * 0.5 + 0.5) * uRim * step(0.5, rimF) * step(0.05, dot(normal, directionalLights[0].direction));
  #endif
`,Qm=`#include <dithering_fragment>
  gl_FragColor.a = 0.0;`;function dd(r,e){return r.onBeforeCompile=t=>{let i=t.fragmentShader;e!=="bare"&&(Object.assign(t.uniforms,fr),t.vertexShader=`varying vec2 vPool;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  vPool = (modelMatrix * vec4(transformed, 1.0)).xz;`),i=`uniform vec3 uRim; uniform vec3 uPools[${Gc}]; uniform vec3 uPoolCol; uniform float uPoolI; varying vec2 vPool;
`+i.replace("#include <opaque_fragment>",Km+(e==="snow"?Jm:$m)+"#include <opaque_fragment>")),e!=="prop"&&(i=i.replace("#include <dithering_fragment>",Qm)),t.fragmentShader=i},r.customProgramCacheKey=()=>e,r}var en=r=>dd(new Sa({gradientMap:Zm,...r}),"prop"),qa=(r,e=!1)=>dd(r,e?"snow":"bare"),e0="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",t0=`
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
}`,Wa=class{constructor(e){this.r=e;let t=e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float");this.rt=new hi(4,4,{type:t?Sn:bi,minFilter:Tt,magFilter:Tt,depthTexture:new sr(4,4)}),this.uni={tColor:{value:this.rt.texture},tDepth:{value:this.rt.depthTexture},uPx:{value:new re},uInk:{value:new _e(790576)},uNear:{value:.3}};let i=new It({uniforms:this.uni,vertexShader:e0,fragmentShader:t0,depthTest:!1,depthWrite:!1});this.scene=new ar,this.scene.add(new Pe(new Ni(2,2),i)),this.cam=new rr(-1,1,1,-1,0,1)}setSize(e,t){this.rt.setSize(e,t),this.uni.uPx.value.set(1/e,1/t)}render(e,t){this.uni.uNear.value=t.near,this.r.setRenderTarget(this.rt),this.r.render(e,t),this.r.setRenderTarget(null),this.r.render(this.scene,this.cam)}};var pd=(r,e=new M)=>e.set((r>>16&255)/255,(r>>8&255)/255,(r&255)/255),i0=new _e,n0=new _e,Wc=new M,fd=new M,r0=new M(0,1,0),qc=48,Xc=1024,Xa=class{constructor(e){this.scene=e,e.fog=new pa(16777215,150,450),this.uni={uTop:{value:new M},uMid:{value:new M},uHor:{value:new M},uSun:{value:new M},uSunDir:{value:new M}},this.dome=new Pe(new bn(900,24,12),new It({uniforms:this.uni,side:Pc,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHor; uniform vec3 uSun; uniform vec3 uSunDir; varying vec3 vP;
          float bayer2(vec2 a){ a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }
          float bayer4(vec2 a){ return bayer2(0.5 * a) * 0.25 + bayer2(a); }
          void main(){ vec3 n = normalize(vP);
            float h = clamp(n.y * 1.25 + 0.06, 0.0, 0.999);
            float b = floor(h * 7.0 + bayer4(gl_FragCoord.xy) * 0.9) / 7.0;
            vec3 c = b < 0.34 ? mix(uHor, uMid, b / 0.34) : mix(uMid, uTop, (b - 0.34) / 0.66);
            float s = dot(n, uSunDir);
            c = mix(c, uSun, step(0.9975, s) + 0.35 * step(0.994, s) * (1.0 - step(0.9975, s)));
            gl_FragColor = vec4(c, 0.0); }`})),this.dome.renderOrder=-10;let t=wn(2027),i=[];for(let o=0;o<46;o++){let l=o/46*Math.PI*2+t.range(-.05,.05),c=t.range(560,780),h=t.range(150,330)*(Math.cos(l)<-.2?1.25:.9),u=gi(t.range(150,250),h,5,4153237,16777215);i.push(z(u,Math.sin(l)*c,h/2-150,Math.cos(l)*c,0,t.range(0,3),0))}this.peaks=new Pe(pr(ze(i)),qa(en({vertexColors:!0,fog:!1}))),this.peaks.renderOrder=-9;let n=[];for(let o=0;o<260;o++){let l=t.range(0,Math.PI*2),c=t.range(.12,1.4);n.push(Math.cos(l)*Math.cos(c)*860,Math.sin(c)*860,Math.sin(l)*Math.cos(c)*860)}let s=new We;s.setAttribute("position",new Te(n,3)),this.stars=new _n(s,new Xr({size:1,sizeAttenuation:!1,color:16777215,transparent:!0,fog:!1,depthWrite:!1})),this.stars.renderOrder=-9,this.hemi=new Ea(16777215,16777215,1),this.sun=new Aa(16777215,1),this.sun.castShadow=!0;let a=this.sun.shadow;a.mapSize.set(Xc,Xc),a.camera.left=a.camera.bottom=-qc,a.camera.right=a.camera.top=qc,a.camera.near=1,a.camera.far=300,a.bias=-.001,a.normalBias=.06,this.root=new pt,this.root.add(this.dome,this.peaks,this.stars),e.add(this.root,this.hemi,this.sun,this.sun.target),this.dir=new M,this.blend("dusk","dusk",0)}blend(e,t,i){let n=os[e],s=os[t],a=(l,c)=>c.copy(pd(n[l],Wc)).lerp(pd(s[l],fd),i),o=(l,c)=>c.copy(i0.set(n[l])).lerp(n0.set(s[l]),i);a("top",this.uni.uTop.value),a("mid",this.uni.uMid.value),a("horizon",this.uni.uHor.value),a("disc",this.uni.uSun.value),o("fog",this.scene.fog.color),o("hemiSky",this.hemi.color),o("hemiGround",this.hemi.groundColor),o("sun",this.sun.color),this.hemi.intensity=n.hemiI+(s.hemiI-n.hemiI)*i,this.sun.intensity=n.sunI+(s.sunI-n.sunI)*i,this.dir.set(...n.sunDir).lerp(Wc.set(...s.sunDir),i).normalize(),this.uni.uSunDir.value.copy(this.dir),this.stars.material.opacity=n.stars+(s.stars-n.stars)*i,o("rim",fr.uRim.value),fr.uPoolI.value=n.pool+(s.pool-n.pool)*i}update(e,t){this.root.position.copy(e.position);let i=2*qc/Xc,n=Wc.crossVectors(r0,this.dir).normalize(),s=fd.crossVectors(this.dir,n),a=Math.round(t.dot(n)/i)*i,o=Math.round(t.dot(s)/i)*i,l=t.dot(this.dir),c=this.sun.target.position;c.set(0,0,0).addScaledVector(n,a).addScaledVector(s,o).addScaledVector(this.dir,l),this.sun.position.copy(c).addScaledVector(this.dir,140)}};var mt=r=>(26*Math.sin(r/210)+11*Math.sin(r/83+1.7))*Ua(140,460,r),ja=r=>(mt(r+1)-mt(r-1))*.5,Lt=r=>15+2.5*Math.sin(r/130+.6),s0=r=>-.2*r+5*Math.sin(r/75)+2.2*Math.sin(r/31+2);function He(r,e){let t=r-mt(e),i=Math.abs(t)-Lt(e),n=s0(e)+.004*t*t;return i>0&&(n+=i<14?.045*i*i:8.82+1.26*(i-14),n+=.35*Math.sin(r*.31+e*.07)*Math.sin(e*.19)*Math.min(1,i/5)),n}var Tn=[],md=r=>Tn.push(r),jc=r=>{for(let e=Tn.length-1;e>=0;e--)r(Tn[e])||Tn.splice(e,1)};function mr(r,e){for(let t=0;t<Tn.length;t++){let i=Tn[t];if(e>=i.d&&e<=i.d+i.len&&Math.abs(r-i.x)<=i.w*.5)return i}return null}var gd=(r,e)=>Tn.find(t=>t.d>r&&t.d-r<e)||null,Yc=(r,e)=>r.h*Math.pow((e-r.d)/r.len,1.6);function tn(r,e){let t=mr(r,e);return He(r,e)+(t?Yc(t,e):0)}var gr=[1,.78,.42],Ti=[16730938,16762161,16774108],Kc=Ti.map(r=>new _e(r)).map(r=>[r.r*1.2+.1,r.g*1.2+.1,r.b*1.2+.1]);function vr(r=9,e=2.3){let t=[z(Se(.2,.32,r*.24,5,4008484,5913388),0,r*.12,0)],i=5;for(let n=0;n<i;n++){let s=n/(i-1),a=r*.36*(1-.3*s),o=gi(e*(1-.74*s),a,7,1326142,n>1?14478322:9419188);t.push(z(o,0,r*(.3+.6*s),0,0,n*.5,0))}return{lit:ze(t)}}function _d(r=1){let e=Va(1,2303551,7305374);return z(e,0,.55*r,0,.3,.7,.1,1.25*r,.85*r,1.05*r),{lit:pr(e)}}function xd(){let r=[z(tt(.72,9414364,16777215),0,.6,0),z(tt(.52,11123686,16777215),0,1.5,0),z(tt(.37,12833006,16777215),0,2.2,0),z(gi(.09,.45,5,16742938),0,2.2,.5,Math.PI/2),z(me(.08,.08,.05,1776426),-.13,2.32,.33),z(me(.08,.08,.05,1776426),.13,2.32,.33),z(Se(.4,.46,.2,8,16762161),0,1.92,0),z(me(.16,.5,.1,16762161),.2,1.62,.42),z(Se(.27,.34,.42,8,11612202,14826286),0,2.68,0,0,0,.12),z(Se(.04,.04,.9,4,4861733),-.75,1.6,0,0,0,1),z(Se(.04,.04,.9,4,4861733),.75,1.6,0,0,0,-1)];return{lit:ze(r)}}function Jc(r=6){let e=[z(me(r,.62,.06,16738847,16751165),0,.6,0),z(me(r,.08,.1,16774108),0,.93,0)];for(let t=0;t<=3;t++)e.push(z(Se(.06,.06,1.1,5,1514054),-r/2+r*t/3,.55,0));return{lit:ze(e)}}function yd(){let r=ze([z(Se(.07,.1,4.2,5,1514054,2764666),0,2.1,0),z(me(.9,.07,.07,2764666),.4,4.15,0),z(gi(.3,.22,6,16054527),.8,4.12,0)]),e=z(qt(.2,16769696),.8,3.86,0);return{lit:r,glow:e,lights:[[.8,3.86,0,5.5,...gr]],pool:[.8,0,4.6]}}function Ya(r=9067068){let e=[z(me(6.4,.5,5.4,7039104,9078684),0,.25,0),z(me(6,3,5,r,11565650),0,1.9,0),z(Vc(6.2,2.3,5.2,5913388,8016438),0,3.4,0),z(Vc(7.4,2.75,6.2,14674175,16777215),0,3.42,-.05),z(me(1.1,2,.12,11612202,14826286),0,1.5,2.52),z(Ga(.28,.08,3116890),0,2,2.62),z(me(.8,1.6,.8,9390652,11033160),1.7,5.2,-1.2),z(me(1,.22,1,16777215),1.7,6.1,-1.2),z(me(2.2,.16,1.4,14674175,16777215),0,.56,3.1)],t=[],i=[],n=(s,a,o,l)=>{t.push(z(me(.95,.95,.08,16758861,16771496),s,a,o,0,l)),e.push(z(me(1.15,.1,.14,5913388),s,a-.52,o,0,l)),e.push(z(me(.07,.95,.12,5913388),s,a,o,0,l))};n(-1.9,2.1,2.52,0),n(1.9,2.1,2.52,0),n(-3.02,2.1,.4,Math.PI/2),n(3.02,2.1,.4,Math.PI/2),i.push([-1.9,2.1,2.8,5.5,...gr],[1.9,2.1,2.8,5.5,...gr]);for(let s=0;s<=10;s++){let a=s/10,o=-3.6+7.2*a,l=3.45+2.7*(1-Math.abs(a*2-1))-.1;t.push(z(qt(.13,Ti[s%3]),o,l,3.08)),i.push([o,l,3.1,1.5,...Kc[s%3]])}return{lit:ze(e),glow:ze(t),lights:i,porch:[0,.7,3.3],chimney:[1.7,6.3,-1.2],pool:[0,5.2,5.2]}}function Md(){let r=[z(Se(3,3,2,12,14273976,16116955),0,1,0),z(Se(3.04,3.04,.34,12,12726056),0,1.72,0),z(Se(3.05,3.05,.08,12,16762161),0,1.5,0),z(Se(3.05,3.05,.08,12,2785215),0,.32,0),z(Se(.75,3.2,1.55,12,15327180,16777215),0,2.78,0),z(Se(.78,.78,.16,12,7028522),0,3.6,0),z(me(1.2,1.7,.16,11612202,14826286),0,.95,2.98),z(me(.34,.34,.05,16762161),0,1.1,3.08,0,0,Math.PI/4),z(me(2,.14,1.3,14674175,16777215),0,.08,3.6)];for(let i=0;i<12;i++){let n=i/12*Math.PI*2+.26;r.push(z(me(.3,.3,.05,16774108),Math.sin(n)*3.07,1.72,Math.cos(n)*3.07,0,n,Math.PI/4))}let e=[z(Se(.62,.62,.06,10,16762475),0,3.7,0),z(qt(.16,16769696),.9,1.9,3.05)],t=[[0,3.9,0,7,...gr],[.9,1.9,3.2,4.5,...gr]];for(let i=0;i<9;i++){let n=-.9+1.8*i/8,s=[Math.sin(n)*3.12,2.05-.12*Math.cos(n*3.5),Math.cos(n)*3.12];e.push(z(qt(.12,Ti[i%3]),...s)),t.push([...s,1.4,...Kc[i%3]])}return{lit:ze(r),glow:ze(e),lights:t,porch:[0,.6,3.7],chimney:[0,3.9,0],pool:[.4,5.4,5]}}var vd=[2785215,12726056,3116890,16762161,8015792,16742938,1842210];function bd(r=0,e=0,t=!1){let i=vd[e%vd.length],n=[z(Se(.2,.42,1,7,i),0,.55,0),z(Se(.44,.44,.1,7,16774108),0,.1,0),z(tt(.25,15250570,15911072),0,1.3,0),z(me(.05,.05,.04,1776426),-.09,1.34,.23),z(me(.05,.05,.04,1776426),.09,1.34,.23),z(Se(.07,.08,.6,5,i),-.36,1.2,0,0,0,-2.5),z(Se(.07,.08,.6,5,i),.36,1.2,0,0,0,2.5),z(tt(.09,16774108),-.54,1.45,0),z(tt(.09,16774108),.54,1.45,0)];r===0?n.push(z(Se(.27,.29,.22,7,5913388),0,1.5,0),z(me(.12,.26,.2,8016438),-.3,1.38,0),z(me(.12,.26,.2,8016438),.3,1.38,0)):r===1?n.push(z(gi(.27,.4,7,14826286),0,1.62,0),z(tt(.09,16777215),0,1.84,0),z(Se(.28,.28,.1,7,16777215),0,1.45,0)):r===2?n.push(z(tt(.29,16774108,16777215),0,1.36,-.05),z(gi(.24,.5,6,16774108),0,1,-.12,Math.PI)):n.push(z(tt(.28,16742938,16753213,8,4),0,1.42,0,0,0,0,1,.75,1),z(me(.1,.08,.06,16771496),0,1.5,.27));let s=ze(n);return t&&s.scale(.68,.68,.68),s}function Sd(r=14826286,e=16762161){return ze([me(.5,.5,.5,r),me(.52,.52,.12,e),me(.12,.52,.52,e),z(tt(.1,e),-.09,.3,0),z(tt(.1,e),.09,.3,0)])}function wd(){let r=[z(Se(.42,.42,.14,10,13208133,15779975),0,0,0,Math.PI/2)];for(let[e,t]of[[-.18,.14],[.14,.2],[.02,-.04],[-.12,-.22],[.22,-.14]])r.push(z(me(.1,.1,.17,4860442),e,t,0,0,0,.4));return ze(r)}function _r(r){return r==="milk"?ze([z(Se(.2,.2,.46,8,14674431,16777215),0,-.1,0),z(Se(.11,.2,.16,8,16777215),0,.21,0),z(Se(.11,.11,.1,8,16777215),0,.34,0),z(Se(.125,.125,.07,8,2785215),0,.42,0),z(Se(.205,.205,.18,8,2785215),0,-.1,0)]):r==="magnet"?ze([z(Ga(.26,.1,14826286,Math.PI),0,.05,0),z(me(.2,.26,.2,14826286),-.26,-.08,0),z(me(.2,.26,.2,14826286),.26,-.08,0),z(me(.2,.14,.2,16054527),-.26,-.28,0),z(me(.2,.14,.2,16054527),.26,-.28,0)]):r==="samovar"?ze([z(Se(.2,.14,.4,8,13208092,16766810),0,0,0),z(Se(.12,.2,.1,8,16766810),0,.25,0),z(Se(.05,.07,.2,6,13208092),0,.4,0),z(Se(.16,.2,.08,8,9067028),0,-.24,0),z(me(.1,.05,.05,9067028),.26,.05,0),z(me(.1,.05,.05,9067028),-.26,.05,0),z(me(.05,.05,.16,16774108),0,-.08,.24)]):r==="bell"?ze([z(Se(.1,.3,.4,8,14722076,16769658),0,0,0),z(Se(.33,.33,.06,8,16769658),0,-.2,0),z(tt(.08,14826286),0,-.3,0),z(Ga(.08,.03,14826286),0,.26,0)]):ze([z(qt(.34,16762161,16774056),0,0,0,0,0,0,1,1.25,.5),z(qt(.34,16762161,16774056),0,0,0,0,0,Math.PI/2,1,1.25,.5)])}function Td(){return{lit:ze([z(Se(.07,.09,5,5,1514054),0,2.5,0),z(me(1.3,.8,.06,14826286),.68,4.5,0),z(me(1.3,.2,.07,16762161),.68,4.5,0)])}}function Ed(){let r=vr(17,4.6),e=[z(qt(.55,16769658),0,17.9,0,0,0,0,1,1.5,.5),z(qt(.55,16769658),0,17.9,0,0,0,Math.PI/2,1,1.5,.5)],t=[[0,17.9,0,14,1,.9,.5]];for(let i=0;i<46;i++){let n=i/45,s=n*Math.PI*9,a=4.3*(1-n*.86)+.15,o=[Math.sin(s)*a,4.2+n*12.6,Math.cos(s)*a];e.push(z(qt(.2,Ti[i%3]),...o)),t.push([...o,2.2,...Kc[i%3]])}return{lit:r.lit,glow:ze(e),lights:t,pool:[0,0,11]}}function Ad(){return{lit:ze([z(Se(.25,.45,15,6,4870010,9081016),0,7.5,0),z(me(4,.3,.4,9081016),0,14.8,0)])}}function Rd(){let r=ze([z(me(1.7,1.9,1.7,12726056,14826286),0,0,0),z(me(1.8,.2,1.8,16054527),0,1,0),z(Se(.05,.05,1.3,4,4870010),0,1.7,0)]),e=ze([z(me(1.74,.7,1.2,16765562,16773312),0,.2,0),z(me(1.2,.7,1.74,16765562,16773312),0,.2,0)]);return{lit:r,glow:e,lights:[[0,.2,0,5,...gr]]}}function a0(r,e="#171a46",t="#fff3dc",i="#e23b2e",n=512,s=256){let a=document.createElement("canvas");a.width=n,a.height=s;let o=a.getContext("2d");o.fillStyle=e,o.fillRect(0,0,n,s),o.fillStyle=i,o.beginPath(),o.moveTo(0,s),o.lineTo(n*.22,s),o.lineTo(n*.34,s*.8),o.lineTo(0,s*.8),o.fill(),o.fillRect(0,0,n,s*.06),o.fillStyle=t,o.textAlign="center",o.textBaseline="middle";let l=r.length===1?[s*.42]:[s*.3,s*.17,s*.14],c=r.length===1?s*.5:s*.34;r.forEach((u,d)=>{let f=l[Math.min(d,l.length-1)];o.font=`italic 900 ${f}px "Arial Black", "Segoe UI", Roboto, sans-serif`;let p=o.measureText(u).width;p>n*.9&&(f*=n*.9/p,o.font=`italic 900 ${f}px "Arial Black", "Segoe UI", Roboto, sans-serif`),o.fillText(u,n/2,c),c+=f*1.25});let h=new or(a);return h.colorSpace=Ct,h.anisotropy=4,h}var Zc=new Map;function $c(r,e,t=8,i=4,n=[]){return Zc.has(r)||Zc.set(r,new Qt({map:a0(e,...n)})),new Pe(new Ni(t,i),Zc.get(r))}var Qc=(r,e)=>ze([z(Se(.12,.16,e,5,1514054,4870010),-r/2,e/2,0),z(Se(.12,.16,e,5,1514054,4870010),r/2,e/2,0)]);var eh=4200;function xr(r,e){let t=e==="delivery"?r:(r%eh+eh)%eh,i=0;for(let n=0;n<Ji.length;n++)t>=Ji[n].from&&(i=n);return i}function l0(r,e){return e==="delivery"?je(r/Ft.delivery.len,0,1):e==="trick"?.35:je(r/6e3,0,.85)}function Cd(r,e,t){if(r<=0)return r===0?"start":"empty";if(e==="delivery"){let a=Ft.delivery.len/80;if(r===a)return"finish";if(r>a)return"empty";if(r===a-1)return"calm";if(r<4)return"tutorial"}let i=wn(t*31+r*104729)(),n=xr(r*80,e),s=e==="trick"?.7:.44+(n===1?.1:0);return i<s*.4?"bigramp":i<s?"ramp":"mix"}var th=(r,e,t)=>({u:r,d:e,len:t?14:9,w:t?10:8,h:t?4.6:2.4,big:t});function ih(r,e,t,i){let n=i?9:6,s=i?52:36;for(let a=0;a<n;a++){let o=(a+.5)/n;r.cookies.push({u:e,d:t+3+s*o,h:1.5+(i?10:6)*Math.sin(Math.PI*o)})}}var c0=[["rock","snowman","rock"],["tree","tree","rock"],["snowman","tree","snowman"]];function Id(r,e,t,i=["milk"]){let n=Cd(r,e,t),s={i:r,kind:n,obstacles:[],ramps:[],houses:[],cookies:[],powerups:[]},a=r*80,o=wn(t*131+r*7919+17),l=xr(a,e),c=l0(a,e),h=(g,_,x=0)=>s.cookies.push({u:g,d:_,h:x}),u=(g,_,x,y)=>s.obstacles.push({type:g,u:_,d:x,w:y}),d=c0[l];if(n==="empty"||n==="finish")return s;if(n==="start"){for(let g=0;g<9;g++)h(5*Math.sin(g*.8),a+34+g*5);return s}if(n==="calm"){for(let g=0;g<12;g++)h(4*Math.sin(g*.6),a+10+g*5);return s}if(n==="tutorial"){if(r===1){s.ramps.push(th(0,a+22,!1));for(let g=0;g<4;g++)h(0,a+2+g*5);ih(s,0,a+31,!1)}else if(r===2){s.houses.push({side:-1,d:a+30,kind:"chalet"},{side:1,d:a+58,kind:"yurt"}),u("snowman",-4,a+46);for(let g=0;g<6;g++)h(5,a+26+g*5)}else s.ramps.push(th(0,a+6,!0)),ih(s,0,a+20,!0),s.houses.push({side:-1,d:a+44,kind:"yurt"},{side:1,d:a+70,kind:"chalet"});return s}let f=()=>o.pick(d);if(n==="ramp"||n==="bigramp"){let g=n==="bigramp",_=o.range(-5,5);s.ramps.push(th(_,a+6,g)),ih(s,_,a+6+(g?14:9),g),g&&o.chance(.75)&&s.powerups.push({u:_,d:a+46,h:7,type:o.pick(i)})}else{let g=Cd(r-1,e,t);for(let _=0;_<2;_++){let x=a+6+_*38;if(_===0&&(g==="ramp"||g==="bigramp")){Pd.open(s,x,o,c,h,u,f);continue}let y={open:1.5-c,slalom:1,wall:.3+c*.7,cluster:.7,hop:.45,power:.25},A=0;for(let D in y)A+=y[D];let T=o()*A,P="open";for(let D in y)if(T-=y[D],T<=0){P=D;break}Pd[P](s,x,o,c,h,u,f,i)}}let p=0;e==="delivery"?p=r%2?1:2:p=r%2;let v=o.chance(.5)?1:-1,m=()=>o.chance(l===1?.2:.5)?"yurt":"chalet";return p===1&&s.houses.push({side:v,d:a+o.range(34,60),kind:m()}),p===2&&(s.houses.push({side:v,d:a+34,kind:m()}),s.houses.push({side:-v,d:a+70,kind:m()})),s}var Pd={open(r,e,t,i,n){let s=t.range(-6,6),a=t.range(2,5);for(let o=0;o<7;o++)n(s+a*Math.sin(o*.9),e+2+o*4.6)},slalom(r,e,t,i,n,s,a){let o=3+(i>.6?1:0),l=t.chance(.5)?1:-1;for(let c=0;c<o;c++){let h=e+2+c*(32/o);s(a(),l*t.range(2.5,7.5),h),n(-l*4.5,h),l=-l}},wall(r,e,t,i,n,s,a){let o=[-10,-5,0,5,10],l=new Set([t.int(0,4)]);i<.8&&l.add(t.int(0,4)),o.forEach((c,h)=>{if(l.has(h))for(let u=0;u<3;u++)n(c,e+10+u*8);else s(a(),c+t.range(-.8,.8),e+18+t.range(-1.5,1.5))})},cluster(r,e,t,i,n,s,a){let o=2+Math.round(i*2),l=[];for(let h=0;h<o*4&&l.length<o;h++){let u=t.range(-11,11),d=e+t.range(2,32);l.some(f=>Math.abs(f.u-u)<4.5&&Math.abs(f.d-d)<9)||(l.push({u,d}),s(a(),u,d))}let c=t.range(-8,8);for(let h=0;h<4;h++){let u=e+4+h*7;l.some(d=>Math.abs(d.u-c)<2.5&&Math.abs(d.d-u)<3)||n(c,u)}},hop(r,e,t,i,n,s,a){let o=t.range(-5,5);s("fence",o,e+18,7),s(a(),o-6.5,e+18),s(a(),o+6.5,e+18),[.5,1.5,2.1,1.5,.5].forEach((l,c)=>n(o,e+12+c*3,l))},power(r,e,t,i,n,s,a,o){let l=t.range(-7,7);r.powerups.push({u:l,d:e+18,h:.4,type:t.pick(o)}),s("rock",l-3.4,e+18),s("rock",l+3.4,e+18);for(let c=0;c<3;c++)n(l,e+4+c*4)}};var nh=[-80,-62,-48,-38,-30,-26,-22,-18,-14,-10,-6,-2,2,6,10,14,18,22,26,30,38,48,62,80],Za=16,Ld=[["\u0413\u0414\u0415-\u0413\u0414\u0415?","\u0412 \u041A\u0410\u0420\u0410\u0413\u0410\u041D\u0414\u0415!","1000 \u043A\u043C \u043F\u043E \u043F\u0440\u044F\u043C\u043E\u0439"],["BAURSAK","ENERGY \xB7 174 BPM"],["\u049A\u0410\u0420\u0410\u0492\u0410\u041D\u0414\u042B","\u041A\u04E8\u041C\u0406\u0420\u0406","\u0436\u044B\u043B\u0443 \u04D9\u0440 \u04AF\u0439\u0433\u0435"],["\u0416\u0410\u04A2\u0410 \u0416\u042B\u041B","2027","\u049B\u04B1\u0442\u0442\u044B \u0431\u043E\u043B\u0441\u044B\u043D!"],["\u0422\u0415\u041C\u0406\u0420\u0422\u0410\u0423","STEEL BOARDS","\u043D\u0435 \u0433\u043D\u0443\u0442\u0441\u044F \u0441 1960"],["\u049A\u042B\u041C\u042B\u0417","COLA \xB7 \u0432\u043A\u0443\u0441 \u0441\u0442\u0435\u043F\u0438"],["\u0428\u042B\u041C\u0411\u04B0\u041B\u0410\u049A","2260 \u043C"],["\u041C\u0415\u0414\u0415\u0423","1691 \u043C \xB7 \u043A\u0430\u0442\u043E\u043A"]],u0=[["#171a46","#fff3dc","#e23b2e"],["#e23b2e","#fff3dc","#171a46"],["#ffc531","#171a46","#e23b2e"],["#fff3dc","#171a46","#2a7fbf"]],bt=new M;function d0(){let r=document.createElement("canvas");r.width=r.height=64;let e=r.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,64,64);let t=7,i=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle="#f1f5fc";for(let s=0;s<64;s+=8)e.fillRect(s,0,2,64);for(let s=0;s<26;s++)e.fillStyle=i()>.6?"#cfdcf3":"#dde7f8",e.fillRect(Math.floor(i()*64),Math.floor(i()*64),1+Math.floor(i()*5),1);let n=new or(r);return n.wrapS=n.wrapT=Fr,n.colorSpace=Ct,n.magFilter=Tt,n}var Ka=class{constructor(e,t){this.scene=e,this.fx=t,this.chunks=new Map,this.matLit=en({vertexColors:!0}),this.matSnow=qa(en({vertexColors:!0,map:d0(),gradientMap:cs(3,5)}),!0),this.matRamp=en({vertexColors:!0,side:ns}),this.matGlow=new Qt({vertexColors:!0}),this.proto={spruce:[vr(9,2.3),vr(12,2.7),vr(7,2.1)],tree:vr(5.4,1.5),rock:_d(1),snowman:xd(),fence:{6:Jc(6),7:Jc(7)},lamp:yd(),chalet:[Ya(9067068),Ya(10111546),Ya(7301770)],yurt:Md(),pylon:Ad(),cabin:Rd(),bigTree:Ed(),cookie:wd(),flag:Td(),gift:Sd(),power:{milk:_r("milk"),magnet:_r("magnet"),x2:_r("x2"),samovar:_r("samovar"),bell:_r("bell")},npc:[]};for(let i=0;i<4;i++)for(let n=0;n<3;n++)this.proto.npc.push(bd(i,i*2+n,n===2));this.modeId="delivery",this.seed=1,this.smokeT=0}reset(e,t,i=0,n=["milk"]){for(let s of[...this.chunks.keys()])this.drop(s);jc(()=>!1),this.modeId=e,this.seed=t,this.pool=n,this.pal=os[Ft[e].palette],this.update(i,0,!0)}drop(e){let t=this.chunks.get(e);t&&(this.scene.remove(t.group),t.group.traverse(i=>{i.geometry&&!i.userData.shared&&i.geometry.dispose()}),jc(i=>i.chunk!==e),this.chunks.delete(e))}update(e,t,i=!1){let n=Math.floor((e-100)/80),s=Math.floor((e+440)/80);for(let l of[...this.chunks.keys()])(l<n||l>s)&&this.drop(l);for(let l=n;l<=s&&!(!this.chunks.has(l)&&(this.build(l),!i));l++);this.lightPools(e),this.smokeT-=t;let a=this.smokeT<=0;a&&(this.smokeT=.45);let o=performance.now()/1e3;for(let l of this.near(e,30,260)){for(let c of l.powerups)c.taken||(c.mesh.rotation.y=o*2.4);for(let c of l.houses){let h=c.cheer>0?Math.abs(Math.sin(c.cheer*9))*.8:Math.abs(Math.sin(o*2.2+c.d))*.12;c.npc.position.y=c.npcY+h,c.cheer>0&&(c.cheer-=t),a&&this.fx.smoke(c.chimney.x,c.chimney.y,c.chimney.z)}}}lightPools(e){let t=[];for(let i of this.near(e,60,300))t.push(...i.pools);t.sort((i,n)=>Math.abs(i[3]-e-50)-Math.abs(n[3]-e-50)),fr.uPools.value.forEach((i,n)=>t[n]?i.set(t[n][0],t[n][1],t[n][2]):i.set(0,0,.001))}*near(e,t,i){for(let n=Math.floor((e-t)/80);n<=Math.floor((e+i)/80);n++){let s=this.chunks.get(n);s&&(yield s)}}build(e){let t=Id(e,this.modeId,this.seed,this.pool),i=e*80,n=wn(this.seed*977+e*3571+5),s=xr(i,this.modeId),a=new pt,o=[],l=[],c=[],h={i:e,group:a,colliders:[],cookies:[],cookieMesh:null,powerups:[],houses:[],pools:[]},u=(p,v)=>mt(v)+p,d=(p,v,m,g=0,_=1,x=0)=>{let y=Qi(v,He(v,m)-x,-m,g,_);if(o.push(p.lit.clone().applyMatrix4(y)),p.glow&&l.push(p.glow.clone().applyMatrix4(y)),p.lights)for(let A of p.lights)bt.set(A[0],A[1],A[2]).applyMatrix4(y),c.push([bt.x,bt.y,bt.z,A[3]*_,A[4],A[5],A[6]]);return p.pool&&(bt.set(p.pool[0],0,p.pool[1]).applyMatrix4(y),h.pools.push([bt.x,bt.z,p.pool[2]*_,m])),y};a.add(this.terrain(i));for(let p of t.houses){let v=Lt(p.d),m=u(p.side*(v+7.5),p.d),g=p.kind==="yurt"?this.proto.yurt:n.pick(this.proto.chalet),_=d(g,m,p.d,p.side>0?-.75:.75,1,.5),x=new M(...g.porch).applyMatrix4(_),y=new M(...g.chimney).applyMatrix4(_),A=new Pe(n.pick(this.proto.npc),this.matLit);A.userData.shared=!0;let T=u(p.side*(v+2.6),p.d-2.5),P=He(T,p.d-2.5);A.position.set(T,P,-(p.d-2.5)),A.rotation.y=p.side>0?-1:1,a.add(A),h.houses.push({x:m,d:p.d,side:p.side,got:0,cheer:0,npc:A,npcY:P,porch:x,chimney:y})}let f=[7,18,10][s];for(let p=0;p<f;p++){let v=n.chance(.5)?1:-1,m=i+n.range(0,80),g=n.range(3.5,44);t.houses.some(_=>_.side===v&&Math.abs(_.d-m)<10&&g<17)||d(n.pick(this.proto.spruce),u(v*(Lt(m)+g),m),m,n.range(0,6),n.range(.75,1.35),.3)}for(let p=0;p<(s===0?7:2);p++){let v=n.chance(.5)?1:-1,m=i+n.range(0,80);d(this.proto.rock,u(v*(Lt(m)+n.range(4,40)),m),m,n.range(0,6),n.range(1,2.6),.2)}if(d(this.proto.lamp,u(-(Lt(i+20)+4.5),i+20),i+20,0),d(this.proto.lamp,u(Lt(i+60)+4.5,i+60),i+60,Math.PI),e>0&&e%3===1&&t.kind!=="finish"&&this.garland(i+40,6.5,o,l,c,e),e>0&&e%5===2){let p=e%2?1:-1,v=i+34,m=u(p*(Lt(v)+13),v),g=He(m,v),_=Math.floor(e/5)%Ld.length,x=$c("bb"+_,Ld[_],9,4.5,u0[_%4]);x.position.set(m,g+6,-v),x.rotation.y=p>0?-.45:.45,x.userData.shared=!0,a.add(x),o.push(Qc(6,5).applyMatrix4(Qi(m,g-.5,-v-.15,x.rotation.y)))}s===1&&t.kind!=="finish"&&this.gondola(i,o,l,c),t.kind==="start"&&this.gate(a,o,l,c,14,"start",["\u0421\u0422\u0410\u0420\u0422","\u0422\u0410\u041B\u0413\u0410\u0420 \u0410\u0421\u0423\u042B \xB7 3200 \u043C"]),t.kind==="finish"&&this.finish(a,o,l,c,i,n,h.pools);for(let p of t.obstacles){let v=u(p.u,p.d),m=He(v,p.d),g={type:p.type,x:v,d:p.d,y:m,dead:!1,near:!1,mesh:null};if(p.type==="tree")d(this.proto.tree,v,p.d,n.range(0,6),n.range(.9,1.15)),Object.assign(g,{rx:.6,rd:.6,h:6});else if(p.type==="rock")d(this.proto.rock,v,p.d,n.range(0,6),1),Object.assign(g,{rx:1.05,rd:.9,h:1.2});else if(p.type==="fence")d(this.proto.fence[p.w]||this.proto.fence[6],v,p.d),Object.assign(g,{rx:p.w/2,rd:.35,h:1.05});else{let _=new Pe(this.proto.snowman.lit,this.matLit);_.userData.shared=!0,_.position.set(v,m-.1,-p.d),_.rotation.y=n.range(-.4,.4),a.add(_),Object.assign(g,{rx:.7,rd:.65,h:2.5,mesh:_})}h.colliders.push(g)}for(let p of t.ramps){let v={x:u(p.u,p.d+p.len/2),d:p.d,len:p.len,w:p.w,h:p.h,big:!!p.big,chunk:e,used:!1};md(v),a.add(new Pe(this.rampGeo(v),this.matRamp));for(let m of[-1,1])d(this.proto.flag,v.x+m*(p.w/2+.5),p.d+p.len,0,p.big?1.5:1)}if(t.cookies.length){let p=new fa(this.proto.cookie,this.matGlow,t.cookies.length);p.userData.shared=!0,p.frustumCulled=!1,t.cookies.forEach((v,m)=>{let g=u(v.u,v.d),_=He(g,v.d)+.85+v.h;p.setMatrixAt(m,Qi(g,_,-v.d)),h.cookies.push({x:g,y:_,d:v.d,taken:!1,k:m})}),h.cookieMesh=p,a.add(p)}for(let p of t.powerups){let v=u(p.u,p.d),m=He(v,p.d)+1.1+p.h,g=new Pe(this.proto.power[p.type],this.matGlow);g.userData.shared=!0,g.scale.setScalar(2.2),g.position.set(v,m,-p.d),a.add(g),h.powerups.push({x:v,y:m,d:p.d,type:p.type,mesh:g,taken:!1})}o.length&&a.add(new Pe(ze(o),this.matLit)),a.traverse(p=>{p.isMesh&&(p.receiveShadow=!0),p.isMesh&&(p.material===this.matLit||p.material===this.matRamp)&&(p.castShadow=!0)}),l.length&&a.add(new Pe(ze(l),this.matGlow)),c.length&&a.add(this.fx.glowPoints(c)),this.scene.add(a),this.chunks.set(e,h)}terrain(e){let t=nh.length,i=new Float32Array(t*(Za+1)*3),n=new Float32Array(i.length),s=new Float32Array(i.length),a=new Float32Array(i.length/3*2),o=new _e(this.pal.snow),l=new _e(this.pal.snowShade),c=new _e,h=0;for(let f=0;f<=Za;f++){let p=e+f*80/Za,v=mt(p),m=Lt(p);for(let g=0;g<t;g++){let _=v+nh[g],x=He(_,p);i[h]=_,i[h+1]=x,i[h+2]=-p;let y=He(_+.5,p)-He(_-.5,p),A=He(_,p+.5)-He(_,p-.5),T=1/Math.hypot(y,1,A);n[h]=-y*T,n[h+1]=T,n[h+2]=A*T;let P=Math.max(0,Math.abs(nh[g])-m),D=.5+.5*Math.sin(_*1.7+p*.9)*Math.sin(p*.37+g);c.copy(o).lerp(l,Math.min(.62,.05+D*.07+P*.028)),s[h]=c.r,s[h+1]=c.g,s[h+2]=c.b,a[h/3*2]=_/9,a[h/3*2+1]=p/9,h+=3}}let u=[];for(let f=0;f<Za;f++)for(let p=0;p<t-1;p++){let v=f*t+p,m=v+1,g=v+t,_=g+1;u.push(v,m,_,v,_,g)}let d=new We;return d.setAttribute("position",new Ze(i,3)),d.setAttribute("normal",new Ze(n,3)),d.setAttribute("color",new Ze(s,3)),d.setAttribute("uv",new Ze(a,2)),d.setIndex(u),new Pe(d,this.matSnow)}rampGeo(e){let t=new ls,i=6,n=e.x-e.w/2,s=e.x+e.w/2,a=[16774108,14826286,16774108,14826286,16774108,16762161],o=(l,c,h)=>{let u=e.d+e.len*c/i;return[l,He(l,u)+(h?Yc(e,u)+.04:-.3),-u]};for(let l=0;l<i;l++)t.quad(o(n,l,1),o(s,l,1),o(s,l+1,1),o(n,l+1,1),a[l]),t.quad(o(n,l,0),o(n,l,1),o(n,l+1,1),o(n,l+1,0),1514054),t.quad(o(s,l,1),o(s,l,0),o(s,l+1,0),o(s,l+1,1),1514054);return t.quad(o(n,i,0),o(s,i,0),o(s,i,1),o(n,i,1),2764666),t.build()}garland(e,t,i,n,s,a=0){let o=Lt(e)+5,l=mt(e)-o,c=mt(e)+o,h=He(l,e),u=He(c,e);i.push(z(Se(.1,.14,t+.6,5,1514054,4870010),l,h+t/2,-e),z(Se(.1,.14,t+.6,5,1514054,4870010),c,u+t/2,-e));let d=17;for(let f=0;f<=d;f++){let p=f/d,v=l+(c-l)*p,m=h+(u-h)*p+t-1.9*Math.sin(Math.PI*p),g=(f+a)%Ti.length;n.push(z(qt(.2,Ti[g]),v,m,-e));let _=new _e(Ti[g]);s.push([v,m,-e,2.4,_.r+.25,_.g+.25,_.b+.25])}}gondola(e,t,i,n){let s=d=>{let f=mt(d)+Lt(d)+22;return[f,He(f,d)+14.3,-d]},a=s(e+10),o=s(e+10+80);t.push(this.proto.pylon.lit.clone().applyMatrix4(Qi(a[0],a[1]-14.8,a[2])));let l=new ls,c=(d,f)=>[d[0]-1.5,d[1]+f,d[2]];l.quad(c(a,0),c(o,0),c(o,.12),c(a,.12),2764629),l.quad(c(o,0),c(a,0),c(a,.12),c(o,.12),2764629),t.push(l.build());let h=Qi((a[0]+o[0])/2-1.5,(a[1]+o[1])/2-2.3,(a[2]+o[2])/2),u=this.proto.cabin;t.push(u.lit.clone().applyMatrix4(h)),i.push(u.glow.clone().applyMatrix4(h)),bt.set(0,.2,0).applyMatrix4(h),n.push([bt.x,bt.y,bt.z,5,1,.8,.45])}gate(e,t,i,n,s,a,o){let l=Lt(s)-1,c=mt(s),h=He(c,s);t.push(Qc(l*2,9).applyMatrix4(Qi(c,h-.5,-s)));let u=$c(a,o,l*2,3.2,["#e23b2e","#fff3dc","#171a46"]);u.position.set(c,h+7,-s),u.userData.shared=!0,e.add(u);for(let d=0;d<=16;d++){let f=c-l+2*l*d/16;i.push(z(qt(.2,Ti[d%3]),f,h+5.15,-s+.1));let p=new _e(Ti[d%3]);n.push([f,h+5.15,-s+.1,2.4,p.r+.25,p.g+.25,p.b+.25])}}finish(e,t,i,n,s,a,o){this.gate(e,t,i,n,s,"finish",["\u0424\u0418\u041D\u0418\u0428","\u041C\u0415\u0414\u0415\u0423 \xB7 1691 \u043C"]);let l=(h,u)=>mt(u)+h,c=(h,u,d,f,p=1)=>{let v=l(u,d),m=Qi(v,He(v,d)-.3,-d,f,p);t.push(h.lit.clone().applyMatrix4(m)),h.glow&&i.push(h.glow.clone().applyMatrix4(m));for(let g of h.lights||[])bt.set(g[0],g[1],g[2]).applyMatrix4(m),n.push([bt.x,bt.y,bt.z,g[3],g[4],g[5],g[6]]);h.pool&&(bt.set(h.pool[0],0,h.pool[1]).applyMatrix4(m),o.push([bt.x,bt.z,h.pool[2]*p,d]))};c(this.proto.bigTree,0,s+96,0),c(this.proto.yurt,-13,s+62,.9),c(this.proto.chalet[0],13,s+58,-.9),c(this.proto.chalet[1],-15,s+30,.8),c(this.proto.yurt,15,s+28,-.9);for(let h=0;h<16;h++){let u=h%2?1:-1,d=s+8+h*4.2;c({lit:a.pick(this.proto.npc)},u*a.range(8,10.5),d,u>0?-1.2:1.2)}this.garland(s+40,7,t,i,n,2),this.garland(s+74,7,t,i,n,4)}};var Ut=14826286,En=11612202,jt=16645631,p0=15250570,hs=1514054,Ud=16762161,f0=new M(0,1,0),rh=new M,sh=new M,ah=new M,Ei=new M,m0=new M;function Dd(r,e,t){Ei.subVectors(t,e);let i=Ei.length();r.position.addVectors(e,t).multiplyScalar(.5),r.quaternion.setFromUnitVectors(f0,Ei.divideScalar(i||1)),r.scale.set(1,i,1)}function Nd(r,e,t,i,n,s,a,o){Ei.subVectors(i,t);let l=Math.min(Ei.length(),s+a-.002);Ei.normalize();let c=(s*s-a*a+l*l)/(2*l),h=Math.sqrt(Math.max(0,s*s-c*c));return ah.copy(n).addScaledVector(Ei,-n.dot(Ei)).normalize(),o.copy(t).addScaledVector(Ei,c).addScaledVector(ah,h),sh.copy(t).addScaledVector(Ei,l),Dd(r,t,o),Dd(e,o,sh),sh}var Ja=class{constructor(e,t){this.mat=e,this.root=new pt,this.tilt=new pt,this.pivot=new pt,this.inner=new pt,this.pivot.position.y=.85,this.inner.position.y=-.85,this.root.add(this.tilt),this.tilt.add(this.pivot),this.pivot.add(this.inner),this.board=new Pe(new We,e),this.inner.add(this.board),this.body=new pt,this.body.rotation.y=Math.PI/2,this.body.position.y=.06,this.inner.add(this.body);let i=(l,c=e)=>{let h=new Pe(l,c);return this.body.add(h),h},n=(l,c,h,u=h)=>Se(l,c,1,7,h,u);this.thigh=[i(n(.115,.135,En,Ut)),i(n(.115,.135,En,Ut))],this.shin=[i(n(.135,.11,Ut,En)),i(n(.135,.11,Ut,En))],this.upper=[i(n(.085,.105,Ut)),i(n(.085,.105,Ut))],this.fore=[i(n(.1,.085,jt,Ut)),i(n(.1,.085,jt,Ut))],this.hand=[i(tt(.105,hs,2764666)),i(tt(.105,hs,2764666))];let s=()=>ze([me(.2,.2,.34,1842210,2764629),z(me(.24,.07,.2,jt),0,.13,-.02),z(me(.26,.08,.3,hs),0,-.1,0)]);this.boot=[i(s()),i(s())],this.boot[0].position.set(.27,.12,.02),this.boot[1].position.set(-.27,.12,.02),this.pelvis=i(Se(.25,.22,.24,8,En,Ut)),this.torso=new pt,this.body.add(this.torso);let a=ze([z(Se(.27,.26,.52,9,En,Ut),0,.3,0),z(Se(.29,.29,.11,9,jt),0,.04,0),z(Se(.275,.275,.035,9,Ud),0,.12,0),z(Se(.272,.272,.07,9,1842210),0,.2,0),z(me(.12,.1,.03,Ud),0,.2,.265),z(me(.07,.3,.03,jt),0,.42,.262),z(Se(.2,.24,.11,9,jt),0,.59,0),z(tt(.13,Ut),.31,.5,0),z(tt(.13,Ut),-.31,.5,0),z(tt(.27,12159566,14266744),0,.3,-.36,0,0,0,1,1.15,.85),z(gi(.1,.16,6,14266744),0,.66,-.36),z(Se(.085,.085,.04,6,Ut),0,.58,-.36),z(me(.5,.05,.05,9071164),0,.5,-.14,0,0,.5)]);this.torso.add(new Pe(a,e)),this.head=new pt,this.head.position.y=.8,this.torso.add(this.head);let o=ze([tt(.2,p0,15911072),z(tt(.045,14260856),0,-.03,.2),z(gi(.19,.4,8,jt,15133951),0,-.24,.07,Math.PI),z(tt(.11,jt),.11,-.1,.1),z(tt(.11,jt),-.11,-.1,.1),z(tt(.06,jt),.06,-.075,.185),z(tt(.06,jt),-.06,-.075,.185),z(Se(.207,.207,.075,10,hs),0,.05,0),z(me(.34,.15,.08,1842210),0,.05,.16),z(Se(.225,.225,.1,10,jt),0,.14,0),z(Se(.13,.205,.2,9,En,Ut),0,.28,0)]);this.head.add(new Pe(o,e)),this.head.add(new Pe(z(me(.3,.11,.06,16742938,16769162),0,.05,.185),t)),this.hatTip=new pt,this.hatTip.position.set(0,.37,0),this.hatTip.add(new Pe(ze([z(Se(.05,.13,.3,8,Ut),0,.14,0),z(tt(.085,jt),0,.33,0)]),e)),this.head.add(this.hatTip),this.root.traverse(l=>l.isMesh&&(l.castShadow=!0)),this.shadow=new Pe(new ts(.7,.9,12),new Qt({color:1514054})),this.shadow.rotation.x=-Math.PI/2,this.p={hip:.84,lean:.1,twist:.5,headY:.7,roll:0,pitch:0,yaw:0,lx:.6,ly:1.1,lz:.15,rx:-.6,ry:1.1,rz:.12},this.joint=new M,this.setBoard({top:Ut,stripe:16774108,base:hs})}setBoard(e){this.board.geometry.dispose(),this.board.geometry=ze([z(me(.36,.05,1.12,e.top),0,.025,0),z(me(.36,.05,.3,e.top),0,.075,-.69,.36),z(me(.36,.05,.3,e.top),0,.075,.69,-.36),z(me(.12,.012,1,e.stripe),0,.056,0),z(me(.3,.012,.14,e.stripe),0,.056,-.42,0,Math.PI/4),z(me(.37,.02,1.1,e.base),0,-.008,0),z(me(.4,.06,.2,1842210),0,.07,-.27),z(me(.4,.06,.2,1842210),0,.07,.27)])}update(e,t){let i=this.p,n=performance.now()/1e3,s=(p,v,m=12)=>Et(p,v,m,e);this.root.position.set(t.x,t.y,t.z),this.root.visible=!t.hidden,i.yaw=s(i.yaw,t.yaw+t.brake*1.1,10),i.pitch=s(i.pitch,t.slope,10),i.roll=s(i.roll,-t.lean*.5,9),this.root.rotation.y=i.yaw,this.tilt.rotation.x=i.pitch,this.tilt.rotation.z=i.roll,t.crash>0?this.pivot.rotation.set(t.crash*9,t.crash*5,0,"YXZ"):this.pivot.quaternion.setFromAxisAngle(m0.set(...t.axis),t.angle);let a=Si(.84,.56,t.crouch),o=.12+t.crouch*.45,l=.5,c=[.62,a+.3,.18],h=[-.6,a+.34,.14],u=Math.sin(n*7)*.03*t.speedN;if(c[1]+=u+t.lean*.18,h[1]-=u+t.lean*.18,t.crouch>.6&&(c=[.3,a+.1,-.3],h=[-.3,a+.1,-.32]),t.brake>.3&&(o=-.15,c=[.7,a+.5,.25],h=[-.7,a+.45,.2]),t.air&&(a=.62,o=.3,c=[.72,a+.8,.1],h=[-.72,a+.72,.1]),t.tuck&&(a=.5,o=.55,c=[.4,a+.35,.3],h=[-.4,a+.35,.3]),t.grab&&(a=.46,o=.75,c=[.45,a+1,0],h=[-.3,.14,.34]),t.throwT>=0){let p=Math.sin(Math.min(1,t.throwT*1.6)*Math.PI);h=[Si(-.1,-.2,p),a+Si(.5,.9,p),Si(-.3,t.throwSide*.8,p)],l=.5+t.throwSide*.5*p}t.crash>0&&(c=[.7,a+.7+Math.sin(n*30)*.2,.2],h=[-.7,a+.7+Math.cos(n*30)*.2,.2]),t.victory&&(a=.8+Math.abs(Math.sin(n*5))*.05,o=-.05,l=.2,c=[.42,a+1.05+Math.sin(n*10)*.08,.1],h=[-.42,a+1.05+Math.cos(n*10)*.08,.1]),t.idle&&(a=.84+Math.sin(n*1.6)*.012,o=.06,l=.25,c=[.36,a+.02,.12],h=[-.34,a+.3+Math.sin(n*1.6)*.02,.26]),i.hip=s(i.hip,a),i.lean=s(i.lean,o),i.twist=s(i.twist,l),i.lx=s(i.lx,c[0]),i.ly=s(i.ly,c[1]),i.lz=s(i.lz,c[2]),i.rx=s(i.rx,h[0],16),i.ry=s(i.ry,h[1],16),i.rz=s(i.rz,h[2],16);for(let p=0;p<2;p++){let v=p===0?1:-1;rh.set(v*.12,i.hip,0),Nd(this.thigh[p],this.shin[p],rh.clone(),rh.clone().set(v*.27,.2,.02),ah.set(v*.35,.1,1).clone(),.4,.4,this.joint)}this.pelvis.position.set(0,i.hip+.02,0),this.torso.position.set(0,i.hip+.08,0),this.torso.rotation.set(i.lean,i.twist,0),this.head.rotation.set(-i.lean*.7,t.idle?.3:.75-i.twist*.3,0);for(let p=0;p<2;p++){let v=p===0?1:-1,m=new M(v*.31,.5,0).applyEuler(this.torso.rotation).add(this.torso.position),g=p===0?new M(i.lx,i.ly,i.lz):new M(i.rx,i.ry,i.rz),_=Nd(this.upper[p],this.fore[p],m,g,new M(v*.2,-1,-.5),.31,.31,this.joint);this.hand[p].position.copy(_)}let d=Math.sin(n*13)*.12*t.speedN;this.hatTip.rotation.set(-.5-t.speedN*.7+d-(t.air?.2:0),0,d*.5);let f=t.y-t.ground;this.shadow.position.set(t.x,t.ground+.08,t.z),this.shadow.scale.setScalar(1+Math.min(.8,f*.08)),this.shadow.visible=t.air&&f>1.2}handWorld(e){return this.hand[1].getWorldPosition(e)}};var Ht=r=>440*Math.pow(2,(r-69)/12),oh=[0,2,4,7,9,12,14,16,19,21,24],$a=class{constructor(){this.ctx=null,this.streak=0,this.streakT=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=this.ctx=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),t=(f,p)=>{let v=e.createGain();return v.gain.value=f,p&&v.connect(p),v},i=e.createDynamicsCompressor();i.threshold.value=-12,i.ratio.value=4,i.attack.value=.004,i.release.value=.18,i.connect(e.destination),this.master=t(.85,i),this.sfxBus=t(.75,this.master),this.musicBus=t(.62,this.master),this.musicFilter=e.createBiquadFilter(),this.musicFilter.type="lowpass",this.musicFilter.frequency.value=800,this.musicFilter.connect(this.musicBus),this.musicIn=t(1,this.musicFilter);let n=e.sampleRate*2.4,s=e.createBuffer(2,n,e.sampleRate);for(let f=0;f<2;f++){let p=s.getChannelData(f);for(let v=0;v<n;v++)p[v]=(Math.random()*2-1)*Math.pow(1-v/n,2.6)}let a=e.createConvolver();a.buffer=s,a.connect(t(.5,this.master)),this.rev=t(1,a);let o=e.createDelay(1);o.delayTime.value=.2586;let l=t(.36,o),c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=2800,o.connect(c),c.connect(l),c.connect(t(.45,this.musicFilter)),this.dly=t(1,o);let h=e.createBuffer(1,e.sampleRate*2,e.sampleRate),u=h.getChannelData(0);for(let f=0;f<u.length;f++)u[f]=Math.random()*2-1;this.noiseBuf=h;let d=(f,p,v)=>{let m=e.createBufferSource();m.buffer=h,m.loop=!0;let g=e.createBiquadFilter();g.type=f,g.frequency.value=p,g.Q.value=v;let _=t(0,this.sfxBus);return m.connect(g),g.connect(_),m.start(),{fl:g,g:_}};this.carve=d("bandpass",1400,.7),this.wind=d("lowpass",420,.3),this.roar=d("lowpass",150,.9)}get now(){return this.ctx.currentTime}osc(e,t,i,n,s,a={}){let o=this.ctx,l=o.createOscillator();l.type=e,l.frequency.setValueAtTime(t,i),a.f2&&l.frequency.exponentialRampToValueAtTime(a.f2,i+(a.glide||n)),a.detune&&(l.detune.value=a.detune);let c=o.createGain(),h=a.attack??.004;if(c.gain.setValueAtTime(1e-4,i),c.gain.linearRampToValueAtTime(s,i+h),a.sus?(c.gain.setValueAtTime(s,i+h+n*a.sus),c.gain.linearRampToValueAtTime(1e-4,i+h+n)):c.gain.exponentialRampToValueAtTime(1e-4,i+h+n),l.connect(c),c.connect(a.dest||this.sfxBus),a.rev){let u=o.createGain();u.gain.value=a.rev,c.connect(u),u.connect(this.rev)}if(a.dly){let u=o.createGain();u.gain.value=a.dly,c.connect(u),u.connect(this.dly)}return l.start(i),l.stop(i+h+n+.05),l}noise(e,t,i,n={}){let s=this.ctx,a=s.createBufferSource();a.buffer=this.noiseBuf,a.loop=!0;let o=s.createBiquadFilter();o.type=n.type||"bandpass",o.frequency.setValueAtTime(n.f||1e3,e),n.f2&&o.frequency.exponentialRampToValueAtTime(n.f2,e+t),o.Q.value=n.q??1;let l=s.createGain(),c=n.attack??.003;if(l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(i,e+c),l.gain.exponentialRampToValueAtTime(1e-4,e+c+t),a.connect(o),o.connect(l),l.connect(n.dest||this.sfxBus),n.rev){let h=s.createGain();h.gain.value=n.rev,l.connect(h),h.connect(this.rev)}a.start(e,Math.random()),a.stop(e+c+t+.05)}bell(e,t,i=.2,n=.7,s){let a=Ht(t);this.osc("sine",a,e,n,i,{rev:.5,dest:s}),this.osc("sine",a*2.76,e,n*.4,i*.28,{dest:s}),this.osc("triangle",a*2,e,n*.6,i*.25,{dest:s})}jingle(e,t=.2,i){for(let n of[5200,6700,8100])this.osc("square",n*(1+Math.random()*.02),e,.07,t*.12,{dest:i});this.noise(e,.06,t,{type:"bandpass",f:7600,q:3,dest:i})}ride(e,t,i,n){if(!this.ctx)return;let s=this.now,a=i?1:0;this.carve.g.gain.setTargetAtTime(a*(.05+t*.2+n*.28)*Math.min(1,e*2),s,.05),this.carve.fl.frequency.setTargetAtTime(900+e*1500+t*900,s,.08),this.wind.g.gain.setTargetAtTime(e*e*(i?.22:.4),s,.15),this.wind.fl.frequency.setTargetAtTime(300+e*700,s,.2)}rumble(e){this.ctx&&(this.roar.g.gain.setTargetAtTime(e*e*.9,this.now,.12),this.roar.fl.frequency.setTargetAtTime(110+e*260,this.now,.2))}silenceRide(){this.ctx&&(this.carve.g.gain.setTargetAtTime(0,this.now,.1),this.wind.g.gain.setTargetAtTime(0,this.now,.2))}duck(e=.9){let t=this.musicFilter.frequency,i=this.now,n=this.cutoff||18e3;t.cancelScheduledValues(i),t.setTargetAtTime(260,i,.04),t.setTargetAtTime(n,i+e,.25)}setCutoff(e){this.ctx&&(this.cutoff=e,this.musicFilter.frequency.setTargetAtTime(e,this.now,.3))}sfx(e,t=0,i=0){if(!this.ctx||this.ctx.state!=="running")return;let n=this.now+.005,s=g0[e];s&&s(this,n,t,i)}},g0={ui:(r,e)=>r.osc("square",660,e,.07,.12,{f2:990,glide:.05}),uiMove:(r,e)=>r.osc("square",440,e,.04,.08),buy:(r,e)=>[0,4,7,12].forEach((t,i)=>r.bell(e+i*.06,76+t,.16,.5)),deny:(r,e)=>r.osc("sawtooth",160,e,.18,.14,{f2:90}),count:(r,e)=>r.osc("square",440,e,.12,.18,{rev:.2}),go:(r,e)=>{r.osc("square",880,e,.4,.2,{rev:.3}),r.osc("sawtooth",440,e,.4,.12),r.noise(e,.5,.2,{type:"highpass",f:3e3,f2:9e3})},jump:(r,e)=>{r.noise(e,.22,.22,{f:500,f2:2600,q:1.5}),r.osc("sine",170,e,.16,.25,{f2:420})},launch:(r,e,t)=>{r.noise(e,.4,.3,{f:400,f2:4200,q:1.2}),r.osc("sine",140,e,.3,.3,{f2:560}),t&&[0,7,12].forEach((i,n)=>r.bell(e+n*.05,(t===2?81:76)+i,.14,.5))},trick:(r,e,t)=>{let i=64+oh[Math.min(t,oh.length-1)];r.osc("sawtooth",Ht(i-12),e,.16,.13,{f2:Ht(i),glide:.07}),r.osc("square",Ht(i),e+.05,.14,.1,{rev:.3}),r.osc("square",Ht(i+7),e+.09,.16,.08,{rev:.3}),r.noise(e,.12,.12,{type:"highpass",f:5e3})},circle:(r,e)=>{r.noise(e,.5,.2,{f:500,f2:7e3,q:1.4}),[0,7,12,16,19].forEach((t,i)=>r.osc("square",Ht(69+t),e+.1+i*.05,.3,.09,{rev:.4})),r.osc("sine",110,e+.1,.4,.35,{f2:55})},alarm:(r,e)=>[0,1,2].forEach(t=>r.osc("square",520,e+t*.16,.1,.14,{f2:390})),quest:(r,e)=>{[0,5,9,12,17].forEach((t,i)=>r.bell(e+i*.07,79+t,.16,.7)),r.jingle(e+.3,.25)},letter:(r,e)=>{r.noise(e,.12,.2,{f:2400,f2:900,q:2}),r.bell(e+.08,86,.14,.4)},whoosh:(r,e)=>r.noise(e,.3,.16,{f:700,f2:2400,q:2}),land:(r,e,t)=>{r.osc("sine",130,e,.2,.5,{f2:45}),r.noise(e,.25+t*.2,.3,{type:"lowpass",f:1800,f2:400})},clean:(r,e,t)=>[0,4,7,12,16].slice(0,2+Math.min(3,t)).forEach((i,n)=>r.bell(e+n*.055,79+i,.15,.6)),bank:(r,e)=>{r.bell(e,88,.2,.5),r.bell(e+.08,93,.22,.8),r.jingle(e,.25),r.jingle(e+.08,.2)},throw:(r,e)=>{r.noise(e,.2,.22,{f:900,f2:3400,q:2}),r.osc("sine",500,e,.14,.1,{f2:900})},deliver:(r,e,t)=>{(t===2?[0,4,7,12,16]:t===1?[0,4,7]:[0,7]).forEach((n,s)=>r.bell(e+s*.07,77+n,.17,.8));for(let n=0;n<(t===2?6:3);n++)r.jingle(e+n*.085,.22)},miss:(r,e)=>r.osc("triangle",300,e,.2,.1,{f2:160}),cookie:(r,e)=>{e-r.streakT>.9&&(r.streak=0),r.streakT=e;let t=76+oh[r.streak%8];r.streak++,r.osc("triangle",Ht(t),e,.12,.16,{rev:.15}),r.osc("sine",Ht(t+12),e+.03,.1,.07)},near:(r,e)=>{r.noise(e,.22,.25,{f:3200,f2:500,q:2.5}),r.osc("square",1200,e,.06,.05)},crash:(r,e)=>{r.noise(e,.5,.5,{type:"lowpass",f:2600,f2:200}),r.osc("sine",190,e,.35,.5,{f2:38}),r.osc("sawtooth",330,e+.02,.25,.1,{f2:110}),r.duck()},smash:(r,e)=>{r.noise(e,.3,.4,{type:"lowpass",f:3e3,f2:500}),r.bell(e,84,.12,.3)},power:(r,e)=>[0,4,7,11,12,16].forEach((t,i)=>r.osc("square",Ht(72+t),e+i*.045,.12,.09,{rev:.3})),swag:(r,e)=>{r.noise(e,.5,.25,{f:400,f2:8e3,q:1.2,attack:.4});for(let[t,i]of[[69,0],[69,9],[73,-7],[76,5]])r.osc("sawtooth",Ht(t),e+.42,.55,.09,{f2:Ht(t)*.94,glide:.5,detune:i,rev:.3});r.osc("sine",110,e+.42,.5,.4,{f2:50})},zone:(r,e)=>{r.noise(e,.6,.2,{f:300,f2:3e3,q:1}),r.osc("sine",90,e+.3,.6,.4,{f2:40}),r.bell(e+.3,69,.15,1)},tick:(r,e)=>r.osc("square",1500,e,.03,.12),toll:(r,e)=>{r.osc("sine",196,e,2.2,.4,{rev:.6}),r.osc("sine",196*2.4,e,1.2,.12,{rev:.6})},fail:(r,e)=>[0,-1,-3,-7].forEach((t,i)=>r.osc("triangle",Ht(64+t),e+i*.2,.35,.16,{rev:.4})),win:(r,e)=>{[0,4,7,12,7,12,16].forEach((t,i)=>{r.osc("square",Ht(72+t),e+i*.11,.2,.1,{rev:.4}),r.osc("sawtooth",Ht(60+t),e+i*.11,.2,.06)});for(let t=0;t<8;t++)r.jingle(e+t*.11,.22)},firework:(r,e)=>{r.noise(e,.15,.1,{f:600,f2:2400,q:3}),r.osc("sine",90,e+.18,.4,.35,{f2:40}),r.noise(e+.18,.9,.3,{type:"highpass",f:2500,rev:.5})}};var ti=r=>440*Math.pow(2,(r-69)/12),An=(r,e)=>r[e]&&r[e]!==".",us=[{id:"snow",name:"\u049A\u0410\u0420\u041B\u042B \u0422\u04AE\u0421 172",bpm:172},{id:"liquid",name:"LIQUID \u0428\u042B\u041C\u0411\u04B0\u041B\u0410\u049A",bpm:174},{id:"jungle",name:"JUNGLE \u0410\u042F\u0417",bpm:170},{id:"lofi",name:"LO-FI \u041C\u0415\u0414\u0415\u0423",bpm:87}],Qa=class{constructor(e){this.A=e,this.idx=0,this.timer=null,this.step=0,this.next=0,this.swag=!1,this.menu=!0}start(e=this.idx){this.idx=e,this.step=0,this.A.ctx&&(this.next=this.A.now+.1,this.timer||(this.timer=setInterval(()=>this.tick(),25)))}setMode(e,t=!1){this.menu=e,this.swag=t,this.A.setCutoff(e?900:18e3)}tick(){let e=this.A;if(!e.ctx||e.ctx.state!=="running")return;let t=us[this.idx],i=60/t.bpm/4;for(this.next<e.now-.3&&(this.next=e.now+.05);this.next<e.now+.14;){let n=this.step%2?i*(t.id==="lofi"?.14:t.id==="snow"?.07:0):0;this[t.id](this.step,this.next+n,i),this.next+=i,this.step++}}get out(){return this.A.musicIn}kick(e,t=1){this.A.osc("sine",165,e,.26,.95*t,{f2:44,glide:.11,attack:.002,dest:this.out}),this.A.noise(e,.012,.3*t,{type:"highpass",f:2500,dest:this.out})}snare(e,t=1){this.A.noise(e,.17,.5*t,{type:"bandpass",f:2300,q:.6,dest:this.out,rev:.12}),this.A.noise(e,.07,.3*t,{type:"highpass",f:6500,dest:this.out}),this.A.osc("triangle",225,e,.09,.42*t,{f2:175,dest:this.out})}hat(e,t=1,i=!1){this.A.noise(e,i?.16:.03,.17*t,{type:"highpass",f:8500,dest:this.out})}sub(e,t,i,n=1){let s=ti(t);this.A.osc("sine",s,e,i,.5*n,{attack:.01,sus:.8,dest:this.out}),this.A.osc("triangle",s*2,e,i*.8,.1*n,{attack:.01,sus:.6,dest:this.out})}reese(e,t,i,n=1){let s=this.A.ctx,a=ti(t),o=s.createBiquadFilter();o.type="lowpass",o.Q.value=5,o.frequency.setValueAtTime(260,e),o.frequency.linearRampToValueAtTime(950,e+i*.6),o.frequency.linearRampToValueAtTime(300,e+i),o.connect(this.out);for(let l of[-16,16])this.A.osc("sawtooth",a,e,i,.2*n,{detune:l,attack:.015,sus:.85,dest:o});this.A.osc("sine",a,e,i,.34*n,{attack:.01,sus:.85,dest:this.out})}pad(e,t,i,n=1){let s=this.A.ctx,a=s.createBiquadFilter();a.type="lowpass",a.frequency.value=1500,a.connect(this.out);let o=s.createGain();o.gain.value=.5,a.connect(o),o.connect(this.A.rev);for(let l of t)for(let c of[-7,7])this.A.osc("sawtooth",ti(l),e,i,.028*n,{detune:c,attack:i*.2,sus:.7,dest:a})}keys(e,t,i,n=1){for(let s of t)this.A.osc("sine",ti(s),e,i,.085*n,{attack:.008,dest:this.out,rev:.25}),this.A.osc("triangle",ti(s)*2,e,i*.4,.02*n,{dest:this.out})}bell(e,t,i=1){this.A.bell(e,t,.1*i,.6,this.out),this.A.osc("sine",ti(t),e,.3,.05*i,{dest:this.A.dly})}pluck(e,t,i=1){let n=this.A.ctx;for(let[s,a,o]of[[t,0,1],[t-5,.022,.55]]){let l=n.createBiquadFilter();l.type="lowpass",l.Q.value=2,l.frequency.setValueAtTime(4200,e+a),l.frequency.exponentialRampToValueAtTime(500,e+a+.13),l.connect(this.out);let c=n.createGain();c.gain.value=.25,l.connect(c),c.connect(this.A.dly),this.A.osc("sawtooth",ti(s),e+a,.2,.15*i*o,{attack:.002,dest:l})}}stab(e,t,i=1){for(let n of t)this.A.osc("sawtooth",ti(n),e,.16,.05*i,{attack:.003,dest:this.out,dly:.5,rev:.3})}crash(e){this.A.noise(e,1.3,.2,{type:"highpass",f:5200,dest:this.out,rev:.4})}jingle(e,t){this.A.jingle(e,t,this.out)}get breakBus(){if(this._break)return this._break;let e=this.A.ctx,t=e.createWaveShaper(),i=new Float32Array(1024);for(let o=0;o<1024;o++)i[o]=Math.round(Math.tanh((o/1023*2-1)*2.2)*20)/20;t.curve=i;let n=e.createBiquadFilter();n.type="lowpass",n.frequency.value=7600;let s=e.createGain();s.gain.value=.5;let a=e.createGain();return a.gain.value=.1,t.connect(n),n.connect(s),s.connect(this.out),n.connect(a),a.connect(this.A.rev),this._break=t}bkick(e,t=1){this.A.osc("sine",150,e,.2,.9*t,{f2:48,glide:.09,attack:.002,dest:this.breakBus}),this.A.noise(e,.01,.25*t,{type:"highpass",f:2e3,dest:this.breakBus})}bsnare(e,t=1){this.A.noise(e,.13,.5*t,{type:"bandpass",f:1900,q:.8,dest:this.breakBus}),this.A.noise(e,.08,.28*t,{type:"highpass",f:5200,dest:this.breakBus}),this.A.osc("triangle",196,e,.08,.5*t,{f2:158,dest:this.breakBus})}ride(e,t=1){this.A.noise(e,.22,.1*t,{type:"bandpass",f:6200,q:2.5,dest:this.breakBus}),this.A.osc("square",5400,e,.12,.012*t,{dest:this.breakBus})}lead(e,t,i,n,s=1){this.A.osc("triangle",ti(i),e,n,.1*s,{f2:ti(t),glide:.07,attack:.02,sus:.7,dest:this.out,dly:.45,rev:.5}),this.A.osc("sine",ti(t)*2,e+.04,n*.6,.018*s,{attack:.03,dest:this.out,rev:.5})}snow(e,t,i){let n=Math.floor(e/16)%16,s=n%8,a=e%16,o=this.menu?.5:1,l=["x.x.......xx....","x.x.......x.....","x..x..x...x.....","x.x.....x......."],c=["....x..o.o..x..o","....x..o.o....x.","....x.o..o..x.oo","....x..ox.x.xorr"],h=[0,1,0,2,0,1,2,3][s];An(l[h],a)&&this.bkick(t,o);let u=c[h][a];u==="x"?this.bsnare(t,o):u==="o"?this.bsnare(t,o*.34):u==="r"&&(this.bsnare(t,o*.5),this.bsnare(t+i/2,o*.42)),a%2===0?this.ride(t,o*(a%4===0?1:.6)):this.hat(t,.16),a===6&&s%2&&this.hat(t,.7,!0),a%8===4&&this.jingle(t,.07);let d=[[54,58,61,65,68],[56,60,63,70,72],[58,61,65,68,72],[53,56,60,63,67]],f=[42,44,46,41],p=Math.floor(s/2);if(a===0&&s%2===0){this.pad(t,d[p],i*32,1.15);for(let g of d[p].slice(3))this.A.osc("sine",ti(g+12),t,i*30,.022,{attack:i*10,sus:.6,dest:this.out,rev:.7})}a===0&&this.sub(t,f[p],i*5),a===6&&this.sub(t,f[p],i*3,.8),a===10&&this.sub(t,f[p]+(s%2?7:12),i*4,.7);let v=[0,-1,2,4,-1,1,-1,3,0,-1,4,2,-1,3,1,-1];v[a]>=0&&this.bell(t,d[p][v[a]]+12,a%4===0?.8:.5);let m=[{0:77,6:75,10:73},{0:68,8:70,12:73},{0:75,6:72,10:70},{0:68,6:63,12:68,14:70},{0:73,4:77,8:80,14:77},{0:75,6:73,10:72,12:68},{0:75,6:72,10:68},{0:67,4:68,8:72,12:75}];m[s][a]&&(n>=8||this.swag)&&(this.lead(t,m[s][a],this.lastLead||m[s][a],i*5,1),this.lastLead=m[s][a]),this.swag&&(v[a]>=0&&this.bell(t,d[p][v[a]]+24,.35),a===0&&s%2===0&&this.crash(t),a%2&&this.hat(t,.3))}liquid(e,t,i){let n=Math.floor(e/16)%8,s=e%16,a=this.menu?.55:1,o=n%4===3,l=o?"x......x..x.....":"x.........x.....",c=o?"....x.......x..o":"....x.......x...";An(l,s)&&this.kick(t,a),An(c,s)&&this.snare(t,c[s]==="o"?.4:a),this.hat(t,s%2?.3:.8,s===14&&n%2===1),s%4===0&&this.jingle(t,.1);let h=[[50,53,57,60,64],[46,50,53,57,60],[53,57,60,64,67],[48,52,55,57,62]],u=[38,34,41,36],d=Math.floor(n/2);s===0&&n%2===0&&this.pad(t,h[d],i*32,1),s===0&&this.sub(t,u[d],i*5),s===6&&this.sub(t,u[d],i*3,.8),s===10&&this.sub(t,u[d]+(n%2?7:0),i*5,.9);let f=[{0:69,3:72,6:74,10:69,14:67},{2:65,6:69,12:74},{0:77,3:74,6:72,10:69,14:65},{4:67,8:69,12:72},{0:69,3:72,6:76,10:79,14:76},{2:72,6:69,12:67},{0:76,3:74,6:72,10:69,14:67},{4:64,8:67,12:69,14:72}];f[n][s]&&this.bell(t,f[n][s],1),this.swag&&(s%2===0&&this.pluck(t,h[d][s/2%h[d].length]+12,.7),s===0&&n%2===0&&this.crash(t),(s===7||s===15)&&this.snare(t,.3))}jungle(e,t,i){let n=Math.floor(e/16)%8,s=e%16,a=this.menu?.55:1,o="x.x.......xx....",l="....x..o.o..x..o";n%2===1&&(o="x.x.......x.....",l="....x..o.o....x."),n===7&&(o="x.x.............",l="....x..o.ox.xoxx"),An(o,s)&&this.kick(t,a),An(l,s)&&this.snare(t,l[s]==="o"?.38:a*.95),s%2===0?this.hat(t,s%4===2?1:.6,s%4===2):this.hat(t,.22),s%4===2&&this.jingle(t,.08);let h=[[40,40],[40,38],[36,36],[38,35]][Math.floor(n/2)][n%2];s===0&&this.reese(t,h,i*7),s===10&&this.reese(t,h+(n%2?-2:3),i*5,.9);let u=n%2===0?{0:64,2:64,3:67,6:69,8:71,10:69,11:67,14:64}:{0:74,2:71,3:69,6:71,8:69,10:67,12:64,14:67};u[s]&&(n>=2||this.swag)&&this.pluck(t,u[s],1),s===0&&n%4===0&&this.stab(t,n===0?[52,55,59,62]:[48,52,55,59],1),s===6&&n%4===0&&this.stab(t,n===0?[52,55,59,62]:[48,52,55,59],.7),this.swag&&(u[s]&&this.pluck(t,u[s]+12,.6),s===0&&n%2===0&&this.crash(t),this.hat(t,.35))}lofi(e,t,i){let n=Math.floor(e/16)%4,s=e%16,a=this.menu?.6:.9;An("x......x..x.....",s)&&this.kick(t,a*.9),An("....x.......x...",s)&&this.snare(t,a*.6),this.hat(t,s%2?.25:.7,!1),s%4===0&&this.jingle(t,.07),Math.random()<.25&&this.A.noise(t+Math.random()*i,.004,.05,{type:"highpass",f:4e3,dest:this.out});let o=[[53,57,60,64],[52,55,59,62],[50,53,57,60,64],[48,52,55,59,62]],l=[41,40,38,36];s===0&&this.keys(t,o[n],i*7,1),s===10&&this.keys(t,o[n],i*4,.6),s===0&&this.sub(t,l[n],i*6,.9),s===10&&this.sub(t,l[n],i*4,.7);let c=[{4:76,8:72,14:69},{4:74,8:71},{2:69,6:72,10:76},{4:67,8:64,12:67}];c[n][s]&&this.bell(t,c[n][s],1.1),this.swag&&s%2===0&&this.pluck(t,o[n][s/2%o[n].length]+12,.6)}};var lh={ru:{tab_ride:"\u0417\u0430\u0435\u0437\u0434",tab_mail:"\u041F\u0438\u0441\u044C\u043C\u0430",tab_shop:"\u041B\u0430\u0432\u043A\u0430",av_small:"\u041D\u0435 \u0442\u043E\u0440\u043C\u043E\u0437\u0438",av_big:"\u041B\u0430\u0432\u0438\u043D\u0430!",av:"\u041B\u0430\u0432\u0438\u043D\u0430",m:"\u043C",av_close:"\u041B\u0430\u0432\u0438\u043D\u0430 \u043D\u0430 \u0445\u0432\u043E\u0441\u0442\u0435",av_escape:"\u0423\u0448\u0451\u043B \u043E\u0442 \u043B\u0430\u0432\u0438\u043D\u044B",lose_aval:"\u041B\u0430\u0432\u0438\u043D\u0430 \u0434\u043E\u0433\u043D\u0430\u043B\u0430",lose_aval_d:"\u041B\u0430\u0432\u0438\u043D\u0430 \u0438\u0434\u0451\u0442 \u0441\u043B\u0435\u0434\u043E\u043C. \u041D\u0435 \u0442\u043E\u0440\u043C\u043E\u0437\u0438, \u0430 \u043F\u043E\u0441\u043B\u0435 \u043F\u0430\u0434\u0435\u043D\u0438\u044F \u0442\u044F\u043D\u0438 \u0432\u0432\u0435\u0440\u0445.",tk_kuyin:"\u049A\u04B1\u0439\u044B\u043D",tk_boran:"\u0411\u043E\u0440\u0430\u043D",h_circle:"\u041E\u0431\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043A\u0440\u0443\u0433 \u0432 \u043F\u043E\u043B\u0451\u0442\u0435: \u0442\u0440\u044E\u043A \xAB\u049A\u04B1\u0439\u044B\u043D\xBB",h_circle_k:"\u0412 \u043F\u043E\u043B\u0451\u0442\u0435 \u043D\u0430\u0436\u043C\u0438 \u0447\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u0440\u0435\u043B\u043A\u0438 \u043F\u043E \u043A\u0440\u0443\u0433\u0443: \u0442\u0440\u044E\u043A \xAB\u049A\u04B1\u0439\u044B\u043D\xBB",i_samovar:"\u0421\u0430\u043C\u043E\u0432\u0430\u0440",i_bell:"\u041A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u0447\u0438\u043A: \u043B\u0430\u0432\u0438\u043D\u0430 \u043E\u0442\u0431\u0440\u043E\u0448\u0435\u043D\u0430",bn_milk:"\u041C\u043E\u043B\u043E\u043A\u043E",bn_magnet:"\u041C\u0430\u0433\u043D\u0438\u0442",bn_x2:"\u041E\u0447\u043A\u0438 \xD72",bn_samovar:"\u0421\u0430\u043C\u043E\u0432\u0430\u0440",bn_bell:"\u041A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u0447\u0438\u043A",bnd_milk:"\u0429\u0438\u0442. \u041F\u0440\u043E\u0449\u0430\u0435\u0442 \u043E\u0434\u043D\u043E \u043F\u0430\u0434\u0435\u043D\u0438\u0435.",bnd_magnet:"\u0414\u0435\u0441\u044F\u0442\u044C \u0441\u0435\u043A\u0443\u043D\u0434 \u0442\u044F\u043D\u0435\u0442 \u043A \u0442\u0435\u0431\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u0435.",bnd_x2:"\u0414\u0435\u0441\u044F\u0442\u044C \u0441\u0435\u043A\u0443\u043D\u0434 \u043E\u0447\u043A\u0438 \u0438\u0434\u0443\u0442 \u0432\u0434\u0432\u043E\u0439\u043D\u0435.",bnd_samovar:"\u041A\u0438\u043F\u0438\u0442! \u041D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u0435\u043A\u0443\u043D\u0434 \u0435\u0434\u0435\u0448\u044C \u0431\u044B\u0441\u0442\u0440\u0435\u0435 \u0438 \u0441\u043D\u043E\u0441\u0438\u0448\u044C \u0441\u043D\u0435\u0433\u043E\u0432\u0438\u043A\u043E\u0432.",bnd_bell:"\u0417\u0432\u043E\u043D \u043E\u0442\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442 \u043B\u0430\u0432\u0438\u043D\u0443 \u043D\u0430\u0437\u0430\u0434.",onpiste:"\u041D\u0430 \u0442\u0440\u0430\u0441\u0441\u0435",shop_note:"\u041A\u0443\u043F\u043B\u0435\u043D\u043D\u043E\u0435 \u043B\u0435\u0436\u0438\u0442 \u043D\u0430 \u0442\u0440\u0430\u0441\u0441\u0435 \u0432 \u043A\u0430\u0436\u0434\u043E\u043C \u0437\u0430\u0435\u0437\u0434\u0435.",q_tricks:"\u0421\u0434\u0435\u043B\u0430\u0439 {n} \u0442\u0440\u044E\u043A\u043E\u0432",q_line:"\u0421\u0432\u044F\u0437\u043A\u0430 \u0438\u0437 {n} \u0440\u0430\u0437\u043D\u044B\u0445 \u0442\u0440\u044E\u043A\u043E\u0432 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0451\u0442",q_cookies:"\u0421\u043E\u0431\u0435\u0440\u0438 {n} \u043F\u0435\u0447\u0435\u043D\u044C\u044F",q_circle:"\u0422\u0440\u044E\u043A \xAB\u049A\u04B1\u0439\u044B\u043D\xBB \u0438\u043B\u0438 \xAB\u0411\u043E\u0440\u0430\u043D\xBB: {n}",q_near:"\u041F\u0440\u043E\u0439\u0434\u0438 \u0432\u043F\u0440\u0438\u0442\u0438\u0440\u043A\u0443: {n}",q_gifts:"\u0420\u0430\u0437\u0432\u0435\u0437\u0438 {n} \u043F\u043E\u0434\u0430\u0440\u043A\u043E\u0432",q_combo:"\u041A\u043E\u043C\u0431\u043E \u043D\u0430 {n} \u043E\u0447\u043A\u043E\u0432",q_perfect:"\u0418\u0434\u0435\u0430\u043B\u044C\u043D\u044B\u0439 \u0432\u044B\u043B\u0435\u0442: {n}",q_grab:"\u0422\u0440\u044E\u043A \u0441 \xAB\u0411\u0435\u0440\u043A\u0443\u0442\u043E\u043C\xBB: {n}",q_escape:"\u0423\u0439\u0434\u0438 \u043E\u0442 \u043B\u0430\u0432\u0438\u043D\u044B, \u043A\u043E\u0433\u0434\u0430 \u043E\u043D\u0430 \u043D\u0430 \u0445\u0432\u043E\u0441\u0442\u0435: {n}",q_clean:"\u0414\u043E\u0441\u0442\u0430\u0432\u043A\u0430 \u0431\u0435\u0437 \u0435\u0434\u0438\u043D\u043E\u0433\u043E \u043F\u0430\u0434\u0435\u043D\u0438\u044F",q_dist:"\u041F\u0440\u043E\u0435\u0434\u044C {n} \u043C \u0432\u043E \u0444\u0440\u0438\u0440\u0430\u0439\u0434\u0435",q_done:"\u041F\u0438\u0441\u044C\u043C\u043E \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E",r_letter:"\u041F\u0438\u0441\u044C\u043C\u043E",r_mail:"\u0412\u043E \u0434\u0432\u043E\u0440\u0435 \u0436\u0434\u0451\u0442 \u043D\u0430\u0433\u0440\u0430\u0434\u0430 \u0437\u0430 \u043F\u0438\u0441\u044C\u043C\u043E.",l_new:"\u041D\u043E\u0432\u043E\u0435 \u043F\u0438\u0441\u044C\u043C\u043E",l_open:"\u0412\u0441\u043A\u0440\u044B\u0442\u044C",l_take:"\u0417\u0430\u0431\u0440\u0430\u0442\u044C",l_parcel:"\u041F\u043E\u0441\u044B\u043B\u043A\u0430",l_age:"{a} \u043B\u0435\u0442",l_done:"\u041F\u0438\u0441\u0435\u043C \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E: {n}",lq_tricks:"\u041C\u044B \u0432\u0441\u0435\u043C \u043A\u043B\u0430\u0441\u0441\u043E\u043C \u0441\u0447\u0438\u0442\u0430\u0435\u043C \u0442\u0432\u043E\u0438 \u0442\u0440\u044E\u043A\u0438. \u041D\u0443\u0436\u043D\u043E \u0440\u043E\u0432\u043D\u043E \u0441\u0442\u043E\u043B\u044C\u043A\u043E, \u043D\u0435 \u043C\u0435\u043D\u044C\u0448\u0435!",lq_line:"\u041F\u0430\u043F\u0430 \u0433\u043E\u0432\u043E\u0440\u0438\u0442, \u0441\u0442\u043E\u043B\u044C\u043A\u043E \u0440\u0430\u0437\u043D\u044B\u0445 \u0442\u0440\u044E\u043A\u043E\u0432 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u0440\u044B\u0436\u043E\u043A \u043D\u0435 \u0441\u0434\u0435\u043B\u0430\u0442\u044C. \u0414\u043E\u043A\u0430\u0436\u0438 \u0435\u043C\u0443!",lq_cookies:"\u0410\u043F\u0430 \u043F\u0435\u043A\u043B\u0430 \u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u0438 \u0440\u0430\u0441\u0441\u044B\u043F\u0430\u043B\u0430 \u043F\u043E \u0432\u0441\u0435\u0439 \u0442\u0440\u0430\u0441\u0441\u0435. \u0421\u043E\u0431\u0435\u0440\u0438, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.",lq_circle:"\u0410 \u0442\u044B \u0443\u043C\u0435\u0435\u0448\u044C \xAB\u049A\u04B1\u0439\u044B\u043D\xBB? \u041E\u0431\u0432\u0435\u0434\u0438 \u0441\u0442\u0438\u043A\u043E\u043C \u043A\u0440\u0443\u0433, \u043F\u043E\u043A\u0430 \u043B\u0435\u0442\u0438\u0448\u044C. \u041E\u0447\u0435\u043D\u044C \u0445\u043E\u0447\u0443 \u0443\u0432\u0438\u0434\u0435\u0442\u044C!",lq_near:"\u0411\u0440\u0430\u0442 \u0433\u043E\u0432\u043E\u0440\u0438\u0442, \u0442\u044B \u043E\u0431\u044A\u0435\u0437\u0436\u0430\u0435\u0448\u044C \u0441\u043D\u0435\u0433\u043E\u0432\u0438\u043A\u043E\u0432 \u0437\u0430 \u043A\u0438\u043B\u043E\u043C\u0435\u0442\u0440. \u041F\u0440\u043E\u0435\u0434\u044C \u0432\u043F\u0440\u0438\u0442\u0438\u0440\u043A\u0443!",lq_gifts:"\u0423 \u043D\u0430\u0441 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0434\u0432\u043E\u0440, \u0438 \u043F\u043E\u0434\u0430\u0440\u043A\u043E\u0432 \u043D\u0430\u0434\u043E \u043C\u043D\u043E\u0433\u043E.",lq_combo:"\u041C\u043E\u0439 \u0440\u0435\u043A\u043E\u0440\u0434 \u0432 \u043A\u043E\u043C\u0431\u043E \u043F\u043E\u043A\u0430 \u0431\u043E\u043B\u044C\u0448\u0435 \u0442\u0432\u043E\u0435\u0433\u043E. \u041F\u043E\u043A\u0430\u0436\u0438, \u043A\u0430\u043A \u043D\u0430\u0434\u043E!",lq_perfect:"\u0416\u043C\u0438 \u043F\u0440\u044B\u0436\u043E\u043A \u0443 \u0441\u0430\u043C\u043E\u0433\u043E \u043A\u0440\u0430\u044F \u0442\u0440\u0430\u043C\u043F\u043B\u0438\u043D\u0430. \u0414\u0435\u0434\u0443\u0448\u043A\u0430 \u0433\u043E\u0432\u043E\u0440\u0438\u0442, \u0442\u0430\u043A \u043B\u0435\u0442\u044F\u0442 \u0432\u044B\u0448\u0435 \u0432\u0441\u0435\u0445.",lq_grab:"\u0421\u0434\u0435\u043B\u0430\u0439 \xAB\u0411\u0435\u0440\u043A\u0443\u0442\u0430\xBB: \u0434\u0435\u0440\u0436\u0438 \u0434\u043E\u0441\u043A\u0443 \u0440\u0443\u043A\u043E\u0439, \u043F\u043E\u043A\u0430 \u043A\u0440\u0443\u0442\u0438\u0448\u044C\u0441\u044F. \u041E\u043D \u0441\u0430\u043C\u044B\u0439 \u043A\u0440\u0430\u0441\u0438\u0432\u044B\u0439.",lq_escape:"\u041F\u0440\u0430\u0432\u0434\u0430, \u0447\u0442\u043E \u0442\u044B \u043F\u043E\u0434\u043F\u0443\u0441\u043A\u0430\u0435\u0448\u044C \u043B\u0430\u0432\u0438\u043D\u0443 \u0441\u043E\u0432\u0441\u0435\u043C \u0431\u043B\u0438\u0437\u043A\u043E, \u0430 \u043F\u043E\u0442\u043E\u043C \u0443\u0445\u043E\u0434\u0438\u0448\u044C?",lq_clean:"\u0414\u043E\u0432\u0435\u0437\u0438 \u043F\u043E\u0434\u0430\u0440\u043A\u0438 \u0434\u043E \u041C\u0435\u0434\u0435\u0443 \u0438 \u043D\u0438 \u0440\u0430\u0437\u0443 \u043D\u0435 \u0443\u043F\u0430\u0434\u0438. \u0421\u043F\u043E\u0440\u0438\u043C \u043D\u0430 \u0431\u0430\u0443\u0440\u0441\u0430\u043A?",lq_dist:"\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0442\u044B \u043F\u0440\u043E\u0435\u0434\u0435\u0448\u044C \u0432\u043E \u0444\u0440\u0438\u0440\u0430\u0439\u0434\u0435, \u043F\u043E\u043A\u0430 \u043B\u0430\u0432\u0438\u043D\u0430 \u043D\u0435 \u0434\u043E\u0433\u043E\u043D\u0438\u0442?",lq_parcel:"\u0410\u044F\u0437 \u0410\u0442\u0430, \u044D\u0442\u043E \u0442\u0435\u0431\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u0432 \u0434\u043E\u0440\u043E\u0433\u0443. \u0421 \u041D\u043E\u0432\u044B\u043C \u0433\u043E\u0434\u043E\u043C!",c_krg:"\u041A\u0430\u0440\u0430\u0433\u0430\u043D\u0434\u0430",c_tmt:"\u0422\u0435\u043C\u0438\u0440\u0442\u0430\u0443",c_ala:"\u0410\u043B\u043C\u0430\u0442\u044B",c_brb:"\u0411\u0443\u0440\u0430\u0431\u0430\u0439",c_ast:"\u0410\u0441\u0442\u0430\u043D\u0430",c_shm:"\u0428\u044B\u043C\u043A\u0435\u043D\u0442",c_blk:"\u0411\u0430\u043B\u0445\u0430\u0448",c_zhz:"\u0416\u0435\u0437\u043A\u0430\u0437\u0433\u0430\u043D",c_srn:"\u0421\u0430\u0440\u0430\u043D\u044C",c_akt:"\u0410\u043A\u0442\u0430\u0443",c_sem:"\u0421\u0435\u043C\u0435\u0439"},kk:{tab_ride:"\u0416\u0430\u0440\u044B\u0441",tab_mail:"\u0425\u0430\u0442\u0442\u0430\u0440",tab_shop:"\u0414\u04AF\u043A\u0435\u043D",av_small:"\u0422\u0435\u0436\u0435\u043C\u0435",av_big:"\u041A\u04E9\u0448\u043A\u0456\u043D!",av:"\u041A\u04E9\u0448\u043A\u0456\u043D",m:"\u043C",av_close:"\u041A\u04E9\u0448\u043A\u0456\u043D \u04E9\u043A\u0448\u0435\u043B\u0435\u043F \u043A\u0435\u043B\u0435\u0434\u0456",av_escape:"\u041A\u04E9\u0448\u043A\u0456\u043D\u043D\u0435\u043D \u049B\u04B1\u0442\u044B\u043B\u0434\u044B\u04A3",lose_aval:"\u041A\u04E9\u0448\u043A\u0456\u043D \u049B\u0443\u044B\u043F \u0436\u0435\u0442\u0442\u0456",lose_aval_d:"\u041A\u04E9\u0448\u043A\u0456\u043D \u0441\u043E\u04A3\u044B\u04A3\u043D\u0430\u043D \u043A\u0435\u043B\u0435\u0434\u0456. \u0422\u0435\u0436\u0435\u043C\u0435, \u049B\u04B1\u043B\u0430\u0493\u0430\u043D \u0441\u043E\u04A3 \u0436\u043E\u0493\u0430\u0440\u044B \u0442\u0430\u0440\u0442.",tk_kuyin:"\u049A\u04B1\u0439\u044B\u043D",tk_boran:"\u0411\u043E\u0440\u0430\u043D",h_circle:"\u04D8\u0443\u0435\u0434\u0435 \u0441\u0430\u0443\u0441\u0430\u049B\u043F\u0435\u043D \u0448\u0435\u04A3\u0431\u0435\u0440 \u0441\u044B\u0437: \xAB\u049A\u04B1\u0439\u044B\u043D\xBB \u0442\u0440\u044E\u0433\u0456",h_circle_k:"\u04D8\u0443\u0435\u0434\u0435 \u0442\u04E9\u0440\u0442 \u0431\u0430\u0493\u0434\u0430\u0440\u0448\u0430\u043D\u044B \u0448\u0435\u04A3\u0431\u0435\u0440\u043C\u0435\u043D \u0431\u0430\u0441: \xAB\u049A\u04B1\u0439\u044B\u043D\xBB \u0442\u0440\u044E\u0433\u0456",i_samovar:"\u0421\u0430\u043C\u0430\u0443\u0440\u044B\u043D",i_bell:"\u049A\u043E\u04A3\u044B\u0440\u0430\u0443: \u043A\u04E9\u0448\u043A\u0456\u043D \u043A\u0435\u0440\u0456 \u0441\u0435\u0440\u043F\u0456\u043B\u0434\u0456",bn_milk:"\u0421\u04AF\u0442",bn_magnet:"\u041C\u0430\u0433\u043D\u0438\u0442",bn_x2:"\u04B0\u043F\u0430\u0439 \xD72",bn_samovar:"\u0421\u0430\u043C\u0430\u0443\u0440\u044B\u043D",bn_bell:"\u049A\u043E\u04A3\u044B\u0440\u0430\u0443",bnd_milk:"\u049A\u0430\u043B\u049B\u0430\u043D. \u0411\u0456\u0440 \u049B\u04B1\u043B\u0430\u0443\u0434\u044B \u043A\u0435\u0448\u0456\u0440\u0435\u0434\u0456.",bnd_magnet:"\u041E\u043D \u0441\u0435\u043A\u0443\u043D\u0434 \u043F\u0435\u0447\u0435\u043D\u044C\u0435\u043D\u0456 \u04E9\u0437\u0456\u04A3\u0435 \u0442\u0430\u0440\u0442\u0430\u0434\u044B.",bnd_x2:"\u041E\u043D \u0441\u0435\u043A\u0443\u043D\u0434 \u04B1\u043F\u0430\u0439 \u0435\u043A\u0456 \u0435\u0441\u0435.",bnd_samovar:"\u049A\u0430\u0439\u043D\u0430\u043F \u0442\u04B1\u0440! \u0411\u0456\u0440\u043D\u0435\u0448\u0435 \u0441\u0435\u043A\u0443\u043D\u0434 \u0436\u044B\u043B\u0434\u0430\u043C \u0436\u04AF\u0440\u0435\u0441\u0456\u04A3, \u0430\u049B\u049B\u0430\u043B\u0430\u043B\u0430\u0440\u0434\u044B \u049B\u0430\u0493\u044B\u043F \u04E9\u0442\u0435\u0441\u0456\u04A3.",bnd_bell:"\u0421\u044B\u04A3\u0493\u044B\u0440\u044B \u043A\u04E9\u0448\u043A\u0456\u043D\u0434\u0456 \u043A\u0435\u0440\u0456 \u0441\u0435\u0440\u043F\u0435\u0434\u0456.",onpiste:"\u0422\u0440\u0430\u0441\u0441\u0430\u0434\u0430",shop_note:"\u0421\u0430\u0442\u044B\u043F \u0430\u043B\u0493\u0430\u043D\u044B\u04A3 \u04D9\u0440 \u0436\u0430\u0440\u044B\u0441\u0442\u0430 \u0442\u0440\u0430\u0441\u0441\u0430\u0434\u0430 \u0436\u0430\u0442\u0430\u0434\u044B.",q_tricks:"{n} \u0442\u0440\u044E\u043A \u0436\u0430\u0441\u0430",q_line:"\u0411\u0456\u0440 \u04B1\u0448\u0443\u0434\u0430 {n} \u0442\u04AF\u0440\u043B\u0456 \u0442\u0440\u044E\u043A",q_cookies:"{n} \u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u0436\u0438\u043D\u0430",q_circle:"\xAB\u049A\u04B1\u0439\u044B\u043D\xBB \u043D\u0435\u043C\u0435\u0441\u0435 \xAB\u0411\u043E\u0440\u0430\u043D\xBB \u0442\u0440\u044E\u0433\u0456: {n}",q_near:"\u0416\u0430\u043D\u0430\u043F \u04E9\u0442: {n}",q_gifts:"{n} \u0441\u044B\u0439\u043B\u044B\u049B \u0442\u0430\u0440\u0430\u0442",q_combo:"{n} \u04B1\u043F\u0430\u0439\u043B\u044B\u049B \u043A\u043E\u043C\u0431\u043E",q_perfect:"\u041C\u0456\u043D\u0441\u0456\u0437 \u04B1\u0448\u0443: {n}",q_grab:"\xAB\u0411\u04AF\u0440\u043A\u0456\u0442\xBB \u049B\u043E\u0441\u044B\u043B\u0493\u0430\u043D \u0442\u0440\u044E\u043A: {n}",q_escape:"\u04E8\u043A\u0448\u0435\u043B\u0435\u0433\u0435\u043D \u043A\u04E9\u0448\u043A\u0456\u043D\u043D\u0435\u043D \u049B\u04B1\u0442\u044B\u043B: {n}",q_clean:"\u0411\u0456\u0440 \u0434\u0435 \u049B\u04B1\u043B\u0430\u043C\u0430\u0439 \u0436\u0435\u0442\u043A\u0456\u0437",q_dist:"\u0424\u0440\u0438\u0440\u0430\u0439\u0434\u0442\u0430 {n} \u043C \u0436\u04AF\u0440",q_done:"\u0425\u0430\u0442 \u043E\u0440\u044B\u043D\u0434\u0430\u043B\u0434\u044B",r_letter:"\u0425\u0430\u0442",r_mail:"\u0410\u0443\u043B\u0430\u0434\u0430 \u0445\u0430\u0442 \u04AF\u0448\u0456\u043D \u0441\u044B\u0439\u0430\u049B\u044B \u043A\u04AF\u0442\u0456\u043F \u0442\u04B1\u0440.",l_new:"\u0416\u0430\u04A3\u0430 \u0445\u0430\u0442",l_open:"\u0410\u0448\u0443",l_take:"\u0410\u043B\u0443",l_parcel:"\u0421\u04D9\u043B\u0435\u043C\u0434\u0435\u043C\u0435",l_age:"{a} \u0436\u0430\u0441\u0442\u0430",l_done:"\u041E\u0440\u044B\u043D\u0434\u0430\u043B\u0493\u0430\u043D \u0445\u0430\u0442\u0442\u0430\u0440: {n}",lq_tricks:"\u0421\u044B\u043D\u044B\u043F\u043F\u0435\u043D \u0431\u0456\u0440\u0433\u0435 \u0442\u0440\u044E\u043A\u0442\u0435\u0440\u0456\u04A3\u0434\u0456 \u0441\u0430\u043D\u0430\u043F \u043E\u0442\u044B\u0440\u043C\u044B\u0437. \u0414\u04D9\u043B \u043E\u0441\u044B\u043D\u0448\u0430 \u043A\u0435\u0440\u0435\u043A, \u043A\u0435\u043C \u0435\u043C\u0435\u0441!",lq_line:"\u04D8\u043A\u0435\u043C \u0431\u0456\u0440 \u0441\u0435\u043A\u0456\u0440\u0456\u0441\u0442\u0435 \u043E\u0441\u044B\u043D\u0448\u0430 \u0442\u04AF\u0440\u043B\u0456 \u0442\u0440\u044E\u043A \u0436\u0430\u0441\u0430\u043B\u043C\u0430\u0439\u0434\u044B \u0434\u0435\u0439\u0434\u0456. \u0414\u04D9\u043B\u0435\u043B\u0434\u0435\u043F \u0431\u0435\u0440\u0448\u0456!",lq_cookies:"\u0410\u043F\u0430\u043C \u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0456\u0441\u0456\u0440\u0456\u043F, \u0431\u04AF\u043A\u0456\u043B \u0442\u0440\u0430\u0441\u0441\u0430\u0493\u0430 \u0448\u0430\u0448\u044B\u043F \u0430\u043B\u044B\u043F\u0442\u044B. \u0416\u0438\u043D\u0430\u043F \u0431\u0435\u0440\u0448\u0456.",lq_circle:"\xAB\u049A\u04B1\u0439\u044B\u043D\xBB \u0436\u0430\u0441\u0430\u0439 \u0430\u043B\u0430\u0441\u044B\u04A3 \u0431\u0430? \u04B0\u0448\u044B\u043F \u0431\u0430\u0440\u0430 \u0436\u0430\u0442\u044B\u043F \u0441\u0442\u0438\u043A\u043F\u0435\u043D \u0448\u0435\u04A3\u0431\u0435\u0440 \u0441\u044B\u0437. \u041A\u04E9\u0440\u0433\u0456\u043C \u043A\u0435\u043B\u0435\u0434\u0456!",lq_near:"\u0410\u0493\u0430\u043C \u0441\u0435\u043D\u0456 \u0430\u049B\u049B\u0430\u043B\u0430\u043B\u0430\u0440\u0434\u0430\u043D \u0430\u043B\u044B\u0441 \u0430\u0439\u043D\u0430\u043B\u044B\u043F \u04E9\u0442\u0435\u0434\u0456 \u0434\u0435\u0439\u0434\u0456. \u0416\u0430\u043D\u0430\u043F \u04E9\u0442\u0448\u0456!",lq_gifts:"\u0411\u0456\u0437\u0434\u0456\u04A3 \u0430\u0443\u043B\u0430 \u04AF\u043B\u043A\u0435\u043D, \u0441\u044B\u0439\u043B\u044B\u049B \u043A\u04E9\u043F \u043A\u0435\u0440\u0435\u043A.",lq_combo:"\u041C\u0435\u043D\u0456\u04A3 \u043A\u043E\u043C\u0431\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u044B\u043C \u04D9\u0437\u0456\u0440\u0433\u0435 \u0441\u0435\u043D\u0456\u043A\u0456\u043D\u0435\u043D \u043A\u04E9\u043F. \u049A\u0430\u043B\u0430\u0439 \u0456\u0441\u0442\u0435\u0443 \u043A\u0435\u0440\u0435\u0433\u0456\u043D \u043A\u04E9\u0440\u0441\u0435\u0442!",lq_perfect:"\u0421\u0435\u043A\u0456\u0440\u0443\u0434\u0456 \u0442\u0440\u0430\u043C\u043F\u043B\u0438\u043D\u043D\u0456\u04A3 \u0434\u04D9\u043B \u0448\u0435\u0442\u0456\u043D\u0434\u0435 \u0431\u0430\u0441. \u0410\u0442\u0430\u043C \u0441\u043E\u043B\u0430\u0439 \u0435\u04A3 \u0431\u0438\u0456\u043A \u04B1\u0448\u0430\u0434\u044B \u0434\u0435\u0439\u0434\u0456.",lq_grab:"\xAB\u0411\u04AF\u0440\u043A\u0456\u0442\xBB \u0436\u0430\u0441\u0430: \u0430\u0439\u043D\u0430\u043B\u044B\u043F \u0436\u0430\u0442\u049B\u0430\u043D\u0434\u0430 \u0442\u0430\u049B\u0442\u0430\u0439\u0434\u044B \u049B\u043E\u043B\u044B\u04A3\u043C\u0435\u043D \u04B1\u0441\u0442\u0430. \u0415\u04A3 \u04D9\u0434\u0435\u043C\u0456\u0441\u0456 \u0441\u043E\u043B.",lq_escape:"\u041A\u04E9\u0448\u043A\u0456\u043D\u0434\u0456 \u0436\u0430\u049B\u044B\u043D \u0436\u0456\u0431\u0435\u0440\u0456\u043F, \u0441\u043E\u0441\u044B\u043D \u049B\u04B1\u0442\u044B\u043B\u044B\u043F \u043A\u0435\u0442\u0435\u0442\u0456\u043D\u0456\u04A3 \u0440\u0430\u0441 \u043F\u0430?",lq_clean:"\u0421\u044B\u0439\u043B\u044B\u049B\u0442\u0430\u0440\u0434\u044B \u041C\u0435\u0434\u0435\u0443\u0433\u0435 \u0431\u0456\u0440 \u0434\u0435 \u049B\u04B1\u043B\u0430\u043C\u0430\u0439 \u0436\u0435\u0442\u043A\u0456\u0437. \u0411\u0430\u0443\u044B\u0440\u0441\u0430\u049B\u049B\u0430 \u0431\u04D9\u0441\u0442\u0435\u0441\u0435\u0439\u0456\u043A \u043F\u0435?",lq_dist:"\u041A\u04E9\u0448\u043A\u0456\u043D \u0436\u0435\u0442\u043A\u0435\u043D\u0448\u0435 \u0444\u0440\u0438\u0440\u0430\u0439\u0434\u0442\u0430 \u049B\u0430\u043D\u0448\u0430 \u0436\u04AF\u0440\u0435\u0441\u0456\u04A3?",lq_parcel:"\u0410\u044F\u0437 \u0410\u0442\u0430, \u0431\u04B1\u043B \u0441\u0430\u0493\u0430\u043D \u0436\u043E\u043B\u0493\u0430 \u043F\u0435\u0447\u0435\u043D\u044C\u0435. \u0416\u0430\u04A3\u0430 \u0436\u044B\u043B\u044B\u04A3 \u049B\u04B1\u0442\u0442\u044B \u0431\u043E\u043B\u0441\u044B\u043D!",c_krg:"\u049A\u0430\u0440\u0430\u0493\u0430\u043D\u0434\u044B",c_tmt:"\u0422\u0435\u043C\u0456\u0440\u0442\u0430\u0443",c_ala:"\u0410\u043B\u043C\u0430\u0442\u044B",c_brb:"\u0411\u0443\u0440\u0430\u0431\u0430\u0439",c_ast:"\u0410\u0441\u0442\u0430\u043D\u0430",c_shm:"\u0428\u044B\u043C\u043A\u0435\u043D\u0442",c_blk:"\u0411\u0430\u043B\u049B\u0430\u0448",c_zhz:"\u0416\u0435\u0437\u049B\u0430\u0437\u0493\u0430\u043D",c_srn:"\u0421\u0430\u0440\u0430\u043D",c_akt:"\u0410\u049B\u0442\u0430\u0443",c_sem:"\u0421\u0435\u043C\u0435\u0439"},en:{tab_ride:"Ride",tab_mail:"Letters",tab_shop:"Shop",av_small:"Do not brake",av_big:"Avalanche!",av:"Avalanche",m:"m",av_close:"Avalanche on your heels",av_escape:"Outran the avalanche",lose_aval:"The avalanche got you",lose_aval_d:"The avalanche follows you. Do not brake, and pull up after a fall.",tk_kuyin:"Kuyin",tk_boran:"Boran",h_circle:"Draw a circle with your finger in the air: the Kuyin trick",h_circle_k:"In the air, press four arrows round the clock: the Kuyin trick",i_samovar:"Samovar",i_bell:"Bell: avalanche thrown back",bn_milk:"Milk",bn_magnet:"Magnet",bn_x2:"Score \xD72",bn_samovar:"Samovar",bn_bell:"Bell",bnd_milk:"A shield. Forgives one fall.",bnd_magnet:"Pulls cookies to you for ten seconds.",bnd_x2:"Double score for ten seconds.",bnd_samovar:"Boiling! For a few seconds you ride faster and knock snowmen over.",bnd_bell:"Its ring throws the avalanche back.",onpiste:"On the piste",shop_note:"What you buy lies on the piste in every run.",q_tricks:"Land {n} tricks",q_line:"{n} different tricks in one flight",q_cookies:"Collect {n} cookies",q_circle:"Kuyin or Boran trick: {n}",q_near:"Near misses: {n}",q_gifts:"Deliver {n} gifts",q_combo:"A combo worth {n}",q_perfect:"Perfect launches: {n}",q_grab:"Tricks with a Berkut grab: {n}",q_escape:"Outrun the avalanche when it is on your heels: {n}",q_clean:"A delivery without a single fall",q_dist:"Ride {n} m in free ride",q_done:"Letter fulfilled",r_letter:"Letter",r_mail:"A reward for the letter waits in the yard.",l_new:"New letter",l_open:"Open",l_take:"Collect",l_parcel:"Parcel",l_age:"age {a}",l_done:"Letters fulfilled: {n}",lq_tricks:"My whole class is counting your tricks. We need exactly this many, no fewer!",lq_line:"Dad says nobody can do that many different tricks in one jump. Prove him wrong!",lq_cookies:"Grandma baked cookies and spilled them all over the piste. Please pick them up.",lq_circle:"Can you do the Kuyin? Draw a circle with the stick while you fly. I want to see it!",lq_near:"My brother says you give snowmen a wide berth. Pass them close!",lq_gifts:"Our yard is big, so we need a lot of gifts.",lq_combo:"My combo record is still higher than yours. Show me how it is done!",lq_perfect:"Press jump right at the lip of the kicker. Grandpa says that is how you fly highest.",lq_grab:"Do the Berkut: hold the board with your hand while you spin. It is the prettiest one.",lq_escape:"Is it true that you let the avalanche come close and then ride away?",lq_clean:"Bring the gifts to Medeu without a single fall. Bet you a baursak?",lq_dist:"How far can you go in free ride before the avalanche catches you?",lq_parcel:"Ayaz Ata, here are some cookies for the road. Happy New Year!",c_krg:"Karaganda",c_tmt:"Temirtau",c_ala:"Almaty",c_brb:"Burabay",c_ast:"Astana",c_shm:"Shymkent",c_blk:"Balkhash",c_zhz:"Zhezkazgan",c_srn:"Saran",c_akt:"Aktau",c_sem:"Semey"}};var io=["ru","kk","en"],eo={ru:{sub:"\u0428\u044B\u043C\u0431\u0443\u043B\u0430\u043A \xB7 \u0432 \u043D\u043E\u0447\u044C \u043D\u0430 2027",play:"\u0418\u0433\u0440\u0430\u0442\u044C",mode:"\u0420\u0435\u0436\u0438\u043C",music:"\u041C\u0443\u0437\u044B\u043A\u0430",board:"\u0414\u043E\u0441\u043A\u0430",records:"\u0420\u0435\u043A\u043E\u0440\u0434\u044B",lang:"\u042F\u0437\u044B\u043A",m_delivery:"\u0414\u043E\u0441\u0442\u0430\u0432\u043A\u0430",m_free:"\u0424\u0440\u0438\u0440\u0430\u0439\u0434",m_trick:"\u0422\u0440\u044E\u043A-\u0430\u0442\u0430\u043A\u0430",d_delivery:"\u0422\u0440\u0438 \u043C\u0438\u043D\u0443\u0442\u044B \u0434\u043E \u0440\u0430\u0441\u0441\u0432\u0435\u0442\u0430. \u041A\u0430\u0436\u0434\u044B\u0439 \u0442\u0440\u044E\u043A \u0441 \u0442\u0440\u0430\u043C\u043F\u043B\u0438\u043D\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u043F\u043E\u0434\u0430\u0440\u043E\u043A \u0432 \u0434\u043E\u043C. \u0423\u0441\u043F\u0435\u0439 \u043D\u0430 \u041C\u0435\u0434\u0435\u0443 \u0438 \u043D\u0435 \u0434\u0430\u0439 \u043B\u0430\u0432\u0438\u043D\u0435 \u0434\u043E\u0433\u043D\u0430\u0442\u044C.",d_free:"\u0411\u0435\u0437 \u0447\u0430\u0441\u043E\u0432 \u0438 \u0431\u0435\u0437 \u0444\u0438\u043D\u0438\u0448\u0430. \u041B\u0430\u0432\u0438\u043D\u0430 \u0438\u0434\u0451\u0442 \u0432\u0441\u0451 \u0431\u044B\u0441\u0442\u0440\u0435\u0435: \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043F\u0440\u043E\u0434\u0435\u0440\u0436\u0438\u0448\u044C\u0441\u044F?",d_trick:"90 \u0441\u0435\u043A\u0443\u043D\u0434. \u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D\u043E\u0432 \u0431\u043E\u043B\u044C\u0448\u0435, \u0441\u0447\u0438\u0442\u0430\u0435\u043C \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u0447\u043A\u0438.",b_classic:"\u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430",b_shakhter:"\u0428\u0430\u0445\u0442\u0451\u0440",b_tulpar:"\u0422\u0443\u043B\u043F\u0430\u0440",b_barys:"\u0411\u0430\u0440\u044B\u0441",bd_classic:"\u0420\u043E\u0432\u043D\u0430\u044F \u0434\u043E\u0441\u043A\u0430 \u0431\u0435\u0437 \u0441\u044E\u0440\u043F\u0440\u0438\u0437\u043E\u0432.",bd_shakhter:"\u0427\u0451\u0440\u043D\u0430\u044F \u043A\u0430\u043A \u0443\u0433\u043E\u043B\u044C \u041A\u0430\u0440\u0430\u0433\u0430\u043D\u0434\u044B. \u0411\u044B\u0441\u0442\u0440\u0435\u0435, \u043D\u043E \u0442\u044F\u0436\u0435\u043B\u0435\u0435 \u0432 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0435.",bd_tulpar:"\u041A\u0440\u044B\u043B\u0430\u0442\u044B\u0439 \u043A\u043E\u043D\u044C. \u0412\u044B\u0448\u0435 \u043F\u0440\u044B\u0436\u043E\u043A.",bd_barys:"\u0421\u043D\u0435\u0436\u043D\u044B\u0439 \u0431\u0430\u0440\u0441. \u0411\u044B\u0441\u0442\u0440\u0435\u0435, \u043E\u0441\u0442\u0440\u0435\u0435 \u0438 \u0432\u044B\u0448\u0435.",buy:"\u041A\u0443\u043F\u0438\u0442\u044C",chosen:"\u0412\u044B\u0431\u0440\u0430\u043D\u0430",choose:"\u0412\u044B\u0431\u0440\u0430\u0442\u044C",poor:"\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043F\u0435\u0447\u0435\u043D\u044C\u044F",score:"\u041E\u0447\u043A\u0438",gifts:"\u041F\u043E\u0434\u0430\u0440\u043A\u0438",none:"\u041F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442\u043E. \u041F\u0435\u0440\u0432\u044B\u0439 \u0437\u0430\u0435\u0437\u0434 \u0437\u0430 \u0442\u043E\u0431\u043E\u0439.",paused:"\u041F\u0430\u0443\u0437\u0430",resume:"\u0414\u0430\u043B\u044C\u0448\u0435",restart:"\u0417\u0430\u043D\u043E\u0432\u043E",tomenu:"\u0412 \u043C\u0435\u043D\u044E",endrun:"\u0417\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u044C \u0437\u0430\u0435\u0437\u0434",again:"\u0415\u0449\u0451 \u0440\u0430\u0437",next:"\u0412\u043E \u0434\u0432\u043E\u0440",win:"\u0423\u0441\u043F\u0435\u043B \u0434\u043E \u0440\u0430\u0441\u0441\u0432\u0435\u0442\u0430",lose_time:"\u0420\u0430\u0441\u0441\u0432\u0435\u043B\u043E",lose_gifts:"\u041D\u0435 \u0432\u0441\u0435 \u0434\u043E\u0436\u0434\u0430\u043B\u0438\u0441\u044C \u043F\u043E\u0434\u0430\u0440\u043A\u0430",done_free:"\u0417\u0430\u0435\u0437\u0434 \u043E\u043A\u043E\u043D\u0447\u0435\u043D",done_trick:"\u0412\u0440\u0435\u043C\u044F \u0432\u044B\u0448\u043B\u043E",lose_time_d:"\u0421\u043E\u043B\u043D\u0446\u0435 \u0432\u0437\u043E\u0448\u043B\u043E \u0440\u0430\u043D\u044C\u0448\u0435 \u0444\u0438\u043D\u0438\u0448\u0430. \u0422\u044F\u043D\u0438 \u0432\u0432\u0435\u0440\u0445, \u0447\u0442\u043E\u0431\u044B \u0435\u0445\u0430\u0442\u044C \u0431\u044B\u0441\u0442\u0440\u0435\u0435.",lose_gifts_d:"\u041D\u0443\u0436\u043D\u043E {q} \u043F\u043E\u0434\u0430\u0440\u043A\u043E\u0432, \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E {n}. \u041A\u0430\u0436\u0434\u044B\u0439 \u0442\u0440\u044E\u043A \u0441 \u0442\u0440\u0430\u043C\u043F\u043B\u0438\u043D\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u043E\u0434\u0438\u043D.",r_gifts:"\u041F\u043E\u0434\u0430\u0440\u043A\u0438",r_tricks:"\u041B\u0443\u0447\u0448\u0438\u0439 \u0442\u0440\u044E\u043A",r_combo:"\u041B\u0443\u0447\u0448\u0435\u0435 \u043A\u043E\u043C\u0431\u043E",r_time:"\u0411\u043E\u043D\u0443\u0441 \u0437\u0430 \u0432\u0440\u0435\u043C\u044F",r_total:"\u0418\u0442\u043E\u0433",newrec:"\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434",h_steer:"\u0417\u0430\u0436\u043C\u0438 \u0438 \u0432\u0435\u0434\u0438: \u0432\u043B\u0435\u0432\u043E, \u0432\u043F\u0440\u0430\u0432\u043E",h_steer_k:"A / D \u0438\u043B\u0438 \u0441\u0442\u0440\u0435\u043B\u043A\u0438: \u043F\u043E\u0432\u043E\u0440\u043E\u0442",h_jump:"\u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D \u043F\u043E\u0434\u0431\u0440\u043E\u0441\u0438\u0442 \u0441\u0430\u043C. \u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0432\u0442\u043E\u0440\u044B\u043C \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u0443 \u043A\u0440\u0430\u044F: \u0432\u0437\u043B\u0435\u0442\u0438\u0448\u044C \u0432\u044B\u0448\u0435",h_jump_k:"\u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D \u043F\u043E\u0434\u0431\u0440\u043E\u0441\u0438\u0442 \u0441\u0430\u043C. \u041F\u0440\u043E\u0431\u0435\u043B \u0443 \u0441\u0430\u043C\u043E\u0433\u043E \u043A\u0440\u0430\u044F: \u0432\u0437\u043B\u0435\u0442\u0438\u0448\u044C \u0432\u044B\u0448\u0435",h_trick:"\u0412 \u0432\u043E\u0437\u0434\u0443\u0445\u0435 \u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u0435\u0446 \u0432 \u043B\u044E\u0431\u0443\u044E \u0441\u0442\u043E\u0440\u043E\u043D\u0443: \u044D\u0442\u043E \u0442\u0440\u044E\u043A",h_trick_k:"\u0412 \u0432\u043E\u0437\u0434\u0443\u0445\u0435 \u0436\u043C\u0438 \u0441\u0442\u0440\u0435\u043B\u043A\u0438: \u0443 \u043A\u0430\u0436\u0434\u043E\u0439 \u0441\u0432\u043E\u0439 \u0442\u0440\u044E\u043A",h_land:"\u0414\u043E\u043A\u0440\u0443\u0442\u0438 \u0442\u0440\u044E\u043A \u0434\u043E \u043F\u0440\u0438\u0437\u0435\u043C\u043B\u0435\u043D\u0438\u044F",h_speed:"\u0422\u044F\u043D\u0438 \u0432\u0432\u0435\u0440\u0445: \u0431\u044B\u0441\u0442\u0440\u0435\u0435. \u0412\u043D\u0438\u0437: \u0442\u043E\u0440\u043C\u043E\u0437",h_speed_k:"W: \u0431\u044B\u0441\u0442\u0440\u0435\u0435. S: \u0442\u043E\u0440\u043C\u043E\u0437",h_goal:"\u0420\u0430\u0437\u0432\u0435\u0437\u0438 {q} \u043F\u043E\u0434\u0430\u0440\u043A\u043E\u0432 \u0434\u043E \u0440\u0430\u0441\u0441\u0432\u0435\u0442\u0430",h_free:"\u0423\u0445\u043E\u0434\u0438 \u043E\u0442 \u043B\u0430\u0432\u0438\u043D\u044B \u043A\u0430\u043A \u043C\u043E\u0436\u043D\u043E \u0434\u0430\u043B\u044C\u0448\u0435",h_trickmode:"\u041D\u0430\u0431\u0435\u0440\u0438 \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C \u043E\u0447\u043A\u043E\u0432 \u0437\u0430 90 \u0441\u0435\u043A\u0443\u043D\u0434",clean:"\u0427\u0438\u0441\u0442\u043E",bail:"\u041D\u0435 \u0434\u043E\u043A\u0440\u0443\u0442\u0438\u043B",near:"\u0412\u043F\u0440\u0438\u0442\u0438\u0440\u043A\u0443",over:"\u041F\u0435\u0440\u0435\u043B\u0451\u0442",launch2:"\u0418\u0434\u0435\u0430\u043B\u044C\u043D\u044B\u0439 \u0432\u044B\u043B\u0435\u0442",launch1:"\u0425\u043E\u0440\u043E\u0448\u0438\u0439 \u0432\u044B\u043B\u0435\u0442",shield:"\u041C\u043E\u043B\u043E\u043A\u043E \u0441\u043F\u0430\u0441\u043B\u043E",banked:"\u0412 \u043A\u043E\u043F\u0438\u043B\u043A\u0443",t_grab:"\u0411\u0435\u0440\u043A\u0443\u0442",swag:"\u0421\u0412\u042D\u0413",swagon:"\u0421\u0432\u044D\u0433 \u0432\u043A\u043B\u044E\u0447\u0451\u043D \xB7 \u043E\u0447\u043A\u0438 \xD72",i_magnet:"\u041C\u0430\u0433\u043D\u0438\u0442",i_x2:"\u041E\u0447\u043A\u0438 \xD72",z_talgar:"\u0422\u0430\u043B\u0433\u0430\u0440\u0441\u043A\u0438\u0439 \u043F\u0435\u0440\u0435\u0432\u0430\u043B",z_shym:"\u0428\u044B\u043C\u0431\u0443\u043B\u0430\u043A",z_medeu:"\u041C\u0435\u0434\u0435\u0443",zone:"\u0417\u043E\u043D\u0430",thanks:["\u0420\u0430\u0445\u043C\u0435\u0442, \u0410\u044F\u0437 \u0410\u0442\u0430!","\u0420\u0430\u0445\u043C\u0435\u0442!","\u0421 \u041D\u043E\u0432\u044B\u043C \u0433\u043E\u0434\u043E\u043C!","\u0416\u0430\u04A3\u0430 \u0436\u044B\u043B\u043C\u0435\u043D!","\u0412\u043E\u0442 \u044D\u0442\u043E \u0442\u0440\u044E\u043A!","\u0423\u0440\u0430, \u043F\u043E\u0434\u0430\u0440\u043E\u043A!"],h_gift:"\u041A\u0430\u0436\u0434\u044B\u0439 \u0442\u0440\u044E\u043A \u0441 \u0442\u0440\u0430\u043C\u043F\u043B\u0438\u043D\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u043F\u043E\u0434\u0430\u0440\u043E\u043A \u0432 \u0434\u043E\u043C",h_combo:"\u0420\u0430\u0437\u043D\u044B\u0435 \u0442\u0440\u044E\u043A\u0438 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0451\u0442 \u0434\u0430\u044E\u0442 \u0431\u043E\u043B\u044C\u0448\u0435. \u0412\u0442\u043E\u0440\u043E\u0439 \u043F\u0430\u043B\u0435\u0446 \u0432 \u043F\u043E\u043B\u0451\u0442\u0435: \u0433\u0440\u044D\u0431",h_combo_k:"\u0420\u0430\u0437\u043D\u044B\u0435 \u0442\u0440\u044E\u043A\u0438 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0451\u0442 \u0434\u0430\u044E\u0442 \u0431\u043E\u043B\u044C\u0448\u0435. \u041F\u0440\u043E\u0431\u0435\u043B \u0432 \u043F\u043E\u043B\u0451\u0442\u0435: \u0433\u0440\u044D\u0431",tk_spinL:"360 \u0432\u043B\u0435\u0432\u043E",tk_spinR:"360 \u0432\u043F\u0440\u0430\u0432\u043E",tk_back:"\u0422\u0443\u043B\u043F\u0430\u0440 \u0431\u044D\u043A\u0444\u043B\u0438\u043F",tk_front:"\u0411\u0430\u0440\u044B\u0441 \u0444\u0440\u043E\u043D\u0442\u0444\u043B\u0438\u043F",tk_rodeo:"\u0420\u043E\u0434\u0435\u043E",tk_cork:"\u041A\u043E\u0440\u043A",tk_misty:"\u041C\u0438\u0441\u0442\u0438",tk_under:"\u0410\u043D\u0434\u0435\u0440\u0444\u043B\u0438\u043F",line:"\u0421\u0432\u044F\u0437\u043A\u0430 \xD7{n}",quota_done:"\u0412\u0441\u0435 \u043F\u043E\u0434\u0430\u0440\u043A\u0438 \u0440\u043E\u0437\u0434\u0430\u043D\u044B. \u0422\u0435\u043F\u0435\u0440\u044C \u043D\u0430 \u041C\u0435\u0434\u0435\u0443!",r_cookies:"\u041F\u0435\u0447\u0435\u043D\u044C\u0435",i_milk:"\u041C\u043E\u043B\u043E\u043A\u043E: \u0449\u0438\u0442",go:"\u0412\u043F\u0435\u0440\u0451\u0434",tap:"\u041D\u0430\u0436\u043C\u0438, \u0447\u0442\u043E\u0431\u044B \u043D\u0430\u0447\u0430\u0442\u044C",tostop:"\u041F\u043E\u043B\u043D\u043E\u0447\u044C",left:"\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C"},kk:{sub:"\u0428\u044B\u043C\u0431\u04B1\u043B\u0430\u049B \xB7 2027 \u0436\u044B\u043B\u0493\u0430 \u049B\u0430\u0440\u0430\u0493\u0430\u043D \u0442\u04AF\u043D",play:"\u041E\u0439\u043D\u0430\u0443",mode:"\u0420\u0435\u0436\u0438\u043C",music:"\u041C\u0443\u0437\u044B\u043A\u0430",board:"\u0422\u0430\u049B\u0442\u0430\u0439",records:"\u0420\u0435\u043A\u043E\u0440\u0434\u0442\u0430\u0440",lang:"\u0422\u0456\u043B",m_delivery:"\u0416\u0435\u0442\u043A\u0456\u0437\u0443",m_free:"\u0424\u0440\u0438\u0440\u0430\u0439\u0434",m_trick:"\u0422\u0440\u044E\u043A-\u0448\u0430\u0431\u0443\u044B\u043B",d_delivery:"\u0422\u0430\u04A3 \u0430\u0442\u049B\u0430\u043D\u0448\u0430 \u04AF\u0448 \u043C\u0438\u043D\u0443\u0442. \u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D\u0434\u0435\u0433\u0456 \u04D9\u0440 \u0442\u0440\u044E\u043A \u04AF\u0439\u0433\u0435 \u0441\u044B\u0439\u043B\u044B\u049B \u0436\u0456\u0431\u0435\u0440\u0435\u0434\u0456. \u041C\u0435\u0434\u0435\u0443\u0433\u0435 \u04AF\u043B\u0433\u0435\u0440, \u043A\u04E9\u0448\u043A\u0456\u043D\u0433\u0435 \u0436\u0435\u0442\u043A\u0456\u0437\u0431\u0435.",d_free:"\u0421\u0430\u0493\u0430\u0442 \u0442\u0430, \u043C\u04D9\u0440\u0435 \u0434\u0435 \u0436\u043E\u049B. \u041A\u04E9\u0448\u043A\u0456\u043D \u04AF\u0434\u0435\u0439 \u0431\u0435\u0440\u0435\u0434\u0456: \u049B\u0430\u043D\u0448\u0430 \u0448\u044B\u0434\u0430\u0439\u0441\u044B\u04A3?",d_trick:"90 \u0441\u0435\u043A\u0443\u043D\u0434. \u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D \u043A\u04E9\u043F, \u0442\u0435\u043A \u04B1\u043F\u0430\u0439 \u0441\u0430\u043D\u0430\u043B\u0430\u0434\u044B.",b_classic:"\u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430",b_shakhter:"\u0428\u0430\u0445\u0442\u0451\u0440",b_tulpar:"\u0422\u04B1\u043B\u043F\u0430\u0440",b_barys:"\u0411\u0430\u0440\u044B\u0441",bd_classic:"\u0422\u043E\u0441\u044B\u043D \u0441\u044B\u0439\u0441\u044B\u0437 \u0442\u0435\u0433\u0456\u0441 \u0442\u0430\u049B\u0442\u0430\u0439.",bd_shakhter:"\u049A\u0430\u0440\u0430\u0493\u0430\u043D\u0434\u044B \u043A\u04E9\u043C\u0456\u0440\u0456\u043D\u0434\u0435\u0439 \u049B\u0430\u0440\u0430. \u0416\u044B\u043B\u0434\u0430\u043C, \u0431\u0456\u0440\u0430\u049B \u0431\u04B1\u0440\u044B\u043B\u044B\u0441\u044B \u0430\u0443\u044B\u0440.",bd_tulpar:"\u049A\u0430\u043D\u0430\u0442\u0442\u044B \u0442\u04B1\u043B\u043F\u0430\u0440. \u0411\u0438\u0456\u043A \u0441\u0435\u043A\u0456\u0440\u0435\u0434\u0456.",bd_barys:"\u049A\u0430\u0440 \u0431\u0430\u0440\u044B\u0441\u044B. \u0416\u044B\u043B\u0434\u0430\u043C, \u04E9\u0442\u043A\u0456\u0440 \u04D9\u0440\u0456 \u0431\u0438\u0456\u043A.",buy:"\u0421\u0430\u0442\u044B\u043F \u0430\u043B\u0443",chosen:"\u0422\u0430\u04A3\u0434\u0430\u043B\u0493\u0430\u043D",choose:"\u0422\u0430\u04A3\u0434\u0430\u0443",poor:"\u041F\u0435\u0447\u0435\u043D\u044C\u0435 \u0436\u0435\u0442\u043F\u0435\u0439\u0434\u0456",score:"\u04B0\u043F\u0430\u0439",gifts:"\u0421\u044B\u0439\u043B\u044B\u049B\u0442\u0430\u0440",none:"\u04D8\u0437\u0456\u0440\u0433\u0435 \u0431\u043E\u0441. \u0410\u043B\u0493\u0430\u0448\u049B\u044B \u0436\u0430\u0440\u044B\u0441 \u0441\u0435\u043D\u0456\u043A\u0456.",paused:"\u04AE\u0437\u0456\u043B\u0456\u0441",resume:"\u0416\u0430\u043B\u0493\u0430\u0441\u0442\u044B\u0440\u0443",restart:"\u049A\u0430\u0439\u0442\u0430\u0434\u0430\u043D",tomenu:"\u041C\u04D9\u0437\u0456\u0440\u0433\u0435",endrun:"\u0416\u0430\u0440\u044B\u0441\u0442\u044B \u0430\u044F\u049B\u0442\u0430\u0443",again:"\u0422\u0430\u0493\u044B \u0431\u0456\u0440 \u0440\u0435\u0442",next:"\u0410\u0443\u043B\u0430\u0493\u0430",win:"\u0422\u0430\u04A3 \u0430\u0442\u049B\u0430\u043D\u0448\u0430 \u04AF\u043B\u0433\u0435\u0440\u0434\u0456\u04A3",lose_time:"\u0422\u0430\u04A3 \u0430\u0442\u0442\u044B",lose_gifts:"\u0411\u04D9\u0440\u0456 \u0441\u044B\u0439\u043B\u044B\u049B \u0430\u043B\u0430 \u0430\u043B\u043C\u0430\u0434\u044B",done_free:"\u0416\u0430\u0440\u044B\u0441 \u0430\u044F\u049B\u0442\u0430\u043B\u0434\u044B",done_trick:"\u0423\u0430\u049B\u044B\u0442 \u0431\u0456\u0442\u0442\u0456",lose_time_d:"\u041A\u04AF\u043D \u043C\u04D9\u0440\u0435\u0434\u0435\u043D \u0431\u04B1\u0440\u044B\u043D \u0448\u044B\u049B\u0442\u044B. \u0416\u044B\u043B\u0434\u0430\u043C\u0434\u0430\u0443 \u04AF\u0448\u0456\u043D \u0436\u043E\u0493\u0430\u0440\u044B \u0442\u0430\u0440\u0442.",lose_gifts_d:"{q} \u0441\u044B\u0439\u043B\u044B\u049B \u043A\u0435\u0440\u0435\u043A, {n} \u0436\u0456\u0431\u0435\u0440\u0456\u043B\u0434\u0456. \u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D\u0434\u0435\u0433\u0456 \u04D9\u0440 \u0442\u0440\u044E\u043A \u0431\u0456\u0440 \u0441\u044B\u0439\u043B\u044B\u049B \u0436\u0456\u0431\u0435\u0440\u0435\u0434\u0456.",r_gifts:"\u0421\u044B\u0439\u043B\u044B\u049B\u0442\u0430\u0440",r_tricks:"\u04AE\u0437\u0434\u0456\u043A \u0442\u0440\u044E\u043A",r_combo:"\u04AE\u0437\u0434\u0456\u043A \u043A\u043E\u043C\u0431\u043E",r_time:"\u0423\u0430\u049B\u044B\u0442 \u0431\u043E\u043D\u0443\u0441\u044B",r_total:"\u049A\u043E\u0440\u044B\u0442\u044B\u043D\u0434\u044B",newrec:"\u0416\u0430\u04A3\u0430 \u0440\u0435\u043A\u043E\u0440\u0434",h_steer:"\u0411\u0430\u0441\u044B\u043F \u0442\u04B1\u0440\u044B\u043F \u0436\u04AF\u0440\u0433\u0456\u0437: \u0441\u043E\u043B\u0493\u0430, \u043E\u04A3\u0493\u0430",h_steer_k:"A / D \u043D\u0435\u043C\u0435\u0441\u0435 \u0431\u0430\u0493\u0434\u0430\u0440\u0448\u0430: \u0431\u04B1\u0440\u044B\u043B\u0443",h_jump:"\u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D \u04E9\u0437\u0456 \u043B\u0430\u049B\u0442\u044B\u0440\u0430\u0434\u044B. \u0428\u0435\u0442\u0456\u043D\u0434\u0435 \u0435\u043A\u0456\u043D\u0448\u0456 \u0441\u0430\u0443\u0441\u0430\u049B\u043F\u0435\u043D \u0442\u04AF\u0440\u0442: \u0431\u0438\u0456\u0433\u0456\u0440\u0435\u043A \u04B1\u0448\u0430\u0441\u044B\u04A3",h_jump_k:"\u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D \u04E9\u0437\u0456 \u043B\u0430\u049B\u0442\u044B\u0440\u0430\u0434\u044B. \u0428\u0435\u0442\u0456\u043D\u0434\u0435 \u0431\u043E\u0441 \u043E\u0440\u044B\u043D \u043F\u0435\u0440\u043D\u0435\u0441\u0456: \u0431\u0438\u0456\u0433\u0456\u0440\u0435\u043A \u04B1\u0448\u0430\u0441\u044B\u04A3",h_trick:"\u04D8\u0443\u0435\u0434\u0435 \u0441\u0430\u0443\u0441\u0430\u049B\u0442\u044B \u043A\u0435\u0437 \u043A\u0435\u043B\u0433\u0435\u043D \u0436\u0430\u049B\u049B\u0430 \u0442\u0430\u0440\u0442: \u0431\u04B1\u043B \u0442\u0440\u044E\u043A",h_trick_k:"\u04D8\u0443\u0435\u0434\u0435 \u0431\u0430\u0493\u0434\u0430\u0440\u0448\u0430\u043B\u0430\u0440\u0434\u044B \u0431\u0430\u0441: \u04D9\u0440\u049B\u0430\u0439\u0441\u044B\u0441\u044B \u0431\u04E9\u043B\u0435\u043A \u0442\u0440\u044E\u043A",h_land:"\u049A\u043E\u043D\u0493\u0430\u043D\u0448\u0430 \u0442\u0440\u044E\u043A\u0442\u0456 \u0430\u044F\u049B\u0442\u0430",h_speed:"\u0416\u043E\u0493\u0430\u0440\u044B \u0442\u0430\u0440\u0442: \u0436\u044B\u043B\u0434\u0430\u043C. \u0422\u04E9\u043C\u0435\u043D: \u0442\u0435\u0436\u0435\u0443",h_speed_k:"W: \u0436\u044B\u043B\u0434\u0430\u043C. S: \u0442\u0435\u0436\u0435\u0443",h_goal:"\u0422\u0430\u04A3 \u0430\u0442\u049B\u0430\u043D\u0448\u0430 {q} \u0441\u044B\u0439\u043B\u044B\u049B \u0442\u0430\u0440\u0430\u0442",h_free:"\u041A\u04E9\u0448\u043A\u0456\u043D\u043D\u0435\u043D \u0431\u0430\u0440\u044B\u043D\u0448\u0430 \u0430\u043B\u044B\u0441\u049B\u0430 \u043A\u0435\u0442",h_trickmode:"90 \u0441\u0435\u043A\u0443\u043D\u0434\u0442\u0430 \u0431\u0430\u0440\u044B\u043D\u0448\u0430 \u043A\u04E9\u043F \u04B1\u043F\u0430\u0439 \u0436\u0438\u043D\u0430",clean:"\u0422\u0430\u0437\u0430",bail:"\u0410\u0439\u043D\u0430\u043B\u044B\u043F \u04AF\u043B\u0433\u0435\u0440\u043C\u0435\u0434\u0456\u04A3",near:"\u0416\u0430\u043D\u0430\u043F \u04E9\u0442\u0442\u0456\u04A3",over:"\u04AE\u0441\u0442\u0456\u043D\u0435\u043D",launch2:"\u041C\u0456\u043D\u0441\u0456\u0437 \u04B1\u0448\u0443",launch1:"\u0416\u0430\u049B\u0441\u044B \u04B1\u0448\u0443",shield:"\u0421\u04AF\u0442 \u049B\u04B1\u0442\u049B\u0430\u0440\u0434\u044B",banked:"\u049A\u043E\u0440\u0436\u044B\u043D\u0493\u0430",t_grab:"\u0411\u04AF\u0440\u043A\u0456\u0442",swag:"\u0421\u0412\u042D\u0413",swagon:"\u0421\u0432\u044D\u0433 \u049B\u043E\u0441\u044B\u043B\u0434\u044B \xB7 \u04B1\u043F\u0430\u0439 \xD72",i_magnet:"\u041C\u0430\u0433\u043D\u0438\u0442",i_x2:"\u04B0\u043F\u0430\u0439 \xD72",z_talgar:"\u0422\u0430\u043B\u0493\u0430\u0440 \u0430\u0441\u0443\u044B",z_shym:"\u0428\u044B\u043C\u0431\u04B1\u043B\u0430\u049B",z_medeu:"\u041C\u0435\u0434\u0435\u0443",zone:"\u0410\u0439\u043C\u0430\u049B",thanks:["\u0420\u0430\u0445\u043C\u0435\u0442, \u0410\u044F\u0437 \u0410\u0442\u0430!","\u0420\u0430\u0445\u043C\u0435\u0442!","\u0416\u0430\u04A3\u0430 \u0436\u044B\u043B\u043C\u0435\u043D!","\u0416\u0430\u04A3\u0430 \u0436\u044B\u043B \u049B\u04B1\u0442\u0442\u044B \u0431\u043E\u043B\u0441\u044B\u043D!","\u041A\u0435\u0440\u0435\u043C\u0435\u0442 \u0442\u0440\u044E\u043A!","\u0410\u043B\u0430\u049B\u0430\u0439, \u0441\u044B\u0439\u043B\u044B\u049B!"],h_gift:"\u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D\u0434\u0435\u0433\u0456 \u04D9\u0440 \u0442\u0440\u044E\u043A \u04AF\u0439\u0433\u0435 \u0441\u044B\u0439\u043B\u044B\u049B \u0436\u0456\u0431\u0435\u0440\u0435\u0434\u0456",h_combo:"\u0411\u0456\u0440 \u04B1\u0448\u0443\u0434\u0430 \u04D9\u0440\u0442\u04AF\u0440\u043B\u0456 \u0442\u0440\u044E\u043A \u043A\u04E9\u0431\u0456\u0440\u0435\u043A \u04B1\u043F\u0430\u0439 \u0431\u0435\u0440\u0435\u0434\u0456. \u04D8\u0443\u0435\u0434\u0435 \u0435\u043A\u0456\u043D\u0448\u0456 \u0441\u0430\u0443\u0441\u0430\u049B: \u0433\u0440\u044D\u0431",h_combo_k:"\u0411\u0456\u0440 \u04B1\u0448\u0443\u0434\u0430 \u04D9\u0440\u0442\u04AF\u0440\u043B\u0456 \u0442\u0440\u044E\u043A \u043A\u04E9\u0431\u0456\u0440\u0435\u043A \u04B1\u043F\u0430\u0439 \u0431\u0435\u0440\u0435\u0434\u0456. \u04D8\u0443\u0435\u0434\u0435 \u0431\u043E\u0441 \u043E\u0440\u044B\u043D: \u0433\u0440\u044D\u0431",tk_spinL:"360 \u0441\u043E\u043B\u0493\u0430",tk_spinR:"360 \u043E\u04A3\u0493\u0430",tk_back:"\u0422\u04B1\u043B\u043F\u0430\u0440 \u0431\u044D\u043A\u0444\u043B\u0438\u043F",tk_front:"\u0411\u0430\u0440\u044B\u0441 \u0444\u0440\u043E\u043D\u0442\u0444\u043B\u0438\u043F",tk_rodeo:"\u0420\u043E\u0434\u0435\u043E",tk_cork:"\u041A\u043E\u0440\u043A",tk_misty:"\u041C\u0438\u0441\u0442\u0438",tk_under:"\u0410\u043D\u0434\u0435\u0440\u0444\u043B\u0438\u043F",line:"\u0422\u0456\u0437\u0431\u0435\u043A \xD7{n}",quota_done:"\u0411\u0430\u0440\u043B\u044B\u049B \u0441\u044B\u0439\u043B\u044B\u049B \u0442\u0430\u0440\u0430\u0442\u044B\u043B\u0434\u044B. \u0415\u043D\u0434\u0456 \u041C\u0435\u0434\u0435\u0443\u0433\u0435!",r_cookies:"\u041F\u0435\u0447\u0435\u043D\u044C\u0435",i_milk:"\u0421\u04AF\u0442: \u049B\u0430\u043B\u049B\u0430\u043D",go:"\u0410\u043B\u0493\u0430",tap:"\u0411\u0430\u0441\u0442\u0430\u0443 \u04AF\u0448\u0456\u043D \u0431\u0430\u0441",tostop:"\u0422\u04AF\u043D \u043E\u0440\u0442\u0430\u0441\u044B",left:"\u049A\u0430\u043B\u0434\u044B"},en:{sub:"Shymbulak \xB7 New Year night 2027",play:"Play",mode:"Mode",music:"Music",board:"Board",records:"Records",lang:"Language",m_delivery:"Delivery",m_free:"Free ride",m_trick:"Trick attack",d_delivery:"Three minutes until dawn. Every trick off a kicker sends a gift to a house. Reach Medeu and stay ahead of the avalanche.",d_free:"No clock, no finish line. The avalanche keeps getting faster: how long can you last?",d_trick:"90 seconds. More kickers, only the score counts.",b_classic:"Classic",b_shakhter:"Shakhter",b_tulpar:"Tulpar",b_barys:"Barys",bd_classic:"An even board with no surprises.",bd_shakhter:"Black as Karaganda coal. Faster, heavier in turns.",bd_tulpar:"The winged horse. Jumps higher.",bd_barys:"The snow leopard. Faster, sharper and higher.",buy:"Buy",chosen:"Equipped",choose:"Equip",poor:"Not enough cookies",score:"Score",gifts:"Gifts",none:"Nothing yet. The first run is yours.",paused:"Paused",resume:"Resume",restart:"Restart",tomenu:"Menu",endrun:"End the run",again:"Again",next:"To the yard",win:"Made it before dawn",lose_time:"The sun is up",lose_gifts:"Some homes got no gift",done_free:"Run over",done_trick:"Time is up",lose_time_d:"The sun rose before the finish. Pull up to ride faster.",lose_gifts_d:"You need {q} gifts and sent {n}. Every trick off a kicker sends one.",r_gifts:"Gifts",r_tricks:"Best trick",r_combo:"Best combo",r_time:"Time bonus",r_total:"Total",newrec:"New record",h_steer:"Hold and drag: left, right",h_steer_k:"A / D or arrows: steer",h_jump:"The kicker throws you by itself. Tap a second finger at the lip to fly higher",h_jump_k:"The kicker throws you by itself. Press Space right at the lip to fly higher",h_trick:"In the air, drag any way: that is a trick",h_trick_k:"In the air, press arrows: each one is its own trick",h_land:"Finish the rotation before you land",h_speed:"Pull up: faster. Down: brake",h_speed_k:"W: faster. S: brake",h_goal:"Deliver {q} gifts before dawn",h_free:"Get as far from the avalanche as you can",h_trickmode:"Score as much as you can in 90 seconds",clean:"Clean",bail:"Under-rotated",near:"Near miss",over:"Cleared",launch2:"Perfect launch",launch1:"Good launch",shield:"Milk saved you",banked:"Banked",t_grab:"Berkut",swag:"SWAG",swagon:"Swag on \xB7 score \xD72",i_magnet:"Magnet",i_x2:"Score \xD72",z_talgar:"Talgar Pass",z_shym:"Shymbulak",z_medeu:"Medeu",zone:"Zone",thanks:["Rakhmet, Ayaz Ata!","Rakhmet!","Happy New Year!","Zhana zhylmen!","What a trick!","A gift, hooray!"],h_gift:"Every trick off a kicker sends a gift to a house",h_combo:"Different tricks in one flight pay more. Second finger in the air: grab",h_combo_k:"Different tricks in one flight pay more. Space in the air: grab",tk_spinL:"360 left",tk_spinR:"360 right",tk_back:"Tulpar backflip",tk_front:"Barys frontflip",tk_rodeo:"Rodeo",tk_cork:"Cork",tk_misty:"Misty",tk_under:"Underflip",line:"Line \xD7{n}",quota_done:"All gifts sent. Now to Medeu!",r_cookies:"Cookies",i_milk:"Milk: shield",go:"Go",tap:"Press to start",tostop:"Midnight",left:"Left"}};for(let r in lh)Object.assign(eo[r],lh[r]);var to="ru",no=r=>{to=eo[r]?r:"ru",document.documentElement.lang=to},kd=()=>to,se=(r,e)=>{let t=eo[to][r]??eo.ru[r]??r;if(e&&typeof t=="string")for(let i in e)t=t.replace("{"+i+"}",e[i]);return t};var Ve=r=>document.getElementById(r);function Ke(r,e,t,i){let n=document.createElement(r);return e&&(n.className=e),t!=null&&(n.textContent=t),i&&n.append(...i),n}function v0(r){let e="http://www.w3.org/2000/svg",t=document.createElementNS(e,"svg"),i=document.createElementNS(e,"use");return i.setAttribute("href","#"+r),t.appendChild(i),t}var yr=class{constructor(e,t){this.root=e,this.sfx=t,this.items=[],this.sel=0,this.active=!1,e.addEventListener("click",i=>{let n=i.target.closest("[data-i]");if(!n||!this.active)return;this.sel=+n.dataset.i;let s=this.items[this.sel],a=i.target.closest("[data-a]");a?(a.dataset.a==="l"?s.left:s.right)?.():s.value?(s.tap||s.right)?.():s.enter?.(),this.sfx("ui"),this.render()}),addEventListener("keydown",i=>{if(!this.active||!this.items.length)return;let n=this.items[this.sel],s=this.items.length;if(i.code==="ArrowUp"||i.code==="KeyW")this.sel=(this.sel+s-1)%s;else if(i.code==="ArrowDown"||i.code==="KeyS")this.sel=(this.sel+1)%s;else if(i.code==="ArrowLeft"||i.code==="KeyA")n.left?.();else if(i.code==="ArrowRight"||i.code==="KeyD")n.right?.();else if(i.code==="Enter"||i.code==="Space")(n.enter||n.right)?.();else return;i.preventDefault(),this.sfx(i.code==="Enter"||i.code==="Space"?"ui":"uiMove"),this.render()})}set(e,t=0,i=!0){this.items=e,this.sel=t,this.fresh=i,this.render()}render(){let e=this.items.map((t,i)=>{let n="row"+(i===this.sel?" on":"")+(t.main?" main":"")+(t.cls?" "+t.cls():"")+(this.fresh?" in":""),s=Ke("div",n,null,[Ke("span","",t.label())]);if(s.dataset.i=i,s.style.setProperty("--i",i),t.value){let a=Ke("b","",t.value());t.icon?.()&&a.append(" ",v0(t.icon()));let o=[a];if(t.left){let l=Ke("i");l.dataset.a="l";let c=Ke("i");c.dataset.a="r",o.unshift(l),o.push(c)}s.append(Ke("span","v",null,o))}return s});this.fresh=!1,this.root.replaceChildren(...e),this.onRender?.()}},ro=class{constructor(){this.el=Ve("hud"),this.pops=Ve("h-pops"),this.last={}}set(e,t){this.last[e]!==t&&(this.last[e]=t,Ve(e).textContent=t)}show(e){this.el.hidden=!e}reset(e){this.last={},this.pops.replaceChildren(),Ve("h-swag-l").textContent=se("swag"),Ve("h-clock").hidden=e==="free",Ve("h-night").hidden=e!=="delivery",Ve("h-clock").classList.remove("warn"),Ve("h-quests").replaceChildren(),this.avalanche(99,!1,!1),Ve("h-giftbox").classList.remove("done"),Ve("h-combo").classList.remove("on"),Ve("h-items").replaceChildren(),this.hint(null),this.swag(0,!1)}setScore(e){this.set("h-score",lt(e))}setCookies(e){this.set("h-cookies",String(e))}setGifts(e,t){this.set("h-gifts",String(e)),this.set("h-quota",t?"/ "+t:""),Ve("h-giftbox").classList.toggle("done",t>0&&e>=t)}setClock(e,t,i=0){this.set("h-time",e),Ve("h-clock").classList.toggle("warn",t);let n=Math.round(je(i,0,1)*100);this.last.moon!==n&&(this.last.moon=n,Ve("h-moon").style.left=n*.66+"%")}quests(e){let t=e.map(i=>i[0]+i[1]).join("|");this.last.q!==t&&(this.last.q=t,Ve("h-quests").replaceChildren(...e.map(([i,n,s])=>Ke("div",s?"done":"",null,[Ke("span","",i),Ke("b","",n)]))))}avalanche(e,t,i){let n=Ve("h-aval");n.classList.toggle("on",t),n.classList.toggle("hot",i);let s=t?Math.round(je(1-e/ut.warn,0,1)*8)/10:0;this.last.frost!==s&&(this.last.frost=s,Ve("frost").style.opacity=s),t&&(this.set("h-aval-l",se("av")+" \xB7 "+Math.max(0,Math.round(e))+" "+se("m")),Ve("h-aval-b").style.width=Math.round(je(1-e/ut.warn,0,1)*100)+"%")}flash(){let e=Ve("flash");e.classList.remove("on"),e.offsetWidth,e.classList.add("on")}swag(e,t){Ve("h-swag").style.width=Math.round(e*100)+"%",Ve("h-swag").parentElement.parentElement.classList.toggle("on",t)}combo(e,t,i,n){let s=Ve("h-combo");if(e<=0)return s.classList.remove("on");s.classList.add("on"),this.set("h-mult","\xD7"+t),this.set("h-pot",lt(e)),Ve("h-ctime").style.width=Math.round(i*100)+"%",n&&(s.classList.remove("bump"),s.offsetWidth,s.classList.add("bump"))}pop(e,t="",i=""){let n=Ke("div","pop "+t,e);i&&n.appendChild(Ke("small","",i)),this.pops.appendChild(n),setTimeout(()=>n.remove(),1300),this.pops.children.length>5&&this.pops.firstChild.remove()}zone(e,t){let i=Ve("h-zone");i.children[0].textContent=e,i.children[1].textContent=t,i.classList.remove("on"),i.offsetWidth,i.classList.add("on")}hint(e){let t=Ve("h-hint");this.last.hint!==e&&(this.last.hint=e,e&&(t.textContent=e),t.classList.toggle("on",!!e))}items(e){let t=e.join("|");this.last.items!==t&&(this.last.items=t,Ve("h-items").replaceChildren(...e.map(i=>Ke("div","",i))))}count(e,t=!1){let i=Ve("count");i.textContent=e??"",i.classList.remove("tick"),i.classList.toggle("word",t),e!=null&&(i.offsetWidth,i.classList.add("tick"))}lines(e){Ve("lines").style.opacity=e.toFixed(2)}result(e){Ve("result").hidden=!1;let t=Ve("r-rank");t.textContent=e.rank,t.classList.toggle("fail",e.fail),Ve("r-title").textContent=e.title,Ve("r-desc").textContent=e.desc||"",Ve("r-rows").replaceChildren(...e.rows.map(([i,n])=>Ke("div","",null,[Ke("dt","",i),Ke("dd","",n)]))),Ve("r-total-l").textContent=se("r_total"),Ve("r-total").textContent=lt(e.total),Ve("r-new").textContent=e.record?se("newrec"):""}};var ds={KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0],KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1]},_0=60,ch=(r,e)=>(Math.round(Math.atan2(e,r)/(Math.PI/4))+8)%8,x0={1:0,256:1,"-1":2,"-256":3},y0=Math.PI*1.7,so=class{constructor(e,t){this.stick={x:0,y:0},this.events=[],this.grab=!1,this.enabled=!1,this.viz=t,this.keys=new Set,this.fresh=new Set,this.tapped=new Set,this.trickAt=0,this.oct=-1,this.sweep=0,this.sweepA=null,this.sweepT=0,this.taps=[],this.air=!1,this.ptr=new Map,this.stickId=null,this.extraHold=0,this.touch=null,this.usesKeys=!matchMedia("(pointer: coarse)").matches;let i=()=>Math.max(46,Math.min(innerWidth,innerHeight)*.11);e.addEventListener("pointerdown",s=>{if(!this.enabled)return;s.pointerType==="touch"&&(this.usesKeys=!1),e.setPointerCapture?.(s.pointerId);let a={x0:s.clientX,y0:s.clientY,x:s.clientX,y:s.clientY,ox:s.clientX,oy:s.clientY,t:performance.now()};this.ptr.set(s.pointerId,a),this.stickId===null?(this.stickId=s.pointerId,this.showViz(a)):(this.extraHold++,this.events.push({type:"jump"}))}),e.addEventListener("pointermove",s=>{let a=this.ptr.get(s.pointerId);if(!a||(a.x=s.clientX,a.y=s.clientY,s.pointerId!==this.stickId))return;let o=i(),l=a.x-a.ox,c=a.y-a.oy,h=Math.hypot(l,c);h>o&&(a.ox+=l/h*(h-o),a.oy+=c/h*(h-o),l=a.x-a.ox,c=a.y-a.oy),this.touch={x:l/o,y:-c/o},this.showViz(a)});let n=s=>{let a=this.ptr.get(s.pointerId);a&&(this.ptr.delete(s.pointerId),s.pointerId===this.stickId?(this.enabled&&performance.now()-a.t<220&&Math.hypot(a.x-a.x0,a.y-a.y0)<16&&this.events.push({type:"jump"}),this.stickId=null,this.touch=null,this.viz.style.opacity=0):this.extraHold=Math.max(0,this.extraHold-1))};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),addEventListener("keydown",s=>{s.repeat||(this.keys.add(s.code),(s.code==="Escape"||s.code==="KeyP")&&this.events.push({type:"pause"}),this.enabled&&(ds[s.code]&&(this.usesKeys=!0,this.air&&(this.fresh.add(s.code),this.tapped.add(s.code),this.trickAt=performance.now()+_0,this.tapCircle(x0[ds[s.code][0]+ds[s.code][1]*256]))),s.code==="Space"&&this.events.push({type:"jump"}),(s.code.startsWith("Arrow")||s.code==="Space")&&s.preventDefault()))}),addEventListener("keyup",s=>{this.keys.delete(s.code),this.fresh.delete(s.code)}),addEventListener("blur",()=>this.keys.clear())}showViz(e){let t=this.viz;t.style.opacity=1,t.style.left=e.ox+"px",t.style.top=e.oy+"px",t.firstElementChild.style.transform=`translate(${e.x-e.ox}px, ${e.y-e.oy}px)`}tapCircle(e){let t=performance.now(),i=this.taps;if(i.push([e,t]),i.length>4&&i.shift(),i.length<4||t-i[0][1]>1e3)return;let n=(i[1][0]-i[0][0]+4)%4;if(!(n!==1&&n!==3)){for(let s=2;s<4;s++)if((i[s][0]-i[s-1][0]+4)%4!==n)return;this.taps=[],this.tapped.clear(),this.trickAt=0,this.events.push({type:"trick",n:n===1?zc:as})}}setAir(e){if(e===this.air)return;this.air=e,this.fresh.clear(),this.tapped.clear(),this.trickAt=0,this.taps=[],this.sweep=0,this.sweepA=null;let t=this.touch;this.oct=e&&t&&Math.hypot(t.x,t.y)>.5?ch(t.x,t.y):-1}poll(){let e=this.keys,t=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),i=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0);if(this.touch&&(t=Math.abs(this.touch.x)<.12?0:this.touch.x,i=Math.abs(this.touch.y)<.34?0:this.touch.y),this.stick.x=je(t,-1,1),this.stick.y=je(i,-1,1),this.grab=e.has("Space")||this.extraHold>0,this.air){if(this.trickAt&&performance.now()>=this.trickAt){this.trickAt=0;let o=0,l=0;for(let c of new Set([...this.fresh,...this.tapped]))o+=ds[c][0],l+=ds[c][1];this.tapped.clear(),(o||l)&&this.events.push({type:"trick",n:ch(o,l)})}let s=this.touch,a=s?Math.hypot(s.x,s.y):0;if(a<.3&&(this.oct=-1),this.circle(s,a),a>.55){let o=Math.atan2(s.y,s.x)/(Math.PI/4),l=(Math.round(o)+8)%8;l!==this.oct&&Math.abs(o-Math.round(o))<.38&&(this.oct=l,this.events.push({type:"trick",n:l}))}}let n=this.events;return this.events=[],n}circle(e,t){let i=performance.now();if(t<.5){this.sweepA=null,this.sweep=0;return}let n=Math.atan2(e.y,e.x);if(this.sweepA!==null){let s=n-this.sweepA;s>Math.PI&&(s-=2*Math.PI),s<-Math.PI&&(s+=2*Math.PI),(s*this.sweep<0&&Math.abs(s)>.15||i-this.sweepT>1300)&&(this.sweep=0,this.sweepT=i),this.sweep||(this.sweepT=i),this.sweep+=s,Math.abs(this.sweep)>=y0&&(this.events.push({type:"trick",n:this.sweep>0?zc:as}),this.sweep=0,this.oct=ch(e.x,e.y))}this.sweepA=n}reset(){this.events.length=0,this.ptr.clear(),this.fresh.clear(),this.tapped.clear(),this.trickAt=0,this.taps=[],this.sweep=0,this.sweepA=null,this.stickId=null,this.touch=null,this.extraHold=0,this.viz.style.opacity=0}};var ao={tricks:{n:[15,30,50],r:[25,45,70],sum:!0},line:{n:[3,4,5],r:[30,60,100]},cookies:{n:[50,100,160],r:[20,40,60],sum:!0},circle:{n:[1,3,6],r:[35,60,90],sum:!0},near:{n:[4,8,14],r:[25,45,70],sum:!0},gifts:{n:[30,60,90],r:[25,45,70],sum:!0},combo:{n:[5e3,15e3,4e4],r:[30,60,100]},perfect:{n:[2,5,9],r:[25,45,70],sum:!0},grab:{n:[4,8,14],r:[25,45,70],sum:!0},escape:{n:[1,2,3],r:[35,60,90],sum:!0},clean:{n:[1,1,1],r:[50,70,90]},dist:{n:[2500,4500,7e3],r:[30,60,100]}},hh=["line","circle","cookies"],M0=Object.keys(ao),ps=[["\u0410\u0439\u0441\u04B1\u043B\u0443","Aisulu",7,"krg"],["\u0414\u0430\u043D\u0438\u044F\u0440","Daniyar",9,"tmt"],["\u041C\u0430\u0434\u0438\u043D\u0430","Madina",6,"ala"],["\u0410\u0440\u043C\u0430\u043D","Arman",10,"brb"],["\u0410\u0440\u0443\u0436\u0430\u043D","Aruzhan",8,"ast"],["\u0422\u0438\u043C\u0443\u0440","Timur",11,"shm"],["\u0421\u0430\u044F","Saya",5,"blk"],["\u0415\u0440\u0436\u0430\u043D","Yerzhan",12,"zhz"],["\u0422\u043E\u043C\u0438\u0440\u0438\u0441","Tomiris",9,"krg"],["\u0410\u043B\u0438\u0445\u0430\u043D","Alikhan",7,"srn"],["\u0414\u0430\u043D\u0430","Dana",10,"akt"],["\u041D\u04B1\u0440\u043B\u0430\u043D","Nurlan",8,"sem"]],b0=r=>Math.min(2,Math.floor(r.done/3));function S0(r){r.mail=(r.mail||0)+1;let e=(r.mail*5+3)%ps.length,t=b0(r);if(r.mail%4===0)return{q:"parcel",n:0,r:12+t*8,who:e,p:0,open:!1};let i=r.letters.map(a=>a.q),n=M0.filter(a=>!i.includes(a)),s=r.mail<=hh.length?hh[r.mail-1]:n[Math.floor(Math.random()*n.length)];return{q:s,n:ao[s].n[t],r:ao[s].r[t],who:e,p:0,open:r.mail<=hh.length}}function uh(r){for(r.letters||=[];r.letters.length<3;)r.letters.push(S0(r))}function w0(r,e,t){switch(r){case"tricks":return e.tricks;case"line":return e.bestLine;case"cookies":return e.cookiesAll;case"circle":return e.circles;case"near":return e.nears;case"gifts":return e.gifts;case"combo":return e.bestCombo;case"perfect":return e.perfects;case"grab":return e.grabs;case"escape":return e.escapes;case"clean":return t==="delivery"&&e.win&&e.crashes===0?1:0;case"dist":return t==="free"?Math.floor(e.dist):0}return 0}function dh(r,e,t){if(r.q==="parcel")return 0;let i=w0(r.q,e,t);return Math.min(r.n,ao[r.q].sum?r.p+i:Math.max(r.p,i))}var Oi=r=>r.q==="parcel"||r.p>=r.n;function Od(r,e,t){let i=[];for(let n of r.letters)Oi(n)||(n.p=dh(n,e,t),Oi(n)&&i.push(n));return i}function Bd(r,e){let t=r.letters[e];return!t||!Oi(t)?0:(r.cookies+=t.r,t.q!=="parcel"&&r.done++,r.letters.splice(e,1),uh(r),t.r)}var Fd="ayaz-rush-v1",zd={v:3,cookies:0,boards:["classic"],board:"classic",lang:"ru",track:0,mode:"delivery",scores:{delivery:[],free:[],trick:[]},letters:[],done:0,mail:0,runs:0,bonus:["milk"]},oo=class{constructor(){this.data=structuredClone(zd);try{let e=localStorage.getItem(Fd);if(e){let t=JSON.parse(e);this.data={...this.data,...t,v:zd.v},t.v>=2||(this.data.track=0)}this.data.mand&&(this.data.cookies+=this.data.mand),delete this.data.mand}catch{}uh(this.data)}write(){try{localStorage.setItem(Fd,JSON.stringify(this.data))}catch{}}addScore(e,t,i){let n=this.data.scores[e],s=n.length?n[0].score:0;return n.push({score:t,rank:i,date:new Date().toISOString().slice(0,10)}),n.sort((a,o)=>o.score-a.score),n.length=Math.min(n.length,5),this.write(),t>s}};var Hd=r=>r*r*(3-2*r),lo=wi.map(({axis:[r,e,t]})=>{let i=Math.hypot(r,e,t);return[r/i,e/i,t/i]}),co=class{constructor(e){this.on=e,this.reset(20)}reset(e){this.d=e,this.x=mt(e),this.y=tn(this.x,e),this.vx=0,this.v=0,this.vy=0,this.grounded=!0,this.airT=0,this.trick=null,this.queued=-1,this.airTricks=[],this.axis=lo[0],this.angle=0,this.grabHeld=!1,this.grabbing=!1,this.grabT=0,this.armT=-1,this.launchQ=0,this.ramp=null,this.crashT=0,this.invuln=0,this.lean=0,this.offPiste=!1,this.onRamp=null,this.brake=0,this.crouch=0,this.dive=!1}jump(){if(!this.grounded||this.crashT>0)return!1;let e=this.v*ht.launchWindow;return mr(this.x,this.d)||mr(this.x,this.d+e*.5)||mr(this.x,this.d+e)?(this.armT=0,!0):(this.vy+=ht.ollie,this.leave(null),this.on.jump(),!0)}timeToLand(){let e=this.ramp?ht.airGravity:ht.gravity;for(let t=.04;t<4;t+=.04)if(this.y+this.vy*t-.5*e*t*t<=tn(this.x+this.vx*t,this.d+this.v*t))return t;return 4}canStart(e){return this.timeToLand()>=xt.dur[wi[e].kind]*xt.landGrace+.06}tryTrick(e){if(this.grounded||this.crashT>0)return;let t=wi[e].kind===3;if(this.trick&&!t)return void(this.queued=e);this.canStart(e)&&(t&&(this.queued=-1),this.start(e))}start(e){this.trick={n:e,t:0,dur:xt.dur[wi[e].kind],grab:this.grabHeld},this.axis=lo[e],this.angle=0,this.on.trickStart(e)}leave(e){this.grounded=!1,this.airT=0,this.airTricks=[],this.grabT=0,this.ramp=e}crash(){this.crashT=ht.crashTime,this.invuln=ht.crashTime+ht.invulnTime,this.v=Math.min(this.v,8),this.vx*=.3,this.trick=null,this.queued=-1,this.grabbing=!1,this.angle=0,this.armT=-1}update(e,t,i){let n=i.base;this.invuln>0&&(this.invuln-=e);let s=t.x,a=t.y;if(this.crashT>0&&(this.crashT-=e,s=a=0),(i.stop||!this.grounded)&&(s=0),this.grounded){let p=n*(1+(a>0?ht.accelBoost*a:ht.brakeCut*a)),v=a<0?2.6:.95;this.offPiste&&(p*=.62,v=1.6),this.crashT>0&&(p=7,v=3),i.stop&&(p=0,v=1.5),this.v=Et(this.v,p,v,e),i.stop&&this.v<.6&&(this.v=0)}this.brake=this.grounded&&this.crashT<=0?i.stop?je(this.v/12,0,1):je(-a,0,1):0,this.crouch=this.grounded?je(a,0,1):0;let o=ja(this.d)*this.v*ht.carry,l=ht.maxLateral*i.turn*je(this.v/14,.25,1);this.vx=Et(this.vx,s*l+o,this.grounded?9:2,e),this.lean=je((this.vx-o)/ht.maxLateral,-1,1),this.x+=this.vx*e,this.d+=this.v*e;let c=this.x-mt(this.d),h=Lt(this.d);this.offPiste=Math.abs(c)>h+.5;let u=Math.abs(c)-(h+1);u>0&&(this.vx-=Math.sign(c)*u*60*e);let d=h+4;Math.abs(c)>d&&(this.x=mt(this.d)+Math.sign(c)*d,this.vx=0);let f=tn(this.x,this.d);if(this.grounded){let p=ht.gravity,v=mr(this.x,this.d);v&&(this.onRamp=v),this.armT>=0&&(this.armT+=e);let m=this.y+this.vy*e-.5*p*e*e;if(f<m-.03){let g=this.onRamp&&!v&&this.d-(this.onRamp.d+this.onRamp.len)<3?this.onRamp:null;if(this.launchQ=0,g){let _=He(this.x,this.d+.5)-He(this.x,this.d-.5),x=1.6*g.h/g.len*Math.min(this.v,ht.rampSpeed);this.vy=_*this.v+(x+ht.rampPop)*i.air,this.armT>=0&&(this.launchQ=this.armT<=.16?2:1,this.vy+=ht.perfectLaunch*(this.launchQ===2?1:.5))}this.armT=-1,this.onRamp=null,this.y=g?this.y+this.vy*e:m,g||(this.vy-=p*e),this.leave(g),g&&this.on.launch(g,this.launchQ)}else{let g=je((f-this.y)/e,-60,14);this.vy=this.vy+(g-this.vy)*.6,this.y=f,this.armT>.5&&(this.armT=-1),v||(this.onRamp=null)}}else{this.airT+=e,this.vy-=(this.ramp?ht.airGravity:ht.gravity)*e,this.y+=this.vy*e;let p=this.trick;if(this.dive=!p&&a>.3&&this.crashT<=0,this.dive&&(this.v=Et(this.v,n*(1+ht.accelBoost*a),1.4,e)),p){p.t+=e,p.grab||=this.grabHeld;let v=Math.min(1,p.t/p.dur);if(wi[p.n].kind===3){let m=v*Da*lo[p.n][1];this.axis=[Math.cos(m)*.62,lo[p.n][1]*.78,Math.sin(m)*.62],this.angle=Hd(v)*Da*2}else this.angle=Hd(v)*Da;v>=1&&this.finishTrick()}this.grabbing=this.grabHeld&&this.airT>.12,this.grabbing&&!this.trick&&(this.grabT+=e),this.y<=f&&this.land(f)}}finishTrick(){let e=this.trick;this.trick=null,this.angle=0;let t=wi[e.n].id+(e.grab?"+":""),i=this.airTricks.filter(n=>n===t).length;if(this.airTricks.push(t),this.on.trick(wi[e.n],e.grab,i,this.airTricks.length),this.queued>=0){let n=this.queued;this.queued=-1,this.canStart(n)&&this.start(n)}}land(e){this.y=e,this.grounded=!0,this.grabbing=!1,this.dive=!1;let t=this.trick,i=!1;this.queued=-1,t&&(t.t/t.dur>=xt.landGrace?this.finishTrick():i=!0),this.trick=null,this.queued=-1,this.angle=0,this.vy=(tn(this.x,this.d+.5)-e)*2*this.v,this.on.land({airT:this.airT,tricks:this.airTricks,grabT:this.grabT,launchQ:this.launchQ,ramp:this.ramp,bail:i}),this.launchQ=0,this.ramp=null}};var T0=new Ae().makeScale(0,0,0),Vd=[4,2,1,6,3,0,5,7],Gd={callbacks(){return{jump:()=>{this.audio.sfx("jump"),this.fx.puff(this.player.x,this.player.y,-this.player.d,6,.5)},launch:(r,e)=>{this.audio.sfx("launch",e),this.shake=Math.max(this.shake,.3),e&&(e===2&&this.run.perfects++,this.hud.pop(se(e===2?"launch2":"launch1"),"gold"),this.comboAdd(e===2?xt.perfectLaunch:xt.perfectLaunch/2,!1))},trickStart:()=>this.audio.sfx("whoosh"),trick:(r,e,t,i)=>{let n=this.run,s=Math.round((xt.pts[r.kind]+(e?xt.grab:0))*xt.repeat[Math.min(t,2)]);this.comboAdd(s,t===0);let a=r.kind===3;if(this.hud.pop(se("tk_"+r.id)+(e?" + "+se("t_grab"):""),a?"big gold":t?"":"gold","+"+lt(s)),this.audio.sfx(a?"circle":"trick",i),this.gainSwag(ki.gain.trick*(a?2:1)),n.bestTrick=Math.max(n.bestTrick,s),n.tricks++,a&&n.circles++,e&&n.grabs++,n.firstTrick=!0,this.player.ramp)for(let o=0;o<(a?2:1);o++)this.sendGift()},land:r=>{let e=this.player;if(r.airT<.14)return;if(r.bail)return this.hud.pop(se("bail"),"red"),this.wipeout();let t=je(r.airT/1.6,0,1);this.audio.sfx("land",t),this.fx.puff(e.x,e.y,-e.d,8+t*16,.6+t*.6),this.shake=Math.max(this.shake,.25+t*.5);let i=new Set(r.tricks).size;this.run.bestLine=Math.max(this.run.bestLine,i);let n=0;r.airT>.55&&(n+=Math.round(r.airT*xt.airPerSec)),r.grabT>.2&&(n+=Math.round(r.grabT*xt.grabPerSec)),n+=xt.variety[Math.min(i,xt.variety.length-1)],(r.tricks.length||r.grabT>.2)&&(this.hud.pop(i>1?se("line",{n:i}):se("clean"),i>1?"gold big":"","+"+lt(n)),this.audio.sfx("clean",r.tricks.length)),n&&this.comboAdd(n,!1)}}},addScore(r){let e=this.run;e.score+=r*(e.x2>0?2:1)*(e.swagT>0?2:1)},comboAdd(r,e=!0){let t=this.run;t.pot+=r,e&&(t.mult=Math.min(xt.maxMult,t.mult+1)),t.mult=Math.max(1,t.mult),t.comboT=xt.comboHold,t.bump=!0},bank(){let r=this.run;if(r.pot<=0)return;let e=r.pot*r.mult;this.addScore(e),r.bestCombo=Math.max(r.bestCombo,e),r.mult>1&&(this.hud.pop("+"+lt(e),"big gold",se("banked")),this.audio.sfx("bank")),r.pot=0,r.mult=0},gainSwag(r){let e=this.run;e.swagT>0||(e.swag=Math.min(1,e.swag+r),e.swag>=1&&(e.swagT=ki.duration,this.audio.sfx("swag"),this.hud.pop(se("swagon"),"big red"),this.music.setMode(!1,!0)))},wipeout(){let r=this.run,e=this.player;e.crash(),r.pot=0,r.mult=0,r.crashes++,this.audio.sfx("crash"),this.shake=1,this.fx.puff(e.x,e.y,-e.d,30,1.3);let t=Math.min(5,r.cookies);r.cookies-=t,t&&this.fx.sparkle(e.x,e.y+1,-e.d,.9,.65,.3,t*4,1.2)},collide(r){let e=this.player,t=this.run,i=e.y-He(e.x,e.d);for(let n of this.world.near(e.d,6,6))for(let s of n.colliders){if(s.dead)continue;let a=Math.abs(e.x-s.x),o=Math.abs(e.d-s.d);if(a<s.rx+.25&&o<s.rd+.3&&i<s.h){if(e.invuln>0&&t.turbo<=0||t.turbo>0&&!s.mesh)continue;s.mesh&&(s.dead=!0,s.mesh.visible=!1,this.fx.puff(s.x,s.y+1,-s.d,26,1.2)),t.turbo>0?(this.audio.sfx("smash"),this.addScore(Wt.nearMiss)):t.shield?(t.shield=!1,e.invuln=.9,this.audio.sfx("smash"),this.hud.pop(se("shield"),"gold"),this.fx.sparkle(e.x,e.y+1,-e.d,1,1,1,20,1.3)):this.wipeout();continue}!s.near&&r<s.d&&e.d>=s.d&&e.crashT<=0&&(s.near=!0,a<s.rx+.4?!e.grounded&&!e.ramp&&(this.comboAdd(Wt.jumpOver),this.hud.pop(se("over"),"","+"+Wt.jumpOver),this.gainSwag(ki.gain.over)):a<s.rx+1.8&&e.grounded&&e.v>15&&(this.comboAdd(Wt.nearMiss,!1),t.nears++,this.hud.pop(se("near"),"","+"+Wt.nearMiss),this.audio.sfx("near"),this.gainSwag(ki.gain.near)))}},pickups(){let r=this.player,e=this.run,t=e.magnet>0||e.swagT>0?7:1.9;for(let i of this.world.near(r.d,8,12)){let n=!1;for(let s of i.cookies){if(s.taken)continue;let a=s.x-r.x,o=s.y-(r.y+.9),l=s.d-r.d;a*a+o*o*.5+l*l>t*t||(s.taken=n=!0,i.cookieMesh.setMatrixAt(s.k,T0),e.cookies++,e.cookiesAll++,this.addScore(Wt.cookie),this.audio.sfx("cookie"),this.fx.sparkle(s.x,s.y,-s.d,1,.8,.45,5,.7))}n&&(i.cookieMesh.instanceMatrix.needsUpdate=!0);for(let s of i.powerups){if(s.taken)continue;let a=s.x-r.x,o=s.y-(r.y+.9),l=s.d-r.d;a*a+o*o*.5+l*l>5||(s.taken=!0,s.mesh.visible=!1,s.type==="milk"?e.shield=!0:s.type==="magnet"?e.magnet=10:s.type==="samovar"?e.turbo=Oa.time:s.type==="bell"?this.aval.push(ut.bell):e.x2=10,this.audio.sfx("power"),this.hud.pop(se("i_"+s.type),"gold"),this.fx.sparkle(s.x,s.y,-s.d,1,.85,.3,24,1.4))}}},chase(r,e){let t=this.aval;if(!t.on)return;let i=this.run,n=this.player,s=this.modeId==="delivery",a=s?n.d>ut.hold||i.t>ut.holdMax:i.t>ut.holdT,o=ut.freePace,l=s?Si(ut.pace[0],ut.pace[1],je(n.d/Ft.delivery.len,0,1)):Si(o[0],o[1],je(n.d/o[2],0,1));a&&!i.chased&&(i.chased=!0,this.hud.zone(se("av_small"),se("av_big")),this.audio.sfx("zone"));let c=t.update(r,n,a?Ji[e].base*l:0,this.camera),h=t.near;this.audio.rumble(h),h>.3&&(this.shake=Math.max(this.shake,(h-.3)*.6)),this.hud.avalanche(c,c<ut.warn,c<ut.hot),c<ut.hot&&!i.close&&(i.close=!0,this.hud.pop(se("av_close"),"red"),this.audio.sfx("alarm")),i.close&&c>ut.warn-5&&(i.close=!1,i.escapes++,this.comboAdd(Wt.escape,!1),this.hud.pop(se("av_escape"),"gold","+"+lt(Wt.escape)),this.gainSwag(.2)),c<=0&&(n.crash(),i.pot=i.mult=0,this.shake=1.4,this.audio.sfx("crash"),this.fx.puff(n.x,n.y,-n.d,60,2.4),this.hud.flash(),this.finishRun("avalanche"))},sendGift(){let r=this.run,e=this.player,t=null;for(let n of this.world.near(e.d,0,130))for(let s of n.houses)s.d<e.d+14||s.d>e.d+130||(!t||s.got<t.got||s.got===t.got&&s.d<t.d)&&(t=s);let i=this.gifts.find(n=>!n.on)||this.gifts[0];if(i.on=!0,i.t=0,i.house=t,i.from.set(e.x,e.y+1.4,-e.d),t)t.got++,i.to.copy(t.porch);else{let n=e.d+90,s=r.gifts%2?1:-1,a=mt(n)+s*(Lt(n)+20);i.to.set(a,He(a,n)+1,-n)}i.dur=je(i.from.distanceTo(i.to)/75,.55,1.3),i.mesh.visible=!0,r.throwAnim=0,r.throwSide=i.to.x<e.x?-1:1,r.gifts++,this.addScore(Wt.gift),this.gainSwag(ki.gain.gift),this.audio.sfx("throw"),r.quota&&r.gifts===r.quota&&(this.hud.pop(se("quota_done"),"big gold"),this.audio.sfx("bank"))},updateGifts(r){for(let e of this.gifts){if(!e.on)continue;e.t+=r/e.dur;let t=Math.min(1,e.t);if(e.mesh.position.lerpVectors(e.from,e.to,t),e.mesh.position.y+=Math.sin(t*Math.PI)*7*e.dur,e.mesh.rotation.set(t*9,t*7,0),t<1)continue;e.on=!1,e.mesh.visible=!1;let i=e.house;if(!i)continue;i.cheer=1.4,this.fx.confetti(i.porch.x,i.porch.y+1,i.porch.z,30),this.audio.sfx("deliver",1);let n=se("thanks");i.got===1&&this.hud.pop(n[this.run.gifts%n.length],"small")}},updateHints(){let r=this.run,e=this.player,t=this.input.usesKeys?"_k":"",i=null;if(this.modeId==="delivery"){let n=e.d;n<62?i=se("h_steer"+t):n<112&&e.grounded?i=se("h_jump"+t):n<200&&!e.grounded?i=se("h_trick"+t):n>=170&&n<250?i=se("h_gift"):n>=250&&n<420?i=se((e.grounded?"h_combo":"h_circle")+t):n>=420&&n<520?i=se("h_speed"+t):n>=520&&n<640&&(i=se("h_goal",{q:r.quota})),this.slow=n>100&&n<200&&!e.grounded&&!r.firstTrick}else r.t<4?i=se("h_steer"+t):r.t<9?i=se("h_trick"+t):r.t<13&&(i=se(this.modeId==="free"?"h_free":"h_trickmode"));this.hud.hint(this.state==="play"?i:null)},autopilot(r){let e=this.player,t=gd(e.d,70),i=t?t.x:mt(e.d+14)+Math.sin(e.d/37)*5;for(let n of this.world.near(e.d,0,34))for(let s of n.colliders){let a=s.d-e.d;s.dead||a<0||a>30||Math.abs(s.x-i)<s.rx+2.2&&(i=s.x+(i>=s.x?1:-1)*(s.rx+2.6))}if(r.x=je((i-e.x)/4,-1,1),r.y=.4,e.grounded&&e.onRamp&&e.armT<0&&e.onRamp.d+e.onRamp.len-e.d<3&&e.jump(),!e.grounded&&!e.trick&&e.airT>.1){let n=Vd[e.airTricks.length%Vd.length];e.grabHeld=e.airTricks.length%3===2,e.tryTrick(e.airTricks.length===2&&e.timeToLand()>1.1?as:n)}}};function Wd(r,e,t,i=8){let n=[];for(let s=0;s<i;s++){let a=new Pe(e,t);a.visible=!1,a.scale.setScalar(2),r.add(a),n.push({mesh:a,on:!1,t:0,dur:.5,house:null,from:new M,to:new M})}return n}var ho=class{constructor(e,t){this.fx=t;let i=(n,s)=>{let a=[];for(let l=0;l<11;l++){let c=3.2+(l*7+n*3)%5*.7;a.push(z(Va(c,13229303,16777215),(l-5)*6.4+n*2.1,c*.55,s,l*1.3,l*.7+n,0))}let o=new Pe(pr(ze(a)),en({vertexColors:!0,gradientMap:cs(3,6)}));return o.castShadow=!0,o};this.rows=[i(0,0),i(1,5),i(2,10)],this.root=new pt,this.root.add(...this.rows),this.root.visible=!1,e.add(this.root),this.reset(0,!1)}reset(e,t){this.on=t,this.d=e-ut.start,this.gap=ut.start,this.t=0,this.root.visible=!1}push(e){this.d-=e}get near(){return this.on?je(1-this.gap/ut.warn,0,1):0}update(e,t,i,n){if(!this.on)return this.gap=ut.max;this.t+=e,this.d=i>0?Math.max(this.d+i*e,t.d-ut.max):t.d-ut.start,this.gap=t.d-this.d;let s=this.d,a=mt(s);this.root.visible=this.gap<140,this.root.position.set(a,He(a,s)-.5,-s),this.root.rotation.y=-Math.atan(ja(s)),this.rows.forEach((l,c)=>{l.position.y=Math.abs(Math.sin(this.t*5+c*1.9))*1.6,l.rotation.x=Math.sin(this.t*3.1+c)*.22});let o=this.near;if(this.gap<140)for(let l=0;l<2;l++){let c=(Math.random()-.5)*60,h=He(a+c,s)+2+Math.random()*5;this.fx.soft.emit(a+c,h,-s+2,(Math.random()-.5)*5,4+Math.random()*6,-i,.8+Math.random()*.5,2.5,6,1,1,1,.6,3,.3)}if(o>.25&&n){let l=n.position;for(let c=0;c<Math.ceil(o*3);c++)this.fx.soft.emit(l.x+(Math.random()-.5)*16,l.y-2+Math.random()*5,l.z+1,(Math.random()-.5)*3,Math.random()*2,-t.v-18-Math.random()*14,.5,.25+o*.5,.1,1,1,1,.9,2,0)}return this.gap}};var E0=["D","C","B","A","S"],A0=[[1,.35,.25],[1,.8,.25],[.4,.9,.55],[.4,.7,1],[1,.5,.85]],uo=new M,R0=new M,fs=class{constructor(e){Object.assign(this,e),this.player=new co(this.callbacks()),this.gifts=Wd(this.scene,this.world.proto.gift,this.world.matGlow),this.aval=new ho(this.scene,this.fx),this.state="title",this.modeId=this.save.data.mode,this.run=this.blankRun(),this.shake=0,this.slow=!1,this.orbit=.6,this.cam={x:0,y:0,lookY:0,fov:62},this.auto=!1,this.sprayAcc=0,this.trailD=0,this.onState=()=>{}}blankRun(){return{t:0,timeLeft:0,score:0,cookies:0,gifts:0,quota:0,pot:0,mult:0,comboT:0,bump:!1,swag:0,swagT:0,shield:!1,magnet:0,x2:0,bestTrick:0,bestCombo:0,tricks:0,crashes:0,zone:-1,throwAnim:-1,throwSide:1,firstTrick:!1,endT:0,fireT:0,reason:"",lastSec:-1,cookiesAll:0,nears:0,circles:0,perfects:0,grabs:0,escapes:0,bestLine:0,dist:0,turbo:0,close:!1,chased:!1,told:[]}}board(){return zt.find(e=>e.id===this.save.data.board)||zt[0]}setState(e){this.state=e,this.input.enabled=e==="play",e!=="play"&&this.input.reset(),this.onState(e)}enterTitle(e=this.modeId){this.modeId=e,this.world.reset(e,1,22),this.player.reset(22),this.trail.clear(),this.aval.reset(22,!1),this.audio.rumble(0),this.sky.blend(Ft[e].palette,Ft[e].palette,0),this.hud.show(!1),this.hud.count(null),this.hud.lines(0),this.audio.silenceRide(),this.music.setMode(!0),this.snap=!0,this.setState("title")}start(e=this.modeId){let t=Ft[e];this.modeId=e;let i=this.save.data,n=e==="delivery"&&!i.runs?2027:1+Math.floor(Math.random()*1e6);this.world.reset(e,n,20,i.bonus.filter(a=>a!=="bell"||t.aval)),this.player.reset(20),this.trail.clear(),this.aval.reset(20,!!t.aval),this.gifts.forEach(a=>(a.on=!1,a.mesh.visible=!1));let s=this.run=this.blankRun();s.timeLeft=t.time,s.quota=t.quota||0,this.sky.blend(t.palette,t.palette,0),this.hud.reset(e),this.hud.show(!0),this.music.setMode(!1),this.countT=0,this.countN=4,this.setState("count"),this.hud.hint(e==="delivery"?se("h_goal",{q:s.quota}):se(e==="free"?"h_free":"h_trickmode")),this.syncHud(0)}togglePause(){this.state==="play"||this.state==="count"?(this.resumeTo=this.state,this.audio.silenceRide(),this.audio.rumble(0),this.audio.setCutoff(700),this.setState("pause")):this.state==="pause"&&(this.audio.setCutoff(18e3),this.setState(this.resumeTo))}update(e){let t=this.input.poll();for(let s of t)s.type==="pause"&&this.togglePause();let i=this.run,n=this.player;this.state==="count"&&(this.countT-=e,this.countT<=0&&(this.countN--,this.countT=.72,this.countN>0?(this.hud.count(String(this.countN)),this.audio.sfx("count")):(this.hud.count(se("go"),!0),this.audio.sfx("go"),this.setState("play")))),(this.state==="play"||this.state==="finish")&&this.step(e*(this.slow?.45:1),t),this.state!=="pause"&&(this.world.update(n.d,e),this.fx.update(e,this.camera,this.viewH||innerHeight),this.updateGifts(e),this.rider.update(e,this.riderState()),this.updateCamera(e),this.sky.update(this.camera,R0.set(n.x,n.y,-n.d-26)),this.trail.update()),i.bump=!1}step(e,t){let i=this.run,n=this.player,s=Ft[this.modeId],a=this.state==="play",o={x:this.input.stick.x,y:this.input.stick.y};if(a){for(let p of t)p.type==="jump"?n.jump():p.type==="trick"&&n.tryTrick(p.n);n.grabHeld=this.input.grab,this.auto&&this.autopilot(o)}else o.x=o.y=0;let l=xr(n.d,this.modeId);l!==i.zone&&(i.zone>=0&&a&&(this.hud.zone(se("zone")+" "+(l+1),se("z_"+Ji[l].id)),this.audio.sfx("zone")),i.zone=l);let c=this.board(),h={base:Ji[l].base*c.speed*(i.swagT>0?ki.speed:1)*(i.turbo>0?Oa.speed:1),turn:c.turn,air:c.air,stop:!a},u=n.d,d=e>.021?2:1;for(let p=0;p<d;p++){let v=n.d;n.update(e/d,o,h),a&&this.collide(v)}if(this.speedN=je(n.v/42,0,1),a){if(i.t+=e,this.addScore((n.d-u)*Wt.perMeter),this.pickups(),this.input.setAir(!n.grounded),i.pot>0&&n.grounded&&(i.comboT-=e,i.comboT<=0&&this.bank()),i.magnet-=e,i.x2-=e,i.dist=n.d-20,i.turbo>0&&(i.turbo-=e,n.invuln=Math.max(n.invuln,.3),this.fx.sparkle(n.x,n.y+.4,-n.d+.8,1,.55,.2,2,.7)),this.chase(e,l),i.swagT>0&&(i.swagT-=e,i.swagT<=0&&(i.swag=0,this.music.setMode(!1,!1)),this.fx.sparkle(n.x,n.y+.3,-n.d+.6,1,.75,.25,1,.5)),s.time){i.timeLeft-=e;let p=Math.ceil(i.timeLeft);p!==i.lastSec&&p<=10&&p>0&&this.audio.sfx("tick"),i.lastSec=p,i.timeLeft<=0&&this.finishRun("time")}n.d>=s.len&&this.finishRun("line"),this.updateHints(),this.modeId==="delivery"&&this.sky.blend("night","dusk",Ua(.3,1,1-i.timeLeft/s.time))}else{if(i.endT+=e,i.reason==="avalanche"&&this.aval.update(e,n,24,null),i.fireT-=e,i.win&&i.fireT<=0){i.fireT=.3+Math.random()*.35;let p=A0[Math.floor(Math.random()*5)];this.fx.firework(n.x+(Math.random()-.5)*70,n.y+22+Math.random()*22,-n.d-50-Math.random()*60,...p),this.audio.sfx("firework")}i.endT>(i.win?4.6:2.6)&&this.showResult()}i.throwAnim>=0&&(i.throwAnim+=e/.4,i.throwAnim>1&&(i.throwAnim=-1));let f=Math.abs(n.lean);if(n.grounded&&(f>.3||n.brake>.2)&&n.v>6)for(this.sprayAcc+=e*40*Math.max(f,n.brake);this.sprayAcc>1;)this.sprayAcc-=1,this.fx.spray(n.x,n.y,-n.d,-Math.sign(n.lean||1),.4+this.speedN*.8);n.d-this.trailD>.45&&(this.trailD=n.d,this.trail.push(n.x,He(n.x,n.d)+.05,-n.d,1,0,.19,n.grounded&&!n.onRamp)),this.audio.ride(this.speedN,f,n.grounded,n.brake),this.hud.lines(je((n.v-30)/12,0,1)*.42+(i.swagT>0?.2:0)),this.syncHud(e)}syncHud(){let e=this.run,t=Ft[this.modeId],i=this.hud;if(i.setScore(e.score),i.setCookies(e.cookies),i.setGifts(e.gifts,e.quota),t.time){let a=Math.max(0,Math.ceil(e.timeLeft));i.setClock(`${Math.floor(a/60)}:${String(a%60).padStart(2,"0")}`,a<=(this.modeId==="delivery"?15:10),1-e.timeLeft/t.time)}i.swag(e.swagT>0?e.swagT/ki.duration:e.swag,e.swagT>0),i.combo(e.pot,e.mult,je(e.comboT/xt.comboHold,0,1),e.bump);let n=[];e.shield&&n.push(se("i_milk")),e.magnet>0&&n.push(se("i_magnet")+" "+Math.ceil(e.magnet)),e.x2>0&&n.push(se("i_x2")+" "+Math.ceil(e.x2)),e.turbo>0&&n.push(se("i_samovar")+" "+Math.ceil(e.turbo)),i.items(n);let s=this.save.data.letters.filter(a=>a.open&&a.q!=="parcel"&&a.p<a.n);i.quests(s.map((a,o)=>{let l=dh(a,e,this.modeId);return l>=a.n&&!e.told[o]&&this.state==="play"&&(e.told[o]=!0,i.pop(se("q_done"),"big gold"),this.audio.sfx("quest")),[se("q_"+a.q,{n:lt(a.n)}),lt(l)+" / "+lt(a.n),l>=a.n]}))}finishRun(e){if(this.state!=="play")return;let t=this.run;this.bank(),t.reason=e,t.endT=0;let i=this.modeId==="delivery";t.win=!i||e==="line"&&t.gifts>=t.quota,this.slow=!1,this.hud.hint(null),this.hud.avalanche(99,!1,!1),e!=="avalanche"&&(this.aval.reset(0,!1),this.audio.rumble(0)),this.setState("finish"),this.audio.sfx(t.win&&e!=="avalanche"?"win":e==="time"&&i?"toll":"fail"),t.win&&i&&this.fx.confetti(this.player.x,this.player.y+4,-this.player.d-4,80)}showResult(){let e=this.run,t=Ft[this.modeId],i=this.modeId==="delivery",n=!e.win,s=i&&!n?Math.round(e.timeLeft*Wt.timeBonus):0,a=Math.round(e.score+s),o=n?"?":E0[t.ranks.filter(p=>a>=p).length],l=this.save.data;l.cookies+=e.cookies,l.runs=(l.runs||0)+1;let c=Od(l,e,this.modeId),h=!n&&this.save.addScore(this.modeId,a,o);this.save.write(),this.audio.rumble(0);let u=[];(i||e.gifts)&&u.push([se("r_gifts"),i?`${e.gifts} / ${e.quota}`:String(e.gifts)]),u.push([se("r_combo"),lt(e.bestCombo)],[se("r_tricks"),lt(e.bestTrick)],[se("r_cookies"),"+"+e.cookies]),i&&!n&&u.push([se("r_time"),"+"+lt(s)]);for(let p of c)u.push([se("r_letter"),se("q_"+p.q,{n:lt(p.n)})]);let d=se(i?"win":e.reason==="avalanche"?"lose_aval":this.modeId==="free"?"done_free":"done_trick"),f=c.length?se("r_mail"):"";if(n){let p=e.reason==="time"?"lose_time":e.reason==="avalanche"?"lose_aval":"lose_gifts";d=se(p),f=se(p+"_d",{q:e.quota,n:e.gifts})}this.hud.show(!1),this.hud.lines(0),this.hud.result({rank:o,fail:n,title:d,desc:f,rows:u,total:a,record:h}),this.audio.silenceRide(),this.music.setMode(!0),this.setState("result")}riderState(){let e=this.player,t=this.run,i=this.state==="title"||this.state==="count",n=this.state==="result"||this.state==="finish"&&e.v<2,s=tn(e.x,e.d);return{x:e.x,y:e.y,z:-e.d,ground:He(e.x,e.d),yaw:-Math.atan2(e.vx,Math.max(8,e.v)),slope:e.grounded?Math.atan((tn(e.x,e.d+.7)-s)/.7):je(Math.atan2(e.vy,Math.max(8,e.v))*.45,-.5,.5),lean:e.lean,crouch:e.crouch,brake:i?0:e.brake,air:!e.grounded,axis:e.axis,angle:e.angle,tuck:e.dive||!!e.trick&&wi[e.trick.n].kind>0,grab:e.grabbing,throwT:t.throwAnim,throwSide:t.throwSide,crash:je(e.crashT/ht.crashTime,0,1),victory:n&&t.win,idle:i||n&&!t.win,speedN:this.speedN||0,hidden:t.reason==="avalanche"&&this.state==="finish"?this.aval.gap<-2:e.invuln>0&&e.crashT<=0&&t.turbo<=0&&Math.floor(performance.now()/70)%2===0}}updateCamera(e){let t=this.player,i=this.cam,n=this.camera,s=this.state==="title"||this.state==="result"||this.state==="finish"&&t.v<5&&this.run.reason!=="avalanche";if(s){let a=this.state==="title",o=innerWidth>innerHeight;this.orbit+=e*(a?.16:.3);let l=a?2.05+Math.sin(this.orbit)*.3:this.orbit,c=a?o?5.4:8:7,h=t.x+Math.sin(l)*c,u=-t.d+Math.cos(l)*c,d=a?He(h,-u)+.8:Math.max(t.y+1.7,He(h,-u)+1.2),f=this.snap?1/0:3;this.snap=!1,n.position.x=Et(n.position.x,h,f,e),n.position.y=Et(n.position.y,d,f,e),n.position.z=Et(n.position.z,u,f,e),i.fov=Et(i.fov,50,3,e);let p=o?1.5:0;uo.set(t.x-Math.cos(l)*p,t.y+(o?1.25:a?.3:1.6),-t.d+Math.sin(l)*p),i.x=n.position.x,i.y=n.position.y,i.lookY=uo.y}else{let a=this.speedN||0,o=t.grounded?0:Math.max(0,t.y-He(t.x,t.d));i.back=Et(i.back||7.6,7.6-a*.8+Math.min(2.2,o*.2),3,e);let l=t.d-i.back;i.x=Et(i.x,t.x-t.vx*.1,6,e),i.y=Et(i.y,t.y+3.5-o*.2,t.grounded?9:5,e),i.y=Math.max(i.y,He(i.x,l)+1.5);let c=t.grounded?.5:.7;i.lookY=Et(i.lookY,(t.y+1.3)*c+(He(t.x,t.d+20)+2.2)*(1-c),7,e),i.fov=Et(i.fov,60+a*22+(this.run.swagT>0||this.run.turbo>0?6:0),4,e),this.shake=Et(this.shake,0,7,e);let h=this.shake*.3;n.position.set(i.x+(Math.random()-.5)*h,i.y+(Math.random()-.5)*h,-l),uo.set(t.x+t.vx*.2,i.lookY,-(t.d+20))}n.fov=i.fov,n.updateProjectionMatrix(),n.lookAt(uo),s||n.rotateZ(-t.lean*.05)}};Object.assign(fs.prototype,Gd);var Yt=r=>document.getElementById(r),C0={ru:"\u0420\u0443\u0441\u0441\u043A\u0438\u0439",kk:"\u049A\u0430\u0437\u0430\u049B\u0448\u0430",en:"English"},ph=["ride","mail","shop"],ms=(r,e,t)=>(e+t+r)%r;function qd(r){let{save:e,audio:t,music:i,rider:n}=r,s=e.data,a=I=>t.sfx(I),o=new yr(Yt("menu"),a),l=new yr(Yt("pmenu"),a),c=new yr(Yt("rmenu"),a),h="ride",u=!1,d="",f=Math.max(0,zt.findIndex(I=>I.id===s.board)),p=()=>s.boards.includes(zt[f].id),v=I=>s.bonus.includes(I.id),m=()=>s.letters.filter(I=>!I.open||Oi(I)).length,g=I=>{s.mode=Ba[ms(Ba.length,Ba.indexOf(s.mode),I)],e.write(),r.enterTitle(s.mode)},_=I=>{s.track=ms(us.length,s.track,I),e.write(),i.start(s.track)},x=I=>{f=ms(zt.length,f,I),d="",n.setBoard(zt[f]),p()&&(s.board=zt[f].id,e.write())},y=I=>s.cookies<I?(d=se("poor"),a("deny"),!1):(s.cookies-=I,d="",a("buy"),!0),A=()=>{let I=zt[f];p()||!y(I.price)||(s.boards.push(I.id),s.board=I.id,e.write())},T=I=>{v(I)||!y(I.price)||(s.bonus.push(I.id),e.write())},P=I=>{s.lang=io[ms(io.length,io.indexOf(s.lang),I)],e.write(),no(s.lang),j()},D=()=>{f=Math.max(0,zt.findIndex(I=>I.id===s.board)),n.setBoard(r.board()),r.start(s.mode)},k=I=>{let te=s.letters[I];if(!te.open)te.open=!0,a("letter");else if(Oi(te))Bd(s,I),a("buy"),o.set(q(),Math.min(I,s.letters.length-1),!1);else return;e.write(),j()},G=I=>(kd()==="en"?ps[I.who][1]:ps[I.who][0])+" \xB7 "+se("c_"+ps[I.who][3]),q=()=>h==="mail"?s.letters.map((I,te)=>({cls:()=>I.open?Oi(I)?"gold":"":"new",label:()=>I.open?I.q==="parcel"?se("l_parcel")+" \xB7 "+G(I):G(I):se("l_new"),value:()=>I.open?Oi(I)?se("l_take")+" +"+I.r:lt(I.p)+" / "+lt(I.n):se("l_open"),icon:()=>I.open&&Oi(I)?"i-cookie":null,enter:()=>k(te),tap:()=>k(te)})):h==="shop"?[...Hc.map(I=>({cls:()=>v(I)?"owned":"",label:()=>se("bn_"+I.id),value:()=>v(I)?se("onpiste"):String(I.price),icon:()=>v(I)?null:"i-cookie",enter:()=>T(I),tap:()=>T(I)})),{label:()=>se("board"),value:()=>se("b_"+zt[f].id)+(p()?"":" \xB7 "+zt[f].price),icon:()=>p()?null:"i-cookie",left:()=>x(-1),right:()=>x(1),enter:A,tap:()=>p()?x(1):A()}]:[{main:!0,label:()=>se("play"),enter:D},{label:()=>se("mode"),value:()=>se("m_"+s.mode),left:()=>g(-1),right:()=>g(1),enter:D},{label:()=>se("music"),value:()=>us[s.track].name,left:()=>_(-1),right:()=>_(1)},{label:()=>se("records"),enter:()=>u=!u},{label:()=>se("lang"),value:()=>C0[s.lang],left:()=>P(-1),right:()=>P(1)}],H=I=>{h=I,u=!1,d="",o.set(q(),0),j()};function j(){let I=m();Yt("tabs").replaceChildren(...ph.map(te=>{let K=Ke("button",te===h?"on":"",se("tab_"+te));return te==="mail"&&I&&K.appendChild(Ke("em","",String(I))),K.addEventListener("click",()=>{a("ui"),H(te)}),K}))}addEventListener("keydown",I=>{!o.active||I.code!=="Tab"&&I.code!=="KeyQ"&&I.code!=="KeyE"||(I.preventDefault(),a("uiMove"),H(ph[ms(3,ph.indexOf(h),I.code==="KeyQ"||I.shiftKey?-1:1)]))}),o.onRender=()=>{Yt("t-sub").textContent=se("sub"),Yt("t-cookies").textContent=lt(s.cookies);let I=[];if(h==="mail"){let K=s.letters[o.sel];K&&K.open?(I.push(Ke("q","",se("lq_"+K.q))),K.q!=="parcel"&&I.push(Ke("b","",se("q_"+K.q,{n:lt(K.n)})))):I.push(Ke("span","",se("l_done",{n:s.done})))}else if(h==="shop"){let K=Hc[o.sel];d?I.push(Ke("b","",d)):K?I.push(Ke("span","",se("bnd_"+K.id)),...v(K)?[]:[Ke("span","",se("shop_note"))]):I.push(Ke("span","",se("bd_"+zt[f].id)+(p()?"":" "+se("buy")+": Enter.")))}else I.push(Ke("span","",se("d_"+s.mode)));Yt("t-desc").replaceChildren(...I);let te=Yt("t-records");if(te.hidden=!u||h!=="ride",!te.hidden){let K=s.scores[s.mode];te.replaceChildren(...K.length?K.map((fe,ye)=>Ke("li","",null,[Ke("span","",`${ye+1}. ${fe.rank}`),Ke("span","",lt(fe.score)),Ke("span","",fe.date)])):[Ke("li","",se("none"))])}};let W=()=>{n.setBoard(r.board()),h=m()?"mail":"ride",r.enterTitle(s.mode)},Z=()=>{let I=[{main:!0,label:()=>se("resume"),enter:()=>r.togglePause()},{label:()=>se("restart"),enter:()=>r.start(r.modeId)},{label:()=>se("music"),value:()=>us[s.track].name,left:()=>_(-1),right:()=>_(1)}];return r.modeId==="free"&&I.push({label:()=>se("endrun"),enter:()=>{r.togglePause(),r.finishRun("user")}}),I.push({label:()=>se("tomenu"),enter:W}),I};return r.onState=I=>{Yt("title").hidden=I!=="title",Yt("pause").hidden=I!=="pause",Yt("result").hidden=I!=="result",o.active=I==="title",l.active=I==="pause",c.active=I==="result",I==="title"&&(o.set(q(),0),j()),I==="pause"&&(Yt("p-title").textContent=se("paused"),l.set(Z())),I==="result"&&c.set([{main:!0,label:()=>se("again"),enter:()=>r.start(r.modeId)},{label:()=>se("next"),enter:W}])},Yt("b-pause").addEventListener("click",()=>{a("ui"),r.togglePause()}),{title:o,nextTrack:()=>_(1)}}var Xd=document.getElementById("c"),Mr=new da({canvas:Xd,antialias:!1,powerPreference:"high-performance"});Mr.shadowMap.enabled=!0;Mr.shadowMap.type=Hu;var jd=new Wa(Mr),Rn=new ar,fo=new kt(62,1,.3,1700),go=new oo;no(go.data.lang);var Yd=new Na(Rn),P0=new Xa(Rn),mh=new Ka(Rn,Yd),mo=new Ja(mh.matLit,mh.matGlow);Rn.add(mo.root,mo.shadow);var I0=new ka(Rn),gh=new $a,po=new Qa(gh),L0=new ro,U0=new so(Xd,document.getElementById("stick")),Zt=new fs({scene:Rn,camera:fo,world:mh,sky:P0,fx:Yd,rider:mo,trail:I0,audio:gh,music:po,hud:L0,input:U0,save:go}),D0=qd(Zt),N0=Number(new URLSearchParams(location.search).get("lines"))||300;function Zd(){let r=innerWidth,e=innerHeight,t=Math.min(devicePixelRatio||1,3),i=Math.max(1,Math.round(Math.min(r,e)*t/N0)),n=Math.ceil(r*t/i),s=Math.ceil(e*t/i);Mr.setPixelRatio(1),Mr.setSize(n,s,!1),jd.setSize(n,s),fo.aspect=r/e,fo.updateProjectionMatrix(),Zt.viewH=s}addEventListener("resize",Zd);Zd();var Kd=()=>{gh.init(),po.timer||(po.start(go.data.track),po.setMode(Zt.state==="title"||Zt.state==="result",!1))};addEventListener("pointerdown",Kd);addEventListener("keydown",Kd);addEventListener("keydown",r=>r.code==="KeyM"&&Zt.state!=="title"&&D0.nextTrack());document.addEventListener("visibilitychange",()=>document.hidden&&Zt.state==="play"&&Zt.togglePause());var Jd=new URLSearchParams(location.search);Zt.auto=Jd.has("auto");var k0=Number(Jd.get("fast"))||1;mo.setBoard(Zt.board());Zt.enterTitle(go.data.mode);var fh=0;function $d(r){let e=fh?Math.min(.05,Math.max(.001,(r-fh)/1e3)):.016;fh=r;for(let t=0;t<k0;t++)Zt.update(e);jd.render(Rn,fo),requestAnimationFrame($d)}requestAnimationFrame($d);window.__game=Zt;Zt.renderer=Mr;})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
