export const particleVert = `
attribute vec3 aColor; attribute float aBelt; uniform float uTime, uSel, uSize;
varying vec3 vC; varying float vA;
void main(){ vC=aColor; vA=(uSel<0.0||abs(uSel-aBelt)<0.5)?1.0:0.07;
 vec4 mv=modelViewMatrix*vec4(position,1.0);
 gl_PointSize=uSize*(1.0+0.35*sin(uTime*2.0+position.x*3.0+position.z*2.0))*(120.0/-mv.z);
 gl_Position=projectionMatrix*mv; }`;
export const particleFrag = `
varying vec3 vC; varying float vA;
void main(){ float d=length(gl_PointCoord-0.5); if(d>0.5) discard; gl_FragColor=vec4(vC,vA*smoothstep(0.5,0.0,d)); }`;
export const atmosphereVert = `varying vec3 vN; void main(){ vN=normalize(normalMatrix*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} `;
export const atmosphereFrag = `varying vec3 vN; void main(){ float i=pow(0.72-dot(vN,vec3(0.,0.,1.)),3.0); gl_FragColor=vec4(0.25,0.55,1.0,1.0)*i; }`;
