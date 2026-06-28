import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const productsDir = path.join(__dirname, '..', 'public', 'assets');

const args = process.argv.slice(2);
const id = args[0] || `product-${Date.now()}`;
const productFolder = path.join(productsDir, id);

if (existsSync(productFolder)) {
  console.error(`Folder already exists: ${productFolder}`);
  process.exit(1);
}

mkdirSync(productFolder, { recursive: true });
writeFileSync(path.join(productFolder, 'README.md'), `# ${id}\n\nAdd your product asset files here.`);

console.log(`Created product asset folder: ${productFolder}`);
console.log(`Use /assets/${id}/image.png as the default image URL in the admin panel.`);
