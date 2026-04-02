const fs = require('fs');
const b64 = fs.readFileSync('logo_b64.txt', 'utf8').replace(/\r?\n|\r/g, ''); // Fix newlines
let about = fs.readFileSync('src/components/About.jsx', 'utf8');

// We remove the import statement completely
about = about.replace(/import logoImg from '\.\.\/assets\/logo\.jpg';/g, '');

// We replace the {logoImg} variable usage with the literal string
about = about.replace(/\{logoImg\}/g, '"' + b64 + '"');

fs.writeFileSync('src/components/About.jsx', about);
