const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '..', 'Venom__BG_Scroll');
const destDir = path.join(__dirname, '..', 'public', 'venom_frames');

if (fs.existsSync(srcDir)) {
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }

  const files = fs.readdirSync(srcDir);
  let copied = 0;

  files.forEach((file) => {
    const srcFile = path.join(srcDir, file);
    const destFile = path.join(destDir, file);

    let needsCopy = false;

    if (!fs.existsSync(destFile)) {
      needsCopy = true;
    } else {
      const srcStat = fs.statSync(srcFile);
      const destStat = fs.statSync(destFile);
      if (srcStat.size !== destStat.size || srcStat.mtimeMs > destStat.mtimeMs) {
        needsCopy = true;
      }
    }

    if (needsCopy) {
      fs.copyFileSync(srcFile, destFile);
      copied++;
    }
  });

  console.log(`[Asset Loader] Verified ${files.length} frames in public/venom_frames (${copied} updated/copied).`);
} else {
  console.warn(`[Asset Loader] Warning: Source folder Venom__BG_Scroll not found.`);
}
