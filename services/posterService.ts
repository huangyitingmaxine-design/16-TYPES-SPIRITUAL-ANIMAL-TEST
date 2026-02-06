import { AnimalProfile } from '../types';

export const generatePoster = async (animal: AnimalProfile): Promise<string> => {
  const canvas = document.createElement('canvas');
  // 9:16 Aspect Ratio High Res
  const width = 1080;
  const height = 1920;
  const scale = 1;
  
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d');
  
  if (!ctx) throw new Error('Cannot get canvas context');

  // 1. Background
  // Create a deep, rich gradient based on animal colors
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#000000');
  gradient.addColorStop(0.3, '#1a1a1a');
  gradient.addColorStop(1, animal.colors[1]); // Deep accent at bottom
  
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // 2. Grain/Noise Texture
  ctx.save();
  ctx.globalAlpha = 0.08;
  ctx.fillStyle = '#ffffff';
  for(let i=0; i<10000; i++) {
     const x = Math.random() * width;
     const y = Math.random() * height;
     const r = Math.random() * 1.5;
     ctx.beginPath();
     ctx.arc(x,y,r,0,Math.PI*2);
     ctx.fill();
  }
  ctx.restore();

  // 3. Central Art (Flat Gradient Circle representation)
  const cx = width / 2;
  const cy = height * 0.38;
  const r = 320;

  // Soft glow behind
  const glowGrad = ctx.createRadialGradient(cx, cy, r * 0.5, cx, cy, r * 1.5);
  glowGrad.addColorStop(0, animal.colors[0]);
  glowGrad.addColorStop(1, 'transparent');
  ctx.globalAlpha = 0.3;
  ctx.fillStyle = glowGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1.0;

  // Main Sphere
  const sphereGrad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  sphereGrad.addColorStop(0, animal.colors[0]);
  sphereGrad.addColorStop(1, animal.colors[1]);
  
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = sphereGrad;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  
  // Add some internal "shapes" for detail
  ctx.globalCompositeOperation = 'overlay';
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx - 100, cy - 100, 150, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 4. Typography
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';

  // "Spiritual Animal" Label
  ctx.font = '300 32px sans-serif';
  ctx.letterSpacing = '12px';
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.fillText('SPIRITUAL ANIMAL', cx, height * 0.12);

  // Big Character (First char of name) overlay on circle
  ctx.font = '700 300px "Noto Serif SC"';
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.shadowColor = "rgba(0,0,0,0.3)";
  ctx.shadowBlur = 40;
  ctx.fillText(animal.name[0], cx, cy + 110);
  ctx.shadowBlur = 0;

  // Full Name
  ctx.font = '700 140px "Noto Serif SC"';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(animal.name, cx, height * 0.65);

  // Subtitle
  ctx.font = '300 48px "Noto Serif SC"';
  ctx.letterSpacing = '15px';
  ctx.fillText(animal.subtitle, cx, height * 0.71);

  // Divider Line
  ctx.strokeStyle = 'rgba(255,255,255,0.3)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(width * 0.3, height * 0.74);
  ctx.lineTo(width * 0.7, height * 0.74);
  ctx.stroke();

  // Poem (Vertical or Block)
  ctx.font = '400 56px "Noto Serif SC"';
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  const line1 = animal.poem.substring(0, 7);
  const line2 = animal.poem.substring(7);
  ctx.fillText(line1, cx, height * 0.79);
  ctx.fillText(line2, cx, height * 0.83);

  // 5. Footer / QR Area
  const footerY = height * 0.92;
  
  // Box for QR
  const qrSize = 160;
  const qrX = cx - (qrSize/2);
  const qrY = footerY - (qrSize/2);
  
  ctx.fillStyle = 'rgba(255,255,255,0.1)';
  ctx.fillRect(qrX, qrY, qrSize, qrSize);
  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 2;
  ctx.strokeRect(qrX, qrY, qrSize, qrSize);

  // Fake QR dots
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  for(let i=0; i<6; i++) {
    for(let j=0; j<6; j++) {
       if(Math.random() > 0.5) {
         ctx.fillRect(qrX + 20 + i*20, qrY + 20 + j*20, 15, 15);
       }
    }
  }

  ctx.font = '300 28px sans-serif';
  ctx.letterSpacing = '4px';
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.fillText('SCAN TO TEST', cx, height * 0.975);

  return canvas.toDataURL('image/png', 1.0);
};