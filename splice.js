const fs = require('fs');

const stylePath = 'd:/Projects/Demo/style.css';
const newCssPath = 'd:/Projects/Demo/app-liquid.css';

const styleData = fs.readFileSync(stylePath, 'utf8');
const newCssData = fs.readFileSync(newCssPath, 'utf8');

const lines = styleData.split(/\r?\n/);

// Remove lines 700 to 1337 (index 699 to 1336)
// We want to keep 0..698, then insert newCssData, then keep 1337..end
const before = lines.slice(0, 699).join('\n');
const after = lines.slice(1337).join('\n');

const result = before + '\n' + newCssData + '\n' + after;

fs.writeFileSync(stylePath, result, 'utf8');
console.log('Successfully replaced lines 700-1337 in style.css');
