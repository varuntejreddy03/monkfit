const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = path.join(__dirname, 'public', 'beforeafter');
const outputDir = inputDir; // overwrite in place

const files = fs.readdirSync(inputDir).filter(f => /\.(jpg|jpeg|png)$/i.test(f));

async function compress() {
  for (const file of files) {
    const inputPath = path.join(inputDir, file);
    const tempPath = path.join(inputDir, `_temp_${file}`);
    
    const stats = fs.statSync(inputPath);
    const sizeMB = (stats.size / 1024 / 1024).toFixed(2);

    await sharp(inputPath)
      .resize(800, null, { withoutEnlargement: true })
      .jpeg({ quality: 75, mozjpeg: true })
      .toFile(tempPath);

    // Replace original with compressed
    fs.unlinkSync(inputPath);
    fs.renameSync(tempPath, inputPath);

    const newStats = fs.statSync(inputPath);
    const newSizeMB = (newStats.size / 1024 / 1024).toFixed(2);
    console.log(`${file}: ${sizeMB}MB → ${newSizeMB}MB`);
  }
  console.log('\nDone! All images compressed.');
}

compress().catch(console.error);
