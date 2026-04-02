const fs = require('fs');

console.log("Fixing index.html for local double-click execution...");
let html = fs.readFileSync('dist/index.html', 'utf8');

// 1. Remove the module restrictions
html = html.replace(/<script type="module" crossorigin>/g, '<script>');

// 2. Locate the inline script that Vite injects into the <head>
const scriptStartPos = html.indexOf('<script>');
const scriptEndPos = html.lastIndexOf('</script>') + 9;

if (scriptStartPos !== -1 && scriptEndPos !== -1) {
    const scriptTag = html.substring(scriptStartPos, scriptEndPos);
    
    // 3. Temporarily remove it from the head
    html = html.replace(scriptTag, '');
    
    // 4. Inject it right before the closing </body> tag so the DOM exists before React runs!
    html = html.replace('</body>', '\n' + scriptTag + '\n</body>');
    console.log("Script successfully safely moved to body.");
}

fs.writeFileSync('dist/index.html', html);
console.log("Done! You can now double click dist/index.html");
