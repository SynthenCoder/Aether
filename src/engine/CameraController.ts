import * as THREE from 'three';
import gsap from 'gsap';
import {PRESETS} from '../animations/CameraSequences';
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export class CameraController {
  target = new THREE.Vector3(); d = 13; yaw = 0; pitch = 0.15; uy = 0; up = 0; ud = 1; chapter = 0; dragging = false; tweens: gsap.core.Tween[] = [];
  private killTweens() { this.tweens.forEach((t) => t.kill()); this.tweens = []; }
  flyTo(i: number) {
    const p = PRESETS[i]; this.chapter = i; this.killTweens();
    const currentYaw = this.yaw + this.uy;
    this.yaw = THREE.MathUtils.euclideanModulo(currentYaw + Math.PI, Math.PI * 2) - Math.PI;
    this.uy = 0;
    const targetYaw = this.yaw + Math.atan2(Math.sin(p.yaw - this.yaw), Math.cos(p.yaw - this.yaw));
    const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduced ? 0 : 2.4;
    this.tweens = [
      gsap.to(this, {d: p.d, yaw: targetYaw, pitch: p.pitch, duration, ease: 'power3.inOut'}),
      gsap.to(this.target, {x: p.t[0], y: p.t[1], z: p.t[2], duration, ease: 'power3.inOut'}),
      gsap.to(this, {up: 0, ud: 1, duration, ease: 'power2.out'}),
    ];
  }
  startDrag() { this.dragging = true; this.killTweens(); }
  endDrag() { this.dragging = false; }
  drag(dx: number, dy: number) { this.uy -= dx * 0.005; this.up = clamp(this.up + dy * 0.004, -0.6, 0.6); }
  wheel(dy: number) { this.ud = clamp(this.ud + dy * 0.001, 0.5, 1.8); }
  update(cam: THREE.Camera, dt: number) {
    if (!this.dragging && !(typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) && PRESETS[this.chapter].auto) { this.uy = THREE.MathUtils.euclideanModulo(this.uy + dt * PRESETS[this.chapter].auto + Math.PI, Math.PI * 2) - Math.PI; }
    const y = this.yaw + this.uy, p = this.pitch + this.up, d = this.d * this.ud;
    cam.position.set(this.target.x + Math.sin(y) * Math.cos(p) * d, this.target.y + Math.sin(p) * d, this.target.z + Math.cos(y) * Math.cos(p) * d);
    cam.lookAt(this.target);
  }
}
