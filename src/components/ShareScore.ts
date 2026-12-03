/** Draws a 1200×630 score card on a canvas, then shares it (Web Share API with files) or downloads it as a PNG. */
export async function shareScore(score: number, total: number, accent: string): Promise<'shared' | 'saved' | 'failed'> {
  const W = 1200, H = 630, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'); if (!g) return 'failed';
  const font = 'Inter, "Helvetica Neue", Arial, sans-serif', sp = (v: string) => { try { (g as any).letterSpacing = v; } catch { /* unsupported */ } };
  const bg = g.createRadialGradient(W / 2, H * 0.62, 40, W / 2, H * 0.62, W * 0.7); bg.addColorStop(0, '#10264a'); bg.addColorStop(1, '#02040a'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  g.fillStyle = '#fff'; for (let i = 0; i < 150; i++) { g.globalAlpha = 0.2 + rnd() * 0.6; g.beginPath(); g.arc(rnd() * W, rnd() * H, rnd() * 1.4 + 0.3, 0, Math.PI * 2); g.fill(); } g.globalAlpha = 1;
  g.textAlign = 'center'; sp('8px'); g.fillStyle = accent; g.font = `500 26px ${font}`; g.fillText('NEPAL · DEMOGRAPHIC ATLAS', W / 2, 88);
  const cx = W / 2, cy = 318, R = 138; g.lineWidth = 14; g.lineCap = 'round';
  g.strokeStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
  if (score > 0) { g.strokeStyle = accent; g.shadowColor = accent; g.shadowBlur = 24; g.beginPath(); g.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, score / total)); g.stroke(); g.shadowBlur = 0; }
  sp('0px'); g.fillStyle = '#fff'; g.font = `200 100px ${font}`; g.fillText(`${score} / ${total}`, cx, cy + 34);
  sp('6px'); g.fillStyle = '#9fb3c8'; g.font = `400 20px ${font}`; g.fillText('QUIZ SCORE', cx, cy + 78);
  sp('5px'); g.fillStyle = '#c8a24f'; g.font = `300 26px ${font}`; g.fillText('DIRECTED BY BHATTARAI SARTHAK', cx, 548);
  sp('4px'); g.fillStyle = '#dbe6f5'; g.font = `300 18px ${font}`; g.fillText('ASSISTED BY LULIIA · NOHA · NIKITA · AASHISH', cx, 584);
  const blob = await new Promise<Blob | null>((res) => c.toBlob(res, 'image/png')); if (!blob) return 'failed';
  const file = new File([blob], 'nepal-atlas-score.png', {type: 'image/png'}), text = `I scored ${score}/${total} on the Nepal demographic atlas quiz.`, nav = navigator as any;
  try { if (nav.canShare?.({files: [file]})) { await nav.share({files: [file], text, title: 'Nepal · Demographic Atlas'}); return 'shared'; } }
  catch (e: any) { if (e?.name === 'AbortError') return 'failed'; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); window.setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  return 'saved';
}
