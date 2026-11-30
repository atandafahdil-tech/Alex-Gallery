
import sharp from "sharp";
import fs from "fs";
import path from "path";

const folder = "./public";
const backup = "./image-backup";

if (!fs.existsSync(backup)) {
  fs.mkdirSync(backup);
}

const files = fs.readdirSync(folder).filter(file =>
  /\.(jpg|jpeg|png)$/i.test(file)
);

for (const file of files) {
  const input = path.join(folder, file);
  const original = path.join(backup, file);

  try {
    // Preserve original image
    if (!fs.existsSync(original)) {
      fs.copyFileSync(input, original);
    }

    const temp = `${input}.tmp`;

    await sharp(input)
      .rotate()
      .resize({
        width: 2400,
        height: 2400,
        fit: "inside",
        withoutEnlargement: true
      })
      .jpeg({
        quality: 85,
        mozjpeg: true
      })
      .toFile(temp);

    const oldSize = fs.statSync(input).size;
    const newSize = fs.statSync(temp).size;

    if (newSize < oldSize) {
      fs.renameSync(temp, input);
    } else {
      fs.unlinkSync(temp);
    }

    console.log(`Optimized: ${file}`);
  } catch (error) {
    console.log(`Failed: ${file}`, error.message);
  }
}

console.log("All images processed!");
