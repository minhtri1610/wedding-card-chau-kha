const fs = require('fs');
const path = require('path');

const cssFile = path.join(__dirname, '../src/assets/css/ladipage.css');
let cssContent = fs.readFileSync(cssFile, 'utf8');

cssContent = cssContent.replace(
  /#HEADLINE79 \{\s*top: 435px;/g,
  '#HEADLINE79 {\n            top: 475px;'
);
cssContent = cssContent.replace(
  /#GROUP25 \{\s*top: 511\.35px;/g,
  '#GROUP25 {\n            top: 551.35px;'
);
cssContent = cssContent.replace(
  /#SECTION5 \{\s*height: 630\.3px;/g,
  '#SECTION5 {\n            height: 670.3px;'
);
cssContent = cssContent.replace(
  /#IMAGE18 \{\s*width: 420\.721px;\s*height: 640\.441px;/g,
  '#IMAGE18 {\n            width: 420.721px;\n            height: 680.441px;'
);

fs.writeFileSync(cssFile, cssContent);
console.log('CSS Updated');
