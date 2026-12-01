export type Preset = {t: [number, number, number]; d: number; yaw: number; pitch: number; auto?: number};
/** Index 0 = prologue, indices 1–15 = documentary chapters. */
export const PRESETS: Preset[] = [
  {t:[0,0,0],d:13,yaw:0,pitch:.15,auto:.05},
  {t:[0,0,0],d:11,yaw:0,pitch:.95},
  {t:[0,0,0],d:10,yaw:-.15,pitch:.85},
  {t:[0,0,0],d:10.5,yaw:0,pitch:.12},
  {t:[0,0,0],d:10,yaw:.35,pitch:.5},
  {t:[0,.2,0],d:11,yaw:-.3,pitch:.72},
  {t:[0,.5,.5],d:13.5,yaw:0,pitch:.95},
  {t:[0,0,0],d:9.5,yaw:.45,pitch:.35},
  {t:[0,0,0],d:10,yaw:-.4,pitch:.25},
  {t:[0,0,0],d:10.5,yaw:.6,pitch:.35},
  {t:[0,0,0],d:9.5,yaw:0,pitch:.15},
  {t:[0,0,0],d:10,yaw:-.5,pitch:.45},
  {t:[0,0,0],d:10,yaw:.4,pitch:.25},
  {t:[0,0,0],d:10.5,yaw:0,pitch:.75},
  {t:[0,0,0],d:10.5,yaw:.5,pitch:.18},
  {t:[0,0,0],d:14,yaw:0,pitch:.6,auto:.1},
];
