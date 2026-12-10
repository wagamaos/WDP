const fs = require('fs');
const path = require('path');

const currentDir = process.cwd();
const entries = fs.readdirSync(currentDir, { withFileTypes: true });

console.log(`Files in ${currentDir}:`);
entries.forEach((entry) => {
  if (entry.isFile()) {
    const filePath = path.join(currentDir, entry.name);
    const stats = fs.statSync(filePath);
    console.log(`${entry.name} — ${stats.size} bytes`);
  }
});
