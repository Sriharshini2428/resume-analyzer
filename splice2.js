const fs = require('fs');

const stylePath = 'd:/Projects/Demo/style.css';
const newCssPath = 'd:/Projects/Demo/modal-liquid.css';

const styleData = fs.readFileSync(stylePath, 'utf8');
const newCssData = fs.readFileSync(newCssPath, 'utf8');

const lines = styleData.split(/\r?\n/);

// Find the line index containing "DSA Visualizer Modal Styles"
// or just replace from line 1565 to the end.
const splitIndex = lines.findIndex(line => line.includes('DSA Visualizer Modal Styles')) - 1;

if (splitIndex < 0) {
    console.log("Could not find split index");
    process.exit(1);
}

const before = lines.slice(0, splitIndex).join('\n');

const result = before + '\n' + newCssData + '\n';

fs.writeFileSync(stylePath, result, 'utf8');
console.log('Successfully replaced Modals section in style.css');
