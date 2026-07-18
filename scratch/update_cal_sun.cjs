const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '../src/components/Sections/Section5.tsx');
let content = fs.readFileSync(file, 'utf8');

const idMap = {
  'HEADLINE41': '31',
  'HEADLINE42': '28',
  'HEADLINE43': '29',
  'HEADLINE44': '30',
  'HEADLINE45': '31',
  'HEADLINE46': '1',
  
  'HEADLINE47': '<b>2</b>',
  'HEADLINE48': '3',
  'HEADLINE49': '4',
  'HEADLINE50': '5',
  'HEADLINE51': '6',
  'HEADLINE52': '7',
  'HEADLINE53': '8',
  
  'HEADLINE69': '9',
  'HEADLINE70': '10',
  'HEADLINE71': '11',
  'HEADLINE72': '12',
  'HEADLINE73': '13',
  'HEADLINE74': '14',
  'HEADLINE75': '15',
  
  'HEADLINE62': '16',
  'HEADLINE63': '17',
  'HEADLINE64': '18',
  'HEADLINE65': '19',
  'HEADLINE66': '20',
  'HEADLINE67': '21',
  'HEADLINE68': '22',
  
  'HEADLINE54': '23',
  'HEADLINE76': '24',
  'HEADLINE77': '25',
  'HEADLINE78': '26',
  
  'HEADLINE55': 'sun',
  'HEADLINE56': 'mon',
  'HEADLINE57': 'tue',
  'HEADLINE58': 'wed',
  'HEADLINE59': 'thu',
  'HEADLINE60': 'fri',
  'HEADLINE61': 'sat'
};

// Replace text inside each ID block
for (const [id, value] of Object.entries(idMap)) {
  const regex = new RegExp(`(<div id="${id}"[^>]*>\\s*<p[^>]*>)[\\s\\S]*?(<\\/p>[\\s\\S]*?<\\/div>)`);
  content = content.replace(regex, `$1\n            ${value}\n            <br />\n          $2`);
}

// Remove the style I added to HEADLINE54 previously
content = content.replace(
  /<p className="ladi-headline ladi-transition" style=\{\{ fontSize: '14px', letterSpacing: '-1px', marginLeft: '-4px' \}\}>/g,
  '<p className="ladi-headline ladi-transition">'
);

// We need an inline div for Row 1 Col 1 (30)
// We also need inline divs for Row 5 Col 5 (27), Col 6 (28), Col 7 (29)
const newInlineDivs = `
        <div className="ladi-element" style={{ top: '268.576px', left: '63.4147px', width: '43px' }}>
          <p className="ladi-headline ladi-transition" style={{ fontFamily: 'TESQSSRUdVTEFSLlRURg', fontSize: '16px', lineHeight: '1.6', color: 'rgb(180, 20, 24)', textAlign: 'center' }}>
            30
            <br />
          </p>{" "}
        </div>
        <div className="ladi-element" style={{ top: '393.795px', left: '245.239px', width: '43px' }}>
          <p className="ladi-headline ladi-transition" style={{ fontFamily: 'TESQSSRUdVTEFSLlRURg', fontSize: '16px', lineHeight: '1.6', color: 'rgb(180, 20, 24)', textAlign: 'center' }}>
            27
            <br />
          </p>{" "}
        </div>
        <div className="ladi-element" style={{ top: '393.795px', left: '290.696px', width: '43px' }}>
          <p className="ladi-headline ladi-transition" style={{ fontFamily: 'TESQSSRUdVTEFSLlRURg', fontSize: '16px', lineHeight: '1.6', color: 'rgb(180, 20, 24)', textAlign: 'center' }}>
            28
            <br />
          </p>{" "}
        </div>
        <div className="ladi-element" style={{ top: '393.795px', left: '336.151px', width: '43px' }}>
          <p className="ladi-headline ladi-transition" style={{ fontFamily: 'TESQSSRUdVTEFSLlRURg', fontSize: '16px', lineHeight: '1.6', color: 'rgb(180, 20, 24)', textAlign: 'center' }}>
            29
            <br />
          </p>{" "}
        </div>`;

// Delete old inline divs (the ones I added in the previous step)
// The previous step added inline divs for 28, 29, 30, 31.
// Let's remove them completely. They were added after HEADLINE78.
const oldInlineDivRegex = /<div className="ladi-element" style=\{\{ top: '(393\.795px|426\.747px)', left: '[^']*', width: '43px' \}\}>[\s\S]*?<\/div>\s*/g;
content = content.replace(oldInlineDivRegex, '');

// Insert the new inline divs after HEADLINE78
const insertTarget = /(<div id="HEADLINE78"[^>]*>\s*<p[^>]*>[\s\S]*?<\/p>[\s\S]*?<\/div>)/;
content = content.replace(insertTarget, `$1\n${newInlineDivs}`);

// Update IMAGE25 position for Day 2 (Row 2 Col 1)
content = content.replace(
  /<div id="IMAGE25" className="ladi-element" style=\{\{ top: '[^']*', left: '[^']*' \}\}>/,
  `<div id="IMAGE25" className="ladi-element" style={{ top: '289.707px', left: '55.4147px' }}>`
);

fs.writeFileSync(file, content);
console.log('Done');
