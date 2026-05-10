/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else if (file.endsWith('.tsx') || file.endsWith('.jsx')) {
      results.push(file);
    }
  });
  return results;
}

const files = walk('./src');
const colorSet = new Set();
const regex = /text-[a-zA-Z0-9\[\]#-]+/g;

files.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  let match;
  while ((match = regex.exec(content)) !== null) {
    if (!match[0].startsWith('text-center') && 
        !match[0].startsWith('text-left') && 
        !match[0].startsWith('text-right') && 
        !match[0].startsWith('text-sm') && 
        !match[0].startsWith('text-md') && 
        !match[0].startsWith('text-lg') && 
        !match[0].startsWith('text-xl') && 
        !match[0].startsWith('text-2xl') && 
        !match[0].startsWith('text-3xl') && 
        !match[0].startsWith('text-4xl') && 
        !match[0].startsWith('text-5xl') && 
        !match[0].startsWith('text-xs') && 
        !match[0].startsWith('text-base') && 
        !match[0].startsWith('text-transparent')) {
      colorSet.add(match[0]);
    }
  }
});

console.log(Array.from(colorSet).sort());
