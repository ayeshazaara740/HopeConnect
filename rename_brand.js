const fs = require('fs');
const path = require('path');
const root = process.cwd();
const exts = new Set(['.html', '.js', '.css', '.md', '.txt', '.json', '.env', '.example']);
const skipDirs = new Set(['.git', 'node_modules']);
const oldBrand = ['Hope', 'Bridge'].join('');
const oldDatabase = ['hope', 'bridge'].join('');

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (skipDirs.has(entry.name)) continue;
      walk(full);
    } else if (entry.isFile() && exts.has(path.extname(entry.name).toLowerCase())) {
      const text = fs.readFileSync(full, 'utf8');
      const updated = text.replaceAll(oldBrand, 'HopeConnect').replaceAll(oldDatabase, 'hopeconnect');
      if (updated !== text) {
        fs.writeFileSync(full, updated, 'utf8');
        console.log(full.replace(root + path.sep, ''));
      }
    }
  }
}

walk(root);
