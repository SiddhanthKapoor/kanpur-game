import{n as e}from"./three.module-ChVHSfYD.js";import{$n as t,$r as n,Hn as r,Rn as i,U as a,Wi as o,ft as s,io as c,ir as l,ro as u}from"./three.core-DN3qcTQh.js";var d={uTime:{value:0},uNight:{value:0},uSunDir:{value:new u(.3,.5,.4).normalize()},uHor:{value:new a},uZen:{value:new a},uGlow:{value:new a},uFogD:{value:.0011},uNoise:{value:null},uPower:{value:1},uExpo:{value:1},uEdge:{value:1700},uShT:{value:null},uShM:{value:new l},uShC:{value:new c(0,0,60,0)},uSunC:{value:new a},uLamps:{value:Array.from({length:6},()=>new c(0,-999,0,0))}},f=`
uniform vec3 uSunDir,uHor,uZen,uGlow; uniform float uFogD,uNight,uTime,uPower,uEdge;
vec3 atmos(vec3 d){ float h=clamp(d.y,0.,1.); vec3 c=mix(uHor,uZen,1.-exp(-h*3.6)); float s=max(dot(d,uSunDir),0.); return c+uGlow*(pow(s,4.)*.22+pow(s,24.)*.4)*exp(-h*2.2); }`,p=e;p.shadowmap_pars_fragment=p.shadowmap_pars_fragment.replace(/^/,`#ifndef FARSH
#define FARSH
uniform highp sampler2D uShT; uniform mat4 uShM; uniform vec4 uShC;
float farSh(vec3 w){ float k=smoothstep(uShC.z*.74,uShC.z*.94,distance(w.xz,uShC.xy)); if(k<=0.||uShC.w<=0.) return 1.; vec3 p=(uShM*vec4(w,1.)).xyz; if(p.x<.01||p.x>.99||p.y<.01||p.y>.99||p.z>1.) return 1.; float s=0.; vec2 px=vec2(.75/2048.); for(int i=0;i<4;i++) s+=step(p.z-.0011,texture2D(uShT,p.xy+vec2(i<2?-px.x:px.x,(i==0||i==2)?-px.y:px.y)).r); vec2 e=min(p.xy,1.-p.xy); return mix(1.,s*.25,k*smoothstep(.0,.08,min(e.x,e.y))); }
#endif
`),p.lights_fragment_begin=p.lights_fragment_begin.replace(/(directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap[^;]*;)/,`$1
		directLight.color *= farSh((vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition);`),p.fog_pars_vertex=`#ifdef USE_FOG
 varying vec3 vFP;
#endif`,p.fog_vertex=`#ifdef USE_FOG
 vFP = mvPosition.xyz;
#endif`,p.fog_pars_fragment=`#ifdef USE_FOG
 varying vec3 vFP; uniform vec3 fogColor; uniform float fogDensity;
${f}
#endif`,p.fog_fragment=`#ifdef USE_FOG
 { vec3 wd=(vec4(vFP,0.)*viewMatrix).xyz; float dd=length(wd); vec3 dn=wd/max(dd,.001); float hh=max(0.,cameraPosition.y+wd.y*.5); float od=uFogD*dd*exp(-hh*.0035); float fa=1.-exp(-od*.34-od*od*od); fa=max(fa,smoothstep(uEdge*.5,uEdge*.96,length(wd.xz))*(1.-smoothstep(70.,190.,cameraPosition.y+wd.y))); gl_FragColor.rgb=mix(gl_FragColor.rgb,atmos(vec3(dn.x,max(dn.y,.0),dn.z)),fa); }
#endif`;var m=e=>{for(let t in d)e.uniforms[t]=d[t]};t.prototype.onBeforeCompile=function(e){m(e),this.isMeshStandardMaterial&&(e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec4 uLamps[6];`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
 if(uNight>.05){ vec3 wv=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition, wn=(vec4(normal,0.)*viewMatrix).xyz; float lg=0.; for(int i=0;i<6;i++){ vec3 q=uLamps[i].xyz-wv; float d2=dot(q,q); lg+=uLamps[i].w*(.32+.9*max(dot(wn,q)*inversesqrt(d2),0.))*max(0.,1.-d2/560.)/(1.+d2*.022); } totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.24,1.02,.76)*min(lg,1.15)*uNight*uPower*1.55; }`))},d.uNoise.value=function(){let e=new Uint8Array(262144),t=(e,t,n,r)=>{let i=Math.sin((e%n+n)%n*127.1+(t%n+n)%n*311.7+r*74.7)*43758.5453;return i-Math.floor(i)},a=(e,n,r,i)=>{let a=Math.floor(e),o=Math.floor(n),s=e-a,c=n-o,l=s*s*(3-2*s),u=c*c*(3-2*c);return(t(a,o,r,i)*(1-l)+t(a+1,o,r,i)*l)*(1-u)+(t(a,o+1,r,i)*(1-l)+t(a+1,o+1,r,i)*l)*u};for(let t=0;t<256;t++)for(let n=0;n<256;n++)for(let r=0;r<4;r++){let i=0,o=.5,s=[4,8,16,4][r];for(let e=0;e<5;e++)i+=a(n/256*s,t/256*s,s,r*9+e)*o,o*=.52,s*=2;e[(t*256+n)*4+r]=Math.max(0,Math.min(255,(i-.12)*330))}let c=new s(e,256,256,n);return c.wrapS=c.wrapT=o,c.magFilter=i,c.minFilter=r,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,c}();export{d as n,m as r,f as t};