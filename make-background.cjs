const sharp = require("C:/Users/kgnen/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp");

const src = "C:/Users/kgnen/Documents/Codex/2026-04-29/mala-career-guidance-chatbote-banvaych-hot/app/assets/career-hero.png";
const out = "C:/Users/kgnen/Documents/Codex/2026-04-29/mala-career-guidance-chatbote-banvaych-hot/app/assets/app-background.png";

const overlay = `
<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">
  <defs>
    <linearGradient id="g" x1="0" x2="1">
      <stop stop-color="#f7f1e7" stop-opacity="0.90"/>
      <stop offset="0.52" stop-color="#fffdf8" stop-opacity="0.78"/>
      <stop offset="1" stop-color="#0e7c7b" stop-opacity="0.36"/>
    </linearGradient>
  </defs>
  <rect width="1920" height="1080" fill="url(#g)"/>
  <circle cx="1540" cy="170" r="190" fill="none" stroke="#f2c14e" stroke-width="34" opacity="0.42"/>
  <circle cx="1720" cy="880" r="250" fill="none" stroke="#84c5be" stroke-width="38" opacity="0.35"/>
</svg>`;

sharp(src)
  .resize(1920, 1080, { fit: "cover", position: "left" })
  .blur(8)
  .modulate({ brightness: 0.86, saturation: 0.82 })
  .composite([{ input: Buffer.from(overlay), blend: "over" }])
  .png()
  .toFile(out)
  .then(() => console.log(out));
